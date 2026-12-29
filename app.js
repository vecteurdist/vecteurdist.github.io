/* VECTEURDIST — application mobile (PWA) */
(function(){
"use strict";
const CFG = Object.assign({
  checkoutApi: "",                 // URL du service de paiement SumUp (Cloudflare Worker). Vide = paiement au retrait.
  whatsapp: "262693040085",
  phone: "06 93 04 00 85",
  email: "contact@vecteurdist.com",
  store: "https://vecteurdist.sumupstore.com",
  address: "115 avenue du Président Jacques Chirac, 97640 Sada, Mayotte",
  director: "Youssouf SAID",            // À VÉRIFIER : nom du Président
  mediator: "à compléter (nom et site du médiateur choisi)"   // À COMPLÉTER après adhésion à un médiateur
}, window.VD_CONFIG || {});

const CAT_ICON = {"Outillage":"🔨","Téléphonie":"📱","High-Tech":"🔊","Peinture":"🪣","Quincaillerie":"🔩","Matériaux":"🧱","Plomberie & sanitaire":"🚿","Électricité & climatisation":"💡"};
// Icônes au trait pour les rayons et les services (les emoji restent en secours pour les photos manquantes)
const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICO = {
  "Outillage":'<path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 0 0 5.4-5.4l-2.5 2.5-2.4-.6-.6-2.4z"/>',
  "Téléphonie":'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  "High-Tech":'<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="14" r="4"/><circle cx="12" cy="6.5" r="1"/>',
  "Électricité & climatisation":'<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
  "Plomberie & sanitaire":'<path d="M12 2.5s-6 6.8-6 11.5a6 6 0 0 0 12 0c0-4.7-6-11.5-6-11.5z"/>',
  "Quincaillerie":'<path d="M12 2l8.7 5v10L12 22l-8.7-5V7z"/><circle cx="12" cy="12" r="3"/>',
  "Matériaux":'<rect x="3" y="4" width="18" height="16" rx="1"/><path d="M3 9.3h18M3 14.7h18M9 4v5.3M15 9.3v5.4M9 14.7V20"/>',
  "Peinture":'<rect x="3" y="3" width="15" height="6" rx="1"/><path d="M18 6h3v5l-9 2v3"/><rect x="10" y="16" width="4" height="6" rx="1"/>',
  share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.6 13.5l6.8 4M15.4 6.5l-6.8 4"/>',
  wa:'<path d="M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.3z"/><path d="M9 8.5c0 3.6 2.9 6.5 6.5 6.5l1-1.6-2-1-1 .8a4.5 4.5 0 0 1-2.2-2.2l.8-1-1-2z"/>',
  fb:'<path d="M15 3h-2.5A3.5 3.5 0 0 0 9 6.5V10H6.5v3.5H9V21h3.5v-7.5H15l.5-3.5h-3V7a1 1 0 0 1 1-1H15z"/>',
  msg:'<path d="M12 3C7 3 3 6.7 3 11.3c0 2.6 1.3 4.9 3.3 6.4V21l3-1.7c.9.3 1.8.4 2.7.4 5 0 9-3.7 9-8.4S17 3 12 3z"/><path d="M7.5 13.5l3-3.2 2.2 2 3.8-2.8-3 3.3-2.2-2z"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  link:'<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  box:'<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
  cart:'<path d="M3 4h2l2.5 11h11L21 7H6.5"/><circle cx="9" cy="19" r="1.5"/><circle cx="17" cy="19" r="1.5"/>',
  pin:'<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/>',
  lock:'<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
  chat:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12z"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  calc:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 7h8M8 11h2M14 11h2M8 15h2M14 15h2"/>',
  phone:'<path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 5a2 2 0 0 1 2-2z"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  heart:'<path d="M12 20.5s-7.8-4.7-9.4-9.6C1.5 7.5 3.7 4.5 7 4.5c2 0 3.6 1.1 5 2.9 1.4-1.8 3-2.9 5-2.9 3.3 0 5.5 3 4.4 6.4-1.6 4.9-9.4 9.6-9.4 9.6z"/>'
};
const ico = k => svg(ICO[k]||ICO.box);
const KIT_IDS = ["clips-pour-croisillons-autonivelants-carrelage-joint-1-5-mm-sachet","clips-pour-croisillons-autonivelants-carrelage-joint-2-mm-sachet-de-100","pince-de-serrage-pour-croisillons-autonivelants","cales-de-carrelage-biseautees-rouges-sachet"];
const HOURS = [["Lundi","8h–12h · 14h–17h"],["Mardi","8h–12h · 14h–17h"],["Mercredi","8h–12h · 14h–17h"],["Jeudi","8h–12h · 14h–17h"],["Vendredi","14h–17h"],["Samedi","8h–12h · 14h–17h"],["Dimanche","8h–12h"]];
// Heure du magasin (Mayotte = UTC+3 toute l'année), quel que soit le réglage du téléphone : lire avec getUTC*
const storeNow = () => new Date(Date.now()+3*3600e3);
const dayIdx = d => (d.getUTCDay()+6)%7;
// Fermetures exceptionnelles (AAAA-MM-JJ) : annoncées dans les horaires pendant les 6 jours qui précèdent
const CLOSED = ["2027-01-01"];
const isClosedDay = d => CLOSED.includes(d.toISOString().slice(0,10));
function dayHours(i){
  const now = storeNow(), d = new Date(+now+((i-dayIdx(now)+7)%7)*864e5);
  return isClosedDay(d) ? "Fermé le "+d.toLocaleDateString("fr-FR",{day:"numeric",month:"long",timeZone:"UTC"}).replace(/^1 /,"1er ") : HOURS[i][1];
}
function isOpen(d){
  if(isClosedDay(d)) return false;
  const min = d.getUTCHours()*60+d.getUTCMinutes(), m = (h,x)=>h*60+(+x||0);
  return [...HOURS[dayIdx(d)][1].matchAll(/(\d+)h(\d*)–(\d+)h(\d*)/g)].some(r=>min>=m(+r[1],r[2]) && min<m(+r[3],r[4]));
}
const openTxt = () => "Aujourd'hui : "+(isOpen(storeNow())?"ouvert":"fermé");
function hoursHtml(){
  const idx = dayIdx(storeNow());
  const marks = Array.from({length:12},(_,i)=>`<line x1="50" y1="8" x2="50" y2="${i%3?12:15}" transform="rotate(${i*30} 50 50)"/>`).join("");
  return `<div class="hrow"><dl class="kv">${HOURS.map((h,i)=>`<dt${i===idx?' class="today"':''}>${h[0]}</dt><dd${i===idx?' class="today"':''}>${dayHours(i)}</dd>`).join("")}</dl>
    <svg class="clock" viewBox="0 0 100 100" role="img" aria-label="Horloge à l'heure de Mayotte"><circle class="cf" cx="50" cy="50" r="46"/><g class="cm">${marks}</g>
      <line class="ch" x1="50" y1="54" x2="50" y2="29"/><line class="cn" x1="50" y1="56" x2="50" y2="18"/><line class="cs" x1="50" y1="60" x2="50" y2="15"/><circle class="cc" cx="50" cy="50" r="3.2"/></svg></div>`;
}
function tickClock(){
  const d = storeNow(), s = d.getUTCSeconds(), m = d.getUTCMinutes()+s/60, h = d.getUTCHours()%12+m/60;
  document.querySelectorAll(".clock").forEach(c=>[[".ch",h*30],[".cn",m*6],[".cs",s*6]].forEach(([k,a])=>c.querySelector(k).setAttribute("transform",`rotate(${a} 50 50)`)));
  const p = $(".today-pill"); if(p && p.textContent!==openTxt()) p.textContent = openTxt();
}
setInterval(tickClock, 1000);

const $ = (s, el=document) => el.querySelector(s);
const eur = n => (Number(n)||0).toLocaleString("fr-FR",{style:"currency",currency:"EUR"});
// Articles vendus au poids (champ "unit" du catalogue, ex. "kg") : prix affiché « / kg », quantité = nombre de kg
const per = p => p.unit ? ` / ${esc(p.unit)}` : "";
// Prix par lot (champ "pack" du catalogue, ex. {"n":10,"price":25}) : chaque lot complet au prix du lot, le reste à l'unité
const hasPack = p => !!(p.pack && p.pack.n >= 2 && p.pack.price > 0);
const packTxt = p => hasPack(p) ? `${eur(p.pack.price)} les ${Number(p.pack.n)}` : "";
const linePrice = (p, q) => hasPack(p)
  ? (Math.floor(q/p.pack.n)*Math.round(p.pack.price*100) + (q%p.pack.n)*Math.round(p.price*100))/100
  : p.price*q;
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
/* @pur-debut : fonctions sans DOM, testées par test-fonctions.mjs (hors du site) */
// Recherche sans accents ni casse, pluriel simple (s/x final) ; chaque mot tapé doit commencer un mot du nom ou du rayon
const norm = s => String(s).normalize("NFD").replace(/[̀-ͯ]/g,"").toLowerCase();
const stem = w => w.length>3 ? w.replace(/[sx]$/,"") : w;
const words = s => norm(s).split(/[^a-z0-9]+/).filter(Boolean).map(stem);
const matchQ = (p, q) => { const qw = words(q); if(!qw.length) return true; const hw = words(p.name+" "+p.cat); return qw.every(w=>hw.some(h=>h.startsWith(w))); };
// Nom échappé, avec en gras le début de mot qui correspond à chaque mot tapé
function hilite(name, q){
  const ch = [...String(name)], low = ch.map(c=>norm(c)[0]||c).join(""), on = ch.map(()=>false);
  words(q).forEach(w=>{ const m = new RegExp("(^|[^a-z0-9])"+w).exec(low); if(m) for(let i=m.index+m[1].length; i<m.index+m[1].length+w.length; i++) on[i]=true; });
  let out = "", b = false;
  ch.forEach((c,i)=>{ if(on[i]!==b){ out += b?"</b>":"<b>"; b = on[i]; } out += esc(c); });
  return out + (b?"</b>":"");
}
// Béton / mortier : kg de ciment par m³ (de béton, ou de sable pour le mortier), sable et gravier en m³ par m³
const BETON = {dalle:{nom:"dalle / terrasse", kg:350, sable:.4, gravier:.8}, fondation:{nom:"fondation", kg:300, sable:.4, gravier:.8}, mortier:{nom:"mortier de maçonnerie", kg:300, sable:1, gravier:0}};
function betonCalc(vol, type, sac){
  const t = BETON[type]||BETON.dalle, v = Math.max(0, Number(vol)||0), kg = t.kg*v;
  return {kg, sacs: v>0 ? Math.ceil(kg*1.05/sac - 1e-9) : 0, sable: Math.round(t.sable*v*100)/100, gravier: Math.round(t.gravier*v*100)/100};
}
// Peinture : litres arrondis au litre supérieur, puis le moins de pots possible (à égalité, le moins de litres en trop)
const POTS = [15,10,5,2.5];
function potsFor(L){
  if(!(L>0)) return [];
  let best = null;
  for(let a=0; a<=Math.ceil(L/15); a++) for(let b=0; b<=2; b++) for(let c=0; c<=2; c++) for(let d=0; d<=2; d++){
    const v = 15*a+10*b+5*c+2.5*d, n = a+b+c+d;
    if(v>=L && (!best || n<best.n || (n===best.n && v<best.v))) best = {n, v, k:[a,b,c,d]};
  }
  return POTS.map((l,i)=>({litres:l, n:best.k[i]})).filter(x=>x.n);
}
function peintureCalc(m2, couches, rend){
  const litres = m2>0 && couches>0 && rend>0 ? Math.ceil(m2*couches/rend - 1e-9) : 0;
  return {litres, pots: potsFor(litres)};
}
/* @pur-fin */
let CATALOG = [], byId = {}, state = {cat:"Tous", q:"", sort:"pert", calc:"carrelage"};
const PLAY = "https://play.google.com/store/apps/details?id=com.vecteurdist.app";
const BADGE = `<img src="google-play.png" alt="Disponible sur Google Play" width="646" height="250" style="display:block;width:190px;height:auto;margin-top:2px">`;
const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);
const isApp = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
// Pas d'invitation Chrome : elle installerait un raccourci en double de l'appli Google Play
window.addEventListener("beforeinstallprompt", e=>e.preventDefault());

/* ---------- panier (stocké sur le téléphone) ---------- */
const store = {
  get(){ try { return JSON.parse(localStorage.getItem("vd_cart")||"{}"); } catch(e){ return {}; } },
  set(c){ try { localStorage.setItem("vd_cart", JSON.stringify(c)); } catch(e){} memCart = c; }
};
let memCart = store.get();
const cart = () => memCart;
function addToCart(id, n=1){ const c={...cart()}; c[id]=(c[id]||0)+n; if(c[id]<=0) delete c[id]; store.set(c); badge(); }
// Seuls les articles encore en stock comptent : un article épuisé depuis l'ajout au panier ne peut plus être payé
function cartLines(){ return Object.entries(cart()).filter(([id])=>byId[id] && byId[id].stock && !byId[id].demande).map(([id,q])=>({p:byId[id],q})); }
function cartTotal(){ return cartLines().reduce((s,l)=>s+linePrice(l.p,l.q),0); }
function cartCount(){ return cartLines().reduce((s,l)=>s+l.q,0); }
function badge(){ const n=cartCount(); $("#cartN").textContent=n; $("#cartN").hidden = n===0; }

function toast(msg){ const t=$("#toast"); t.textContent=msg; t.classList.add("on"); clearTimeout(t._t); t._t=setTimeout(()=>t.classList.remove("on"),1800); }

function thumb(p, cls=""){
  return p.img ? `<img src="${esc(p.img)}" alt="${esc(p.name)}" loading="lazy" class="${cls}" data-ico="${CAT_ICON[p.cat]||"📦"}">`
               : `<span class="ico">${CAT_ICON[p.cat]||"📦"}</span>`;
}
// Nouveautés : les 8 premiers articles en stock de catalog.json (les nouveaux y sont ajoutés en tête)
const isNew = p => CATALOG.filter(x=>x.stock).slice(0,8).includes(p);
function card(p){
  const stk = p.demande ? `<span class="stk dem">Sur demande</span>` : p.stock ? `<span class="stk">En stock</span>` : `<span class="stk off">Épuisé</span>`;
  return `<article class="p${p.stock||p.demande?"":" is-off"}">
    ${favHeart(p)}<button class="ph" data-open="${esc(p.id)}" aria-label="Voir ${esc(p.name)}${isNew(p)?", nouveauté":""}">${isNew(p)?`<span class="new" aria-hidden="true">Nouveau</span>`:""}${thumb(p)}</button>
    <div class="bd"><span class="ct">${esc(p.cat)}</span><div class="nm">${esc(p.name)}</div>
      <div class="pr"><span class="price">${eur(p.price)}${p.unit?`<small>${per(p)}</small>`:""}</span>${hasPack(p)?`<span class="pack">${packTxt(p)}</span>`:""}</div>
      ${stk}
      ${p.demande ? `<button class="add alt" data-open="${esc(p.id)}" aria-label="Réserver ${esc(p.name)}">${ico("cal")}<span>Réserver</span></button>` : p.stock ? `<button class="add" data-add="${esc(p.id)}" aria-label="Ajouter ${esc(p.name)} au panier">${ico("cart")}<span>Ajouter</span></button>` : `<span class="add off" aria-hidden="true">Indisponible</span>`}</div></article>`;
}
const telHref = () => "tel:+262"+CFG.phone.replace(/\D/g,"").slice(1);
// trajet direct vers le point GPS du magasin (repère validé par Youssouf le 18/12/2026)
const mapsHref = () => "https://www.google.com/maps/dir/?api=1&destination=-12.8466348,45.1012549";

/* ---------- écrans ---------- */
const VIEWS = {
  accueil(){
    const kit = KIT_IDS.map(id=>byId[id]).filter(Boolean);
    const brouette = CATALOG.find(p=>p.id.startsWith("brouette"));
    const PRIO=["clips-pour-croisillons-autonivelants-carrelage-joint-2-mm-sachet-de-100","pince-de-serrage-pour-croisillons-autonivelants","jeu-de-9-cles-torx-longues-t10-a-t50-jin-shi","marteau-de-coffreur-1","cales-de-carrelage-biseautees-rouges-sachet","enceinte-bluetooth-jbl-go-4-etanche"];
    const withImg = CATALOG.filter(p=>p.stock&&p.img);
    let sel = PRIO.map(id=>byId[id]).filter(p=>p&&p.stock&&p.img); sel = sel.concat(withImg.filter(p=>!sel.includes(p))).slice(0,8);
    const hero = ["brouette","enceinte-bluetooth-jbl","marteau-de-coffreur"].map(k=>withImg.find(p=>p.id.startsWith(k))).filter(Boolean);
    const counts = CATALOG.reduce((m,p)=>(m[p.cat]=(m[p.cat]||0)+1,m),{});
    const kitImg = kit.find(p=>p.img);
    const loc = CATALOG.find(p=>p.demande);
    const inStock = CATALOG.filter(p=>p.stock).length;
    return `<section class="hero">
        <div class="txt"><span class="eyebrow">Quincaillerie &amp; high-tech · Sada</span>
          <h1>Tout pour vos chantiers, <em>prêt à retirer</em> à Sada.</h1>
          <p>Commandez en ligne, payez par carte ou au retrait, et récupérez vos articles gratuitement au magasin.</p>
          <div class="cta"><a class="btn dark" href="#catalogue" data-rayon="Tous">Voir le catalogue</a><a class="btn light" href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener">${ico("chat")}Commander sur WhatsApp</a></div>
          <ul class="trust"><li><b>${inStock}</b> articles en stock</li><li>Retrait <b>gratuit</b></li><li>Paiement <b>sécurisé</b></li></ul></div>
        ${tvSpots().length?`<div class="tvwrap"><div class="tv" id="tv" aria-roledescription="publicité"></div><div class="tvfoot"></div></div>`:hero.length===3?`<div class="pics">${hero.map(p=>`<button data-open="${esc(p.id)}" aria-label="Voir ${esc(p.name)}">${thumb(p)}</button>`).join("")}</div>`:""}
      </section>
      ${isApp()?"":`<section class="sec"><a ${isIos()?'href="#installer"':`href="${PLAY}" target="_blank" rel="noopener"`} class="svc appban"><span class="ic">${ico("Téléphonie")}</span><span><b>${isIos()?"Installez l'appli VECTEURDIST":"L'appli VECTEURDIST est désormais sur le Play Store"}</b><small>${isIos()?"Gratuite : le magasin sur votre écran d'accueil en 10 secondes.":"Gratuite, pour téléphone Android."}</small>${isIos()?"":BADGE}</span></a></section>`}
      <section class="sec"><div class="sec-h"><h2>Nos rayons</h2><a href="#catalogue" data-rayon="Tous">Tout le catalogue</a></div>
        <div class="cats">${Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([c,n])=>`<a class="cat" href="#catalogue" data-rayon="${esc(c)}"><span class="ic">${ico(c)}</span><b>${esc(c)}</b><small>${n} article${n>1?"s":""}</small></a>`).join("")}</div></section>
      <section class="sec"><div class="sec-h"><h2>Offres du moment</h2></div>
        <div class="offers">
          ${kit.length?`<a class="offer kit" href="#kit"><div><span class="tag">Kit carrelage</span><h3>Un carrelage parfaitement plat</h3><p>Clips 1,5 et 2 mm, pince de serrage, cales : tout le système autonivelant, calculé pour votre pièce.</p><span class="btn">Composer mon kit</span></div>${kitImg?thumb(kitImg):""}</a>`:""}
          ${brouette?`<button class="offer promo-y" data-open="${esc(brouette.id)}"><div><span class="tag dark">Spécial chantier</span><h3>${esc(brouette.name.split(",")[0])}</h3><div class="price-big">${eur(brouette.price)}</div><p>79,90 € l'unité dès 3 achetées : offre valable uniquement au magasin, non appliquée au paiement en ligne.</p></div>${thumb(brouette)}</button>`:""}
        </div></section>
      <section class="sec"><div class="sec-h"><h2>Les incontournables</h2><a href="#catalogue" data-rayon="Tous">Voir tout</a></div>
        <div class="grid">${sel.map(card).join("")}</div></section>
      <section class="sec"><div class="sec-h"><h2>Nos services</h2></div>
        <div class="svcs">
          ${loc?`<button class="svc" data-open="${esc(loc.id)}"><span class="ic">${ico("cal")}</span><span><b>Location de matériel</b><small>Malaxeur, vibreur à béton… à la journée.</small></span></button>`:""}
          <a class="svc" href="#calcul"><span class="ic">${ico("calc")}</span><span><b>Calcul de quantités</b><small>Carrelage, béton et mortier, peinture.</small></span></a>
          <a class="svc" href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener"><span class="ic">${ico("chat")}</span><span><b>Conseil d'un vendeur</b><small>Une question ? Écrivez-nous sur WhatsApp.</small></span></a>
        </div></section>
      <section class="sec reas">
        <div class="re"><span class="ic">${ico("pin")}</span><div><b>Retrait gratuit à Sada</b><small>Nous vous appelons dès que la commande est prête.</small></div></div>
        <div class="re"><span class="ic">${ico("lock")}</span><div><b>Paiement sécurisé</b><small>Carte bancaire via SumUp, ou au retrait. QR code de retrait par e-mail.</small></div></div>
        <div class="re"><span class="ic">${ico("phone")}</span><div><b>Conseil au ${esc(CFG.phone)}</b><small>Par téléphone, WhatsApp ou au comptoir.</small></div></div>
      </section>
      <section class="sec store">
        <div class="map"><div><span class="eyebrow">Le magasin</span><h3>VECTEURDIST Sada</h3><p>${esc(CFG.address)}</p></div>
          <div class="cta"><a class="btn dark" href="${mapsHref()}" target="_blank" rel="noopener">${ico("pin")}Itinéraire</a><a class="btn light" href="${telHref()}">${ico("phone")}Appeler</a></div></div>
        <div class="card hbox"><div class="hhead"><h2>Horaires</h2><span class="today-pill">${openTxt()}</span></div>
          ${hoursHtml()}</div>
      </section>
      <footer class="foot">
        <div class="f-brand"><span class="logo"><i>V</i>VECTEURDIST</span><p>Matériaux, outillage et high-tech à Sada (Mayotte).</p><p>VECTEURDIST SAS · RCS Mamoudzou 944 040 351</p></div>
        <div><b>Magasin</b><p>${esc(CFG.address)}</p><p>${HOURS.map(h=>`${h[0].slice(0,3)}. ${h[1]}`).join("<br>")}</p></div>
        <div><b>Contact</b><p><a href="${telHref()}">${esc(CFG.phone)}</a><br><a href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a><br><a href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a></p></div>
        <div><b>Paiement et retrait</b><p>Carte bancaire en ligne (SumUp), ou espèces et carte au retrait. Retrait gratuit au magasin.</p><p><a href="#installer">Installer l'appli</a><br><a href="#infos">Mentions légales, CGV et confidentialité</a></p></div>
      </footer>`;
  },
  kit(){
    const kit = KIT_IDS.map(id=>byId[id]).filter(Boolean);
    return `<h2>Kit carrelage autonivelant</h2><p class="muted">Pour un carrelage sans décalage entre les carreaux. Calculez vos quantités dans l'onglet <a href="#calcul">Calcul</a>.</p>
      <div class="grid">${kit.map(card).join("")}</div>
      <p><button class="btn block" data-addall="1">Ajouter tout le kit au panier</button></p>`;
  },
  catalogue(){
    const cats = ["Tous", ...Object.entries(CATALOG.reduce((m,p)=>(m[p.cat]=(m[p.cat]||0)+1,m),{})).sort((a,b)=>b[1]-a[1]).map(x=>x[0])];
    const q = state.q.trim();
    // Nouveautés = ordre de catalog.json (celui du filtre) ; Pertinence = en stock d'abord, puis avec photo
    const SORTS = {pert:["Pertinence",(a,b)=>(b.stock-a.stock)||(!!b.img-!!a.img)], asc:["Prix croissant",(a,b)=>a.price-b.price], desc:["Prix décroissant",(a,b)=>b.price-a.price], new:["Nouveautés",null]};
    const list = CATALOG.filter(p=>(state.cat==="Tous"||p.cat===state.cat) && matchQ(p,q));
    if(SORTS[state.sort] && SORTS[state.sort][1]) list.sort(SORTS[state.sort][1]);
    return `<h2>Catalogue${q?` <span class="muted" style="font-size:15px;font-weight:600">· « ${esc(state.q.trim())} » (${list.length})</span>`:""}</h2>
      <div class="ctools"><div class="chips" role="toolbar">${cats.map(c=>`<button class="chip" data-cat="${esc(c)}" aria-pressed="${c===state.cat}">${CAT_ICON[c]?CAT_ICON[c]+" ":""}${esc(c)}</button>`).join("")}</div>
      <label class="sortl">Trier par<select id="sortSel">${Object.entries(SORTS).map(([k,[l]])=>`<option value="${k}"${k===state.sort?" selected":""}>${l}</option>`).join("")}</select></label></div>
      <div class="grid" id="results">${list.length?list.map(card).join(""):`<div class="empty">Aucun produit trouvé.</div>`}</div>`;
  },
  panier(){
    const lines = cartLines();
    if(!lines.length) return `<h2>Mon panier</h2><div class="empty card"><span class="eic">${ico("cart")}</span>Votre panier est vide.<br><br><a class="btn" href="#catalogue">Voir le catalogue</a></div>` + ordersHtml();
    const online = !!CFG.checkoutApi;
    return `<h2>Mon panier</h2><div class="list">${lines.map(({p,q})=>`
      <div class="line"><span class="lt">${thumb(p)}</span><div class="t">${esc(p.name)}<div class="muted">${eur(p.price)}${per(p)}${hasPack(p)?` · ${packTxt(p)}<br><b>${eur(linePrice(p,q))}</b>`:""}</div></div>
        <div class="qty"><button data-dec="${esc(p.id)}" aria-label="Moins">−</button><span>${q}${p.unit?" "+esc(p.unit):""}</span><button data-inc="${esc(p.id)}" aria-label="Plus">+</button></div></div>`).join("")}</div>
      <div class="total"><span>Total <small class="muted">· retrait gratuit</small></span><b>${eur(cartTotal())}</b></div>
      <form class="form card" id="checkout" novalidate><h3 class="fh">Vos coordonnées</h3>
        <label>Nom et prénom<input id="cName" name="name" autocomplete="name" required></label>
        <label>Téléphone<input id="cPhone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="06 39 …"></label>
        <label>E-mail <span class="muted">(confirmation de commande et de paiement)</span><input id="cMail" name="email" type="email" inputmode="email" autocomplete="email" placeholder="vous@exemple.fr"></label>
        <label>Paiement
          <select id="cPay" name="pay">
            ${online?`<option value="card">Carte bancaire maintenant (paiement sécurisé SumUp)</option>`:""}
            <option value="pickup">Au retrait en magasin (espèces ou carte)</option>
          </select></label>
        <div class="note">📍 Retrait au magasin de Sada. Nous vous appelons dès que la commande est prête.</div>
        <label style="display:flex;gap:10px;align-items:flex-start;font-weight:500"><input type="checkbox" id="cCgv" required style="width:auto;margin-top:3px"> <span>J'accepte les <a href="#infos">conditions générales de vente</a> et la <a href="#infos">politique de confidentialité</a>.</span></label>
        <button class="btn block" type="submit">Commander avec obligation de paiement</button>
      </form>` + ordersHtml();
  },
  liste(){
    const items = listeItems();
    if(!items.length) return `<h2>Ma liste de courses</h2><div class="empty card"><span class="eic">${ico("heart")}</span>Votre liste est vide.<br>Ajoutez des articles avec le bouton « Ajouter à ma liste » de leur fiche.<br><br><a class="btn" href="#catalogue">Voir le catalogue</a></div>`;
    const dispo = items.filter(p=>p.stock && !p.demande).length;
    const msg = "Bonjour VECTEURDIST, voici ma liste de courses :\n" + items.map(p=>`• ${p.name} — ${eur(p.price)}${p.unit?" / "+p.unit:""}`).join("\n");
    return `<h2>Ma liste de courses <span class="muted" style="font-size:15px;font-weight:600">(${items.length})</span></h2><p class="muted">Gardée sur ce téléphone, sans compte.</p>
      <div class="list">${items.map(p=>`<div class="line"><button class="lt" data-open="${esc(p.id)}" aria-label="Voir ${esc(p.name)}">${thumb(p)}</button>
        <div class="t">${esc(p.name)}<div class="muted">${eur(p.price)}${per(p)} · ${p.demande?"Sur demande":p.stock?"En stock":"Épuisé"}</div></div>
        <button class="btn ghost rm" data-favrm="${esc(p.id)}" aria-label="Retirer ${esc(p.name)} de ma liste">Retirer</button></div>`).join("")}</div>
      <div class="actions lacts"><button class="btn" data-favall="1"${dispo?"":" disabled"}>${ico("cart")}Tout mettre au panier (${dispo})</button>
        <a class="btn dark" href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${ico("chat")}Envoyer ma liste au magasin</a></div>
      <h3 class="shr-h">Partager ma liste</h3>${shareBlock("Ma liste VECTEURDIST", "Ma liste de courses chez VECTEURDIST à Sada :\n" + items.map(p=>`• ${p.name} – ${eur(p.price)}${p.unit?" / "+p.unit:""}`).join("\n"), siteUrl(""), "Partager ma liste")}
      ${dispo<items.length?`<p class="muted" style="font-size:13px">Les articles épuisés ou sur demande ne sont pas mis au panier.</p>`:""}`;
  },
  calcul(){
    const t = state.calc, tab = (k,l)=>`<button class="chip" data-calc="${k}" aria-pressed="${t===k}" aria-controls="cp-${k}">${l}</button>`;
    const devis = `<p class="note">Valeurs indicatives, demandez conseil au magasin.</p>`;
    return `<div class="chips" role="toolbar" aria-label="Choisir un calculateur">${tab("carrelage","Carrelage")}${tab("beton","Béton / mortier")}${tab("peinture","Peinture")}</div>
      <section id="cp-beton"${t==="beton"?"":" hidden"}><span class="eyebrow">Outil gratuit</span><h2 class="h-t">Calculateur béton et mortier</h2><p class="muted">Nombre de sacs de ciment, avec le sable et le gravier à prévoir.</p>
      <form class="form card" id="bForm">
        <label>Type d'ouvrage<select id="bT"><option value="dalle">Dalle, terrasse (≈ 350 kg de ciment par m³)</option><option value="fondation">Fondation (≈ 300 kg de ciment par m³)</option><option value="mortier">Mortier de maçonnerie (≈ 300 kg par m³ de sable)</option></select></label>
        <div class="f3"><label>Longueur (m)<input id="bL" type="number" min="0" step="0.1" value="4" inputmode="decimal"></label><label>Largeur (m)<input id="bW" type="number" min="0" step="0.1" value="3" inputmode="decimal"></label><label>Épaisseur (cm)<input id="bE" type="number" min="0" step="1" value="10" inputmode="decimal"></label></div>
        <label><span>Ou volume direct (m³) <span class="muted">· remplace les dimensions</span></span><input id="bV" type="number" min="0" step="0.05" inputmode="decimal" placeholder="ex. 1,5"></label>
        <label>Taille du sac de ciment<select id="bS"><option value="25" selected>Sac de 25 kg</option><option value="35">Sac de 35 kg</option></select></label>
      </form>
      <div class="res" id="bRes" aria-live="polite"></div>${devis}<div id="bAct" class="cacts"></div></section>
      <section id="cp-peinture"${t==="peinture"?"":" hidden"}><span class="eyebrow">Outil gratuit</span><h2 class="h-t">Calculateur peinture</h2><p class="muted">Litres de peinture et pots à prévoir pour vos murs.</p>
      <form class="form card" id="pForm">
        <div class="f3"><label>Longueur des murs (m)<input id="pL" type="number" min="0" step="0.1" value="14" inputmode="decimal"></label><label>Hauteur (m)<input id="pH" type="number" min="0" step="0.05" value="2.5" inputmode="decimal"></label><label>Ouvertures (m²)<input id="pO" type="number" min="0" step="0.5" value="4" inputmode="decimal"></label></div>
        <p class="muted" style="margin:-4px 0 0;font-size:12.5px">Longueur des murs : tour de la pièce. Ouvertures à déduire : porte ≈ 2 m², fenêtre ≈ 1,5 m².</p>
        <label><span>Ou surface directe (m²) <span class="muted">· remplace les murs</span></span><input id="pS" type="number" min="0" step="0.5" inputmode="decimal" placeholder="ex. 40"></label>
        <div class="f3 f2"><label>Nombre de couches<select id="pC"><option value="1">1 couche</option><option value="2" selected>2 couches</option><option value="3">3 couches</option></select></label><label>Rendement (m² par litre)<input id="pR" type="number" min="1" step="0.5" value="10" inputmode="decimal"></label></div>
      </form>
      <div class="res" id="pRes" aria-live="polite"></div><p class="note" id="pPots"></p>${devis}<div id="pAct" class="cacts"></div></section>
      <section id="cp-carrelage"${t==="carrelage"?"":" hidden"}>${VIEWS.carrelage()}</section>`;
  },
  carrelage(){
    return `<span class="eyebrow">Outil gratuit</span><h2 class="h-t">Calculateur carrelage</h2><p class="muted">Estimez le nombre de carreaux et de croisillons autonivelants pour votre pièce.</p>
      <form class="form card" id="calc">
        <label>Surface à carreler (m²)<input id="kS" type="number" min="1" step="0.5" value="20" inputmode="decimal"></label>
        <label>Format des carreaux
          <select id="kF"><option value="30x30">30 × 30 cm</option><option value="45x45">45 × 45 cm</option><option value="60x60" selected>60 × 60 cm</option><option value="60x120">60 × 120 cm</option><option value="80x80">80 × 80 cm</option></select></label>
        <label>Joint<select id="kJ"><option value="1.5">1,5 mm</option><option value="2" selected>2 mm</option></select></label>
      </form>
      <div class="res" id="kRes"></div>
      <p class="note">Estimation : environ un clip tous les 30 cm sur les bords des carreaux, avec 10 % de carreaux en plus pour les coupes. Les cales sont réutilisables : un sachet suffit pour avancer pièce par pièce.</p>
      <button class="btn block" id="kAdd">Ajouter les clips et la pince au panier</button>`;
  },
  magasin(){
    return `<h2>Le magasin</h2>
      <div class="card"><dl class="kv">
        <dt>Adresse</dt><dd>${esc(CFG.address)}</dd>
        <dt>Téléphone</dt><dd><a href="tel:+262${CFG.phone.replace(/\D/g,'').slice(1)}">${esc(CFG.phone)}</a></dd>
        <dt>E-mail</dt><dd style="word-break:break-all"><a href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a></dd></dl>
        <div class="actions">
          <a class="btn" href="https://wa.me/${CFG.whatsapp}" target="_blank" rel="noopener">WhatsApp</a>
          <a class="btn dark" href="${mapsHref()}" target="_blank" rel="noopener">Itinéraire</a>
        </div></div>
      <h2>Horaires</h2><div class="card">${hoursHtml()}</div>
      <p class="muted" style="font-size:12.5px;margin-top:16px">VECTEURDIST SAS · RCS Mamoudzou 944 040 351 · <a href="#infos">Mentions légales, CGV et confidentialité</a></p>`;
  },
  installer(){
    const ios = isIos();
    const installed = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
    const android = `<div class="card step${!ios?" mine":""}"><h3>🤖 Android</h3><p>L'appli VECTEURDIST est désormais téléchargeable sur le Play Store.</p><a href="${PLAY}" target="_blank" rel="noopener">${BADGE}</a><p class="muted" style="font-size:11.5px">Google Play et le logo Google Play sont des marques de Google LLC.</p></div>`;
    const iphone = `<div class="card step${ios?" mine":""}"><h3>🍎 iPhone (Safari)</h3><ol>
        <li>Ouvrez cette page dans <b>Safari</b>.</li>
        <li>Touchez le bouton <b>Partager</b> <span aria-hidden="true">⬆️</span> en bas de l'écran.</li>
        <li>Choisissez <b>« Sur l'écran d'accueil »</b>, puis <b>Ajouter</b>.</li></ol></div>`;
    return `<h2>Installer l'appli VECTEURDIST</h2>
      ${installed?`<div class="card verdict ok"><div class="big">✅ Appli installée</div><p class="muted">Vous utilisez déjà l'appli VECTEURDIST. Bonnes commandes !</p></div>`:`
      <p class="muted">Gratuite : le magasin toujours à portée de main sur votre téléphone.</p>
      <div class="steps">${ios?iphone+android:android+iphone}</div>`}
      <div class="reas" style="margin-top:16px">
        <div class="re"><span class="ic">⚡</span><div><b>Commande rapide</b><small>Le catalogue et vos prix toujours à portée de main.</small></div></div>
        <div class="re"><span class="ic">🧾</span><div><b>QR code de retrait</b><small>Retrouvez vos commandes payées dans le panier.</small></div></div>
      </div>
      <p style="margin-top:16px"><a class="btn block" href="#catalogue" data-rayon="Tous">Voir le catalogue</a></p>`;
  },
  vendeur(){
    return `<h2>Espace vendeur · retrait</h2>
      <p class="muted">Scannez le QR code du client. Le paiement est vérifié en direct auprès de SumUp.</p>
      <div class="card scan">
        <video id="vVideo" playsinline muted hidden></video>
        <button class="btn block" id="vStart">📷 Activer la caméra</button>
        <form class="form" id="vManual" style="margin-top:12px"><label>Ou saisir la référence<input id="vRef" placeholder="VD-XXXXXXXX-XXXX" autocapitalize="characters" autocomplete="off"></label>
        <button class="btn dark block" type="submit">Vérifier</button></form>
      </div>
      <div id="vResult"></div>
      <p class="muted" style="font-size:12.5px;margin-top:14px">Les retraits marqués sont enregistrés sur le serveur (code vendeur demandé une fois).</p>`;
  },
  infos(){
    return `<h2>Informations légales</h2>
      <div class="card legal">
      <h3>Mentions légales</h3>
      <p><b>Éditeur :</b> VECTEURDIST SAS, société par actions simplifiée à associé unique au capital de 100 €, immatriculée au RCS de Mamoudzou sous le n° 944 040 351. Siège : ${esc(CFG.address)}. Téléphone : ${esc(CFG.phone)}. E-mail : ${esc(CFG.email)}.</p>
      <p><b>Directeur de la publication :</b> ${esc(CFG.director)}, Président de VECTEURDIST SAS.</p>
      <p><b>Hébergement :</b> application hébergée par GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis (github.com) ; service de paiement hébergé par Cloudflare Inc., 101 Townsend St, San Francisco, CA 94107, États-Unis (cloudflare.com).</p>
      <p><b>Paiement :</b> les paiements par carte sont traités par SumUp. VECTEURDIST n'a jamais accès à vos numéros de carte.</p>

      <h3>Conditions générales de vente</h3>
      <p><b>1. Champ d'application.</b> Les présentes conditions s'appliquent aux commandes passées à distance via l'application VECTEURDIST (paiement par carte en ligne, ou commande transmise par WhatsApp et payée au retrait), avec retrait au magasin de Sada.</p>
      <p><b>2. Prix.</b> Les prix sont indiqués en euros, toutes taxes locales comprises (dont l'octroi de mer le cas échéant). TVA non applicable, article 294 du Code général des impôts (Mayotte). Le prix appliqué est celui affiché au moment de la commande. Les offres signalées « au magasin » ne s'appliquent pas aux commandes en ligne.</p>
      <p><b>3. Commande et paiement.</b> En cliquant sur « Commander avec obligation de paiement », vous passez une commande ferme. Le paiement par carte est réalisé sur la page sécurisée de SumUp ; la commande est confirmée dès que SumUp confirme le paiement. Pour le paiement au retrait, la commande est confirmée par notre appel. Si un article se révèle indisponible, nous vous proposons un remplacement ou le remboursement intégral sous 14 jours.</p>
      <p><b>4. Retrait.</b> Les articles sont à retirer gratuitement au magasin aux horaires d'ouverture, après notre appel de confirmation, sur présentation de la référence de commande. Aucune livraison n'est assurée pour le moment.</p>
      <p><b>5. Droit de rétractation.</b> Vous disposez de 14 jours à compter du retrait des articles pour exercer votre droit de rétractation, sans avoir à motiver votre décision (articles L.221-18 et suivants du Code de la consommation). Il suffit de nous adresser une déclaration claire (par e-mail à ${esc(CFG.email)}, par courrier ou au magasin), par exemple avec le modèle ci-dessous. Vous rapportez les articles au magasin dans les 14 jours suivant votre décision ; les frais de retour sont à votre charge. Nous vous remboursons la totalité des sommes versées dans les 14 jours suivant votre décision, par le même moyen de paiement ; nous pouvons différer le remboursement jusqu'à la récupération des articles. Votre responsabilité n'est engagée qu'en cas de dépréciation des articles résultant de manipulations autres que celles nécessaires pour en établir la nature, les caractéristiques et le bon fonctionnement.</p>
      <p><b>Exceptions (article L.221-28) :</b> le droit de rétractation ne s'applique pas notamment aux biens confectionnés selon vos spécifications ou nettement personnalisés (ex. peinture teintée à la demande, découpe sur mesure), aux biens descellés après la livraison qui ne peuvent être renvoyés pour des raisons d'hygiène ou de protection de la santé, et aux enregistrements ou logiciels descellés.</p>
      <p><b>Modèle de formulaire de rétractation :</b> « À l'attention de VECTEURDIST SAS, ${esc(CFG.address)}, ${esc(CFG.email)} : je vous notifie par la présente ma rétractation du contrat portant sur la vente du bien ci-dessous : [article], commandé le [date] / retiré le [date], référence [VD-…]. Nom du consommateur : … Adresse : … Date et signature (si envoi papier). »</p>
      <p><b>6. Garantie légale de conformité.</b> Le consommateur dispose d'un délai de deux ans à compter de la délivrance du bien pour obtenir la mise en œuvre de la garantie légale de conformité en cas d'apparition d'un défaut de conformité. Durant ce délai, il n'est tenu d'établir que l'existence du défaut et non la date de son apparition. La garantie légale de conformité donne au consommateur droit à la réparation ou au remplacement du bien dans un délai de trente jours suivant sa demande, sans frais et sans inconvénient majeur pour lui. Il peut obtenir une réduction du prix en conservant le bien ou mettre fin au contrat en se faisant rembourser intégralement contre restitution du bien si le vendeur refuse la réparation ou le remplacement, si la réparation ou le remplacement intervient après trente jours, ou si un nouveau défaut apparaît. La garantie légale de conformité s'applique sans préjudice de la garantie des vices cachés (articles 1641 à 1649 du Code civil). Le vendeur qui fait obstacle de mauvaise foi à la garantie légale de conformité encourt une amende civile d'un montant maximal de 300 000 € (articles L.217-1 à L.217-32 et L.241-5 du Code de la consommation).</p>
      <p><b>7. Réclamations et médiation.</b> Contactez-nous d'abord au ${esc(CFG.phone)} ou à ${esc(CFG.email)}. En cas de litige non résolu, vous pouvez recourir gratuitement au médiateur de la consommation : ${esc(CFG.mediator)}. Droit applicable : droit français.</p>

      <h3>Politique de confidentialité</h3>
      <p><b>Responsable :</b> VECTEURDIST SAS (coordonnées ci-dessus).</p>
      <p><b>Données et finalité :</b> nom, numéro de téléphone, adresse e-mail et contenu de la commande, uniquement pour traiter votre commande, vous envoyer sa confirmation et vous prévenir quand elle est prête. Base légale : l'exécution du contrat de vente.</p>
      <p><b>Destinataires :</b> VECTEURDIST ; SumUp pour les paiements par carte ; WhatsApp (Meta) si vous choisissez d'envoyer votre commande par WhatsApp ; nos hébergeurs techniques (GitHub, Cloudflare). Certains de ces prestataires peuvent traiter des données hors de l'Union européenne, avec les garanties prévues par le RGPD (Data Privacy Framework ou clauses contractuelles types). Le panier est conservé seulement sur votre téléphone. Aucune donnée n'est vendue ni utilisée à des fins publicitaires.</p>
      <p><b>Durée de conservation :</b> 3 ans après votre dernière commande pour la relation client ; 10 ans pour les pièces comptables (obligation légale).</p>
      <p><b>Vos droits :</b> accès, rectification, effacement, limitation et opposition, en écrivant à ${esc(CFG.email)}. Vous pouvez introduire une réclamation auprès de la CNIL (cnil.fr).</p>
      <p class="muted" style="font-size:12.5px">Dernière mise à jour : 27 octobre 2026.</p>
      </div>`;
  }
};

/* ---------- pub télé de l'accueil : un spot de 15 s par article ----------
   Structure d'un spot télé : accroche (0–2,5 s) → produit en vedette (2,5–7 s) → points forts (7–10,5 s)
   → prix en plein écran (10,5–13 s) → écran de fin avec logo et adresse (13–15 s). */
const TV_SPOTS = [
  {id:"poste-a-souder-arc-300", cut:"tv-souder.webp", hook:["Besoin de","souder ?"], cat:"Soudure", name:"Poste à souder ARC-300", pts:["Affichage numérique","Réglage de l'intensité","Poignée de transport"]},
  {id:"malaxeur-electrique-1400-w-boerte", cut:"tv-malaxeur.webp", hook:["Du mortier","à faire ?"], cat:"Mortier · enduit · colle", name:"Malaxeur 1400 W", pts:["1400 W · 220 V","2 vitesses","Fouet Ø 120 mm"]},
  {id:"projecteur-led-200-w-fybl", cut:"tv-projecteur.webp", hook:["Besoin de","lumière ?"], cat:"Éclairage extérieur", name:"Projecteur LED 200 W", pts:["200 W très puissant","Boîtier aluminium","Cour, chantier, façade"]},
  {id:"ventilateur-sur-pied-diamond", cut:"tv-ventilateur.webp", hook:["Il fait","chaud ?"], cat:"Ventilation", name:"Ventilateur Diamond", pts:["Sur pied","Boîtier de commande","Maison, bureau, boutique"]},
  {id:"drone-telecommande-avec-camera-hd", cut:"tv-drone.webp", hook:["Envie de","hauteur ?"], cat:"High-tech", name:"Drone caméra HD", pts:["Caméra haute définition","Télécommande incluse","Protections d'hélices"]},
  {id:"lampadaire-solaire-led-400-w-avec-detecteur", video:"pub-video-lampadaire.mp4", name:"Lampadaires solaires LED 300 W et 400 W"} // pub vidéo de 15 s, jouée après les spots
];
const tvSpots = () => TV_SPOTS.filter(s=>byId[s.id]&&byId[s.id].stock&&byId[s.id].img);
let tvTimer = null, tvIdx = 0;
function tvPlay(){
  clearTimeout(tvTimer);
  const el = document.getElementById("tv"), spots = tvSpots();
  if(!el || !spots.length) return;
  const s = spots[tvIdx % spots.length], p = byId[s.id];
  if(s.video){
    el.innerHTML = `<div class="tv-spot tv-video" data-open="${esc(p.id)}" role="button" tabindex="0" aria-label="Publicité vidéo : ${esc(s.name)}. Voir l'article"><video src="${esc(s.video)}" muted autoplay playsinline></video></div><div class="tv-bar"><i></i></div>`;
    document.querySelector(".tvfoot").innerHTML = spots.map((x,i)=>`<i class="${i===tvIdx%spots.length?"on":""}"></i>`).join("");
    tvIdx++;
    tvTimer = setTimeout(()=>{ if(document.getElementById("tv")) tvPlay(); }, 15000);
    return;
  }
  const [ent, dec] = eur(p.price).replace(/\s?€/,"").split(",");
  const prix = `${ent}<sup>${dec&&dec!=="00"?","+dec:""}€</sup>`, img = `<img src="${esc(s.cut)}" alt="">`; // photo détourée (sans fond)
  el.innerHTML = `<div class="tv-spot" data-open="${esc(p.id)}" role="button" tabindex="0" aria-label="Publicité : ${esc(s.name)}, ${esc(eur(p.price))}. Voir l'article">
      <div class="sc sc1"><div class="rayures"></div><span class="h-cat">${esc(s.cat)}</span><b class="h-l1">${esc(s.hook[0])}</b><b class="h-l2">${esc(s.hook[1])}</b></div>
      <div class="sc sc2"><div class="ph">${img}<i class="shine" style="--m:url(${esc(s.cut)})"></i></div><div class="nom"><span>${esc(s.cat)}</span><b>${esc(s.name)}</b></div></div>
      <div class="sc sc3"><div class="ph">${img}</div><ul>${s.pts.map(t=>`<li>${esc(t)}</li>`).join("")}</ul></div>
      <div class="sc sc4"><div class="rayures"></div><div class="ph">${img}</div><div class="pc"><small>Prix choc</small><b>${prix}</b><i>${esc(s.name)}</i></div></div>
      <div class="sc sc5"><div class="logo"><span>V</span>VECTEURDIST</div><p>Quincaillerie · outillage · high-tech</p><p class="adr">📍 Disponible au magasin de Sada</p><p class="web">vecteurdist.com · 06 93 04 00 85</p><span class="btn">Voir l'article →</span></div>
    </div>
    <div class="tv-bar"><i></i></div>`;
  document.querySelector(".tvfoot").innerHTML = spots.map((x,i)=>`<i class="${i===tvIdx%spots.length?"on":""}"></i>`).join("");
  tvIdx++;
  tvTimer = setTimeout(()=>{ if(document.getElementById("tv")) tvPlay(); }, 15000);
}

let shownHash = null;
function render(){
  const pid = location.hash.startsWith("#p=") ? decodeURIComponent(location.hash.slice(3)) : null;
  if(pid!==null && !byId[pid]) history.replaceState(history.state, "", "#catalogue"); // lien vers un article inconnu : catalogue normal
  else if(pid!==null && $(".sheet")){ openProduct(pid, true); return; }
  const v = pid!==null ? "catalogue" : (location.hash.replace("#","").split("?")[0]||"accueil");
  // « carrelage » n'est qu'un morceau de l'écran Calcul, pas un écran à part
  const view = Object.prototype.hasOwnProperty.call(VIEWS, v) && v!=="carrelage" ? v : "accueil";
  stopScanner();
  $("#view").innerHTML = VIEWS[view]();
  tickClock();
  $("#view").dataset.view = view;
  document.querySelectorAll(".hsearch input").forEach(i=>{ if(i!==document.activeElement) i.value = state.q; });
  document.querySelectorAll(".tabs button").forEach(b=>b.setAttribute("aria-current", b.dataset.go===(view==="kit"?"accueil":view)?"page":"false"));
  if(view==="accueil") tvPlay(); else clearTimeout(tvTimer);
  if(view==="calcul") calc();
  if(view==="calcul"){ betonUI(); peintUI(); }
  if(view==="panier") $("#view").insertAdjacentHTML("beforeend", listeLink());
  favBadge();
  if(view==="panier") afterPay();
  if(view==="vendeur") initVendeur();
  window.scrollTo(0,0);
  shownHash = location.hash;
  if(pid!==null && byId[pid]) openProduct(pid, true);
}

/* ---------- calculateur ---------- */
function calc(){
  const S = Math.max(0, parseFloat($("#kS").value)||0);
  const [w,h] = $("#kF").value.split("x").map(Number);
  const tiles = Math.ceil(S / (w*h/10000) * 1.10);
  const clipsPerTile = Math.ceil(w/30) + Math.ceil(h/30);
  const clips = Math.ceil(S / (w*h/10000)) * clipsPerTile;
  const joint = $("#kJ").value;
  const sachets = joint==="2" ? Math.ceil(clips/100) : null;
  $("#kRes").innerHTML = `<div><b>${tiles}</b><span>carreaux (+10 %)</span></div><div><b>${clips}</b><span>clips à prévoir</span></div>
    <div><b>${sachets ?? "—"}</b><span>${sachets!==null?"sachets de 100 clips (2 mm)":"sachets : voir en magasin (1,5 mm)"}</span></div><div><b>1</b><span>pince de serrage</span></div>`;
  $("#kAdd").dataset.clips = joint; $("#kAdd").dataset.n = sachets||1;
}

/* ---------- commande ---------- */
async function checkout(e){
  e.preventDefault();
  const name=$("#cName").value.trim(), phone=$("#cPhone").value.trim(), email=$("#cMail").value.trim(), pay=$("#cPay").value;
  if(name.length<2 || phone.replace(/\D/g,"").length<9){ toast("Indiquez votre nom et votre téléphone"); return; }
  if(pay==="card" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ toast("Indiquez votre e-mail pour recevoir la confirmation"); return; }
  if(!$("#cCgv").checked){ toast("Merci d'accepter les conditions de vente"); return; }
  const lines = cartLines();
  if(pay==="card" && CFG.checkoutApi){
    const btn = e.submitter; if(btn){ btn.disabled = true; btn.textContent = "Connexion au paiement…"; }
    try{
      const r = await fetch(CFG.checkoutApi, {method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({customer:{name,phone,email}, items: lines.map(l=>({id:l.p.id,qty:l.q})), returnUrl: location.origin+location.pathname+"#panier"})});
      const j = await r.json();
      if(!r.ok || !j.url) throw new Error(j.error||"Paiement indisponible");
      try{ localStorage.setItem("vd_pending", JSON.stringify({ref:j.reference, total:j.total||cartTotal(), date:Date.now(), lines:lines.map(l=>`${l.q} × ${l.p.name}`)})); }catch(_){}
      // Ne suivre que la page de paiement SumUp
      if(new URL(j.url).protocol!=="https:" || !/(^|\.)sumup\.com$/.test(new URL(j.url).hostname)) throw new Error("URL de paiement invalide");
      location.href = j.url;
    }catch(err){ toast("Paiement indisponible, réessayez ou payez au retrait"); if(btn){btn.disabled=false; btn.textContent="Commander avec obligation de paiement";} }
    return;
  }
  const msg = `Bonjour VECTEURDIST, je souhaite commander (retrait à Sada) :\n` +
    lines.map(l=>`• ${l.q}${l.p.unit?" "+l.p.unit:""} × ${l.p.name} — ${eur(linePrice(l.p,l.q))}`).join("\n") +
    `\nTotal : ${eur(cartTotal())}\nNom : ${name}\nTél : ${phone}\nPaiement au retrait.`;
  window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
  toast("Commande préparée dans WhatsApp : envoyez le message");
}
function payNote(kind, title, text){
  const color = kind==="ok"?"var(--ok)":"var(--warn)";
  const old = $("#payNote"); if(old) old.remove();
  $("#view").insertAdjacentHTML("afterbegin", `<div class="card" id="payNote" style="border-left:5px solid ${color};margin-top:12px"><b>${esc(title)}</b><br><span class="muted">${esc(text)}</span></div>`);
}
function getPending(){ try{ return JSON.parse(localStorage.getItem("vd_pending")||"null"); }catch(_){ return null; } }
function clearPending(){ try{ localStorage.removeItem("vd_pending"); }catch(_){} }
async function payInfo(ref){
  if(!CFG.checkoutApi || !/^VD-[A-Z0-9]{6,12}-[A-Z0-9]{4}$/.test(ref)) return {status:"UNKNOWN"};
  try{ const r = await fetch(CFG.checkoutApi.replace(/\/?$/,"/")+"status?ref="+encodeURIComponent(ref)); const j = await r.json(); return j&&j.status?j:{status:"UNKNOWN"}; }catch(_){ return {status:"UNKNOWN"}; }
}
async function payStatus(ref){ return (await payInfo(ref)).status; }
// La confirmation n'est jamais crue sur parole : on redemande toujours le statut à SumUp via le service
// Paramètres de retour SumUp, qu'ils soient avant (?paid=…#panier) ou après le hash (#panier?paid=…)
function returnParams(){
  const p = new URLSearchParams(location.search);
  const h = location.hash.indexOf("?");
  if(h>=0) new URLSearchParams(location.hash.slice(h+1)).forEach((v,k)=>p.set(k,v));
  return p;
}
async function afterPay(){
  const p = returnParams();
  const pend = getPending();
  const ref = p.get("paid") || p.get("pending") || p.get("unpaid") || (pend && pend.ref) || "";
  if(p.toString()) history.replaceState(null,"",location.pathname+"#panier");
  if(!ref) return;
  payNote("wait", "Vérification du paiement…", "Un instant, nous interrogeons SumUp.");
  // Juste après le paiement SumUp répond souvent PENDING quelques secondes : on redemande (≈30 s max)
  let st = await payStatus(ref);
  for(let i=0; i<10 && (st==="PENDING" || st==="UNKNOWN"); i++){
    await new Promise(r=>setTimeout(r,3000));
    if(location.hash!=="#panier") return;
    st = await payStatus(ref);
  }
  if(st==="PAID"){
    saveOrder(pend && pend.ref===ref ? pend : {ref});
    // Panier vidé seulement pour la commande en attente de ce téléphone (pas via un lien ?paid= reçu)
    if(pend && pend.ref===ref){ clearPending(); store.set({}); badge(); }
    if(location.hash==="#panier") render();
    payNote("ok", "Paiement confirmé, merci !", `Commande ${ref}. Nous vous appelons dès qu'elle est prête. Présentez le QR code ci-dessous au magasin de Sada.`);
  } else if(st==="REFUNDED"){
    clearPending();
    payNote("wait", "Commande remboursée", `Commande ${ref} : le paiement vous a été remboursé. Elle ne peut plus être retirée au magasin.`);
  } else if(st==="PENDING"){
    payNote("wait", "Paiement en cours de vérification", `Commande ${ref}. Si vous avez payé, nous vous appelons pour confirmer. Ne repayez pas cette commande.`);
  } else if(st==="FAILED" || st==="EXPIRED"){
    clearPending();
    payNote("wait", "Paiement non finalisé", "Votre panier est conservé. Vous pouvez réessayer ou choisir le paiement au retrait.");
  } else if(p.toString()){
    payNote("wait", "Paiement en cours de vérification", "Nous n'avons pas encore la confirmation de SumUp. Si vous avez payé, nous vous appelons.");
  } else { const n=$("#payNote"); if(n) n.remove(); }
}

/* ---------- QR code de retrait (client) ---------- */
const REF_OK = r => /^VD-[A-Z0-9]{6,12}-[A-Z0-9]{4}$/.test(r);
function getOrders(){ try{ const o=JSON.parse(localStorage.getItem("vd_orders")||"[]"); return Array.isArray(o)?o.filter(x=>x&&REF_OK(x.ref)):[]; }catch(_){ return []; } }
function saveOrder(o){
  if(!o || !REF_OK(o.ref)) return;
  const list = getOrders().filter(x=>x.ref!==o.ref);
  list.unshift({ref:o.ref, total:Number(o.total)||null, date:o.date||Date.now(), lines:Array.isArray(o.lines)?o.lines.slice(0,30).map(String):[]});
  try{ localStorage.setItem("vd_orders", JSON.stringify(list.slice(0,10))); }catch(_){}
}
function qrSvg(text){
  if(typeof qrcode!=="function") return "";
  const q = qrcode(0,"M"); q.addData(text); q.make();
  return q.createSvgTag({cellSize:6, margin:4, scalable:true});
}
function ordersHtml(){
  const orders = getOrders();
  if(!orders.length) return "";
  return `<h2>Mes commandes payées</h2><p class="muted">Présentez le QR code au magasin pour retirer votre commande.</p>
    <div class="list">${orders.map(o=>`<div class="card order">
      <div class="qr">${qrSvg("VDCMD:"+o.ref)}</div>
      <div><b>${esc(o.ref)}</b><div class="muted">${new Date(o.date).toLocaleDateString("fr-FR")}${o.total?` · ${eur(o.total)}`:""}</div>
      ${o.lines.length?`<ul>${o.lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>`:""}</div></div>`).join("")}</div>`;
}

/* ---------- espace vendeur : lecture du QR ---------- */
let scan = null;
function stopScanner(){ if(scan){ scan.stop=true; if(scan.stream) scan.stream.getTracks().forEach(t=>t.stop()); scan=null; } }
function getRetires(){ try{ return JSON.parse(localStorage.getItem("vd_retires")||"{}")||{}; }catch(_){ return {}; } }
function loadJsQR(){ return window.jsQR ? Promise.resolve() : new Promise((ok,ko)=>{ const s=document.createElement("script"); s.src="jsqr.js?v=1"; s.onload=ok; s.onerror=ko; document.head.appendChild(s); }); }
function initVendeur(){
  $("#vStart").addEventListener("click", startScanner);
  $("#vManual").addEventListener("submit", e=>{ e.preventDefault(); checkRef($("#vRef").value.trim().toUpperCase()); });
}
async function startScanner(){
  const v = $("#vVideo"), btn = $("#vStart");
  try{
    const stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}, audio:false});
    stopScanner(); scan = {stream, stop:false};
    v.srcObject = stream; v.hidden = false; await v.play(); btn.hidden = true;
    const useNative = "BarcodeDetector" in window && (await BarcodeDetector.getSupportedFormats().catch(()=>[])).includes("qr_code");
    const det = useNative ? new BarcodeDetector({formats:["qr_code"]}) : null;
    if(!det) await loadJsQR();
    const c = document.createElement("canvas"), ctx = c.getContext("2d", {willReadFrequently:true});
    const me = scan;
    const tick = async ()=>{
      if(me.stop) return;
      if(v.readyState >= 2){
        let txt = null;
        if(det){ const r = await det.detect(v).catch(()=>[]); txt = r[0] && r[0].rawValue; }
        else { c.width = v.videoWidth; c.height = v.videoHeight; ctx.drawImage(v,0,0); const img = ctx.getImageData(0,0,c.width,c.height); const r = window.jsQR(img.data, c.width, c.height, {inversionAttempts:"dontInvert"}); txt = r && r.data; }
        if(txt){ const ref = String(txt).replace(/^VDCMD:/,"").trim().toUpperCase(); if(REF_OK(ref)){ stopScanner(); v.hidden = true; btn.hidden = false; btn.textContent = "📷 Scanner un autre client"; checkRef(ref); return; } }
      }
      setTimeout(tick, 250);
    };
    tick();
  }catch(err){ toast("Caméra indisponible : autorisez l'accès ou saisissez la référence"); }
}
async function checkRef(ref){
  const out = $("#vResult");
  if(!REF_OK(ref)){ out.innerHTML = `<div class="card verdict bad"><b>Référence invalide</b><br><span class="muted">Format attendu : VD-XXXXXXXX-XXXX</span></div>`; return; }
  out.innerHTML = `<div class="card verdict"><b>Vérification de ${esc(ref)}…</b></div>`;
  const j = await payInfo(ref), st = j.status;
  const ret = j.retire || getRetires()[ref];
  const lines = Array.isArray(j.lines) ? j.lines : [];
  if(st==="PAID"){
    // Montant et articles venant du serveur : seule source fiable (l'écran du client peut être modifié)
    out.innerHTML = `<div class="card verdict ok"><div class="big">✅ PAYÉE${j.total?` · ${eur(j.total)}`:""}</div><b>${esc(ref)}</b>
      ${lines.length?`<ul>${lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>`:`<p class="warn">Contenu introuvable : vérifiez la commande dans SumUp avant de remettre.</p>`}
      ${ret?`<p class="warn">⚠️ Déjà marquée comme retirée le ${esc(new Date(ret).toLocaleString("fr-FR"))}. Vérifiez avant de remettre quoi que ce soit.</p>`:`<p class="muted">Paiement confirmé par SumUp. Remettez uniquement les articles listés ici (pas ceux affichés sur le téléphone du client). Marquez le retrait avant de remettre.</p>`}
      <button class="btn block" id="vDone" ${ret?"disabled":""}>Marquer comme retirée</button></div>`;
    const b = $("#vDone"); if(b) b.addEventListener("click", async ()=>{
      b.disabled=true; b.textContent="Enregistrement…";
      // Enregistré aussi sur le serveur, pour les autres téléphones vendeur
      let key=""; try{ key=localStorage.getItem("vd_staff")||""; }catch(_){}
      if(!key) key=(prompt("Code vendeur (une seule fois sur ce téléphone)")||"").trim();
      try{ const x=await fetch(CFG.checkoutApi.replace(/\/?$/,"/")+"retrait",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ref,key})}); const k=await x.json();
        if(!x.ok) throw new Error(k.error||"Erreur serveur");
        try{ localStorage.setItem("vd_staff",key); }catch(_){}
        // Retrait noté seulement après la confirmation du serveur
        const r=getRetires(); r[ref]=Date.now(); try{ localStorage.setItem("vd_retires", JSON.stringify(r)); }catch(_){}
        b.textContent="Retrait enregistré ✔";
        if(k.deja){ b.textContent="⚠️ Déjà retirée le "+new Date(k.retire).toLocaleString("fr-FR"); toast("Attention : commande déjà retirée"); }
      }catch(err){ if(/vendeur/.test(err.message)) try{ localStorage.removeItem("vd_staff"); }catch(_){} b.disabled=false; b.textContent="⚠️ NON enregistré : réessayer"; out.insertAdjacentHTML("beforeend",`<p class="warn">Retrait NON enregistré : ${esc(err.message)}</p>`); }
    });
  } else if(st==="REFUNDED"){
    // Paiement remboursé chez SumUp : la commande ne doit plus être remise
    out.innerHTML = `<div class="card verdict bad"><div class="big">↩️ REMBOURSÉE${j.refunded?` · ${eur(j.refunded)}`:""}</div><b>${esc(ref)}</b>
      ${lines.length?`<ul>${lines.map(l=>`<li>${esc(l)}</li>`).join("")}</ul>`:""}
      <p class="warn">Ne remettez pas la marchandise : le paiement${j.total?` de ${eur(j.total)}`:""} a été remboursé au client.</p>
      ${ret?`<p class="muted">Marquée comme retirée le ${esc(new Date(ret).toLocaleString("fr-FR"))}.</p>`:""}</div>`;
  } else {
    const label = st==="PENDING" ? "⏳ PAIEMENT EN ATTENTE" : st==="FAILED"||st==="EXPIRED" ? "❌ NON PAYÉE" : "❌ INCONNUE";
    out.innerHTML = `<div class="card verdict bad"><div class="big">${label}</div><b>${esc(ref)}</b><p class="muted">Ne remettez pas la marchandise. Vérifiez dans votre appli SumUp ou demandez au client de payer au comptoir.</p></div>`;
  }
}

