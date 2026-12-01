/* Vỉa Hè Ký – lightweight Canvas FX + WebAudio helper. No external dependencies. */
(function(global){'use strict';
  function createVHKFX(canvas, options={}){
    if(!canvas || !canvas.getContext) throw new Error('VHKFX cần một canvas hợp lệ');
    const ctx=canvas.getContext('2d'); let weather='sun', particles=[], raf=0, last=0, running=false;
    const rand=(a,b)=>a+Math.random()*(b-a);
    function resize(){const r=canvas.getBoundingClientRect(),d=Math.min(2,global.devicePixelRatio||1);canvas.width=Math.max(1,Math.round(r.width*d));canvas.height=Math.max(1,Math.round(r.height*d));ctx.setTransform(d,0,0,d,0,0)}
    function emit(kind,x,y,count=12){for(let i=0;i<count;i++)particles.push({kind,x,y,vx:rand(-.7,.7),vy:kind==='steam'?rand(-1.4,-.35):rand(-1.8,-.3),life:rand(35,85),max:85,size:rand(2,6),rot:rand(0,6.28)})}
    function frame(ts){if(!running)return;const dt=Math.min(2,(ts-last)/16.67||1);last=ts;const w=canvas.clientWidth,h=canvas.clientHeight;ctx.clearRect(0,0,w,h);
      if(weather==='rain'||weather==='storm'){for(let i=0;i<(weather==='storm'?22:12);i++)emit('rain',rand(0,w),rand(-20,h*.35),1)}
      if(weather==='wind'||weather==='sun'){if(Math.random()<.18)emit('leaf',rand(0,w),-4,1)}
      for(let i=particles.length-1;i>=0;i--){const p=particles[i];p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt;p.rot+=.025*dt;
        const a=Math.max(0,p.life/p.max);ctx.globalAlpha=a;
        if(p.kind==='steam'){ctx.fillStyle='#fff4dc';ctx.beginPath();ctx.arc(p.x,p.y,p.size*(1+(1-a)),0,Math.PI*2);ctx.fill()}
        else if(p.kind==='rain'){ctx.strokeStyle='#c8e8ff';ctx.lineWidth=1.4;ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(p.x-3,p.y+10);ctx.stroke()}
        else if(p.kind==='leaf'){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillStyle='#82a94b';ctx.beginPath();ctx.ellipse(0,0,3,6,0,0,Math.PI*2);ctx.fill();ctx.restore()}
        else if(p.kind==='spark'){ctx.fillStyle='#ffd45c';ctx.fillRect(p.x,p.y,p.size,p.size)}
        if(p.life<=0||p.y>h+20)particles.splice(i,1)
      }ctx.globalAlpha=1;raf=requestAnimationFrame(frame)
    }
    function start(){if(running)return;running=true;resize();last=performance.now();raf=requestAnimationFrame(frame)}
    function stop(){running=false;cancelAnimationFrame(raf)}
    function setWeather(value){weather=['sun','rain','storm','wind','cloud'].includes(value)?value:'sun'}
    function steam(x,y,n=8){emit('steam',x,y,n)}
    function reward(x,y,n=14){emit('spark',x,y,n)}
    global.addEventListener('resize',resize);
    return {start,stop,resize,setWeather,steam,reward,destroy(){stop();global.removeEventListener('resize',resize);particles=[];ctx.clearRect(0,0,canvas.width,canvas.height)}}
  }
  function createVHKAudio(){let ac=null,master=null,enabled=true;function unlock(){if(!ac){const A=global.AudioContext||global.webkitAudioContext;if(!A)return null;ac=new A();master=ac.createGain();master.gain.value=.42;master.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac}
    function tone(freq,dur,type='sine',vol=.045,slide=0){const a=unlock();if(!a||!enabled)return;const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(freq,a.currentTime);if(slide)o.frequency.linearRampToValueAtTime(freq+slide,a.currentTime+dur);g.gain.setValueAtTime(vol,a.currentTime);g.gain.exponentialRampToValueAtTime(.0001,a.currentTime+dur);o.connect(g);g.connect(master);o.start();o.stop(a.currentTime+dur+.02)}
    const cues={click(){tone(680,.055,'square',.025)},coin(){tone(990,.08,'triangle',.04,300);setTimeout(()=>tone(1480,.13,'triangle',.035),75)},bell(){tone(880,.42,'sine',.04,160);setTimeout(()=>tone(1320,.5,'sine',.025,-80),100)},success(){[523,659,784].forEach((f,i)=>setTimeout(()=>tone(f,.14,'triangle',.04),i*95))},error(){tone(180,.2,'sawtooth',.035,-40)}};
    return {unlock,setEnabled(v){enabled=!!v},play(name){if(cues[name])cues[name]()},destroy(){if(ac)ac.close();ac=null;master=null}}
  }
  global.VHKFX={create:createVHKFX};global.VHKAudio={create:createVHKAudio};
})(window);
