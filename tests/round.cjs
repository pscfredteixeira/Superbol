const assert=require('node:assert/strict');
const Round=require('../fase1.js');
const game=new Round();
for(let i=0;i<1000;i++){
  game.reset();
  for(let n=0;n<8;n++){
    assert.equal(game.hits,n);
    assert.equal(new Set(game.active).size,Math.min(2,8-n));
    assert.equal(game.won,false);
    const other=[0,1,2,3,4,5].find(s=>!game.active.includes(s));
    assert.equal(game.hit(other),false);assert.equal(game.hits,n);
    const slot=game.active[0];
    assert.ok(game.hit(slot));
    assert.equal(game.hit(slot),false);
  }
  assert.equal(game.hits,8);
  assert.ok(game.won);
  assert.equal(game.active.length,0);
}
console.log('1000 partidas completas com reinício e proteção contra acertos duplicados');
