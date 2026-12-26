const fs=require('fs'),vm=require('vm'),assert=require('node:assert/strict');
const els={},queue=[];
for(const match of fs.readFileSync('fase3.html','utf8').matchAll(/id="([^"]+)"/g)){
 els[match[1]]={style:{},addEventListener(n,f){this[n]=f},focus(){},setAttribute(){}};
}
const window={document:{documentElement:{},getElementById:id=>els[id],createElement:()=>({style:{}})},setTimeout:fn=>queue.push(fn)};
els.party.appendChild=()=>{};
els.victory.querySelector=()=>els.target;
els.victory.hidden=true;
vm.runInNewContext(fs.readFileSync('fase3.js','utf8'),{window});
const positions=new Set();
for(let i=1;i<=5;i++){
 positions.add(els.target.style.left+els.target.style.top);
 els.target.click();els.target.click();
 assert.equal(queue.length,2);
 assert.equal(els.ball.hidden,false);
 assert.match(els["throw-hero"].className,/throwing/);
 queue.shift()();queue.shift()();
 assert.equal(els["throw-hero"].className,"character hero");
 assert.equal(els.score.textContent,i+' / 5');
 assert.equal(els.victory.hidden,i!==5);
}
assert.equal(positions.size,5);
console.log('OK 5 posições, chutes, vitória');
