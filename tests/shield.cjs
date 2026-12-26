const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
for(let n=0;n<10;n++){
  const els={},queue=[],routes=[];
  for(const match of fs.readFileSync('fase2.html','utf8').matchAll(/id="([^"]+)"/g)){
    els[match[1]]={style:{},addEventListener(n,f){this[n]=f},focus(){},setAttribute(){}};
  }
  const window={document:{documentElement:{},getElementById:id=>els[id]},setTimeout:fn=>queue.push(fn),location:{replace:path=>routes.push(path)}};
  vm.runInNewContext(fs.readFileSync('fase2.js','utf8'),{window});
  assert.equal(els.score.textContent,'0 / 5');
  assert(!els.victory);
  assert(els['defense-art']);
  assert(!/defending/.test(els.shield.className));
  for(let i=1;i<=5;i++){
    els.shield.click();els.shield.click();
    assert.equal(els.score.textContent,i+' / 5');
    assert.match(els.shield.className,/defending/);
    assert.equal(queue.length,1);
    assert.equal(routes.length,0);
    queue.shift()();
    if(i<5)assert(!/defending/.test(els.shield.className));
  }
  assert.deepEqual(routes,['fase3.html?v=4.2']);
  assert.equal(els.stars.textContent,'★★★★★');
  els.shield.click();
  assert.equal(queue.length,0);
}
console.log('OK 10 partidas, defesa no Superbol, proteção contra toques duplicados e avanço automático');
