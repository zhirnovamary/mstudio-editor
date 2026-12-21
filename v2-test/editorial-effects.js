/* Editorial-эффекты для фото (100% в браузере через HTML5 Canvas) */
(function () {
  const EFFECTS = [
    { id: 'none', name: 'Без эффекта', cat: 'База' },
    // Цвет и тон
    { id: 'bebe', name: 'Soft Mist', cat: 'Цвет и тон' },
    { id: 'butter', name: 'Cream Gold', cat: 'Цвет и тон' },
    { id: 'cocoa', name: 'Espresso', cat: 'Цвет и тон' },
    { id: 'festival', name: 'Sienna Matte', cat: 'Цвет и тон' },
    { id: 'goldie', name: 'Emerald Sun', cat: 'Цвет и тон' },
    { id: 'lover', name: 'Rose Haze', cat: 'Цвет и тон' },
    { id: 'mood', name: 'Teal & Umber', cat: 'Цвет и тон' },
    { id: 'truffle', name: 'Deep Marine', cat: 'Цвет и тон' },
    { id: 'uptown', name: 'Midnight Editorial', cat: 'Цвет и тон' },
    { id: 'velour', name: 'Velvet Shadow', cat: 'Цвет и тон' },
    { id: 'vintage', name: 'Vintage', cat: 'Цвет и тон' },
    // Ч/Б и сепия
    { id: 'blanco', name: 'Sepia Grain', cat: 'Ч/Б и сепия' },
    { id: 'ilford', name: 'Silver Mono', cat: 'Ч/Б и сепия' },
    { id: 'paradiso_bw', name: 'Dream Mono', cat: 'Ч/Б и сепия' },
    { id: 'photobooth_tz', name: 'Darkroom B&W', cat: 'Ч/Б и сепия' },
    { id: 'warm_sepia', name: 'Warm Sepia', cat: 'Ч/Б и сепия' },
    { id: 'soft_mono', name: 'Soft Mono', cat: 'Ч/Б и сепия' },
    { id: 'leica_m6', name: 'Leica M6 Vintage', cat: 'Ч/Б и сепия' },
    // Пленка и свет
    { id: 'digiscan', name: 'Archive Scan', cat: 'Пленка и свет' },
    { id: 'disposable_tz', name: '35mm Pocket', cat: 'Пленка и свет' },
    { id: 'klasse', name: 'Crisp Cobalt', cat: 'Пленка и свет' },
    { id: 'kodak', name: 'Classic 400', cat: 'Пленка и свет' },
    { id: 'paradiso', name: 'Dream Glow', cat: 'Пленка и свет' },
    { id: 'sun_film', name: 'Sun Film', cat: 'Пленка и свет' },
    { id: 'portra400', name: 'Portra 400', cat: 'Пленка и свет' },
    { id: 'analog_flash', name: 'Analog Flash', cat: 'Пленка и свет' },
    { id: 'hard_flash', name: 'Hard Flash', cat: 'Пленка и свет' },
    { id: 'expired_film', name: 'Expired Film', cat: 'Пленка и свет' },
    { id: 'disposable', name: 'Disposable Camera', cat: 'Пленка и свет' },
    { id: 'negative', name: 'Negative Film', cat: 'Пленка и свет' },
    // Движение
    { id: 'drag_shutter', name: 'Drag Shutter', cat: 'Движение' },
    { id: 'motion_blur', name: 'Motion Blur', cat: 'Движение' },
    { id: 'zoom_burst', name: 'Zoom Burst', cat: 'Движение' },
    { id: 'double_exp', name: 'Double Exposure', cat: 'Движение' },
    { id: 'strobe', name: 'Strobe Flash', cat: 'Движение' },
    { id: 'scanner_drag', name: 'Scanner Drag', cat: 'Движение' },
    // Стекло и оптика
    { id: 'fluted_glass', name: 'Fluted Glass', cat: 'Стекло и оптика' },
    { id: 'frosted_glass', name: 'Frosted Glass', cat: 'Стекло и оптика' },
    { id: 'prism', name: 'Prism Refraction', cat: 'Стекло и оптика' },
    { id: 'peephole', name: 'Peephole', cat: 'Стекло и оптика' },
    { id: 'keyhole', name: 'Keyhole', cat: 'Стекло и оптика' },
    { id: 'lensbaby', name: 'Lensbaby', cat: 'Стекло и оптика' },
    { id: 'mirror_frag', name: 'Fragmented Mirror', cat: 'Стекло и оптика' },
    // Печать и бумага
    { id: 'folded_page', name: 'Folded Magazine', cat: 'Печать и бумага' },
    { id: 'photo_tape', name: 'Photo Tape', cat: 'Печать и бумага' },
    { id: 'newsprint', name: 'Newsprint', cat: 'Печать и бумага' },
    { id: 'vellum', name: 'Vellum Overlay', cat: 'Печать и бумага' },
    { id: 'solarization', name: 'Solarization', cat: 'Печать и бумага' },
    { id: 'xerox', name: 'Xerox Copy', cat: 'Печать и бумага' },
    { id: 'halftone', name: 'Halftone Print', cat: 'Печать и бумага' },
    { id: 'cyanotype', name: 'Cyanotype', cat: 'Печать и бумага' },
    { id: 'risograph', name: 'Risograph', cat: 'Печать и бумага' },
    // Рамки и фотобудка
    { id: 'polaroid', name: 'Polaroid', cat: 'Рамки и фотобудка' },
    { id: 'photobooth', name: 'Photobooth', cat: 'Рамки и фотобудка' },
    { id: 'film_frame', name: 'Film Frame', cat: 'Рамки и фотобудка' },
    { id: 'contact_sheet', name: 'Contact Sheet', cat: 'Рамки и фотобудка' }
  ];

  const PAPER_OVERLAYS = [
    { id: 'none', name: 'Нет' },
    { id: 'fold', name: 'Сгиб', url: 'img/paper/paper-fold.jpg', blend: 'screen' },
    { id: 'soft', name: 'Мятая', url: 'img/paper/paper-soft.jpg', blend: 'screen' },
    { id: 'vintage', name: 'Винтаж', url: 'img/paper/paper-vintage.jpg', blend: 'screen' },
    { id: 'grain', name: 'Книжная', url: 'img/paper/paper-grain.jpg', blend: 'multiply' }
  ];

  const TEZZA_MODELS = {"bebe":{"name":"Bebe","c":[[0.0641,0.7413,0.0693,0.1785,0.1525,-0.0332,0.0475,0.03,-0.1933,-0.1346],[0.0588,-0.1542,0.9385,0.1534,0.0465,0.0438,-0.0373,0.0655,-0.1043,-0.0806],[0.059,-0.0337,0.0572,0.8313,-0.0783,0.1886,-0.0373,0.1014,-0.1122,-0.0533]]},"blanco":{"name":"Sepia Grain","c":[[0.207,0.5191,0.1303,0.1194,-0.0935,0.1293,0.0143,0.0683,-0.102,-0.0233],[0.1928,0.5155,0.1038,0.0895,-0.0842,0.1432,0.0198,0.0785,-0.0771,-0.0065],[0.183,0.4413,0.0823,0.0611,-0.0528,0.1671,-0.0012,0.1099,-0.032,0.016]],"grain":48,"minGrain":8,"bwBase":1},"butter":{"name":"Butter","c":[[0.0082,0.5852,0.0256,0.2344,0.2152,-0.0273,-0.2933,0.2062,0.1537,-0.2113],[-0.0001,-0.0243,0.7097,0.0416,-0.0162,0.1498,-0.0027,0.0933,-0.0337,0.0144],[-0.003,0.0672,-0.0291,0.6024,-0.1006,-0.0361,0.1572,-0.0561,0.1338,0.1963]]},"cocoa":{"name":"Cocoa","c":[[0.0093,0.5786,0.0724,0.1679,0.2817,-0.0284,0.0249,0.1096,-0.1611,-0.1596],[0.0024,-0.1246,0.7365,0.1024,0.0409,0.1846,0.003,0.1319,-0.1857,0.0028],[0.0054,-0.0566,0.0649,0.6671,-0.0492,0.1857,0.1167,0.1047,-0.1488,-0.0021]]},"digiscan":{"name":"Digiscan","c":[[0.2051,1.2769,-0.4769,-0.1183,-0.2391,0.1752,-0.1231,0.0866,-0.0145,0.1666],[0.1966,0.238,0.7453,-0.1975,-0.3351,0.1093,-0.0882,-0.0006,0.0541,0.2244],[0.2032,0.1234,-0.0569,0.7043,-0.1373,0.3521,0.1324,0.1968,-0.4302,-0.1346]],"grain":18,"scan":1},"disposable_tz":{"name":"Disposable","c":[[-0.0152,1.6776,-0.459,-0.0513,-0.2635,-0.0138,0.1679,-0.1543,-0.1533,0.1875],[-0.028,0.2913,0.995,0.0628,0.0628,-0.2832,0.3087,-0.1433,-0.2978,-0.117],[-0.032,-0.0465,0.2249,1.1366,0.1841,-0.3616,0.1066,-0.0225,-0.0676,-0.2416]],"grain":14},"festival":{"name":"Festival","c":[[0.1592,1.2259,-0.4582,-0.1989,-0.1471,0.1578,0.033,-0.0477,0.0612,0.2627],[0.1106,0.2287,0.5891,-0.045,-0.0406,0.1355,0.201,0.0109,-0.1618,0.0512],[0.0648,-0.1659,0.1849,0.9024,0.2435,-0.2761,0.2332,-0.0285,-0.0012,-0.0897]],"grain":8},"goldie":{"name":"Goldie","c":[[-0.0027,1.2552,-0.3446,0.0614,-0.0032,0.0765,0.0732,0.0451,-0.2059,-0.0049],[0.0641,0.1081,0.6329,-0.0434,-0.0299,0.1468,0.0643,0.0606,-0.0848,0.0557],[0.0346,-0.0412,0.0275,0.679,0.0334,-0.0928,0.1584,-0.0513,0.053,0.1335]],"grain":8},"ilford":{"name":"Ilford","c":[[0.0144,0.4875,0.2798,0.386,0.2022,-0.1643,0.3102,-0.0153,-0.3515,-0.1636],[0.0144,0.4875,0.2798,0.386,0.2022,-0.1643,0.3102,-0.0153,-0.3515,-0.1636],[0.0144,0.4875,0.2798,0.386,0.2022,-0.1643,0.3102,-0.0153,-0.3515,-0.1636]],"grain":22},"klasse":{"name":"Klasse","c":[[0.0218,1.3679,-0.3343,-0.131,-0.0996,0.1432,0.0605,0.0629,-0.0917,0.078],[-0.0125,0.505,0.614,-0.004,-0.3881,0.1829,-0.1065,0.0203,0.0584,0.1665],[-0.0363,0.2329,0.0808,0.9282,-0.2608,-0.0811,-0.0296,0.0059,0.17,0.0213]],"grain":10},"kodak":{"name":"Kodak","c":[[0.0107,1.6327,-0.3896,-0.145,0.0122,-0.1066,0.255,-0.1406,-0.1871,0.1241],[-0.0238,0.5784,0.7026,0.0188,-0.0128,-0.2135,0.2019,-0.16,-0.1028,0.0503],[-0.0396,0.2408,0.0921,1.0285,0.172,-0.3964,0.1899,-0.0699,0.0185,-0.195]],"grain":18},"lover":{"name":"Lover","c":[[0.0002,0.8664,-0.0695,0.0753,0.2161,-0.0911,0.0887,0.0499,-0.0831,-0.1486],[-0.0001,-0.0624,0.8588,0.0286,0.096,0.0062,0.1085,0.0386,-0.1074,-0.0666],[0.0013,-0.0085,0.0001,0.7862,-0.0047,-0.0293,0.0621,-0.0165,0.0418,0.0554]],"grain":8},"mood":{"name":"Mood","c":[[0.1188,1.5008,-0.4917,-0.2221,-0.5954,0.3059,-0.3917,-0.0601,0.455,0.4596],[0.0379,0.2132,0.6175,0.229,-0.0581,0.139,0.1133,0.0805,-0.2255,-0.1135],[-0.0025,-0.1133,0.359,0.7981,0.1867,0.0257,0.2896,0.1392,-0.3307,-0.2955]],"grain":10},"paradiso":{"name":"Paradiso","c":[[0.0775,1.7328,-0.6282,-0.3933,0.1331,-0.1167,0.5307,-0.2183,-0.2702,0.2034],[0.0991,0.4923,0.5955,-0.1936,0.1481,-0.1374,0.4685,-0.1238,-0.3673,0.0282],[0.1,0.1117,0.1208,0.6051,0.3837,-0.6608,0.4864,-0.2976,0.0269,0.1248]],"bloom":0.32,"grain":8},"paradiso_bw":{"name":"Paradiso B&W","c":[[0.1064,0.5253,0.4386,-0.1483,0.203,-0.228,0.4054,-0.1036,-0.2856,-0.0044],[0.1204,0.517,0.4098,-0.15,0.2072,-0.2146,0.4037,-0.0964,-0.2877,0.0019],[0.1267,0.5163,0.4012,-0.1499,0.2079,-0.2118,0.4036,-0.0949,-0.2889,0.0022]],"bloom":0.34,"grain":12},"photobooth_tz":{"name":"Photobooth B&W","c":[[0.0125,0.732,0.0201,0.2467,-0.0163,0.12,0.3749,-0.0263,-0.4175,0.1008],[0.0067,0.6715,0.0032,0.2179,-0.0492,0.148,0.3308,-0.0064,-0.3624,0.1196],[-0.0003,0.6221,-0.0093,0.1996,-0.0559,0.1641,0.3015,0.0042,-0.3397,0.1362]],"grain":20,"dust":1},"truffle":{"name":"Truffle","c":[[0.0674,1.0176,-0.2099,-0.0469,-0.1374,0.0955,-0.3503,0.0985,0.3247,0.12],[0.0631,-0.1432,0.8845,0.0405,0.0098,0.1116,-0.024,0.0865,-0.0613,-0.0029],[0.0668,0.0383,-0.1151,0.7822,-0.1265,-0.0457,0.063,-0.0776,0.1643,0.2119]],"grain":8},"uptown":{"name":"Uptown","c":[[0.0207,1.0618,-0.2299,-0.0159,0.0219,0.0417,-0.087,0.0655,0.097,0.0406],[0.0175,0.0124,0.7502,-0.0339,-0.0599,0.1791,-0.0104,0.09,-0.0234,0.0847],[0.0015,0.0448,-0.0668,0.7325,-0.0752,-0.0411,0.1268,-0.0492,0.1204,0.1668]]},"velour":{"name":"Velour","c":[[0.1084,1.1423,-0.2511,-0.1512,0.0045,-0.016,-0.0113,0.0019,0.1093,0.0559],[0.1448,0.1771,0.6256,-0.0174,0.0308,-0.0312,0.1048,-0.0331,-0.054,0.0187],[0.12,0.0293,-0.1662,1.008,0.0986,-0.2881,0.022,-0.0601,0.1752,0.0027]],"grain":8},"vintage":{"name":"Vintage","c":[[-0.0017,1.4508,-0.3362,0.053,-0.4706,0.19,-0.5519,0.037,0.4138,0.2027],[-0.028,0.1569,0.9788,0.1122,-0.2907,0.0854,-0.2273,0.0111,0.1341,0.0445],[-0.0116,-0.0976,0.2154,1.0707,-0.0919,0.1946,-0.0776,0.1672,-0.1877,-0.2172]],"grain":10}};

  const cache = new Map();
  const imgCache = new Map();

  function loadImage(url) {
    if (imgCache.has(url)) return imgCache.get(url);
    const p = new Promise((resolve, reject) => {
      const im = new Image();
      if (!/^(data:|blob:)/i.test(url)) im.crossOrigin = 'anonymous';
      im.onload = () => resolve(im);
      im.onerror = err => { imgCache.delete(url); reject(err); };
      im.src = url;
    });
    imgCache.set(url, p);
    return p;
  }

  function clamp255(v) { return v < 0 ? 0 : v > 255 ? 255 : v; }
  function hexToRgb(h) {
    const m = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(h || '#ffffff');
    return m ? [parseInt(m[1], 16), parseInt(m[2], 16), parseInt(m[3], 16)] : [255, 255, 255];
  }
  function cloneCanvas(src) {
    const c = document.createElement('canvas');
    c.width = src.width; c.height = src.height;
    c.getContext('2d').drawImage(src, 0, 0);
    return c;
  }
  function freeCanvas(c) {
    if (c) { c.width = 0; c.height = 0; }
  }
  function drawCover(ctx, src, dx, dy, dw, dh, zoom = 1, shiftX = 0, shiftY = 0, pos = null) {
    ctx.save();
    ctx.beginPath(); ctx.rect(dx, dy, dw, dh); ctx.clip();
    const z = zoom * (pos?.zoom || 1);
    const sc = Math.max(dw / src.width, dh / src.height) * z;
    const rw = src.width * sc, rh = src.height * sc;
    const px = pos ? pos.x / 100 : 0.5;
    const py = pos ? pos.y / 100 : 0.5;
    ctx.drawImage(src, dx + (dw - rw) * px + dw * shiftX, dy + (dh - rh) * py + dh * shiftY, rw, rh);
    ctx.restore();
  }

  function addGrain(data, amount) {
    if (amount <= 0) return;
    const strength = amount * 0.58;
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0) continue;
      const n = (Math.random() - 0.5) * strength;
      data[i] = clamp255(data[i] + n);
      data[i + 1] = clamp255(data[i + 1] + n);
      data[i + 2] = clamp255(data[i + 2] + n);
    }
  }

  function applyEraser(data, opts) {
    const mode = opts.eraser || 'none';
    if (mode === 'none') return;
    const tol = (opts.eraserTol ?? 36) * 2.2;
    const [tr, tg, tb] = mode === 'white' ? [255, 255, 255] : mode === 'black' ? [0, 0, 0] : hexToRgb(opts.eraserColor || '#ffffff');
    const soft = Math.max(12, tol * 0.35);
    for (let i = 0; i < data.length; i += 4) {
      if (data[i + 3] === 0) continue;
      const dist = Math.hypot(data[i] - tr, data[i + 1] - tg, data[i + 2] - tb);
      if (dist <= tol) data[i + 3] = 0;
      else if (dist < tol + soft) data[i + 3] = Math.round(data[i + 3] * ((dist - tol) / soft));
    }
  }

  function applyGeometryBeforeColor(ctx, w, h, id, amt) {
    if (amt <= 0) return;
    if (id === 'fluted_glass') {
      const src = cloneCanvas(ctx.canvas);
      const sData = src.getContext('2d').getImageData(0, 0, w, h).data;
      const out = ctx.createImageData(w, h);
      const d = out.data;
      const ribs = Math.max(14, Math.round(28 * amt + 10));
      const ribW = w / ribs, shiftMax = ribW * 0.42 * amt;
      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const u = (x % ribW) / ribW;
          const sx = Math.max(0, Math.min(w - 1, Math.round(x + Math.sin(u * Math.PI * 2) * shiftMax)));
          const si = (y * w + sx) * 4, di = (y * w + x) * 4;
          const hl = Math.sin(u * Math.PI) * 14 * amt;
          d[di] = clamp255(sData[si] + hl); d[di + 1] = clamp255(sData[si + 1] + hl); d[di + 2] = clamp255(sData[si + 2] + hl); d[di + 3] = sData[si + 3];
        }
      }
      ctx.putImageData(out, 0, 0);
      freeCanvas(src);
    } else if (id === 'scanner_drag') {
      const src = cloneCanvas(ctx.canvas);
      const splitY = Math.round(h * (0.62 - 0.18 * amt));
      ctx.drawImage(src, 0, splitY, w, 2, 0, splitY, w, h - splitY);
      freeCanvas(src);
    } else if (id === 'mirror_frag') {
      const src = cloneCanvas(ctx.canvas);
      const strips = 5, sw = w / strips, shift = Math.round(h * 0.06 * amt);
      for (let i = 0; i < strips; i++) {
        const dy = (i % 2 === 0 ? -1 : 1) * shift * (i === 2 ? 0.5 : 1);
        ctx.drawImage(src, i * sw, 0, sw, h, i * sw, dy, sw, h);
        ctx.strokeStyle = `rgba(255,255,255,${0.35 * amt})`;
        ctx.lineWidth = Math.max(1, w * 0.003);
        ctx.beginPath(); ctx.moveTo(i * sw, 0); ctx.lineTo(i * sw, h); ctx.stroke();
      }
      freeCanvas(src);
    } else if (id === 'frosted_glass') {
      const src = cloneCanvas(ctx.canvas);
      ctx.filter = `blur(${Math.max(2, Math.round(w * 0.014 * amt))}px)`;
      ctx.drawImage(src, 0, 0); ctx.filter = 'none';
      ctx.fillStyle = `rgba(255,255,255,${0.14 * amt})`; ctx.fillRect(0, 0, w, h);
      freeCanvas(src);
    } else if (id === 'motion_blur' || id === 'drag_shutter') {
      const src = cloneCanvas(ctx.canvas);
      const steps = 8, dist = Math.max(6, Math.round(w * 0.045 * amt));
      ctx.save();
      ctx.globalCompositeOperation = id === 'drag_shutter' ? 'lighten' : 'source-over';
      for (let k = 1; k <= steps; k++) {
        ctx.globalAlpha = (id === 'drag_shutter' ? 0.28 : 0.22) * (1 - k / (steps + 1));
        ctx.drawImage(src, (dist * k) / steps, 0);
      }
      ctx.restore();
      freeCanvas(src);
    } else if (id === 'zoom_burst') {
      const src = cloneCanvas(ctx.canvas);
      ctx.save();
      for (let k = 1; k <= 6; k++) {
        const sc = 1 + (0.025 * k * amt);
        ctx.globalAlpha = 0.18 * (1 - k / 7);
        ctx.drawImage(src, (w - w * sc) / 2, (h - h * sc) / 2, w * sc, h * sc);
      }
      ctx.restore();
      freeCanvas(src);
    } else if (id === 'double_exp') {
      const src = cloneCanvas(ctx.canvas);
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      ctx.globalAlpha = 0.55 * amt;
      ctx.translate(w, 0); ctx.scale(-1, 1);
      ctx.drawImage(src, -w * 0.08 * amt, -h * 0.04 * amt, w * 1.12, h * 1.12);
      ctx.restore();
      freeCanvas(src);
    } else if (id === 'strobe') {
      const src = cloneCanvas(ctx.canvas);
      ctx.save();
      ctx.globalCompositeOperation = 'lighten';
      for (let k = 1; k <= 3; k++) {
        ctx.globalAlpha = (0.42 - k * 0.09) * amt;
        ctx.drawImage(src, Math.round(w * 0.055 * k * amt), 0);
      }
      ctx.restore();
      freeCanvas(src);
    } else if (id === 'lensbaby') {
      const src = cloneCanvas(ctx.canvas);
      const blurred = document.createElement('canvas');
      blurred.width = w; blurred.height = h;
      const bctx = blurred.getContext('2d');
      bctx.filter = `blur(${Math.max(4, Math.round(w * 0.02 * amt))}px)`;
      bctx.drawImage(src, 0, 0); bctx.filter = 'none';
      bctx.globalCompositeOperation = 'destination-out';
      const g = bctx.createRadialGradient(w / 2, h / 2, w * 0.16, w / 2, h / 2, Math.max(w, h) * 0.56);
      g.addColorStop(0, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
      bctx.fillStyle = g; bctx.fillRect(0, 0, w, h);
      ctx.drawImage(blurred, 0, 0);
      freeCanvas(src); freeCanvas(blurred);
    }
  }

  function applyPixelOps(ctx, w, h, opts) {
    const id = opts.effect || 'none';
    const amt = (opts.intensity ?? 80) / 100;
    const exp = (opts.exposure ?? 0) / 100;
    const extraGrain = opts.grain ?? 0;
    const hasEraser = opts.eraser && opts.eraser !== 'none';

    const colorFx = [
      'warm_sepia', 'soft_mono', 'sun_film', 'portra400', 'analog_flash', 'hard_flash',
      'leica_m6', 'expired_film', 'disposable', 'negative', 'solarization', 'xerox', 'cyanotype',
      'risograph', 'prism', 'polaroid', 'frosted_glass', 'vellum', 'newsprint', 'photobooth', 'film_frame', 'contact_sheet'
    ];
    const tz = TEZZA_MODELS[id];
    if (!hasEraser && exp === 0 && extraGrain === 0 && !tz && !colorFx.includes(id)) return;

    const imgData = ctx.getImageData(0, 0, w, h);
    const d = imgData.data;
    const expMul = Math.pow(2, exp * 1.6);

    const needsCopy = (id === 'risograph' || id === 'prism') && amt > 0;
    const srcCopy = needsCopy ? new Uint8ClampedArray(d) : null;
    const shiftPx = needsCopy ? Math.max(2, Math.round(w * (id === 'prism' ? 0.012 : 0.008) * amt)) : 0;

    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = (y * w + x) * 4;
        if (d[i + 3] === 0) continue;
        let r = d[i] * expMul, g = d[i + 1] * expMul, b = d[i + 2] * expMul;
        const or = r, og = g, ob = b;

        if (tz) {
          const rn = clamp255(r) / 255, gn = clamp255(g) / 255, bn = clamp255(b) / 255;
          const rr = rn * rn, gg = gn * gn, bb = bn * bn, rg = rn * gn, rb = rn * bn, gb = gn * bn;
          const c0 = tz.c[0], c1 = tz.c[1], c2 = tz.c[2];
          r = (c0[0] + c0[1]*rn + c0[2]*gn + c0[3]*bn + c0[4]*rr + c0[5]*gg + c0[6]*bb + c0[7]*rg + c0[8]*rb + c0[9]*gb) * 255;
          g = (c1[0] + c1[1]*rn + c1[2]*gn + c1[3]*bn + c1[4]*rr + c1[5]*gg + c1[6]*bb + c1[7]*rg + c1[8]*rb + c1[9]*gb) * 255;
          b = (c2[0] + c2[1]*rn + c2[2]*gn + c2[3]*bn + c2[4]*rr + c2[5]*gg + c2[6]*bb + c2[7]*rg + c2[8]*rb + c2[9]*gb) * 255;
        } else if (id === 'warm_sepia') {
          const l = 0.30 * r + 0.59 * g + 0.11 * b;
          const lifted = 28 + (l / 255) * 204;
          r = lifted * 1.05 + 4; g = lifted * 1.01 + 1; b = lifted * 0.90 - 2;
        } else if (id === 'soft_mono') {
          const l = 0.28 * r + 0.60 * g + 0.12 * b;
          r = g = b = 16 + ((l - 128) * 1.12 + 128) * 0.92;
        } else if (id === 'sun_film') {
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          r = 16 + (l + (r - l) * 0.88) * 0.96 + 6;
          g = 18 + (l + (g - l) * 0.86) * 0.95 + 3;
          b = 20 + (l + (b - l) * 0.92) * 0.91;
        } else if (id === 'portra400') {
          r = (r * 1.05 + 8 - 128) * 0.94 + 132;
          g = (g * 1.02 + 5 - 128) * 0.94 + 130;
          b = (b * 0.94 + 8 - 128) * 0.92 + 126;
        } else if (id === 'analog_flash') {
          r = (r - 128) * 1.12 + 134; g = (g - 128) * 1.1 + 130; b = (b - 128) * 1.04 + 122;
        } else if (id === 'hard_flash') {
          r = (r - 128) * 1.38 + 124; g = (g - 128) * 1.38 + 124; b = (b - 128) * 1.36 + 122;
        } else if (id === 'leica_m6') {
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          const c = (l - 128) * 1.22 + 128;
          r = c * 1.01; g = c; b = c * 0.98;
        } else if (id === 'expired_film') {
          r = 26 + r * 0.86 + 14; g = 22 + g * 0.92; b = 32 + b * 0.82 + 12;
        } else if (id === 'disposable') {
          r = (r * 0.96 + 4 - 128) * 1.08 + 128; g = (g * 1.05 + 8 - 128) * 1.08 + 128; b = (b * 0.98 + 10 - 128) * 1.06 + 128;
        } else if (id === 'negative') {
          r = 255 - r; g = 255 - g; b = 255 - b;
        } else if (id === 'solarization') {
          if (r > 135) r = 255 - r; if (g > 135) g = 255 - g; if (b > 135) b = 255 - b;
          r *= 1.35; g *= 1.35; b *= 1.35;
        } else if (id === 'xerox') {
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          r = g = b = (l - 126) * 2.15 + 128;
        } else if (id === 'newsprint') {
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          const c = 32 + ((l - 128) * 1.28 + 128) * 0.82;
          r = c * 1.03; g = c * 1.00; b = c * 0.92;
        } else if (id === 'cyanotype') {
          const l = clamp255(0.299 * r + 0.587 * g + 0.114 * b) / 255;
          r = 12 + l * 218; g = 42 + l * 198; b = 98 + l * 150;
        } else if ((id === 'risograph' || id === 'prism') && srcCopy) {
          const rx = Math.min(w - 1, x + shiftPx), bx = Math.max(0, x - shiftPx);
          r = srcCopy[(y * w + rx) * 4] * expMul * 1.06;
          b = srcCopy[(y * w + bx) * 4 + 2] * expMul * 1.08;
        } else if (id === 'polaroid') {
          r = (r * 1.06 + 10 - 128) * 0.92 + 130; g = (g * 1.02 + 7 - 128) * 0.92 + 128; b = (b * 0.90 + 14 - 128) * 0.90 + 126;
        } else if (id === 'photobooth') {
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          const c = 16 + ((l - 128) * 1.24 + 128) * 0.90;
          r = c * 1.04; g = c * 1.00; b = c * 0.92;
        } else if (id === 'film_frame') {
          const l = 0.299 * r + 0.587 * g + 0.114 * b;
          const c = 14 + ((l - 128) * 1.22 + 128) * 0.92;
          r = g = b = c;
        } else if (id === 'contact_sheet') {
          r = (r - 128) * 1.08 + 130; g = (g - 128) * 1.06 + 128; b = (b - 128) * 1.02 + 124;
        }

        if (id !== 'none') {
          if (tz && tz.bwBase) {
            const bl = 0.299 * or + 0.587 * og + 0.114 * ob;
            r = bl + (r - bl) * amt; g = bl + (g - bl) * amt; b = bl + (b - bl) * amt;
          } else {
            r = or + (r - or) * amt; g = og + (g - og) * amt; b = ob + (b - ob) * amt;
          }
        }
        d[i] = clamp255(r); d[i + 1] = clamp255(g); d[i + 2] = clamp255(b);
      }
    }

    const baseGrain =
      (tz && tz.grain) ? ((tz.minGrain || 0) + (tz.grain - (tz.minGrain || 0)) * amt) :
      id === 'warm_sepia' ? 42 * amt :
      id === 'soft_mono' ? 28 * amt :
      id === 'sun_film' ? 26 * amt :
      id === 'portra400' ? 18 * amt :
      id === 'analog_flash' ? 24 * amt :
      id === 'leica_m6' ? 22 * amt :
      id === 'expired_film' ? 46 * amt :
      id === 'disposable' ? 28 * amt :
      id === 'xerox' ? 52 * amt :
      id === 'newsprint' ? 38 * amt :
      id === 'risograph' ? 34 * amt :
      id === 'frosted_glass' ? 24 * amt :
      id === 'photobooth' ? 28 * amt :
      id === 'film_frame' ? 26 * amt :
      id === 'polaroid' ? 16 * amt : 0;

    addGrain(d, Math.min(115, baseGrain + extraGrain));
    applyEraser(d, opts);
    ctx.putImageData(imgData, 0, 0);
  }

  function applyOverlays(ctx, w, h, opts) {
    const id = opts.effect || 'none';
    const amt = (opts.intensity ?? 80) / 100;
    if (id === 'none') return;

    const tz = TEZZA_MODELS[id];
    ctx.save();
    if (tz && amt > 0) {
      if (tz.bloom) {
        const snap = cloneCanvas(ctx.canvas);
        ctx.save();
        ctx.globalCompositeOperation = 'screen';
        ctx.globalAlpha = tz.bloom * amt;
        ctx.filter = `blur(${Math.max(3, w * 0.014).toFixed(1)}px) brightness(1.05)`;
        ctx.drawImage(snap, 0, 0);
        ctx.filter = 'none';
        ctx.restore();
        freeCanvas(snap);
        const v = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.34, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, `rgba(0,0,0,${(0.18 * amt).toFixed(3)})`);
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, w, h);
      }
      if (tz.scan) {
        ctx.fillStyle = `rgba(255,255,255,${(0.032 * amt).toFixed(3)})`;
        const step = Math.max(3, Math.round(h / 260));
        for (let y = 0; y < h; y += step * 2) ctx.fillRect(0, y, w, 1);
      }
      if (tz.dust) {
        const v = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.30, w * 0.5, h * 0.5, Math.max(w, h) * 0.76);
        v.addColorStop(0, 'rgba(0,0,0,0)');
        v.addColorStop(1, `rgba(18,12,6,${(0.26 * amt).toFixed(3)})`);
        ctx.fillStyle = v;
        ctx.fillRect(0, 0, w, h);
        ctx.fillStyle = `rgba(255,248,236,${(0.32 * amt).toFixed(3)})`;
        ctx.strokeStyle = `rgba(255,248,236,${(0.24 * amt).toFixed(3)})`;
        ctx.lineWidth = Math.max(0.8, w * 0.0012);
        for (let k = 0; k < 24; k++) {
          const px = ((k * 197 + 43) % 97) / 97 * w;
          const py = ((k * 313 + 71) % 89) / 89 * h;
          if (k % 6 === 0) {
            ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + w * 0.01, py + h * 0.006, px + w * 0.003, py + h * 0.018); ctx.stroke();
          } else {
            ctx.beginPath(); ctx.arc(px, py, Math.max(0.6, (k % 3 + 0.8) * w * 0.0009), 0, Math.PI * 2); ctx.fill();
          }
        }
      }
    } else if (id === 'soft_mono' && amt > 0) {
      const snap = cloneCanvas(ctx.canvas);
      ctx.globalAlpha = 0.25 * amt;
      ctx.filter = `blur(${Math.max(1.5, w * 0.004)}px)`;
      ctx.drawImage(snap, 0, 0); ctx.filter = 'none';
      freeCanvas(snap);
    } else if (id === 'analog_flash' && amt > 0) {
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.08, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      grad.addColorStop(0, `rgba(255,244,220,${0.26 * amt})`); grad.addColorStop(0.55, 'rgba(0,0,0,0)'); grad.addColorStop(1, `rgba(15,10,5,${0.48 * amt})`);
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    } else if (id === 'hard_flash' && amt > 0) {
      const grad = ctx.createRadialGradient(w * 0.5, h * 0.45, w * 0.12, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
      grad.addColorStop(0, `rgba(255,255,255,${0.18 * amt})`); grad.addColorStop(0.55, 'rgba(0,0,0,0)'); grad.addColorStop(1, `rgba(0,0,0,${0.62 * amt})`);
      ctx.fillStyle = grad; ctx.fillRect(0, 0, w, h);
    } else if (id === 'disposable' && amt > 0) {
      const v = ctx.createRadialGradient(w * 0.5, h * 0.5, w * 0.25, w * 0.5, h * 0.5, Math.max(w, h) * 0.75);
      v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, `rgba(0,18,12,${0.42 * amt})`);
      ctx.fillStyle = v; ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'screen';
      const leak = ctx.createLinearGradient(w, h * 0.15, w * 0.58, h * 0.65);
      leak.addColorStop(0, `rgba(255,118,48,${0.55 * amt})`); leak.addColorStop(0.45, `rgba(255,180,90,${0.22 * amt})`); leak.addColorStop(1, 'rgba(255,120,40,0)');
      ctx.fillStyle = leak; ctx.fillRect(0, 0, w, h);
    } else if (id === 'prism' && amt > 0) {
      ctx.globalCompositeOperation = 'screen';
      const g = ctx.createLinearGradient(0, 0, w, h);
      g.addColorStop(0, `rgba(255,90,180,${0.18 * amt})`); g.addColorStop(0.5, `rgba(90,220,255,${0.16 * amt})`); g.addColorStop(1, `rgba(255,220,90,${0.18 * amt})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    } else if (id === 'vellum' && amt > 0) {
      ctx.fillStyle = `rgba(248,246,240,${0.42 * amt})`; ctx.fillRect(0, 0, w, h);
    } else if (id === 'folded_page' && amt > 0) {
      const g = ctx.createLinearGradient(0, 0, w, 0);
      g.addColorStop(0, `rgba(0,0,0,${0.08 * amt})`); g.addColorStop(0.42, 'rgba(0,0,0,0)');
      g.addColorStop(0.485, `rgba(0,0,0,${0.34 * amt})`); g.addColorStop(0.5, `rgba(0,0,0,${0.46 * amt})`);
      g.addColorStop(0.515, `rgba(255,255,255,${0.22 * amt})`); g.addColorStop(0.58, 'rgba(0,0,0,0)'); g.addColorStop(1, `rgba(0,0,0,${0.10 * amt})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    } else if (id === 'crumpled_paper' && amt > 0) {
      // Реалистичные диагональные заломы мятой бумаги
      const creases = [
        [0, h * 0.25, w, h * 0.32], [0, h * 0.68, w, h * 0.58],
        [w * 0.32, 0, w * 0.42, h], [w * 0.72, 0, w * 0.62, h],
        [0, h * 0.85, w * 0.6, h * 0.15]
      ];
      for (const [x1, y1, x2, y2] of creases) {
        const g = ctx.createLinearGradient(x1, y1, x2, y2);
        g.addColorStop(0, 'rgba(0,0,0,0)');
        g.addColorStop(0.47, `rgba(0,0,0,${0.18 * amt})`);
        g.addColorStop(0.50, `rgba(255,255,255,${0.26 * amt})`);
        g.addColorStop(0.54, `rgba(0,0,0,${0.12 * amt})`);
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
      }
    } else if (id === 'torn_paper') {
      // Рваный край бумаги по периметру
      const snap = cloneCanvas(ctx.canvas);
      const pad = Math.round(Math.min(w, h) * (0.04 + 0.05 * amt));
      ctx.fillStyle = '#f3efe6';
      ctx.fillRect(0, 0, w, h);
      ctx.save();
      ctx.beginPath();
      const jag = Math.max(4, Math.round(pad * 0.32));
      const step = Math.max(8, Math.round(w / 55));
      ctx.moveTo(pad, pad);
      for (let x = pad; x <= w - pad; x += step) ctx.lineTo(x, pad + ((x * 17) % jag) - jag / 2);
      for (let y = pad; y <= h - pad; y += step) ctx.lineTo(w - pad + ((y * 13) % jag) - jag / 2, y);
      for (let x = w - pad; x >= pad; x -= step) ctx.lineTo(x, h - pad + ((x * 19) % jag) - jag / 2);
      for (let y = h - pad; y >= pad; y -= step) ctx.lineTo(pad + ((y * 11) % jag) - jag / 2, y);
      ctx.closePath();
      ctx.shadowColor = 'rgba(0,0,0,0.18)'; ctx.shadowBlur = 10;
      ctx.clip();
      ctx.drawImage(snap, 0, 0);
      ctx.restore();
      freeCanvas(snap);
    } else if (id === 'photo_tape') {
      // Кадр в белой рамке, приклеенный полупрозрачным матовым скотчем сверху и снизу
      const snap = cloneCanvas(ctx.canvas);
      const pad = Math.round(Math.min(w, h) * 0.07);
      ctx.fillStyle = '#edeae2';
      ctx.fillRect(0, 0, w, h);
      drawCover(ctx, snap, pad, pad, w - pad * 2, h - pad * 2);
      freeCanvas(snap);
      ctx.fillStyle = `rgba(246,243,232,${0.55 + 0.25 * amt})`;
      ctx.strokeStyle = 'rgba(0,0,0,0.06)';
      const tw = w * 0.34, th = Math.max(22, h * 0.055);
      ctx.save(); ctx.translate(w * 0.5, pad * 0.95); ctx.rotate(-0.04);
      ctx.fillRect(-tw / 2, -th / 2, tw, th); ctx.strokeRect(-tw / 2, -th / 2, tw, th); ctx.restore();
      ctx.save(); ctx.translate(w * 0.5, h - pad * 0.95); ctx.rotate(0.03);
      ctx.fillRect(-tw / 2, -th / 2, tw, th); ctx.strokeRect(-tw / 2, -th / 2, tw, th); ctx.restore();
    } else if (id === 'halftone' && amt > 0) {
      const snap = cloneCanvas(ctx.canvas);
      const sData = snap.getContext('2d').getImageData(0, 0, w, h).data;
      freeCanvas(snap);
      const step = Math.max(6, Math.round(w / 75));
      ctx.fillStyle = '#f5f2ea'; ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = '#141414';
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4;
          const lum = (0.299 * sData[i] + 0.587 * sData[i + 1] + 0.114 * sData[i + 2]) / 255;
          const rad = (1 - lum) * step * 0.58 * amt;
          if (rad > 0.5) { ctx.beginPath(); ctx.arc(x + step / 2, y + step / 2, rad, 0, Math.PI * 2); ctx.fill(); }
        }
      }
    } else if (id === 'peephole') {
      const innerR = Math.min(w, h) * (0.42 - 0.18 * amt);
      const outerR = Math.min(w, h) * (0.58 - 0.14 * amt);
      const g = ctx.createRadialGradient(w / 2, h / 2, Math.max(10, innerR), w / 2, h / 2, outerR);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.7, `rgba(0,0,0,${0.65 + 0.3 * amt})`);
      g.addColorStop(1, `rgba(0,0,0,${0.8 + 0.2 * amt})`);
      ctx.fillStyle = g; ctx.fillRect(0, 0, w, h);
    } else if (id === 'keyhole') {
      ctx.fillStyle = `rgba(14,14,14,${0.5 + 0.5 * amt})`;
      ctx.beginPath();
      ctx.rect(0, 0, w, h);
      const sc = 1.25 - 0.35 * amt;
      const cx = w / 2, cy = h * 0.42, r = Math.min(w, h) * 0.19 * sc;
      ctx.moveTo(cx + r, cy);
      ctx.arc(cx, cy, r, 0, Math.PI * 2, true);
      ctx.moveTo(cx - r * 0.45, cy + r * 0.5);
      ctx.lineTo(cx - r * 0.9, h * 0.85);
      ctx.lineTo(cx + r * 0.9, h * 0.85);
      ctx.lineTo(cx + r * 0.45, cy + r * 0.5);
      ctx.closePath();
      ctx.fill('evenodd');
    } else if (id === 'polaroid') {
      // Полная белая рамка Polaroid с сохранением 100% пропорций (drawCover — не сжимает лицо!)
      const pad = Math.round(Math.min(w, h) * 0.065);
      const bot = Math.round(Math.min(w, h) * 0.21);
      const snap = cloneCanvas(ctx.canvas);
      ctx.fillStyle = '#f8f6f0';
      ctx.fillRect(0, 0, w, h);
      drawCover(ctx, snap, pad, pad, w - pad * 2, h - pad - bot, 1, 0, 0, opts.pos);
      freeCanvas(snap);
      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = Math.max(1, Math.round(w * 0.002));
      ctx.strokeRect(pad, pad, w - pad * 2, h - pad - bot);
    } else if (id === 'photobooth') {
      // Аналоговый портретный кадр без рамки + пленочная пыль и волоски
      ctx.fillStyle = `rgba(255,252,244,${0.32 + 0.25 * amt})`;
      ctx.strokeStyle = `rgba(255,252,244,${0.25 + 0.25 * amt})`;
      ctx.lineWidth = Math.max(1, w * 0.0016);
      for (let k = 0; k < 28; k++) {
        const px = ((k * 197 + 43) % 97) / 97 * w;
        const py = ((k * 313 + 71) % 89) / 89 * h;
        if (k % 5 === 0) {
          ctx.beginPath(); ctx.moveTo(px, py); ctx.quadraticCurveTo(px + w * 0.012, py + h * 0.008, px + w * 0.004, py + h * 0.022); ctx.stroke();
        } else {
          ctx.beginPath(); ctx.arc(px, py, Math.max(0.8, (k % 3 + 1) * w * 0.0011), 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (id === 'film_frame') {
      // Черная кинопленка со скругленными углами и краями соседних кадров сверху и снизу (по референсу)
      const snap = cloneCanvas(ctx.canvas);
      const side = Math.round(w * 0.055);
      const gap = Math.round(h * 0.032);
      const peek = Math.round(h * 0.13);
      const mainH = h - peek * 2 - gap * 2;
      const frameW = w - side * 2;
      const rad = Math.round(Math.min(frameW, mainH) * 0.045);
      ctx.fillStyle = '#090909';
      ctx.fillRect(0, 0, w, h);
      const drawRoundedFrame = (y, fh, syShift) => {
        ctx.save();
        ctx.beginPath();
        ctx.moveTo(side + rad, y);
        ctx.arcTo(side + frameW, y, side + frameW, y + fh, rad);
        ctx.arcTo(side + frameW, y + fh, side, y + fh, rad);
        ctx.arcTo(side, y + fh, side, y, rad);
        ctx.arcTo(side, y, side + frameW, y, rad);
        ctx.closePath();
        ctx.clip();
        drawCover(ctx, snap, side, y, frameW, fh, 1.0, 0, syShift, opts.pos);
        ctx.restore();
      };
      // Верхний обрезанный кадр
      drawRoundedFrame(peek - mainH, mainH, 0.08);
      // Основной центральный кадр
      drawRoundedFrame(peek + gap, mainH, 0);
      // Нижний обрезанный кадр
      drawRoundedFrame(peek + gap * 2 + mainH, mainH, -0.08);
      freeCanvas(snap);
      // Легкие пылинки на черных полях
      ctx.fillStyle = `rgba(255,255,255,${0.28 * amt})`;
      for (let k = 0; k < 18; k++) {
        const px = ((k * 173 + 19) % 97) / 97 * w;
        const py = ((k * 251 + 37) % 89) / 89 * h;
        ctx.beginPath(); ctx.arc(px, py, Math.max(0.7, w * 0.0014), 0, Math.PI * 2); ctx.fill();
      }
    } else if (id === 'contact_sheet') {
      const snap = cloneCanvas(ctx.canvas);
      ctx.fillStyle = '#121212'; ctx.fillRect(0, 0, w, h);
      const pad = Math.round(w * (0.03 + 0.03 * amt)), gap = Math.round(w * (0.02 + 0.025 * amt));
      const cw = Math.floor((w - pad * 2 - gap * 2) / 3);
      const ch = Math.floor((h - pad * 2 - gap * 2) / 3);
      ctx.fillStyle = '#d48b3b';
      ctx.font = `500 ${Math.max(9, Math.round(w * 0.018))}px monospace`;
      let num = 1;
      for (let r = 0; r < 3; r++) {
        for (let c = 0; c < 3; c++) {
          const x = pad + c * (cw + gap), y = pad + r * (ch + gap);
          drawCover(ctx, snap, x, y, cw, ch);
          ctx.fillText(String(num++).padStart(2, '0') + 'A', x + 2, y - 4);
        }
      }
      freeCanvas(snap);
    }
    ctx.restore();
  }

  async function applyPaperOverlay(ctx, w, h, opts) {
    const pid = opts.paper || 'none';
    const pamt = (opts.paperAmt ?? 80) / 100;
    if (pid === 'none' || pamt <= 0) return;
    const pObj = PAPER_OVERLAYS.find(p => p.id === pid);
    if (!pObj || !pObj.url) return;
    try {
      const pImg = await loadImage(pObj.url);
      ctx.save();
      ctx.globalCompositeOperation = pObj.blend || 'screen';
      ctx.globalAlpha = Math.max(0, Math.min(1, pamt));
      drawCover(ctx, pImg, 0, 0, w, h);
      ctx.restore();
    } catch (_) {}
  }

  function hasActiveFx(opts) {
    if (!opts) return false;
    return Boolean(
      (opts.effect && opts.effect !== 'none') ||
      (opts.paper && opts.paper !== 'none' && (opts.paperAmt ?? 80) > 0) ||
      (opts.exposure && opts.exposure !== 0) ||
      (opts.grain && opts.grain > 0) ||
      (opts.blur && opts.blur > 0) ||
      (opts.eraser && opts.eraser !== 'none')
    );
  }

  function makeKey(url, opts, maxDim = 960) {
    return [
      url, opts.effect || 'none', opts.intensity ?? 80,
      opts.paper || 'none', opts.paperAmt ?? 80,
      opts.exposure ?? 0,
      opts.grain ?? 0, opts.blur ?? 0, opts.eraser || 'none',
      opts.eraserTol ?? 36, opts.eraserColor || '',
      opts.pos ? `${Math.round(opts.pos.x)}_${Math.round(opts.pos.y)}_${(opts.pos.zoom||1).toFixed(2)}` : '', maxDim
    ].join('|');
  }

  function getCached(url, opts, maxDim = 960) {
    if (!url || !hasActiveFx(opts)) return null;
    const key = makeKey(url, opts, maxDim);
    return cache.has(key) ? cache.get(key) : null;
  }

  async function processPhoto(url, opts, maxDim = 960) {
    if (!url || !hasActiveFx(opts)) return url;
    const key = makeKey(url, opts, maxDim);
    if (cache.has(key)) return cache.get(key);

    const img = await loadImage(url);
    const scale = Math.min(1, maxDim / Math.max(img.naturalWidth, img.naturalHeight));
    const w = Math.max(1, Math.round(img.naturalWidth * scale));
    const h = Math.max(1, Math.round(img.naturalHeight * scale));

    const canvas = document.createElement('canvas');
    canvas.width = w; canvas.height = h;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (opts.blur > 0) {
      const bpx = opts.blur * scale * 1.4;
      const pad = Math.ceil(bpx * 2.6);
      ctx.filter = `blur(${bpx.toFixed(1)}px)`;
      ctx.drawImage(img, -pad, -pad, w + pad * 2, h + pad * 2);
      ctx.filter = 'none';
    } else {
      ctx.drawImage(img, 0, 0, w, h);
    }

    const id = opts.effect || 'none';
    const amt = (opts.intensity ?? 80) / 100;
    applyGeometryBeforeColor(ctx, w, h, id, amt);
    applyPixelOps(ctx, w, h, opts);
    applyOverlays(ctx, w, h, opts);
    await applyPaperOverlay(ctx, w, h, opts);

    const needsPng = url.startsWith('data:image/png') || opts.transparent || (opts.eraser && opts.eraser !== 'none');
    const out = canvas.toDataURL(needsPng ? 'image/png' : 'image/jpeg', 0.92);
    /* Освобождаем GPU-память canvas (критично для iOS Safari / PWA) */
    canvas.width = 0; canvas.height = 0;
    const maxCache = (typeof matchMedia === 'function' && matchMedia('(pointer:coarse)').matches) ? 8 : 18;
    if (maxDim <= 1200) {
      if (cache.size >= maxCache) cache.delete(cache.keys().next().value);
      cache.set(key, out);
    }
    return out;
  }

  function clearCache() { cache.clear(); imgCache.clear(); }

  window.EditorialFX = { EFFECTS, PAPER_OVERLAYS, hasActiveFx, getCached, processPhoto, clearCache };
})();
