// Opening animation. Any failure simply shows the letter without it.
let three;
const loadThree=()=>three||(three=new Promise((ok,no)=>{const s=document.createElement("script");s.src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";s.onload=ok;s.onerror=()=>{three=null;no()};document.head.append(s);setTimeout(no,3000)}));
async function openEnvelope(seal){
  if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;
  await loadThree();
  const T=THREE,r=new T.WebGLRenderer({antialias:true,alpha:true}),scene=new T.Scene(),cam=new T.PerspectiveCamera(40,innerWidth/innerHeight,.1,50),g=new T.Group(),made=[];
  r.setPixelRatio(Math.min(devicePixelRatio,2));r.setSize(innerWidth,innerHeight);r.domElement.className="stage";
  cam.position.z=Math.max(7,5.5/cam.aspect);
  const paper=new T.TextureLoader().load("assets/parchment-texture.webp");made.push(paper);
  const mesh=(geo,color,z,map=paper)=>{const m=new T.MeshStandardMaterial({color,map,side:T.DoubleSide,transparent:true}),o=new T.Mesh(geo,m);o.position.z=z;made.push(geo,m);g.add(o);return o};
  const tri=(a,b,c)=>{const s=new T.Shape();s.moveTo(...a);s.lineTo(...b);s.lineTo(...c);return new T.ShapeGeometry(s)};
  mesh(new T.PlaneGeometry(4,2.6),0xd9c593,0);
  const letter=mesh(new T.PlaneGeometry(3.6,2.3),0xfff8e6,.02);
  mesh(tri([-2,1.3],[-2,-1.3],[0,-.1]),0xead6a4,.05);mesh(tri([2,1.3],[2,-1.3],[0,-.1]),0xead6a4,.05);
  mesh(tri([-2,-1.3],[2,-1.3],[0,.15]),0xf4e4b8,.07);
  const flap=mesh(tri([-2,0],[2,0],[0,-1.55]),0xf8eac2,.1);flap.position.y=1.3;
  const c=document.createElement("canvas");c.width=c.height=256;const x=c.getContext("2d");
  x.fillStyle="#7d5a1e";x.beginPath();x.arc(128,128,124,0,7);x.fill();x.strokeStyle="#f2d27a";x.lineWidth=8;x.beginPath();x.arc(128,128,104,0,7);x.stroke();
  const tex=new T.CanvasTexture(c),icon=new Image();made.push(tex);
  icon.onload=()=>{x.drawImage(icon,56,56,144,144);tex.needsUpdate=true};icon.src=`assets/${seal}.svg`;
  const wax=mesh(new T.CircleGeometry(.42,40),0xffffff,.16,tex);wax.position.y=-.15;
  const light=new T.DirectionalLight(0xfff2d0,.45);light.position.set(-2,3,4);
  scene.add(g,light,new T.AmbientLight(0xffffff,.65));document.body.append(r.domElement);
  const part=(t,a,b)=>{const k=Math.min(1,Math.max(0,(t-a)/(b-a)));return k*k*(3-2*k)};
  try{await new Promise(done=>{let start;const frame=now=>{
    start??=now;const t=(now-start)/1100;
    g.position.y=part(t,0,.25)*.2-.4;g.rotation.x=-.12*(1-part(t,.6,1));
    wax.material.opacity=1-part(t,.2,.4);wax.scale.setScalar(1+part(t,.2,.4)*.4);
    flap.rotation.x=-Math.PI*part(t,.35,.7);if(t>.52)flap.position.z=.01;
    letter.position.y=part(t,.6,1)*1.5;
    r.render(scene,cam);t<1&&!document.hidden?requestAnimationFrame(frame):done();
  };requestAnimationFrame(frame)})}
  finally{made.forEach(m=>m.dispose());r.dispose();r.forceContextLoss();r.domElement.remove()}
}
