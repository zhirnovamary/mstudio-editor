/* Надежное автосохранение черновика редактора в IndexedDB (v2: раздельное хранение фото и состояния) */
(function () {
  const DB_NAME = 'zhirnova_editor_draft_v18';
  const DB_VERSION = 2;
  const DRAFT_STORE = 'draft';
  const PHOTO_STORE = 'photos';
  const KEY = 'current';
  let dbPromise = null;
  let saveQueue = Promise.resolve();
  let lastQuotaToast = 0;

  function openDB() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!('indexedDB' in window)) return reject(new Error('no-idb'));
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(DRAFT_STORE)) db.createObjectStore(DRAFT_STORE);
        if (!db.objectStoreNames.contains(PHOTO_STORE)) db.createObjectStore(PHOTO_STORE);
      };
      req.onsuccess = () => {
        const db = req.result;
        db.onversionchange = () => { db.close(); dbPromise = null; };
        resolve(db);
      };
      req.onerror = () => { dbPromise = null; reject(req.error); };
    });
    return dbPromise;
  }

  async function urlToBlob(url) {
    if (!url || !url.startsWith('blob:')) return null;
    try {
      const res = await fetch(url);
      return await res.blob();
    } catch {
      return null;
    }
  }

  function makePhotoId() {
    return 'p_' + Date.now().toString(36) + '_' + Math.random().toString(36).slice(2, 8);
  }

  async function putPhotoIfNeeded(db, p) {
    if (!p || !p.url || !p.url.startsWith('blob:')) {
      return p?.url ? { type: 'url', url: p.url, transparent: !!p.transparent } : null;
    }
    if (!p._id) p._id = makePhotoId();
    if (!p._savedInDb) {
      const blob = p._blob || (await urlToBlob(p.url));
      if (!blob) return null;
      p._blob = blob;
      await new Promise((resolve, reject) => {
        const tx = db.transaction(PHOTO_STORE, 'readwrite');
        tx.objectStore(PHOTO_STORE).put(blob, p._id);
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error('abort'));
      });
      p._savedInDb = true;
    }
    return { type: 'idb', id: p._id, transparent: !!p.transparent };
  }

  async function saveDraftNow(state, photos, onError, customPapers) {
    try {
      const db = await openDB();
      const photoRefs = [];
      for (const p of photos || []) {
        const ref = await putPhotoIfNeeded(db, p);
        photoRefs.push(ref || { type: 'missing' });
      }
      const paperRefs = [];
      for (const tp of customPapers || []) {
        const ref = await putPhotoIfNeeded(db, tp);
        if (ref) paperRefs.push({ id: tp.id, label: tp.label, ref });
      }
      const cleanState = JSON.parse(
        JSON.stringify({ ...state, sel: null, pick: null })
      );
      await new Promise((resolve, reject) => {
        const tx = db.transaction(DRAFT_STORE, 'readwrite');
        tx.objectStore(DRAFT_STORE).put(
          { version: 2, state: cleanState, photoRefs, paperRefs, savedAt: Date.now() },
          KEY
        );
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
        tx.onabort = () => reject(tx.error || new Error('abort'));
      });
      /* Резервный легкий снимок настроек/текстов в localStorage на случай сбоя iOS IDB */
      try {
        localStorage.setItem('zhirnova_editor_state_backup', JSON.stringify({ state: cleanState, savedAt: Date.now() }));
      } catch (_) {}
      return true;
    } catch (err) {
      if (typeof onError === 'function' && Date.now() - lastQuotaToast > 30000) {
        lastQuotaToast = Date.now();
        onError(err);
      }
      return false;
    }
  }

  function saveDraft(state, photos, onError, customPapers) {
    saveQueue = saveQueue.then(() => saveDraftNow(state, photos, onError, customPapers)).catch(() => false);
    return saveQueue;
  }

  async function getPhotoBlob(db, id) {
    return new Promise((resolve) => {
      try {
        const tx = db.transaction(PHOTO_STORE, 'readonly');
        const req = tx.objectStore(PHOTO_STORE).get(id);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => resolve(null);
      } catch {
        resolve(null);
      }
    });
  }

  async function loadDraft() {
    try {
      const db = await openDB();
      const data = await new Promise((resolve, reject) => {
        const tx = db.transaction(DRAFT_STORE, 'readonly');
        const req = tx.objectStore(DRAFT_STORE).get(KEY);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
      if (data && data.state) {
        let restoredPhotos = null;
        if (Array.isArray(data.photoRefs)) {
          const list = [];
          for (const ref of data.photoRefs) {
            if (ref.type === 'idb' && ref.id) {
              const blob = await getPhotoBlob(db, ref.id);
              if (blob) {
                list.push({ url: URL.createObjectURL(blob), _blob: blob, _id: ref.id, _savedInDb: true, transparent: !!ref.transparent });
              } else {
                list.push({ url: '' });
              }
            } else if (ref.type === 'url' && ref.url) {
              list.push({ url: ref.url, transparent: !!ref.transparent });
            } else {
              list.push({ url: '' });
            }
          }
          if (list.length) restoredPhotos = list;
        } else if (Array.isArray(data.photos)) {
          /* Обратная совместимость со старыми черновиками v1 */
          restoredPhotos = data.photos
            .map((entry) => {
              if (entry.type === 'blob' && entry.blob) {
                return { url: URL.createObjectURL(entry.blob), _blob: entry.blob };
              }
              return entry.url ? { url: entry.url } : null;
            })
            .filter(Boolean);
        }
        let restoredPapers = null;
        if (Array.isArray(data.paperRefs) && data.paperRefs.length) {
          restoredPapers = [];
          for (const entry of data.paperRefs) {
            const ref = entry?.ref;
            if (!entry?.id || !ref) continue;
            if (ref.type === 'idb' && ref.id) {
              const blob = await getPhotoBlob(db, ref.id);
              if (blob) {
                restoredPapers.push({ id: entry.id, label: entry.label || entry.id, url: URL.createObjectURL(blob), _blob: blob, _id: ref.id, _savedInDb: true });
              }
            } else if (ref.type === 'url' && ref.url) {
              restoredPapers.push({ id: entry.id, label: entry.label || entry.id, url: ref.url });
            }
          }
        }
        return { state: data.state, photos: restoredPhotos, customPapers: restoredPapers, savedAt: data.savedAt };
      }
    } catch (_) {}
    /* Аварийное восстановление текстов/раскладок из localStorage */
    try {
      const raw = localStorage.getItem('zhirnova_editor_state_backup');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.state?.slides?.length) return { state: parsed.state, photos: null, savedAt: parsed.savedAt };
      }
    } catch (_) {}
    return null;
  }

  async function clearDraft() {
    try {
      localStorage.removeItem('zhirnova_editor_state_backup');
    } catch (_) {}
    try {
      const db = await openDB();
      await new Promise((resolve, reject) => {
        const stores = db.objectStoreNames.contains(PHOTO_STORE) ? [DRAFT_STORE, PHOTO_STORE] : [DRAFT_STORE];
        const tx = db.transaction(stores, 'readwrite');
        tx.objectStore(DRAFT_STORE).delete(KEY);
        if (stores.includes(PHOTO_STORE)) tx.objectStore(PHOTO_STORE).clear();
        tx.oncomplete = resolve;
        tx.onerror = () => reject(tx.error);
      });
    } catch (_) {}
  }

  window.EditorAutosave = { saveDraft, loadDraft, clearDraft };
})();
