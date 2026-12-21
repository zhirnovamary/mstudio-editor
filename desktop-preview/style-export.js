/* Lay out the underline once and let both the browser and PNG renderer draw the same strokes. */
function paintSlideUnderlines(root) {
  root.querySelectorAll('.underline-stroke').forEach(stroke => stroke.remove());
  const marks = [...root.querySelectorAll('.tb u')];
  if (!marks.length) return;

  const context = document.createElement('canvas').getContext('2d');
  for (const mark of marks) {
    const block = mark.closest('.tb');
    const slide = block.closest('.sl');
    if (!slide?.offsetWidth) continue;
    const scale = slide.getBoundingClientRect().width / slide.offsetWidth;
    const origin = block.getBoundingClientRect();
    const css = getComputedStyle(mark);
    const size = parseFloat(css.fontSize);
    const thickness = Math.max(1.5, Math.min(3, size * .032));
    context.font = css.fontStyle + ' ' + css.fontWeight + ' ' + css.fontSize + ' ' + css.fontFamily;
    const metrics = context.measureText(mark.textContent);
    const descent = metrics.fontBoundingBoxDescent ?? size * .22;
    const drop = size * .09;
    const lines = [];
    const range = document.createRange();
    const content = document.createTreeWalker(mark, NodeFilter.SHOW_TEXT);
    while (content.nextNode()) {
      range.selectNodeContents(content.currentNode);
      for (const rect of range.getClientRects()) {
        if (!rect.width) continue;
        const line = lines.find(line => Math.abs(line.bottom - rect.bottom) < scale * 2);
        if (line) {
          line.left = Math.min(line.left, rect.left);
          line.right = Math.max(line.right, rect.right);
        } else {
          lines.push({left:rect.left, right:rect.right, bottom:rect.bottom});
        }
      }
    }
    for (const line of lines) {
      const stroke = document.createElement('span');
      stroke.className = 'underline-stroke';
      stroke.setAttribute('aria-hidden', 'true');
      Object.assign(stroke.style, {
        left:(line.left-origin.left)/scale+'px',
        top:((line.bottom-origin.top)/scale-descent+drop)+'px',
        width:(line.right-line.left)/scale+'px',
        height:thickness+'px', backgroundColor:css.color
      });
      block.append(stroke);
    }
  }
}

