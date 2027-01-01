// Shared by index.html and the editor preview.
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
// Original publication time. Older letters have no publishedAt, but their id is the publish time in milliseconds.
const stamp=l=>{const d=new Date(l.publishedAt||(/^\d{13}$/.test(l.id)?+l.id:NaN));return isNaN(d)?null:d};
const ph=(d,o)=>new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Manila",...o}).format(d);
const when=d=>ph(d,{dateStyle:"long"})+" · "+ph(d,{timeStyle:"short"})+" PHT";
function renderLetter(l){
  const a=el("article","","sheet letter"),d=stamp(l),p=el("p",d?when(d):l.date,"date");
  if(l.updatedAt)p.append(el("small","Updated "+when(new Date(l.updatedAt))));
  a.append(el("h2",l.title),p,el("div",l.body,"text"));
  (l.images||[]).forEach((src,n)=>{const i=el("img");i.src=src;i.alt=`Picture ${n+1} sent with ${l.title}`;a.append(i)});
  const sign=[l.closing,l.signature].filter(Boolean).join("\n");
  if(sign)a.append(el("p",sign,"sign"));
  const s=el("img","","star");s.src="assets/star.svg";s.alt="";a.append(s);
  return a;
}
