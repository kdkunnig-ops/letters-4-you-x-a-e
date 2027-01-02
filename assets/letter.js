// Shared by index.html and the editor preview.
const el=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
// Original publication time. Older letters have no publishedAt, but their id is the publish time in milliseconds.
const stamp=l=>{const d=new Date(l.publishedAt||(/^\d{13}$/.test(l.id)?+l.id:NaN));return isNaN(d)?null:d};
const ph=(d,o)=>new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Manila",...o}).format(d);
const when=d=>ph(d,{dateStyle:"long"})+" · "+ph(d,{timeStyle:"short"})+" PHT";
const SEALS=["star","sunflower","moon"];
const sealOf=l=>SEALS.includes(l.seal)?l.seal:SEALS[[...String(l.id)].reduce((n,c)=>n+c.charCodeAt(0),0)%3];
// Old letters have body + images; new ones have ordered blocks.
const blocksOf=l=>l.blocks||[{type:"text",text:l.body||""},...(l.images||[]).map(src=>({type:"image",src}))];
// **bold**, *italic*, __underline__. Built as DOM nodes, never as HTML.
function rich(tag,text,cls){
  const e=el(tag,"",cls);
  String(text||"").split(/(\*\*[^*]+\*\*|__[^_]+__|\*[^*\n]+\*)/).forEach(s=>{
    const m=s.match(/^(\*\*|__|\*)([\s\S]+)\1$/);
    e.append(m?el({"**":"strong","__":"u","*":"em"}[m[1]],m[2]):s);
  });
  return e;
}
const safeSrc=s=>/^(images\/|blob:)/.test(s)&&!s.includes("..");
function renderBlock(b,title){
  if(b.type==="heading")return rich("h3",b.text);
  if(b.type==="quote")return rich("blockquote",b.text,"text");
  if(b.type==="divider")return el("hr");
  if(b.type==="bullets"||b.type==="numbers"){
    const u=el(b.type==="numbers"?"ol":"ul","","text");
    String(b.text||"").split("\n").filter(Boolean).forEach(t=>u.append(rich("li",t)));return u;
  }
  if(b.type==="image"){
    const f=el("figure");if(!safeSrc(b.src||""))return f;
    const i=el("img");i.loading="lazy";i.src=b.src;i.alt=b.alt||"Picture sent with "+title;f.append(i);
    if(b.caption)f.append(el("figcaption",b.caption));return f;
  }
  return rich("div",b.text,"text");
}
function renderLetter(l){
  const a=el("article","","sheet letter"),d=stamp(l),p=el("p",d?when(d):l.date,"date");
  if(l.updatedAt)p.append(el("small","Updated "+when(new Date(l.updatedAt))));
  a.append(el("h2",l.title),p,...blocksOf(l).map(b=>renderBlock(b,l.title)));
  const sign=[l.closing,l.signature].filter(Boolean).join("\n");
  if(sign)a.append(el("p",sign,"sign"));
  const s=el("img","","star");s.src="assets/star.svg";s.alt="";a.append(s);
  return a;
}
