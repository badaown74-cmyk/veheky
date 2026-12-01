const fs=require('fs'),assert=require('assert');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
assert.match(html,/ingredients\s*:\s*\{/,'new saves must include a separate ingredient inventory');
assert.match(html,/function phoCanCook\(/,'ingredient availability must be checked before selling phở');
assert.match(html,/phoCanCook\(s,idx,qty\)/,'phở sales must validate recipe quantities');
assert.match(html,/consumePhoIngredients\(s,idx,qty\)/,'successful phở sales must consume recipe ingredients');
for(const n of ['Nhà cung cấp','Hạn lô gần nhất','Nhập nguyên liệu']) assert(html.includes(n),'missing ingredient management UI: '+n);
assert.match(html,/if\(!s\.ingredients\|\|typeof s\.ingredients!=='object'\|\|Array\.isArray\(s\.ingredients\)\)s\.ingredients=\{\}/,'old saves must receive a safe ingredient inventory migration');
console.log('Ingredient inventory checks passed');
