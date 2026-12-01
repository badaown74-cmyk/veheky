/* Vỉa Hè Ký – sprite atlas helper, 4 nhân vật × 4 tư thế. */
(function(global){'use strict';
  if(global.VHKCharacters)return;
  const URL='./assets/art/characters-v1.png';
  const ROWS={owner:0,lan:1,helper:2,customer:3};
  const FRAMES={idle:0,walkA:1,walkB:2,action:3};
  let image=null,loading=null,ready=false,error=null;
  function load(){
    if(ready)return Promise.resolve(image);
    if(loading)return loading;
    loading=new Promise((resolve,reject)=>{
      const img=new Image();img.onload=()=>{image=img;ready=true;resolve(img)};
      img.onerror=()=>{error=new Error('Không tải được sprite atlas: '+URL);reject(error)};img.src=URL;
    });return loading;
  }
  function drawFrame(ctx,character,frame,x,y,w,h,opts={}){
    if(!ready||!ctx)return false;
    const row=ROWS[character],col=typeof frame==='number'?frame:FRAMES[frame];
    if(row===undefined||col===undefined||col<0||col>3)return false;
    const cw=image.naturalWidth/4,ch=image.naturalHeight/4;
    const sx=col*cw,sy=row*ch;
    ctx.save();ctx.imageSmoothingEnabled=opts.smoothing!==false;
    if(opts.flip){ctx.translate(x+w,y);ctx.scale(-1,1);ctx.drawImage(image,sx,sy,cw,ch,0,0,w,h)}
    else ctx.drawImage(image,sx,sy,cw,ch,x,y,w,h);
    ctx.restore();return true;
  }
  function animate(ctx,character,state,tick,x,y,w,h,opts={}){
    const frame=state==='walk'?((Math.floor((tick||0)/(opts.frameMs||180))%2)+1):state==='action'?'action':'idle';
    return drawFrame(ctx,character,frame,x,y,w,h,opts);
  }
  global.VHKCharacters={load,drawFrame,animate,characters:Object.keys(ROWS),frames:Object.keys(FRAMES),get ready(){return ready},get error(){return error}};
})(window);
