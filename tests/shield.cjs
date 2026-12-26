const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const els={},queue=[];
for(const match of fs.readFileSync('fase2.html','utf8').matchAll(/id="([^"]+)"/g)){
 els[match[1]]={addEventListener(n,f){this[n]=f},focus(){},setAttribute(){}};
}
const window={document:{documentElement:{},getElementById:id=>els[id]},setTimeout:fn=>queue.push(fn)};
vm.runInNewContext(fs.readFileSync('fase2.js','utf8'),{window});
for(let n=0;n<10;n++){
 assert.equal(els.score.textContent,'0 / 5');
 for(let i=1;i<=5;i++){
  assert(els.victory.hidden);
  els.shield.click();els.shield.click();
  assert.equal(els.score.textContent,i+' / 5');
  assert.equal(queue.length,1);
  queue.shift()();
 }
 assert(!els.victory.hidden);
 assert.equal(els.stars.textContent,'★★★★★');
 els.replay.click();
}
console.log('OK 10 partidas, 5 defesas, toques duplicados, vitória e reinício');
