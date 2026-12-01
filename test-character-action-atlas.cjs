const fs = require('fs');
const path = require('path');
const vm = require('vm');
const assert = require('assert');
const root = __dirname;
const artDir = path.join(root, 'assets/art/characters');
const runtimePath = path.join(root, 'assets/fx/vhk-character-actions.js');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const runtime = fs.readFileSync(runtimePath, 'utf8');
const characters = ['owner', 'lan', 'helper', 'customer'];
const actions = ['idle', 'walk-a', 'walk-b', 'action'];
assert(html.includes('assets/fx/vhk-character-actions.js'), 'game must load the action animation runtime');
assert(html.includes("sp.n&&sp.n.id==='lan'?'lan':null"), 'Lan dialogue must use the action sprite portrait');
assert(runtime.includes('VHKActionSprites'), 'action animation runtime must expose VHKActionSprites');
assert(runtime.includes('function draw('), 'runtime must expose sprite drawing');
for (const character of characters) for (const action of actions) {
  const file = path.join(artDir, `${character}-${action}.png`);
  assert(fs.existsSync(file), `missing sprite frame ${character}-${action}`);
  assert(fs.statSync(file).size > 1000, `sprite frame appears empty: ${character}-${action}`);
}
const manifest = JSON.parse(fs.readFileSync(path.join(artDir, 'manifest.json'), 'utf8'));
assert.strictEqual(manifest.characters.length, 4);
assert.strictEqual(manifest.actions.length, 4);
assert.strictEqual(manifest.frames.length, 16);

// Runtime test with deterministic in-memory Image and Canvas doubles.
class FakeImage {
  set src(value) { this._src = value; this.naturalWidth = 160; this.naturalHeight = 280; this.onload(); }
  get src() { return this._src; }
}
const sandbox = { window: {}, Image: FakeImage, Promise, Math, Number, Object, Error };
vm.runInNewContext(runtime, sandbox);
(async () => {
  const api = sandbox.window.VHKActionSprites;
  await api.load();
  assert.strictEqual(api.ready, true, 'all sprite files should resolve before drawing');
  const drawn = [];
  const ctx = { save(){}, restore(){}, translate(){}, scale(){}, drawImage(img){ drawn.push(img.src); }, imageSmoothingEnabled:true };
  assert.strictEqual(api.draw(ctx, 'lan', 'idle', 0, 0, 64, 64), true);
  assert(drawn.at(-1).endsWith('lan-idle.png'));
  api.draw(ctx, 'lan', 'walk', 0, 0, 64, 64, { tick: 0, frameMs: 160 });
  assert(drawn.at(-1).endsWith('lan-walk-a.png'));
  api.draw(ctx, 'lan', 'walk', 0, 0, 64, 64, { tick: 200, frameMs: 160 });
  assert(drawn.at(-1).endsWith('lan-walk-b.png'));
  api.drawPortrait(ctx, 'lan', true, 64, 64);
  assert(drawn.at(-1).endsWith('lan-action.png'));
  console.log('Character action atlas checks passed (16 sprites, 4 states, portrait hook, walk animation).');
})().catch(error => { console.error(error); process.exitCode = 1; });
