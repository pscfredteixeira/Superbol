(function(root){
  'use strict';
  var doc=root.document;
  function get(id){return doc.getElementById(id);}
  var voice=get('voice'),full=get('fullscreen'),target=get('target'),ball=get('ball'),
      score=get('score'),stars=get('stars'),victory=get('victory'),party=get('party'),
      flash=get('flash'),round={hits:0},returning=false;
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
      if(round.hits===5)[523,659,784,1047].forEach(function(hz,i){tone(hz,hz,.15+i*.12,.34);});
    }catch(e){/* O jogo funciona mesmo sem áudio. */}
  }
  mute.addEventListener('click',function(){
    muted=!muted;
    syncMute();
    try{root.sessionStorage.setItem('superbol-muted',muted?'1':'0');}catch(e){}
    if(muted&&root.speechSynthesis)root.speechSynthesis.cancel();
    if(!muted)effect();
  });
  voice.addEventListener('click',function(){if(!root.speechSynthesis||!root.SpeechSynthesisUtterance)return;try{root.speechSynthesis.cancel();var u=new root.SpeechSynthesisUtterance('Toque no Geleca para lançar a superbola! Acerte cinco vezes para salvar a cidade.');u.lang='pt-BR';u.rate=.9;var vs=root.speechSynthesis.getVoices();for(var i=0;i<vs.length;i++){if(/^pt[-_]BR/i.test(vs[i].lang)){u.voice=vs[i];break;}}root.speechSynthesis.speak(u);}catch(e){}});
  if(!root.speechSynthesis||!root.SpeechSynthesisUtterance)voice.hidden=true;
  var el=doc.documentElement,req=el.requestFullscreen||el.webkitRequestFullscreen||el.mozRequestFullScreen||el.msRequestFullscreen,exit=doc.exitFullscreen||doc.webkitExitFullscreen||doc.mozCancelFullScreen||doc.msExitFullscreen;
  if(!req)full.disabled=true;else full.addEventListener('click',function(){try{if(doc.fullscreenElement||doc.webkitFullscreenElement){if(exit)exit.call(doc);}else{var p=req.call(el);if(p&&p.catch)p.catch(function(){});}}catch(e){}});
  function city(){var canvas=doc.getElementById('city');if(!canvas||!canvas.getContext)return;var c=canvas.getContext('2d');if(!c)return;var W=960,H=540;function rect(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h);}function circle(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill();}
  var sky=c.createLinearGradient(0,0,0,H);sky.addColorStop(0,'#72d3f8');sky.addColorStop(1,'#e5f9ff');rect(0,0,W,H,sky);circle(817,73,47,'#ffedab');for(var k=0;k<4;k++){var x=100+k*224;circle(x,75+(k%2)*30,23,'#edfaff');circle(x+38,70+(k%2)*30,30,'#edfaff');circle(x+75,82+(k%2)*30,21,'#edfaff');}
  var colors=['#8bb6e1','#c5a8df','#f2c87e','#8fd0c4','#e8acba','#8aa9df','#b7acd9','#e7b38a'];for(var j=0;j<8;j++){var bx=j*121+4,bh=120+(j%3)*28,by=340-bh;rect(bx,by,113,bh,colors[j]);rect(bx-3,by-8,119,13,'#5a87ab');for(var r=0;r<Math.floor((bh-17)/33);r++)for(var q=0;q<3;q++)rect(bx+13+q*33,by+15+r*33,20,21,'#e7f6ff');}
  rect(0,340,W,200,'#80c676');rect(0,360,W,180,'#b2d995');rect(0,414,W,126,'#647b97');rect(0,415,W,9,'#d4e4c2');for(var d=10;d<W;d+=94)rect(d,486,51,6,'#fff2bf');for(var t=0;t<7;t++){var tx=36+t*150;rect(tx-5,320,10,40,'#926843');circle(tx,306,23,'#62b66f');circle(tx-13,317,16,'#70c47b');circle(tx+13,317,16,'#70c47b');}}

  function draw(){
    score.textContent=round.hits+' / 5';
    stars.textContent='★★★★★☆☆☆☆☆'.slice(5-round.hits,10-round.hits);
  }

  var hero=get('throw-hero'),throwArt=get('throw-art'),field=get('field');
  var spots=[[76,48],[43,25],[66,75],[81,24],[52,54]];
  function place(){
    var spot=spots[round.hits];
    target.style.left=spot[0]+'%';
    target.style.top=spot[1]+'%';
    returning=false;
    target.disabled=false;
  }
  function celebrate(){
    for(var i=0;i<36;i++){
      var piece=doc.createElement('i');
      piece.style.left=(i*37%100)+'%';
      piece.style.backgroundColor=['#ffda43','#53ffde','#ff518a','#fff'][i%4];
      piece.style.animationDelay=(i%11)*.13+'s';
      party.appendChild(piece);
    }
    victory.hidden=false;
    victory.querySelector('a').focus();
  }
  target.addEventListener('click',function(){
    if(returning||round.hits>=5)return;
    returning=true;
    target.disabled=true;
    var spot=spots[round.hits];
    ball.hidden=false;
    ball.className='';
    hero.className='character hero throwing';
    var origin={x:22,y:66};
    if(throwArt.getBoundingClientRect&&field.getBoundingClientRect){
      var f=field.getBoundingClientRect(),r=throwArt.getBoundingClientRect();
      if(f.width&&f.height&&r.width&&r.height){
        origin.x=100*(r.left+.92*r.width-f.left)/f.width;
        origin.y=100*(r.top+.36*r.height-f.top)/f.height;
      }
    }
    ball.style.left=origin.x+'%';
    ball.style.top=origin.y+'%';
    void ball.offsetWidth;
    ball.className='kick';
    ball.style.left=spot[0]+'%';
    ball.style.top=spot[1]+'%';
    round.hits++;
    effect();
    root.setTimeout(function(){
      ball.hidden=true;
      flash.style.left=spot[0]+'%';
      flash.style.top=spot[1]+'%';
      flash.className='burst';
      target.style.opacity='.35';
      draw();
    },430);
    root.setTimeout(function(){
      flash.className='';
      hero.className='character hero';
      if(round.hits===5){celebrate();return;}
      target.style.opacity='1';
      place();
    },800);
  });
  city();draw();place();
})(window);
