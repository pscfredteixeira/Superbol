/* Sprint 1: oito gosmas roxas misturadas a quatro outras cores, sem tempo limite. ES5. */
(function(root,factory){
  var Round=factory();
  if(typeof module==='object'&&module.exports){module.exports=Round;return;}
  root.SuperbolRound=Round;
  var doc=root.document;
  var score=doc.getElementById('score'),stars=doc.getElementById('stars'),voice=doc.getElementById('voice'),full=doc.getElementById('fullscreen'),round=new Round(),buttons=[],pops=[];
  var audio, muted=false, mute=doc.getElementById('mute');
  try{muted=root.sessionStorage.getItem('superbol-muted')==='1';}catch(e){}
  function syncMute(){mute.textContent=muted?'🔇':'🔊';mute.setAttribute('aria-pressed',String(muted));mute.setAttribute('aria-label',muted?'Ativar sons':'Silenciar sons');voice.disabled=muted;}
  syncMute();
  function effect(){
    if(muted)return;
    try{
      var AC=root.AudioContext||root.webkitAudioContext;
      if(!AC)return;
      if(!audio)audio=new AC();
      if(audio.state==='suspended'&&audio.resume)audio.resume();
      function tone(start,end,delay,length){
        var t=audio.currentTime+delay,o=audio.createOscillator(),g=audio.createGain();
        o.frequency.setValueAtTime(start,t);
        o.frequency.exponentialRampToValueAtTime(end,t+length);
        g.gain.setValueAtTime(.001,t);
        g.gain.linearRampToValueAtTime(.1,t+.012);
        g.gain.exponentialRampToValueAtTime(.001,t+length);
        o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+length+.01);
      }
      tone(280+round.hits*23,1100,0,.14);
      if(round.won)[523,659,784,1047].forEach(function(hz,i){tone(hz,hz,.15+i*.12,.34);});
    }catch(e){/* O jogo funciona mesmo sem áudio. */}
  }
  mute.addEventListener('click',function(){
    muted=!muted;
    syncMute();
    try{root.sessionStorage.setItem('superbol-muted',muted?'1':'0');}catch(e){}
    if(muted&&root.speechSynthesis)root.speechSynthesis.cancel();
    if(!muted)effect();
  });
  var instruction=doc.getElementById('instruction-text'),hintTimer;
  function render(){
    score.textContent=round.hits+' / '+round.goal;
    var starsText=[],colors=['verde','amarela','azul','vermelha'],decoy=round.hits;
    for(var i=0;i<round.goal;i++)starsText.push(i<round.hits?'★':'☆');
    stars.textContent=starsText.join(' ');
    for(var slot=0;slot<6;slot++){
      var purple=round.active.indexOf(slot)!==-1;
      var color=purple?'roxa':colors[(decoy++)%colors.length];
      buttons[slot].hidden=round.won;
      buttons[slot].setAttribute('data-color',color);
      buttons[slot].setAttribute('aria-label','Gosma '+color);
    }
  }
  function hit(slot,event){
    if(round.won)return;
    if(!round.hit(slot)){
      var wrong=buttons[slot];
      wrong.className='slime';void wrong.offsetWidth;wrong.className='slime wrong';
      instruction.textContent='Só as roxas! 💜';
      if(hintTimer)root.clearTimeout(hintTimer);
      hintTimer=root.setTimeout(function(){instruction.textContent='Toque apenas nas gosmas roxas!';},1000);
      return;
    }
    effect();
    if(hintTimer)root.clearTimeout(hintTimer);
    instruction.textContent=round.won?'Muito bem! ★':'Toque apenas nas gosmas roxas!';
    var p=pops[slot];p.className='pop';void p.offsetWidth;p.className='pop active';
    render();
    if(round.won)root.setTimeout(function(){root.location.replace('fase2.html?v=4.1');},650);
    else if(event&&event.detail===0)buttons[round.active[0]].focus();
  }
  for(var i=0;i<6;i++){buttons[i]=doc.getElementById('slime'+i);pops[i]=doc.getElementById('pop'+i);(function(slot){buttons[slot].addEventListener('click',function(e){hit(slot,e);});})(i);}
  voice.addEventListener('click',function(){if(!root.speechSynthesis||!root.SpeechSynthesisUtterance)return;try{root.speechSynthesis.cancel();var u=new root.SpeechSynthesisUtterance('Toque apenas nas gosmas roxas! As de outras cores podem ficar. Encontre oito gosmas roxas.');u.lang='pt-BR';u.rate=.9;var vs=root.speechSynthesis.getVoices();for(var i=0;i<vs.length;i++){if(/^pt[-_]BR/i.test(vs[i].lang)){u.voice=vs[i];break;}}root.speechSynthesis.speak(u);}catch(e){}});
  if(!root.speechSynthesis||!root.SpeechSynthesisUtterance)voice.hidden=true;
  var el=doc.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen||el.mozRequestFullScreen||el.msRequestFullscreen,exit=doc.exitFullscreen||doc.webkitExitFullscreen||doc.mozCancelFullScreen||doc.msExitFullscreen;
  if(!req)full.disabled=true;else full.addEventListener('click',function(){try{if(doc.fullscreenElement||doc.webkitFullscreenElement){if(exit)exit.call(doc);}else{var p=req.call(el);if(p&&p.catch)p.catch(function(){});}}catch(e){}});
  function city(){var canvas=doc.getElementById('city');if(!canvas||!canvas.getContext)return;var c=canvas.getContext('2d');if(!c)return;var W=960,H=540;function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}function circle(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
  var sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#72d3f8');sky.addColorStop(1,'#e5f9ff');rect(0,0,W,H,sky);circle(817,73,47,'#ffedab');for(var k=0;k<4;k++){var x=100+k*224;circle(x,75+(k%2)*30,23,'#edfaff');circle(x+38,70+(k%2)*30,30,'#edfaff');circle(x+75,82+(k%2)*30,21,'#edfaff');}
  var colors=['#8bb6e1','#c5a8df','#f2c87e','#8fd0c4','#e8acba','#8aa9df','#b7acd9','#e7b38a'];for(var j=0;j<8;j++){var bx=j*121+4,bh=120+(j%3)*28,by=340-bh;rect(bx,by,113,bh,colors[j]);rect(bx-3,by-8,119,13,'#5a87ab');for(var r=0;r<Math.floor((bh-17)/33);r++)for(var q=0;q<3;q++)rect(bx+13+q*33,by+15+r*33,20,21,'#e7f6ff');}
  rect(0,340,W,200,'#80c676');rect(0,360,W,180,'#b2d995');rect(0,414,W,126,'#647b97');rect(0,415,W,9,'#d4e4c2');for(var d=10;d<W;d+=94)rect(d,486,51,6,'#fff2bf');for(var t=0;t<7;t++){var tx=36+t*150;rect(tx-5,320,10,40,'#926843');circle(tx,306,23,'#62b66f');circle(tx-13,317,16,'#70c47b');circle(tx+13,317,16,'#70c47b');}}
  city();render();
})(typeof window!=='undefined'?window:this,function(){
  function Round(rng){this.rng=rng||Math.random;this.goal=8;this.reset();}
  Round.prototype.reset=function(){this.hits=0;this.won=false;this.active=[];this.fill(-1);};
  Round.prototype.fill=function(excluded){var count=Math.min(2,this.goal-this.hits);while(this.active.length<count){var free=[];for(var i=0;i<6;i++)if(i!==excluded&&this.active.indexOf(i)===-1)free.push(i);if(!free.length)break;this.active.push(free[Math.floor(this.rng()*free.length)]);}};
  Round.prototype.hit=function(slot){var i=this.active.indexOf(slot);if(this.won||i<0)return false;this.active.splice(i,1);this.hits++;this.won=this.hits===this.goal;if(!this.won)this.fill(slot);return true;};
  return Round;
});
