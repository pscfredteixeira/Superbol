(function(root){
  'use strict';
  var doc=root.document;
  function get(id){return doc.getElementById(id);}
  var voice=get('voice'),full=get('fullscreen'),shield=get('shield'),shot=get('shot'),
      score=get('score'),stars=get('stars'),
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
  voice.addEventListener('click',function(){if(!root.speechSynthesis||!root.SpeechSynthesisUtterance)return;try{root.speechSynthesis.cancel();var u=new root.SpeechSynthesisUtterance('Toque no Superbol para rebater as cinco gosmas com seu escudo!');u.lang='pt-BR';u.rate=.9;var vs=root.speechSynthesis.getVoices();for(var i=0;i<vs.length;i++){if(/^pt[-_]BR/i.test(vs[i].lang)){u.voice=vs[i];break;}}root.speechSynthesis.speak(u);}catch(e){}});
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
  var field=get('field'),heroArt=get('hero-art'),defenseArt=get('defense-art'),villainArt=get('villain-art'),instruction=get('instruction-text'),flightTimer;
  function point(image,x,y,fallback){
    if(!image||!image.getBoundingClientRect||!field.getBoundingClientRect)return fallback;
    var f=field.getBoundingClientRect(),r=image.getBoundingClientRect();
    if(!f.width||!f.height||!r.width||!r.height)return fallback;
    return {x:100*(r.left+r.width*x-f.left)/f.width,y:100*(r.top+r.height*y-f.top)/f.height};
  }
  function setPos(el,pos){el.style.left=pos.x+'%';el.style.top=pos.y+'%';}
  function enemy(){return point(villainArt,.45,.40,{x:82,y:46});}
  function hero(){return point(returning?defenseArt:heroArt,returning ? .79 : .31,.55,{x:30,y:58});}
  function launch(){
    returning=false;
    shield.disabled=false;
    shield.className='character hero shield-hero';
    shot.className='shot';
    setPos(shot,enemy());
    void shot.offsetWidth;
    shot.className='shot flying';
    setPos(shot,hero());
  }
  function defend(){
    if(returning||round.hits>=5)return;
    returning=true;
    shield.disabled=true;
    shield.className='character hero shield-hero defending';
    round.hits++;
    draw();
    effect();
    // Resolve the impact at the raised shield, even if the child taps early.
    var impact=hero();
    shot.className='shot';
    setPos(shot,impact);
    void shot.offsetWidth;
    shot.className='shot reflected';
    setPos(shot,enemy());
    setPos(flash,impact);
    flash.className='burst';
    instruction.textContent=round.hits===5?'Superdefesa! ★':'Boa! Toque no Superbol!';
    root.setTimeout(function(){
      flash.className='';
      if(round.hits===5){
        root.location.replace('fase3.html?v=4.2');
      }else{
        instruction.textContent='Toque no Superbol para defender!';
        launch();
      }
    },950);
  }
  shield.addEventListener('click',defend);
  city();draw();launch();
  // Once the graphics load, align the attack with the shield in its current layout.
  function realign(){if(!returning&&round.hits<5){if(heroArt.complete&&villainArt.complete)launch();}}
  if(heroArt.addEventListener)heroArt.addEventListener('load',realign);
  if(defenseArt.addEventListener)defenseArt.addEventListener('load',realign);
  if(villainArt.addEventListener)villainArt.addEventListener('load',realign);
  if(root.addEventListener)root.addEventListener('resize',realign);
})(window);