/* A browser preview built from the same slide markup as the editor's PNG export. */
async function createStylePreview(zip, roles, slides, format, grid, rows, reflow, pngScale, paperStyles) {
  function asDataURL(path, type) {
    return zip.file(path).async('base64').then(bytes => 'data:' + type + ';base64,' + bytes);
  }

  const fontCSS = await Promise.all([...new Map(Object.values(roles)
    .filter(role => role.directory).map(role => [role.directory, role])).values()].map(async role => {
    const folder = role.directory;
    const stylesheet = zip.file(folder + 'font.css');
    if (stylesheet) {
      let css = await stylesheet.async('string');
      const sources = [...css.matchAll(/url\("\.\/([^"]+)"\)/g)];
      for (const [url, name] of sources) {
        css = css.replace(url, 'url("' + await asDataURL(folder + name, 'font/woff2') + '")');
      }
      return css;
    }
    const font = Object.keys(zip.files).find(path => path.startsWith(folder) && /\.(otf|ttf|woff2)$/.test(path));
    if (!font) return '';
    const type = font.split('.').pop();
    const url = await asDataURL(font, 'font/' + type);
    return '@font-face{font-family:' + JSON.stringify(role.cssFamily || role.family) + ';font-weight:' + role.weight +
      ';font-style:' + (role.italic ? 'italic' : 'normal') + ';src:url("' + url + '")}';
  }));
  const slideCSS = [...document.querySelectorAll('style')]
    .flatMap(style => [...(style.sheet?.cssRules || [])])
    .filter(rule => /^\.(?:sl\b|crop-image\b)/.test(rule.selectorText || ''))
    .map(rule => rule.cssText).join('\n');
  const vendor = await fetch('vendor/html2canvas.min.js').then(response => {
    if (!response.ok) throw Error('PNG library');
    return response.text();
  });

  function preview(reflow, grid, rows, paint) {
    const select = document.querySelector('#slide');
    const stage = document.querySelector('#stage');
    const photos = document.querySelector('#photos');
    const button = document.querySelector('#png');
    const quality = document.querySelector('#png-scale');
    const status = document.querySelector('#status');
    const slides = [...stage.children];
    let slide;

    function fit() {
      const zoom = Math.min(1, stage.clientWidth / slide.offsetWidth);
      slide.style.transform = 'scale(' + zoom + ')';
      stage.style.height = slide.offsetHeight * zoom + 'px';
    }

    function reveal() {
      slide = slides[Number(select.value)];
      slides.forEach(item => { item.hidden = item !== slide; });
      photos.replaceChildren(...[...slide.querySelectorAll('[data-slot]')].map((slot, index) => {
        const label = document.createElement('label');
        label.textContent = 'Фото ' + (index + 1) + ' ';
        const file = document.createElement('input');
        file.type = 'file';
        file.accept = 'image/*';
        file.onchange = async () => {
          if (!file.files[0]) return;
          const url = URL.createObjectURL(file.files[0]);
          try {
            const image = new Image();
            image.src = url;
            await image.decode();
            const crop = slot.firstElementChild;
            if (crop.dataset.url) URL.revokeObjectURL(crop.dataset.url);
            crop.style.backgroundImage = 'url("' + url + '")';
            crop.dataset.url = url;
            status.textContent = '';
          } catch {
            URL.revokeObjectURL(url);
            status.textContent = 'Не удалось открыть фото. Попробуйте PNG или JPEG.';
          }
        };
        label.append(file);
        return label;
      }));
      status.textContent = '';
      fit();
      document.fonts.ready.then(() => paint(slide));
    }

    button.onclick = async () => {
      if ([...slide.querySelectorAll('.ph .crop-image')].some(photo => !photo.dataset.url)) {
        status.textContent = 'Добавьте фото в каждую рамку этого слайда.';
        return;
      }
      const overflowing = [...slide.querySelectorAll('.tb')].some(box =>
        box.dataset.edited && (box.scrollHeight > box.clientHeight + 2 || box.scrollWidth > box.clientWidth + 2));
      if (overflowing) {
        status.textContent = 'Текст выходит за рамку. Сократите его и повторите скачивание.';
        return;
      }
      button.disabled = true;
      status.textContent = 'Собираю PNG…';
      const source = slide.cloneNode(true);
      source.style.cssText += ';position:relative;transform:none';
      const host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:-20000px;top:0';
      host.append(source);
      document.body.append(host);
      try {
        await document.fonts.ready;
        paint(source);
        const canvas = await html2canvas(source, {scale:Number(quality.value), logging:false, backgroundColor:null});
        const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
        if (!blob) throw Error('PNG');
        const url = URL.createObjectURL(blob), link = document.createElement('a');
        link.href = url;
        link.download = 'slide-' + String(Number(select.value) + 1).padStart(2, '0') + '.png';
        document.body.append(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 60000);
        status.textContent = 'PNG готов.';
      } catch {
        status.textContent = 'Не удалось скачать PNG. Откройте файл в браузере и попробуйте снова.';
      } finally {
        host.remove();
        button.disabled = false;
      }
    };
    stage.addEventListener('input', event => {
      const box = event.target.closest('.tb');
      if (box) {
        box.dataset.edited = 'true';
        reflow(box, grid, rows);
        paint(box);
      }
    });
    select.onchange = reveal;
    addEventListener('resize', fit);
    reveal();
  }

  const options = slides.map((_, index) => '<option value="' + index + '">Слайд ' + (index + 1) + '</option>').join('');
  const scales = [[1,'1×'],[1.5,'1,5×'],[2,'2×']].map(([value,label])=>
    `<option value="${value}"${pngScale===value?' selected':''}>${label}</option>`).join('');
  const typography = fontCSS.join('\n');
  const paperCSS = [...paperStyles].map(([value,name])=>name+':'+value+';').join('');
  const missingFonts = [...new Set(Object.values(roles)
    .filter(role => !role.directory && role.status !== 'Системный шрифт').map(role => role.family))];
  const note = missingFonts.length ? '<p>Файлы шрифтов отсутствуют: ' + missingFonts.join(', ') +
    '. Браузер использует доступную гарнитуру. Подробности в fonts.txt.</p>' : '';
  return '<!doctype html><html lang="ru"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">' +
    '<title>Макеты карусели</title><style>' + typography + '\n' + slideCSS + `
    :root{${paperCSS}}
    *{box-sizing:border-box}body{margin:0 auto;padding:16px;max-width:${format.w+32}px;background:#f4f4f2;color:#151515;font:15px/1.45 system-ui,sans-serif}
    header{padding-bottom:14px}h1{font-size:20px;margin:0 0 6px}p{margin:5px 0}
    label,button,select{margin-right:8px}button,select{font:inherit;padding:5px 9px}
    #photos{display:flex;flex-wrap:wrap;gap:8px;margin-top:8px}
    #stage{position:relative;overflow:hidden}.sl{position:absolute;top:0;left:0;transform-origin:top left}
    [contenteditable]:focus{outline:2px solid #9a654f;outline-offset:1px}
    </style><header><h1>Макеты карусели</h1><p>Загрузите свои фото. Чтобы изменить текст, нажмите на него.</p>${note}
    <label>Слайд <select id="slide">${options}</select></label><label>Качество <select id="png-scale">${scales}</select></label><button id="png" type="button">Скачать PNG</button>
    <div id="photos"></div><p id="status" role="status"></p></header>
    <main id="stage">${slides.join('')}</main><script>` +
    vendor.replace(/<\/script/gi, '<\\/script') + '</script><script>(' + preview.toString() + ')(' + reflow.toString() + ',' + JSON.stringify(grid) + ',' + rows + ',' + paintSlideUnderlines.toString() + ');</script></html>';
}
