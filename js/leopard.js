// Model axes: +Y up, +Z towards the viewer. The cat turns independently of the bricks.
import * as T from './vendor/three.js';

function paint(w,h,draw){
  const sheet=document.createElement('canvas');
  sheet.width=w; sheet.height=h;
  draw(sheet.getContext('2d'));
  const texture=new T.CanvasTexture(sheet);
  texture.colorSpace=T.SRGBColorSpace;
  return texture;
}
function coat(){
  // SphereGeometry faces +Z at u=.25. Draw the markings in longitude/latitude.
  return paint(2048,1024,c=>{
    const fur=c.createLinearGradient(0,0,0,1024);
    fur.addColorStop(0,'#efa13f');fur.addColorStop(.48,'#ffb74e');fur.addColorStop(1,'#fdca75');
    c.fillStyle=fur;c.fillRect(0,0,2048,1024);
    const spot=(x,y,w,h,angle=0,color='#794226')=>{
      c.beginPath(); c.fillStyle=color;c.ellipse(x,y,w,h,angle,0,Math.PI*2); c.fill();
    };
    for(let j=0;j<4;j++) for(let i=0;i<12;i++){
      const x=1010+i*94+40*(j%2);
      if(x<2010)spot(x,270+111*j+23*Math.cos(i*3+j),36-j%2*8,30+9*Math.cos(i),i*.45);
    }
    c.translate(512,0);
    c.fillStyle='#fff0ca';c.beginPath();c.moveTo(-512,1050);c.lineTo(-512,696);
    c.bezierCurveTo(-324,604,-248,542,-138,561);
    c.bezierCurveTo(-65,573,-66,514,0,513);
    c.bezierCurveTo(66,514,65,573,138,561);
    c.bezierCurveTo(248,542,324,604,512,696);
    c.lineTo(512,1050);c.fill();
    spot(0,168,41,201);
    for(const d of [-1,1]){
      c.save();c.scale(d,1);
      spot(123,175,33,178,.28);spot(253,162,35,135,.3);
      for(const p of [[197,407,20,17],[245,384,19,19],[274,479,29,22],[337,444,24,17],[379,531,38,20],[468,355,31,38],[466,487,32,27],[431,235,46,26]]){
        spot(...p,-.45);
      }
      spot(118,439,35,12,-.23,'#fff5db');
      const blush=c.createRadialGradient(208,570,0,208,570,62);
      blush.addColorStop(0,'#ff8873');blush.addColorStop(1,'#ff9e7b00');spot(208,570,64,56,0,blush);
      c.restore();
    }
  });
}
export function createCub(canvas) {
  const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
  renderer.setClearColor(0,0);
  const scene=new T.Scene(), cam=new T.OrthographicCamera(-3.808,3.808,2.8,-2.8,.1,50);
  cam.position.set(0,3.82,14);cam.lookAt(0,2.3,0);
  scene.add(new T.HemisphereLight(0xfffaf2,0xffe0cd,1.76));
  function light(col,intensity,x,y,z){
    const l=new T.DirectionalLight(col,intensity);
    l.position.set(x,y,z);scene.add(l);
  }
  light(0xfff3e4,2.05,-4,7,4);
  light(0xfffbda,2.5,4,4,-5);
  light(0xdfeeff,.52,5,1,2);
  const palette=new Map(), unit=new T.SphereGeometry(1,32,24);
  function material(color){
    if(typeof color!=='string')return color;
    if(!palette.has(color))palette.set(color,new T.MeshStandardMaterial({color,roughness:.74}));
    return palette.get(color);
  }
  function attach(parent,obj,x=0,y=0,z=0){
    parent.add(obj);obj.position.set(x,y,z);return obj;
  }
  const group=(parent,...pos)=>attach(parent,new T.Group(),...pos);
  const mesh=(parent,geo,color,...pos)=>attach(parent,new T.Mesh(geo,material(color)),...pos);
  function ball(parent,col,x,y,z,w,h=w,d=w,roll=0){
    const b=mesh(parent,unit,col,x,y,z);b.scale.set(w,h,d);b.rotation.z=roll;return b;
  }
  function cord(parent,col,points,size){
    const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
    return mesh(parent,new T.TubeGeometry(curve,18,size,9,false),col);
  }
  const gold='#efa13f',brown='#723b26',cream='#fff0d0',pink='#f39289',red='#e94732',ink='#51291f';
  const eyeGloss=new T.MeshStandardMaterial({color:0x351d18,roughness:.27});
  const glint=new T.MeshBasicMaterial({color:0xfffdf7});
  const shadowTex=paint(128,128,c=>{
    const g=c.createRadialGradient(64,64,0,64,64,64);
    g.addColorStop(0,'#482611dd');g.addColorStop(.5,'#64351890');g.addColorStop(1,'#59361500');
    c.fillStyle=g;c.fillRect(0,0,128,128);
  });
  function shade(x,y,z,w,h,opacity){
    const pad=mesh(scene,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:shadowTex,transparent:true,depthWrite:false,opacity}),x,y,z);
    pad.rotation.x=-.45;return pad;
  }
  const floor=shade(0,.04,0,5.7,1.54,.8);
  const root=group(scene),body=group(root);
  ball(body,gold,0,1,0,.93,1.05,.74);
  ball(body,cream,0,.81,.41,.67,.75,.39);
  for(const side of [-1,1]){
    ball(body,gold,side*.66,.46,.03,.46,.45,.61);
    ball(body,cream,side*.68,.24,.46,.41,.29,.46);
    for(const y of [.8,1.13])ball(body,brown,.9*side,y,0,.051,.087,.18);
  }
  // A striped, jointed tail with a dark tip.
  const tail=group(body,.44,.42,-.45);
  const stripes=paint(512,32,c=>{
    c.fillStyle=gold;c.fillRect(0,0,512,32);c.fillStyle=brown;
    for(const x of [45,159,273,387,465])c.fillRect(x,0,48,32);
  });
  cord(tail,new T.MeshStandardMaterial({map:stripes}),[[0,0,0],[.9,-.05,-.2],[1.46,.16,-.03],[1.72,.63,.12],[1.94,1.08,.23],[2.18,1.18,.27]],.193);
  ball(tail,brown,2.18,1.18,.27,.195);
  ball(body,red,0,1.59,.01,.97,.33,.83);
  ball(body,'#bd3421',0,1.4,.48,.78,.22,.41);
  ball(body,red,0,1.35,.69,.52,.34,.19);
  ball(body,red,.89,1.54,.29,.23);
  ball(body,red,1.19,1.46,.26,.43,.16,.13,-.33);
  ball(body,'#fa563c',1.19,1.71,.19,.4,.15,.11,.42);
  const arms=[];
  for(const d of [-1,1]){
    const arm=group(body,.72*d,1.29,.30);arms.push(arm);
    ball(arm,gold,0,.51,0,.267,.72,.28);
    for(const s of [-1,1]){
      ball(arm,brown,.206*s,.51,.11,.072,.102,.114);
      ball(arm,brown,.04*s,.70,.247,.09,.078,.038);
    }
    const paw=group(arm,0,1.06,0);
    ball(paw,cream,0,0,0,.36,.32,.29);
    ball(paw,pink,0,-.012,.277,.151,.112,.034);
    for(const x of [-1,0,1]){
      ball(paw,cream,x*.2,.187-Math.abs(x)*.068,0,.161,.184,.22);
      ball(paw,pink,x*.184,.228-Math.abs(x)*.055,.209,.063,.069,.029);
    }
  }
  const head=group(body,0,2.84,0);
  const face=mesh(head,new T.SphereGeometry(1,80,52),new T.MeshStandardMaterial({map:coat(),roughness:.86}));
  face.scale.set(1.53,1.21,1.13);
  const eyes=[],ears=[];
  for(const d of [-1,1]){
    const ear=group(head,d*1.07,.82,0);ears.push(ear);
    ball(ear,brown,0,0,0,.414,.54,.29);
    ball(ear,gold,0,-.04,.04,.389,.487,.286);
    ball(ear,pink,0,.026,.167,.295,.366,.195);
    const eye=group(head,.60*d,.006,1.022);eyes.push(eye);
    eye.rotation.y=.30*d;
    ball(eye,eyeGloss,0,0,0,.18,.216,.105);
    ball(eye,glint,-.051,.078,.096,.047);
    ball(eye,glint,.057,-.061,.10,.018);
    ball(head,cream,d*.184,-.242,1.035,.316,.256,.154);
    for(const h of [0,1]){
      cord(head,brown,[[d*.988,-.199-h*.085,.853],[d*1.27,-.180-h*.15,.77],[d*1.59,-.2-h*.23,.63]],.015);
    }
  }
  ball(head,'#7f3d2b',0,-.123,1.193,.132,.078,.076);
  ball(head,'#ffb595',-.035,-.097,1.26,.032,.014,.009);
  const mouth=group(head,0,-.31,1.145);
  ball(mouth,ink,0,-.09,0,.152,.16,.042);
  ball(mouth,'#ff8e83',0,-.16,.025,.111,.076,.031);
  cord(head,ink,[[0,-.148,1.199],[0,-.24,1.21]],.021);
  for(const d of [-1,1])cord(head,ink,[[0,-.24,1.21],[d*.1,-.309,1.213],[d*.208,-.307,1.194],[d*.266,-.252,1.187]],.022);
  const sprout=group(head,0,1.15,0);
  cord(sprout,'#588936',[[0,0,0],[.012,.19,0],[.04,.32,.01]],.037);
  for(const d of [-1,1]){
    const leaf=ball(sprout,d===1?'#80bd36':'#a8ce45',.234*d+.038,.435,.01,.29,.115,.115,.54*d);
    leaf.rotation.x=.26;
  }
  const bricks=[];
  for(let i=0;i<3;i++){
    const x=(i-1)*1.32,block=group(scene,x,.58,1.53+(i===1?.14:0));
    block.rotation.y=(1-i)*.13;
    const color=['#ffbf2e','#fa654d','#4fa7e1'][i];
    mesh(block,new T.RoundedBoxGeometry(1.245,1.14,1.02,4,.124),color);
    for(const s of [-1,1])mesh(block,new T.CylinderGeometry(.168,.181,.14,32),color,s*.296,.616,0);
    const label=paint(256,256,c=>{
      c.font='900 215px Arial, sans-serif';c.fillStyle='#fff8df';c.textAlign='center';
      c.lineJoin='round';c.lineWidth=6;c.strokeStyle=c.fillStyle;
      c.strokeText(String(i+1),128,205);c.fillText(String(i+1),128,205);
    });
    mesh(block,new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:label,transparent:true}),0,0,.513);
    shade(x,-.025,1.4,2.1,1,.78);bricks.push(block);
  }
  const size=()=>{
    const ratio=Math.min(window.devicePixelRatio||1,2,1240/canvas.clientWidth);
    if(canvas.clientWidth)renderer.setSize(Math.round(canvas.clientWidth*ratio),Math.round(canvas.clientHeight*ratio),false);
  };
  new ResizeObserver(size).observe(canvas);size();
  function render({time,yaw,gaze,lift,tilt,wave,blink,speak,pick,pop}){
    root.rotation.y=yaw;
    body.position.y=lift+.025*Math.sin(time*2.6);
    body.rotation.z=tilt*.36;
    floor.scale.setScalar(1-lift*.36);
    tail.rotation.z=.14*Math.sin(3*time)+wave*.19;
    tail.rotation.y=.21*Math.sin(2*time);
    head.rotation.set(-.045+gaze.y*.14+Math.sin(time*2.2)*.025,gaze.x*.35,tilt-.043+.025*Math.sin(time*2));
    for(let i=0;i<2;i++){
      eyes[i].scale.y=Math.max(.05,1-blink);
      ears[i].rotation.z=(i? -1:1)*(.58+.09*Math.sin(3*time+i)+speak*.14);
      const up=i===0 ? wave : 0;
      arms[i].rotation.order='ZXY';
      arms[i].rotation.x=1.43-1.29*up;
      arms[i].rotation.z=(i?-1:1)*(.24+up*(.81+.3*Math.sin(time*14)));
    }
    mouth.scale.y=.52+.54*speak;
    sprout.rotation.z=.095*Math.cos(time*3)-tilt*.95;
    bricks.forEach((b,i)=>b.position.y=.58+(i+1===pick?pop*.21:0));
    renderer.render(scene,cam);
  }
  return render;
}
