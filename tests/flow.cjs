const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const els={},queue=new Map(),routes=[],storage={};let timer=0;
const html=fs.readFileSync('fase1.html','utf8');
for(const m of html.matchAll(/id="([^"]+)"/g)){
  els[m[1]]={attrs:{},addEventListener(n,f){this[n]=f},focus(){},setAttribute(k,v){this.attrs[k]=v}};
}
const window={document:{documentElement:{},getElementById:id=>els[id]},setTimeout:fn=>{queue.set(++timer,fn);return timer;},clearTimeout:id=>queue.delete(id),location:{replace:path=>routes.push(path)},sessionStorage:{getItem:k=>storage[k],setItem:(k,v)=>storage[k]=v}};
vm.runInNewContext(fs.readFileSync('fase1.js','utf8'),{window});
const slimes=Array.from({length:6},(_,i)=>els['slime'+i]);
assert.equal(new Set(slimes.map(s=>s.attrs['data-color'])).size,5);
els.mute.click();assert.equal(storage['superbol-muted'],'1');
for(let i=1;i<=8;i++){
  slimes.find(s=>s.attrs['data-color']!=='roxa').click({detail:1});
  assert.equal(els.score.textContent,(i-1)+' / 8');
  slimes.find(s=>s.attrs['data-color']==='roxa').click({detail:1});
  assert.equal(els.score.textContent,i+' / 8');
  assert.equal(routes.length,0);
}
assert(!els.victory);
assert(slimes.every(s=>s.hidden));
assert.equal(queue.size,1);
[...queue.values()][0]();
assert.deepEqual(routes,['fase2.html?v=4.2']);
console.log('OK cinco cores, erros sem punição, 8 acertos, som persistente e avanço automático');
