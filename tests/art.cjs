const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync('fase1.html','utf8'),css=fs.readFileSync('fase1.css','utf8');
const colors=['roxa','verde','amarela','azul','vermelha'];
const buttons=[...html.matchAll(/<button class="slime"[^>]*>(.*?)<\/button>/gs)];
assert.equal(buttons.length,6);
for(const color of colors){
 const art=fs.readFileSync('assets/gosmas/'+color+'.png');
 assert.equal(art.readUInt32BE(16),240);
 assert.equal(art.readUInt32BE(20),220);
 for(const [,button] of buttons)assert(button.includes('data-art="'+color+'" src="assets/gosmas/'+color+'.png"'));
 assert(css.includes('.slime[data-color="'+color+'"] .slime-art[data-art="'+color+'"]'));
}
assert(!html.includes('class="blob"'));assert(!css.includes('animation:wobble'));
assert(fs.readFileSync('fase2.html','utf8').includes('class="shot-art"'));
console.log('OK seis alvos, cinco cores em cada posição, dimensões intrínsecas idênticas e sem wobble');