/* ---------- fiche de location (articles sur demande) ---------- */
// p.duree : prix forfaitaire pour N jours (ex. 60 € les 10 jours) ; sinon p.price est un prix par jour
const locPrix = (p,d) => p.price*Math.ceil(d/(p.duree||1));
function locForm(p){
  const today = new Date().toLocaleDateString("en-CA");
  return `<form class="form" id="locForm" data-id="${esc(p.id)}" novalidate>
    <h3 style="margin:8px 0 0">Fiche de location</h3>
    <label>Matériel à louer <span class="muted">(choisissez dans la liste ci-dessous)</span><select id="lItem">${CATALOG.filter(x=>x.demande).map(x=>`<option value="${esc(x.id)}"${x.id===p.id?" selected":""}>${esc(x.name)}</option>`).join("")}</select></label>
    <label>Nom et prénom<input id="lName" autocomplete="name" required></label>
    <label>Téléphone<input id="lPhone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="06 39 …"></label>
    <label>Lieu du chantier<input id="lPlace" autocomplete="street-address" required placeholder="Commune, quartier"></label>
    <label>Date de début<input id="lDate" type="date" min="${today}" required></label>
    <label>Nombre de jours<input id="lDays" type="number" min="1" max="60" step="1" value="${p.duree||1}" inputmode="numeric" required></label>
    <label>Remarque <span class="muted">(facultatif)</span><input id="lNote" maxlength="200"></label>
    <p style="margin:2px 0"><b>Montant estimé${p.caution?" (hors caution)":""} : <span id="lTotal">${eur(p.price)}</span>${p.duree?` <span class="muted">(${eur(p.price)} par période de ${p.duree} jours)</span>`:""}</b></p>
    ${p.caution?`<p style="margin:2px 0"><b>Caution : ${eur(p.caution)}</b>. Pièce d'identité à présenter au retrait.</p>`:""}
    <p class="warn" id="lErr" role="alert" hidden></p>
    <button class="btn" type="submit">Envoyer ma demande sur WhatsApp</button>
    <p class="muted" style="margin:0">Le magasin confirme la disponibilité avant toute location. Vos informations servent uniquement à traiter cette demande.</p>
  </form>`;
}
function sendLocation(e){
  e.preventDefault();
  const p = byId[e.target.dataset.id]; if(!p) return;
  const v = id => $(id).value.trim(), days = parseInt(v("#lDays"),10), err = $("#lErr");
  const today = new Date().toLocaleDateString("en-CA");
  const bad = v("#lName").length<2 ? "Indiquez votre nom et prénom."
    : v("#lPhone").replace(/\D/g,"").length<9 ? "Indiquez un numéro de téléphone valide."
    : !v("#lPlace") ? "Indiquez le lieu du chantier."
    : !v("#lDate") || v("#lDate")<today ? "Choisissez une date de début à partir d'aujourd'hui."
    : !(days>=1 && days<=60) ? "Indiquez un nombre de jours entre 1 et 60." : "";
  err.textContent = bad; err.hidden = !bad;
  if(bad) return;
  const msg = [`Bonjour, demande de location : ${p.name}`, `Nom : ${v("#lName")}`, `Téléphone : ${v("#lPhone")}`, `Lieu du chantier : ${v("#lPlace")}`,
    `Début : ${new Date(v("#lDate")+"T12:00:00").toLocaleDateString("fr-FR")}`, `Durée : ${days} jour(s)`, `Montant estimé${p.caution?" (hors caution)":""} : ${eur(locPrix(p,days))}`]
    .concat(p.caution?[`Caution : ${eur(p.caution)}, pièce d'identité présentée au retrait`]:[])
    .concat(v("#lNote")?[`Remarque : ${v("#lNote")}`]:[]).join("\n");
  window.open(`https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(msg)}`,"_blank","noopener");
}

