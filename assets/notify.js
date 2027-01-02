// Tells the reader about the newest letter not yet opened on this device.
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const worker="serviceWorker" in navigator?navigator.serviceWorker.register("sw.js").catch(()=>null):Promise.resolve(null);
// Notifications cannot reliably show SVG, so draw the seal as a PNG.
const sealPng=seal=>new Promise(done=>{
  const c=document.createElement("canvas"),x=c.getContext("2d"),i=new Image();c.width=c.height=192;
  x.fillStyle="#6f4e18";x.beginPath();x.arc(96,96,94,0,7);x.fill();
  i.onload=()=>{x.drawImage(i,40,40,112,112);done(c.toDataURL())};i.onerror=()=>done(c.toDataURL());
  i.src=`assets/${seal}.svg`;
});
async function push(l){
  if(!("Notification" in window)||Notification.permission!=="granted"||store.get("notified")===l.id)return;
  store.set("notified",l.id);
  const title="A new letter for you",options={body:l.title,icon:await sealPng(sealOf(l)),tag:l.id,data:new URL("#"+l.id,location.href.split("#")[0]).href};
  try{const reg=await worker;reg?await reg.showNotification(title,options):new Notification(title,options)}catch(e){console.warn(e)}
}
function announce(letters){
  const box=document.getElementById("alert"),l=letters[0];box.textContent="";
  if(!l)return;
  if(!store.get("opened:"+l.id)&&location.hash!=="#"+l.id){
    const a=el("a","","sheet notice"),img=el("img"),text=el("span","New letter: ");
    img.src=`assets/${sealOf(l)}.svg`;img.alt=sealOf(l)+" seal";text.append(el("strong",l.title));
    a.href="#"+l.id;a.append(img,text);box.append(a);push(l);
  }
  if("Notification" in window&&Notification.permission==="default"){
    const b=el("button","Notify me of new letters");
    b.onclick=async()=>{await Notification.requestPermission();announce(letters)};box.append(b);
  }
}
