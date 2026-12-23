/* Local IndexedDB store for DM reference maps and room images.
   Blobs never leave the browser and are never committed to GitHub. */
(function (global) {
  const DB_NAME = 'ravenloft-references-v1';
  const DB_VERSION = 1;
  const OVERLAY_STORE = 'floorOverlays';
  const ROOM_STORE = 'roomImages';

  let dbPromise = null;
  const objectUrls = new Map();

  function openDb() {
    if (dbPromise) return dbPromise;
    dbPromise = new Promise((resolve, reject) => {
      if (!global.indexedDB) {
        reject(new Error('IndexedDB is not available in this browser.'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains(OVERLAY_STORE)) {
          db.createObjectStore(OVERLAY_STORE, { keyPath: 'floorId' });
        }
        if (!db.objectStoreNames.contains(ROOM_STORE)) {
          const store = db.createObjectStore(ROOM_STORE, { keyPath: 'id' });
          store.createIndex('roomId', 'roomId', { unique: false });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('Could not open IndexedDB'));
    });
    return dbPromise;
  }

  function txDone(tx) {
    return new Promise((resolve, reject) => {
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
      tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
    });
  }

  function reqToPromise(req) {
    return new Promise((resolve, reject) => {
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  function uid() {
    return 'img-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8);
  }

  function defaultOverlay(floorId) {
    return {
      floorId,
      blob: null,
      mime: '',
      visible: true,
      opacity: 45,
      scale: 1,
      offsetX: 0,
      offsetY: 0,
      updatedAt: Date.now(),
    };
  }

  function rememberUrl(key, blob) {
    if (objectUrls.has(key)) {
      URL.revokeObjectURL(objectUrls.get(key));
      objectUrls.delete(key);
    }
    if (!blob) return '';
    const url = URL.createObjectURL(blob);
    objectUrls.set(key, url);
    return url;
  }

  async function getOverlay(floorId) {
    const db = await openDb();
    const tx = db.transaction(OVERLAY_STORE, 'readonly');
    const row = await reqToPromise(tx.objectStore(OVERLAY_STORE).get(floorId));
    await txDone(tx);
    if (!row) return Object.assign(defaultOverlay(floorId), { url: '' });
    return Object.assign(defaultOverlay(floorId), row, {
      url: row.blob ? rememberUrl('overlay:' + floorId, row.blob) : '',
    });
  }

  async function saveOverlay(floorId, patch) {
    const current = await getOverlay(floorId);
    const next = Object.assign({}, current, patch || {}, {
      floorId,
      updatedAt: Date.now(),
    });
    delete next.url;
    const db = await openDb();
    const tx = db.transaction(OVERLAY_STORE, 'readwrite');
    tx.objectStore(OVERLAY_STORE).put(next);
    await txDone(tx);
    return getOverlay(floorId);
  }

  async function setOverlayImage(floorId, file) {
    if (!file) throw new Error('No image selected');
    return saveOverlay(floorId, {
      blob: file,
      mime: file.type || 'image/png',
      visible: true,
    });
  }

  async function removeOverlay(floorId) {
    const db = await openDb();
    const tx = db.transaction(OVERLAY_STORE, 'readwrite');
    tx.objectStore(OVERLAY_STORE).delete(floorId);
    await txDone(tx);
    rememberUrl('overlay:' + floorId, null);
    return defaultOverlay(floorId);
  }

  async function listRoomImages(roomId) {
    const db = await openDb();
    const tx = db.transaction(ROOM_STORE, 'readonly');
    const index = tx.objectStore(ROOM_STORE).index('roomId');
    const rows = await reqToPromise(index.getAll(roomId));
    await txDone(tx);
    return (rows || [])
      .sort((a, b) => (a.createdAt || 0) - (b.createdAt || 0))
      .map((row) => Object.assign({}, row, {
        url: row.blob ? rememberUrl('room:' + row.id, row.blob) : '',
      }));
  }

  async function listRoomsWithImages() {
    const db = await openDb();
    const tx = db.transaction(ROOM_STORE, 'readonly');
    const rows = await reqToPromise(tx.objectStore(ROOM_STORE).getAll());
    await txDone(tx);
    const ids = new Set();
    (rows || []).forEach((row) => { if (row.roomId) ids.add(row.roomId); });
    return ids;
  }

  async function addRoomImage(roomId, file, caption) {
    if (!roomId || !file) throw new Error('Room image requires a room and a file');
    const row = {
      id: uid(),
      roomId,
      blob: file,
      mime: file.type || 'image/png',
      caption: caption || '',
      createdAt: Date.now(),
    };
    const db = await openDb();
    const tx = db.transaction(ROOM_STORE, 'readwrite');
    tx.objectStore(ROOM_STORE).put(row);
    await txDone(tx);
    return Object.assign({}, row, { url: rememberUrl('room:' + row.id, row.blob) });
  }

  async function updateRoomImage(id, patch) {
    const db = await openDb();
    const tx = db.transaction(ROOM_STORE, 'readwrite');
    const store = tx.objectStore(ROOM_STORE);
    const row = await reqToPromise(store.get(id));
    if (!row) {
      await txDone(tx);
      throw new Error('Image not found');
    }
    const next = Object.assign({}, row, patch || {}, { id: row.id, roomId: row.roomId });
    store.put(next);
    await txDone(tx);
    return Object.assign({}, next, { url: next.blob ? rememberUrl('room:' + next.id, next.blob) : '' });
  }

  async function deleteRoomImage(id) {
    const db = await openDb();
    const tx = db.transaction(ROOM_STORE, 'readwrite');
    tx.objectStore(ROOM_STORE).delete(id);
    await txDone(tx);
    rememberUrl('room:' + id, null);
  }

  async function getRoomImage(id) {
    const db = await openDb();
    const tx = db.transaction(ROOM_STORE, 'readonly');
    const row = await reqToPromise(tx.objectStore(ROOM_STORE).get(id));
    await txDone(tx);
    if (!row) return null;
    return Object.assign({}, row, { url: row.blob ? rememberUrl('room:' + row.id, row.blob) : '' });
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(reader.error);
      reader.readAsDataURL(blob);
    });
  }

  async function compressForHandout(blob, maxEdge, quality) {
    const edge = maxEdge || 1280;
    const q = quality == null ? 0.72 : quality;
    const dataUrl = await blobToDataUrl(blob);
    const img = await new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = () => reject(new Error('Could not read image'));
      image.src = dataUrl;
    });
    const scale = Math.min(1, edge / Math.max(img.width, img.height));
    const canvas = document.createElement('canvas');
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    return canvas.toDataURL('image/jpeg', q);
  }

  async function clearAll() {
    const db = await openDb();
    const tx = db.transaction([OVERLAY_STORE, ROOM_STORE], 'readwrite');
    tx.objectStore(OVERLAY_STORE).clear();
    tx.objectStore(ROOM_STORE).clear();
    await txDone(tx);
    objectUrls.forEach((url) => URL.revokeObjectURL(url));
    objectUrls.clear();
  }

  global.RavenReferences = {
    openDb,
    getOverlay,
    saveOverlay,
    setOverlayImage,
    removeOverlay,
    listRoomImages,
    listRoomsWithImages,
    addRoomImage,
    updateRoomImage,
    deleteRoomImage,
    getRoomImage,
    compressForHandout,
    clearAll,
    defaultOverlay,
  };
})(window);