/* ---------- fiche produit (vue plein écran, façon page article) ---------- */
let sheetFocus = null;
function sheetRemove(){
  const s = $(".sheet"); if(!s) return;
  s.remove(); document.body.classList.remove("sheet-on");
  if(sheetFocus && document.contains(sheetFocus)) sheetFocus.focus({preventScroll:true});
  sheetFocus = null;
}
// Fermeture : on revient dans l'historique si la fiche y a mis une entrée (bouton retour du téléphone)
function sheetClose(){
  if(history.state && history.state.sheet) history.back();
  else { if(location.hash.startsWith("#p=")){ history.replaceState(null, "", "#catalogue"); shownHash = "#catalogue"; } sheetRemove(); } // ouverte par un lien direct
}
/* ---------- partage (natif sur téléphone, sinon liens) ---------- */
const siteUrl = h => location.href.split("#")[0] + h;
function shareBlock(title, text, url, label){
  const full = text + "\n" + url, l = (cls, href, k, txt) => `<a class="shr-b${cls}" href="${esc(href)}" target="_blank" rel="noopener">${ico(k)}<span>${txt}</span></a>`;
  return `<div class="shr">${"share" in navigator ? `<button class="btn ghost shr-n" data-share="1" data-st="${esc(title)}" data-sx="${esc(text)}" data-su="${esc(url)}">${ico("share")}${esc(label)}</button>` : ""}
    <div class="shr-l" role="group" aria-label="${esc(label)}">${l("", "https://wa.me/?text="+encodeURIComponent(full), "wa", "WhatsApp")}${l("", "https://www.facebook.com/sharer/sharer.php?u="+encodeURIComponent(url), "fb", "Facebook")}${l(" mob", "fb-messenger://share/?link="+encodeURIComponent(url), "msg", "Messenger")}${l("", "mailto:?subject="+encodeURIComponent(title)+"&body="+encodeURIComponent(full), "mail", "E-mail")}<button class="shr-b" data-copy="${esc(url)}">${ico("link")}<span>Copier le lien</span></button></div></div>`;
}
document.addEventListener("click", e=>{
  const n = e.target.closest("[data-share]");
  if(n) navigator.share({title:n.dataset.st, text:n.dataset.sx, url:n.dataset.su}).catch(()=>{});
  const c = e.target.closest("[data-copy]");
  if(c){ const u = c.dataset.copy; (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).then(()=>toast("Lien copié"), ()=>window.prompt("Copiez ce lien :", u)); }
});
window.addEventListener("popstate", sheetRemove);
document.addEventListener("keydown", e=>{ if(e.key==="Escape" && $(".sheet") && !e.target.closest(".hsearch")) sheetClose(); });
function openProduct(id, fromHash){
  const p = byId[id]; if(!p) return;
  let s = $(".sheet");
  if(!s){
    sheetFocus = document.activeElement;
    s = document.createElement("div"); s.className="sheet"; s.setAttribute("role","dialog"); s.setAttribute("aria-modal","true");
    s.addEventListener("click", ev=>{ if(ev.target.closest("[data-close]")) setTimeout(sheetClose,0); });
    document.body.appendChild(s); document.body.classList.add("sheet-on");
    if(!fromHash) history.pushState({sheet:1}, "", "#p="+encodeURIComponent(id));
  } else if(!fromHash) history.replaceState(history.state, "", "#p="+encodeURIComponent(id));
  s.setAttribute("aria-label", p.name);
  const stk = p.demande ? `<span class="stk dem">Sur demande</span>` : p.stock ? `<span class="stk">En stock</span>` : `<span class="stk off">Épuisé</span>`;
  const sim = CATALOG.filter(x=>x.cat===p.cat && x!==p).sort((a,b)=>(b.stock-a.stock)||(!!b.img-!!a.img)).slice(0,4);
  const buy = p.demande ? `<a class="btn" href="${telHref()}">${ico("phone")}Appeler le ${esc(CFG.phone)}</a>`
    : p.stock ? `<button class="btn" data-add="${esc(p.id)}" data-close="1">${ico("cart")}Ajouter au panier</button>${hasPack(p)?`<button class="btn dark" data-add="${esc(p.id)}" data-n="${Number(p.pack.n)}" data-close="1">Ajouter ${Number(p.pack.n)} (${eur(p.pack.price)})</button>`:""}`
    : `<a class="btn" href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent("Bonjour, quand aurez-vous à nouveau : "+p.name+" ?")}" target="_blank" rel="noopener">${ico("chat")}Me prévenir</a>`;
  s.innerHTML = `<div class="sh-top"><button class="sh-bk" data-close="1" aria-label="Retour">←</button>
    <nav class="sh-ar" aria-label="Fil d'Ariane"><a href="#catalogue" data-rayon="Tous" data-close="1">Catalogue</a><span aria-hidden="true">›</span><a href="#catalogue" data-rayon="${esc(p.cat)}" data-close="1">${esc(p.cat)}</a></nav>
    <button class="sh-x" data-close="1" aria-label="Fermer">×</button></div>
  <div class="sh-sc"><div class="in">
    <div class="sh-img">${p.img?`<img src="${esc(p.img)}" alt="${esc(p.name)}" data-ico="${CAT_ICON[p.cat]||"📦"}">`:`<span class="ico">${CAT_ICON[p.cat]||"📦"}</span>`}</div>
    <div class="sh-bd">
      <p class="ct">${esc(p.cat)}</p><h2 class="sh-t">${esc(p.name)}</h2>
      <p class="sh-bg">${isNew(p)?`<span class="new">Nouveau</span>`:""}${stk}</p>
      <div class="sh-pr"><div class="price sh-p">${eur(p.price)}${p.unit?`<small>${per(p)}</small>`:""}</div>
        ${hasPack(p)?`<p class="sh-lot"><b>${packTxt(p)}</b> <span class="muted">au lieu de ${eur(p.price*p.pack.n)} : prix appliqué automatiquement à chaque lot de ${Number(p.pack.n)}.</span></p>`:""}
        ${p.unit?`<p class="muted sh-u">Vendu au ${p.unit==="kg"?"kilo":esc(p.unit)} : chaque « + » ajoute 1 ${esc(p.unit)} au panier.</p>`:""}
        ${p.caution?`<p class="sh-u"><b>Caution : ${eur(p.caution)}</b> <span class="muted">(pièce d'identité au retrait)</span></p>`:""}
        <p class="muted sh-u">${p.demande?"Contactez le magasin pour les disponibilités.":p.stock?"Disponible au magasin de Sada.":"Épuisé pour le moment : demandez à être prévenu du retour."}</p></div>
      <div class="actions sh-buy">${buy}</div>
      <ul class="sh-re"><li>${ico("pin")}<span><b>Retrait gratuit à Sada</b><small>Au magasin, aux heures d'ouverture</small></span></li><li>${ico("lock")}<span><b>Paiement carte ou au retrait</b><small>Paiement en ligne sécurisé</small></span></li></ul>
      ${p.demande?locForm(p):""}
      <div class="sh-more"><a class="btn light" href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent(`Bonjour VECTEURDIST, une question sur : ${p.name} (${eur(p.price)}${p.unit?" / "+p.unit:""})`)}" target="_blank" rel="noopener">${ico("chat")}Une question sur ce produit ?</a>${favBtn(p.id)}</div>
      ${shareBlock(p.name, `${p.name} – ${eur(p.price)}${p.unit?" / "+p.unit:""} chez VECTEURDIST à Sada`, siteUrl("#p="+encodeURIComponent(p.id)), "Partager")}
    </div></div>
    ${sim.length?`<section class="sh-sim"><h3>Dans le même rayon</h3><div class="sh-sg">${sim.map(x=>`<button class="sh-c" data-open="${esc(x.id)}"><span class="ph">${thumb(x)}</span><span class="nm">${esc(x.name)}</span><b class="price">${eur(x.price)}${x.unit?`<small>${per(x)}</small>`:""}</b></button>`).join("")}</div></section>`:""}
  </div>`;
  s.querySelector(".sh-sc").scrollTop = 0;
  s.tabIndex = -1; s.focus({preventScroll:true}); // focus dans la fiche (lecteurs d'écran, Échap) sans anneau sur un bouton
}

/* ---------- événements ---------- */
document.addEventListener("click", e=>{
  const t = e.target.closest("[data-add],[data-open],[data-cat],[data-rayon],[data-inc],[data-dec],[data-go],[data-addall],#kAdd");
  if(!t) return;
  // Rayon depuis l'accueil ou le menu : ouvre le catalogue filtré
  if(t.dataset.rayon){ e.preventDefault(); state.cat=t.dataset.rayon; state.q=""; if($(".sheet")){ sheetRemove(); shownHash=null; } if(location.hash==="#catalogue") render(); else location.hash="catalogue"; }
  else if(t.dataset.add){ addToCart(t.dataset.add, +t.dataset.n||1); toast("Ajouté au panier"); }
  else if(t.dataset.open){ openProduct(t.dataset.open); }
  else if(t.dataset.cat){ state.cat=t.dataset.cat; render(); }
  else if(t.dataset.inc){ addToCart(t.dataset.inc,1); render(); }
  else if(t.dataset.dec){ addToCart(t.dataset.dec,-1); render(); }
  else if(t.dataset.go){ location.hash = t.dataset.go; }
  else if(t.dataset.addall){ KIT_IDS.forEach(id=>byId[id]&&byId[id].stock&&addToCart(id)); toast("Kit ajouté au panier"); }
  else if(t.id==="kAdd"){ const id = t.dataset.clips==="2"?KIT_IDS[1]:KIT_IDS[0]; addToCart(id, +t.dataset.n||1); addToCart(KIT_IDS[2],1); toast("Ajouté au panier"); }
});
document.addEventListener("input", e=>{
  // Recherche de l'en-tête : filtre le catalogue en direct s'il est affiché (le champ reste hors de #view, il garde le focus),
  // sinon propose des suggestions ; Entrée ouvre le catalogue filtré
  if(e.target.closest(".hsearch")){ state.q=e.target.value; state.cat="Tous"; document.querySelectorAll(".hsearch input").forEach(i=>{ if(i!==e.target) i.value=state.q; }); if(location.hash==="#catalogue") render(); sugShow(e.target); }
  if(["kS","kF","kJ"].includes(e.target.id)) calc();
  if(e.target.id==="lDays"){ const p=byId[e.target.form.dataset.id], d=parseInt(e.target.value,10); $("#lTotal").textContent = d>=1 ? eur(locPrix(p,d)) : "—"; }
});
document.addEventListener("change", e=>{ if(["kF","kJ"].includes(e.target.id)) calc(); if(e.target.id==="lItem"){ history.replaceState(history.state, "", "#p="+encodeURIComponent(e.target.value)); openProduct(e.target.value); } });
document.addEventListener("submit", e=>{ if(e.target.id==="checkout") checkout(e); if(e.target.id==="locForm") sendLocation(e); if(e.target.id==="calc") e.preventDefault();
  if(e.target.classList.contains("hsearch")){ e.preventDefault(); const i=e.target.querySelector("input"); i.blur(); if(location.hash!=="#catalogue") location.hash="catalogue"; } });
window.addEventListener("hashchange", ()=>{ if(location.hash!==shownHash || location.hash.startsWith("#p=")) render(); });

/* ---------- liste de courses (sans compte, gardée sur le téléphone) ---------- */
function listeGet(){ try{ const a = JSON.parse(localStorage.getItem("vd_liste")||"[]"); return Array.isArray(a) ? a.filter(x=>typeof x==="string") : []; }catch(_){ return []; } }
function listeSet(a){ let ok=true; try{ localStorage.setItem("vd_liste", JSON.stringify(a)); }catch(_){ ok=false; } favBadge(); return ok; }
// Re-rend la vue sans remonter en haut de page
function renderStay(){ const y=scrollY; render(); scrollTo(0,y); }
const listeItems = () => listeGet().map(id=>byId[id]).filter(Boolean);
function favBadge(){
  const n = CATALOG.length ? listeItems().length : listeGet().length, b = $("#favN");
  if(!b) return;
  b.textContent = n; b.hidden = n===0;
  b.parentNode.setAttribute("aria-label", n ? `Ma liste de courses, ${n} article${n>1?"s":""}` : "Ma liste de courses");
}
const favHeart = p => { const on = listeGet().includes(p.id); return `<button class="pfav fav" data-fav="${esc(p.id)}" aria-pressed="${on}" aria-label="${on?"Retirer de":"Ajouter à"} ma liste : ${esc(p.name)}">${ico("heart")}</button>`; };
const favBtn = id => { const on = listeGet().includes(id); return `<button class="btn ghost fav" data-fav="${esc(id)}" aria-pressed="${on}">${ico("heart")}<span>${on?"Dans ma liste":"Ajouter à ma liste"}</span></button>`; };
function listeLink(){
  const n = listeItems().length;
  return `<a class="svc lnk" href="#liste"><span class="ic">${ico("heart")}</span><span><b>Ma liste de courses${n?` (${n})`:""}</b><small>${n?"Vos articles gardés pour plus tard":"Gardez des articles pour plus tard avec le bouton « Ajouter à ma liste » de leur fiche"}</small></span></a>`;
}

/* ---------- suggestions de recherche (en-tête) ---------- */
document.querySelectorAll(".hsearch").forEach((f,k)=>{
  const i = f.querySelector("input"), ul = document.createElement("ul");
  ul.id = "sug"+k; ul.className = "sug"; ul.hidden = true;
  ul.setAttribute("role","listbox"); ul.setAttribute("aria-label","Suggestions d'articles");
  f.appendChild(ul);
  Object.entries({role:"combobox", "aria-autocomplete":"list", "aria-controls":ul.id, "aria-expanded":"false", autocomplete:"off"}).forEach(([a,v])=>i.setAttribute(a,v));
  ul.addEventListener("mousedown", e=>e.preventDefault()); // garde le focus dans le champ pendant le clic
});
function sugShow(i){
  const ul = i.form.querySelector(".sug"), q = i.value.trim();
  const hits = q.length<2 ? [] : CATALOG.filter(p=>matchQ(p,q)).sort((a,b)=>(b.stock-a.stock)||(!!b.img-!!a.img)).slice(0,5);
  ul.innerHTML = hits.map((p,n)=>`<li role="option" id="${ul.id}-${n}" data-sug="${esc(p.id)}" aria-selected="false">${thumb(p)}<span class="sg-n">${hilite(p.name,q)}</span><b>${eur(p.price)}${per(p)}</b></li>`).join("");
  ul.hidden = !hits.length;
  i.setAttribute("aria-expanded", String(!!hits.length)); i.removeAttribute("aria-activedescendant");
}
function sugClose(){
  document.querySelectorAll(".sug").forEach(ul=>{ ul.hidden = true; const i = ul.parentNode.querySelector("input"); i.setAttribute("aria-expanded","false"); i.removeAttribute("aria-activedescendant"); });
}
function sugPick(id){ sugClose(); if(document.activeElement) document.activeElement.blur(); openProduct(id); }
document.addEventListener("keydown", e=>{
  const i = e.target; if(i.tagName!=="INPUT" || !i.closest(".hsearch")) return;
  const ul = i.form.querySelector(".sug"), opts = [...ul.querySelectorAll("[role=option]")];
  if(e.key==="Escape"){ if(!ul.hidden){ e.preventDefault(); sugClose(); } return; } // sans vider le champ
  if(e.key==="ArrowDown" && ul.hidden){ sugShow(i); return; }
  if(ul.hidden || !opts.length) return;
  let n = opts.findIndex(o=>o.getAttribute("aria-selected")==="true");
  if(e.key==="ArrowDown" || e.key==="ArrowUp"){
    e.preventDefault();
    n = e.key==="ArrowDown" ? (n+1)%opts.length : (n<=0 ? opts.length : n)-1;
    opts.forEach((o,k)=>o.setAttribute("aria-selected", String(k===n)));
    i.setAttribute("aria-activedescendant", opts[n].id);
  } else if(e.key==="Enter" && n>=0){ e.preventDefault(); sugPick(opts[n].dataset.sug); }
});
document.addEventListener("focusin", e=>{ if(e.target.tagName==="INPUT" && e.target.closest(".hsearch")) sugShow(e.target); });
document.addEventListener("focusout", e=>{ const f = e.target.closest && e.target.closest(".hsearch"); if(f && !(e.relatedTarget && f.contains(e.relatedTarget))) sugClose(); });

/* ---------- calculateurs béton et peinture ---------- */
const num = id => Math.max(0, parseFloat($(id).value)||0);
const m3 = x => x.toLocaleString("fr-FR",{maximumFractionDigits:2})+" m³";
const litresTxt = l => l.toLocaleString("fr-FR")+" L";
const waDevis = txt => `<a class="btn block" href="https://wa.me/${CFG.whatsapp}?text=${encodeURIComponent("Bonjour VECTEURDIST, je souhaite un devis : "+txt)}" target="_blank" rel="noopener">${ico("chat")}Demander un devis sur WhatsApp</a>`;
const enVente = re => CATALOG.filter(p=>p.stock && !p.demande && re.test(p.name));
function betonUI(){
  const type = $("#bT").value, sac = +$("#bS").value;
  const vol = num("#bV") || num("#bL")*num("#bW")*num("#bE")/100, r = betonCalc(vol, type, sac);
  $("#bRes").innerHTML = `<div><b>${r.sacs}</b><span>sacs de ciment de ${sac} kg (marge 5 % incluse)</span></div><div><b>${m3(vol)}</b><span>${type==="mortier"?"de mortier":"de béton"}</span></div>
    <div><b>${m3(r.sable)}</b><span>de sable (indicatif)</span></div><div><b>${r.gravier?m3(r.gravier):"—"}</b><span>${r.gravier?"de gravier (indicatif)":"pas de gravier pour un mortier"}</span></div>`;
  // Ciment proposé seulement s'il est au catalogue dans la taille de sac choisie (ex. « Ciment … sac de 25 kg »)
  const p = enVente(/ciment/i).find(p=>+((/(\d+)\s?kg/i.exec(p.name)||[])[1])===sac);
  $("#bAct").innerHTML = !r.sacs ? "" : p
    ? `<button class="btn block" data-add="${esc(p.id)}" data-n="${r.sacs}">${ico("cart")}Ajouter ${r.sacs} sacs au panier (${eur(linePrice(p,r.sacs))})</button>`
    : waDevis(`${BETON[type].nom}, ${m3(vol)} : ${r.sacs} sacs de ciment de ${sac} kg, environ ${m3(r.sable)} de sable${r.gravier?` et ${m3(r.gravier)} de gravier`:""}.`);
}
function peintUI(){
  const m2 = num("#pS") || Math.max(0, num("#pL")*num("#pH") - num("#pO"));
  const couches = +$("#pC").value, r = peintureCalc(m2, couches, num("#pR"));
  const nPots = r.pots.reduce((s,x)=>s+x.n,0), potsTxt = r.pots.map(x=>`${x.n} × ${litresTxt(x.litres)}`).join(" + ");
  $("#pRes").innerHTML = `<div><b>${litresTxt(r.litres)}</b><span>de peinture à prévoir</span></div><div><b>${m2.toLocaleString("fr-FR",{maximumFractionDigits:2})} m²</b><span>à peindre</span></div>
    <div><b>${nPots}</b><span>pot${nPots>1?"s":""} conseillé${nPots>1?"s":""}</span></div><div><b>${couches}</b><span>couche${couches>1?"s":""}</span></div>`;
  $("#pPots").textContent = r.litres ? `Pots conseillés : ${potsTxt} (${litresTxt(r.pots.reduce((s,x)=>s+x.n*x.litres,0))}), le moins de pots possible.` : m2 ? "Indiquez le rendement (m² par litre)." : "Indiquez la surface à peindre.";
  // Pot proposé seulement si une peinture du catalogue indique ce volume dans son nom (ex. « Peinture … pot de 10 L »)
  const potL = p => +(((/(\d+(?:[.,]\d+)?)\s?(?:l|litres?)\b/i.exec(p.name)||[])[1]||"").replace(",","."));
  const found = r.pots.map(x=>({...x, p: enVente(/peinture/i).find(p=>potL(p)===x.litres)}));
  $("#pAct").innerHTML = !r.litres ? "" : found.filter(x=>x.p).map(x=>`<button class="btn block" data-add="${esc(x.p.id)}" data-n="${x.n}">${ico("cart")}Ajouter ${x.n} × ${esc(x.p.name)} au panier</button>`).join("")
    + (found.some(x=>!x.p) ? waDevis(`peinture pour ${m2.toLocaleString("fr-FR")} m², ${couches} couche(s), environ ${litresTxt(r.litres)} (${potsTxt}).`) : "");
}

/* ---------- événements des nouvelles fonctions ---------- */
document.addEventListener("click", e=>{
  const o = e.target.closest("[data-sug]");
  if(o){ sugPick(o.dataset.sug); return; }
  if(!e.target.closest(".hsearch")) sugClose();
  const t = e.target.closest("[data-fav],[data-favrm],[data-favall],[data-calc]");
  if(!t) return;
  if(t.dataset.fav){
    const id = t.dataset.fav, a = listeGet(), on = !a.includes(id);
    if(!listeSet(on ? a.concat(id) : a.filter(x=>x!==id))){ toast("Impossible d'enregistrer la liste sur ce téléphone"); return; }
    // Met à jour tous les cœurs de cet article affichés (carte et fiche)
    document.querySelectorAll("[data-fav]").forEach(b=>{ if(b.dataset.fav!==id) return; b.setAttribute("aria-pressed", String(on)); const sp=b.querySelector("span");
      if(sp) sp.textContent = on ? "Dans ma liste" : "Ajouter à ma liste"; else b.setAttribute("aria-label", (on?"Retirer de":"Ajouter à")+" ma liste : "+((byId[id]||{}).name||"")); });
    toast(on ? "Ajouté à ma liste" : "Retiré de ma liste");
    if(location.hash==="#liste") renderStay();
  } else if(t.dataset.favrm){ listeSet(listeGet().filter(x=>x!==t.dataset.favrm)); renderStay(); }
  else if(t.dataset.favall){
    const c = cart(), ok = listeItems().filter(p=>p.stock && !p.demande && !c[p.id]);
    ok.forEach(p=>addToCart(p.id,1));
    toast(ok.length ? `${ok.length} article${ok.length>1?"s":""} mis au panier` : "Déjà au panier");
  } else if(t.dataset.calc){
    state.calc = t.dataset.calc;
    document.querySelectorAll("[data-calc]").forEach(b=>{ b.setAttribute("aria-pressed", String(b===t)); $("#"+b.getAttribute("aria-controls")).hidden = b!==t; });
  }
});
["input","change"].forEach(ev=>document.addEventListener(ev, e=>{
  const id = e.target.id;
  if(/^b[TLWEVS]$/.test(id)) betonUI();
  if(/^p[LHOSCR]$/.test(id)) peintUI();
  if(id==="sortSel" && ev==="change"){ state.sort = e.target.value; renderStay(); $("#sortSel").focus(); }
}));
document.addEventListener("submit", e=>{ if(e.target.id==="bForm" || e.target.id==="pForm") e.preventDefault(); if(e.target.classList.contains("hsearch")) sugClose(); });
favBadge();

/* ---------- bande défilante en haut : articles en stock avec photo et prix ---------- */
function ticker(){
  const t = $("#ticker"); if(!t) return;
  const items = CATALOG.filter(p=>p.stock && p.img).slice(0,24);
  if(items.length < 4){ t.hidden = true; return; }
  const one = items.map(p=>`<button class="tk" data-open="${esc(p.id)}" aria-label="Voir ${esc(p.name)}, ${eur(p.price)}${per(p)}">${thumb(p)}<span class="tk-n">${esc(p.name)}</span><b>${eur(p.price)}${per(p)}</b></button>`).join("");
  // Contenu doublé pour une boucle sans saut ; la copie est cachée aux lecteurs d'écran
  t.innerHTML = `<div class="tk-track" style="--d:${items.length*4}s">${one}<span class="tk-copy" aria-hidden="true">${one}</span></div>`;
  t.querySelectorAll(".tk-copy button").forEach(b=>b.tabIndex=-1);
  t.hidden = false;
}

fetch("catalog.json").then(r=>r.json()).then(list=>{
  CATALOG = list; byId = Object.fromEntries(list.map(p=>[p.id,p])); badge(); render(); ticker();
}).catch(()=>{ $("#view").innerHTML = `<div class="empty">Impossible de charger le catalogue. Vérifiez votre connexion.</div>`; });

document.addEventListener("error", e=>{ const t=e.target; if(t && t.tagName==="IMG" && t.dataset.ico){ t.replaceWith(Object.assign(document.createElement("span"),{className:"ico",textContent:t.dataset.ico})); } }, true);
(async()=>{ const pend=getPending(); if(pend && !location.search && location.hash!=="#panier"){ const st=await payStatus(pend.ref); if(st==="PAID"){ saveOrder(pend); clearPending(); store.set({}); badge(); toast("Paiement confirmé : votre QR code de retrait est dans le panier"); } else if(st==="FAILED"||st==="EXPIRED"){ clearPending(); } } })();
if("serviceWorker" in navigator && location.protocol==="https:") navigator.serviceWorker.register("sw.js").catch(()=>{});
})();
