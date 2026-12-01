const fs = require('fs');
const assert = require('assert');
const html = fs.readFileSync(__dirname + '/index.html', 'utf8');
assert(html.includes('function drawMapActor('), 'map actor adapter must exist');
assert(html.includes("n.id==='lan'?'lan':'npc'"), 'Lan must use the action sprite adapter');
assert(html.includes("drawMapActor(c,'helper'"), 'staff must use the action sprite adapter');
assert(html.includes("drawMapActor(c,'customer'"), 'customers must use the action sprite adapter');
assert(html.includes('VHKActionSprites.draw'), 'adapter must draw the loaded action sprite');
assert(html.includes('drawChar(c,x,y,L,dir,fr,mood,o)'), 'pixel-art fallback must remain available');
const runtime = fs.readFileSync(__dirname + '/assets/fx/vhk-character-actions.js', 'utf8');
for (const file of ['lan-idle.png','lan-walk-a.png','lan-walk-b.png','lan-action.png','helper-idle.png','customer-idle.png']) {
  assert(fs.existsSync(__dirname + '/assets/art/characters/' + file), 'missing ' + file);
}
assert(runtime.includes("state === 'walk'"), 'walk state must animate');
console.log('Map action integration checks passed');
