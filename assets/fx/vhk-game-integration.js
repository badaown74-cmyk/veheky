/* Vỉa Hè Ký – nối bộ Art/Audio/FX v1 vào vòng đời game chính. */
(function(){'use strict';
  if(window.__VHK_ART_FX_READY)return;window.__VHK_ART_FX_READY=true;
  const app=document.getElementById('app'),gameCanvas=document.getElementById('cv');
  if(!app||!gameCanvas||!window.VHKFX||!window.VHKAudio)return;
  const style=document.createElement('style');style.textContent='#vhkFxOverlay{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:5}';document.head.appendChild(style);
  const canvas=document.createElement('canvas');canvas.id='vhkFxOverlay';canvas.setAttribute('aria-hidden','true');app.insertBefore(canvas,document.getElementById('hud')||null);
  const fx=VHKFX.create(canvas),audio=VHKAudio.create();fx.start();
  const street=new Audio('./assets/audio/ambience-street.wav');street.loop=true;street.volume=.16;street.preload='none';
  const kitchen=new Audio('./assets/audio/ambience-kitchen.wav');kitchen.loop=true;kitchen.volume=.10;kitchen.preload='none';
  const clips={click:'sfx-click.wav',coin:'sfx-coin.wav',bell:'sfx-bell.wav',sizzle:'sfx-sizzle.wav',rain:'sfx-rain.wav'};
  const cache={};let unlocked=false,lastWeather='',lastKitchen=false,lastAmbient=0;
  function playFile(name){if(!unlocked)return;const src=clips[name];if(!src)return;let a=cache[name];if(!a){a=new Audio('./assets/audio/'+src);a.preload='auto';a.volume=name==='rain'?.22:.34;cache[name]=a}try{a.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{})}catch(_){}}
  function unlock(){if(unlocked)return;unlocked=true;audio.unlock();const p=street.play();if(p&&p.catch)p.catch(()=>{});}
  function sync(){
    if(!window.G)return;
    const w=String(G.weather||'sun').toLowerCase();const mapped=w.includes('rain')||w.includes('mưa')?'rain':w.includes('storm')||w.includes('bão')||w.includes('giông')?'storm':w.includes('wind')||w.includes('gió')?'wind':w.includes('cloud')||w.includes('mây')?'cloud':'sun';
    if(mapped!==lastWeather){fx.setWeather(mapped);if(mapped==='rain'||mapped==='storm')playFile('rain');lastWeather=mapped}
    const nearShop=Array.isArray(G.stalls)&&G.stalls.some(s=>{const p=window.SPID&&SPID[s.spot];return p&&Math.hypot((G.p?.x||0)-(p.x*16+8),(G.p?.y||0)-(p.y*16+8))<210});
    if(unlocked&&nearShop!==lastKitchen){const a=nearShop?kitchen:street,b=nearShop?street:kitchen;b.pause();b.currentTime=0;const p=a.play();if(p&&p.catch)p.catch(()=>{});lastKitchen=nearShop}
    const now=performance.now();if(now-lastAmbient>1800){lastAmbient=now;if(nearShop&&Math.random()<.18)playFile('sizzle')}
    if(mapped==='rain'&&Math.random()<.004)playFile('rain');
  }
  document.addEventListener('pointerdown',unlock,{once:true,passive:true});
  document.addEventListener('keydown',unlock,{once:true});
  document.addEventListener('click',e=>{const b=e.target.closest('button,.mb,[role="button"]');if(!b)return;playFile(b.id==='btnA'?'bell':'click')},true);
  document.addEventListener('visibilitychange',()=>{if(document.hidden){street.pause();kitchen.pause();fx.stop()}else{fx.start();if(unlocked)sync()}});
  window.addEventListener('pagehide',()=>{street.pause();kitchen.pause();fx.stop()});
  window.addEventListener('resize',()=>fx.resize());
  /* Thêm hơi nước/ánh thưởng theo tương tác mà không sửa trạng thái lưu game. */
  document.addEventListener('click',e=>{const b=e.target.closest('#btnA,#prompt,.mb');if(!b)return;const r=canvas.getBoundingClientRect();fx.steam(r.width*.52,r.height*.72,5)},false);
  const timer=setInterval(sync,900);
  window.addEventListener('pagehide',()=>clearInterval(timer),{once:true});
  window.VHKArtAudioFX={fx,audio,play:playFile,destroy(){clearInterval(timer);street.pause();kitchen.pause();fx.destroy();audio.destroy();canvas.remove();style.remove();delete window.VHKArtAudioFX}};
})();
