/* Vỉa Hè Ký – khung hành động nhân vật được tách riêng, giữ alpha RGBA. */
(function (global) {
  'use strict';
  if (global.VHKActionSprites) return;

  const CHARACTERS = ['owner', 'lan', 'helper', 'customer'];
  const ACTIONS = ['idle', 'walk-a', 'walk-b', 'action'];
  const frames = Object.create(null);
  let loading = null;
  let ready = false;
  let loadError = null;

  function frameUrl(character, action) {
    return `./assets/art/characters/${character}-${action}.png`;
  }

  function load() {
    if (ready) return Promise.resolve(api);
    if (loading) return loading;
    loading = Promise.all(CHARACTERS.flatMap(character => ACTIONS.map(action => new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => {
        frames[`${character}:${action}`] = image;
        resolve(image);
      };
      image.onerror = () => reject(new Error(`Không tải được sprite ${character}/${action}`));
      image.src = frameUrl(character, action);
    })))).then(() => {
      ready = true;
      return api;
    }).catch(error => {
      loadError = error;
      loading = null;
      throw error;
    });
    return loading;
  }

  function pickAction(state, tick, frameMs) {
    if (state === 'walk' || state === 'walking') {
      return Math.floor((Number(tick) || 0) / Math.max(80, frameMs || 180)) % 2 ? 'walk-b' : 'walk-a';
    }
    if (ACTIONS.includes(state)) return state;
    return 'idle';
  }

  function draw(ctx, character, state, x, y, width, height, options) {
    if (!ready || !ctx || !CHARACTERS.includes(character)) return false;
    const action = pickAction(state, options && options.tick, options && options.frameMs);
    const image = frames[`${character}:${action}`];
    if (!image) return false;
    const opts = options || {};
    const boxW = Math.max(1, width), boxH = Math.max(1, height);
    const scale = Math.min(boxW / image.naturalWidth, boxH / image.naturalHeight);
    const drawW = image.naturalWidth * scale;
    const drawH = image.naturalHeight * scale;
    const dx = x + (boxW - drawW) / 2;
    const dy = y + boxH - drawH;
    ctx.save();
    ctx.imageSmoothingEnabled = opts.smoothing !== false;
    if (opts.flip) {
      ctx.translate(dx * 2 + drawW, 0);
      ctx.scale(-1, 1);
      ctx.drawImage(image, dx, dy, drawW, drawH);
    } else {
      ctx.drawImage(image, dx, dy, drawW, drawH);
    }
    ctx.restore();
    return true;
  }

  function drawFrame(ctx, character, action, x, y, width, height, options) {
    if (!ACTIONS.includes(action)) return false;
    return draw(ctx, character, action, x, y, width, height, options || {});
  }

  function drawPortrait(ctx, character, talking, width, height) {
    return draw(ctx, character, talking ? 'action' : 'idle', 0, 0, width, height, { smoothing: true });
  }

  const api = {
    load,
    draw,
    drawFrame,
    drawPortrait,
    characters: CHARACTERS.slice(),
    actions: ACTIONS.slice(),
    get ready() { return ready; },
    get error() { return loadError; }
  };
  global.VHKActionSprites = api;
  load().catch(() => {});
})(window);
