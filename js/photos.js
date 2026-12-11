// Fotoğraflar: önce senin eklediğin fotoğraf, yoksa İngilizce Vikipedi'deki serbest lisanslı fotoğraf, o da yoksa çizim.
// Vikipedi'ye toplu sorgu atılır (50 yemek bir istekte), sonuçlar bu cihazda 30 gün saklanır.
const PHOTO=(()=>{
// İngilizce Vikipedi madde adları. null olanlarda uygun fotoğraf yok, çizim kalır.
const WIKI={
"tr-su-boregi":"Su böreği","tr-patatesli-kol-boregi":null,"tr-kiymali-tepsi-boregi":"Börek","tr-ispanakli-borek":null,
"tr-talas-boregi":null,"tr-peynirli-milfoy":"Puff pastry","tr-sosisli-milfoy":"Sausage roll","tr-kiymali-milfoy-muska":null,
"tr-cig-borek":"Chebureki","tr-pacanga-boregi":"Paçanga böreği","tr-gozleme":"Gözleme","tr-peynirli-pogaca":"Pogača",
"tr-acma":"Açma","bk-burek":"Burek","bk-banitsa":"Banitsa","gr-tiropita":"Tiropita",
"fr-vol-au-vent":"Vol-au-vent","es-empanada-gallega":"Empanada","ru-pirozhki":"Pirozhki","ma-pastilla":"Pastilla",
"lb-fatayer":"Fatayer","tr-baklava":"Baklava","tr-laz-boregi":"Laz böreği","fr-mille-feuille":"Mille-feuille",
"fr-palmier":"Palmier","tr-haydari":"Haydari","tr-atom":null,"tr-saksuka":"Şakşuka",
"tr-yaprak-sarma":"Sarma (food)","tr-fava":null,"tr-cig-kofte":"Çiğ köfte","tr-mercimek-koftesi":"Mercimek köftesi",
"gr-tzatziki":"Tzatziki","gr-taramasalata":"Taramasalata","es-gazpacho":"Gazpacho","lb-hummus":"Hummus",
"lb-mutabbal":"Baba ghanoush","lb-muhammara":"Muhammara","ma-zaalouk":"Zaalouk","ir-mast-o-khiar":"Mast-o-khiar",
"ir-kashk-e-bademjan":"Kashk e bademjan","ge-pkhali":"Pkhali","ge-badrijani-nigvzit":null,"ru-selyodka-pod-shuboy":"Dressed herring",
"in-raita":"Raita","cn-pai-huang-gua":null,"jp-maki-sushi":"Makizushi","jp-edamame":"Edamame",
"mx-guacamole":"Guacamole","mx-pico-de-gallo":"Pico de gallo","pe-ceviche":"Ceviche","pe-causa-limena":"Causa limeña",
"bk-ajvar":"Ajvar","sk-gravlax":"Gravlax","tr-sigara-boregi":"Sigara böreği","gr-spanakopita":"Spanakopita",
"it-bruschetta":"Bruschetta","it-arancini":"Arancini","fr-gougeres":"Gougère","fr-soupe-a-l-oignon":"French onion soup",
"es-patatas-bravas":"Patatas bravas","es-gambas-al-ajillo":"Gambas al ajillo","lb-falafel":"Falafel","ma-harira":"Harira",
"ir-kuku-sabzi":"Kuku (food)","ge-khachapuri-adjaruli":"Khachapuri","ru-blini":"Blini","in-samosa":"Samosa",
"cn-spring-rolls":"Spring roll","cn-jiaozi":"Jiaozi","jp-gyoza":"Gyoza","jp-miso-soup":"Miso soup",
"th-tom-kha-gai":"Tom kha kai","th-satay":"Satay","mx-quesadilla":"Quesadilla","tr-icli-kofte":"Kibbeh",
"es-albondigas":"Albóndigas","kr-kimchi-jeon":"Kimchi-buchimgae","tr-kalamar-tava":null,"tr-hunkar-begendi":"Hünkâr beğendi",
"gr-moussaka":"Moussaka","it-lasagne-alla-bolognese":"Lasagna","it-risotto-ai-funghi":"Risotto","fr-boeuf-bourguignon":"Beef bourguignon",
"es-paella-de-marisco":"Paella","ma-chicken-tagine-with-preserved-lemon":"Tajine","ir-fesenjan":"Fesenjan","ge-khinkali":"Khinkali",
"ge-chakhokhbili":"Chakhokhbili","ru-pelmeni":"Pelmeni","ru-beef-stroganoff":"Beef Stroganoff","in-butter-chicken":"Butter chicken",
"in-palak-paneer":"Palak paneer","cn-kung-pao-chicken":"Kung Pao chicken","cn-mapo-tofu":"Mapo tofu","jp-chicken-teriyaki":"Teriyaki",
"th-pad-thai":"Pad thai","th-green-curry":"Green curry","mx-chicken-tacos":"Taco","pe-lomo-saltado":"Lomo saltado",
"pe-aji-de-gallina":"Ají de gallina","bk-cevapcici":"Ćevapi","bk-pljeskavica":"Pljeskavica","tr-inegol-kofte":"İnegöl köfte",
"tr-izmir-kofte":"İzmir köfte","tr-kadinbudu-kofte":"Kofta","lb-kafta":"Kofta","sk-kottbullar":"Swedish meatballs",
"it-polpette-al-sugo":"Meatball","in-lamb-kofta-curry":"Kofta","kr-tteokgalbi":"Tteok-galbi","tr-adana-kebab":"Adana kebabı",
"tr-kuzu-sis":"Shish kebab","gr-souvlaki":"Souvlaki","ru-shashlik":"Shashlik","kr-bulgogi":"Bulgogi",
"tr-kuzu-pirzola":null,"tr-kuzu-tandir":null,"tr-karniyarik":"Karnıyarık","tr-kagitta-levrek":null,
"tr-ic-pilav":"Pilaf","gr-horiatiki":"Greek salad","it-caprese":"Caprese salad","fr-gratin-dauphinois":"Gratin dauphinois",
"fr-ratatouille":"Ratatouille","lb-tabbouleh":"Tabbouleh","ma-vegetable-couscous":"Couscous","ir-tahdig":"Tahdig",
"ge-lobio":"Lobio","ru-olivier-salad":"Olivier salad","in-jeera-rice":"Jeera rice","cn-egg-fried-rice":"Fried rice",
"th-som-tam":"Green papaya salad","mx-elote":"Elote","pe-papa-a-la-huancaina":"Papa a la huancaína","bk-shopska-salad":"Shopska salad",
"tr-kabak-tatlisi":"Kabak tatlısı","gr-loukoumades":"Loukoumades","it-tiramisu":"Tiramisu","fr-creme-brulee":"Crème brûlée",
"es-churros-con-chocolate":"Churro","ma-moroccan-orange-salad":null,"ir-sholeh-zard":null,"in-gulab-jamun":"Gulab jamun",
"jp-dorayaki":"Dorayaki","th-mango-sticky-rice":"Mango sticky rice","es-sangria":"Sangria","lb-limonana":"Limonana",
"ma-moroccan-mint-tea":"Maghrebi mint tea","ru-kompot":"Kompot","in-masala-chai":"Masala chai","mx-agua-de-jamaica":"Agua de Jamaica",
"pe-chicha-morada":"Chicha morada"};
if(typeof EXTRA_WIKI!=="undefined")Object.assign(WIKI,EXTRA_WIKI);
const API="https://en.wikipedia.org/w/api.php?format=json&formatversion=2&origin=*&";
const OK_HOST=/^https:\/\/(upload|thumb)\.wikimedia\.org\//;
const CK="yilbasi-foto-v3",TTL=30*864e5,MISS=3*864e5;
let cache={};try{cache=JSON.parse(localStorage.getItem(CK)||"{}")}catch(e){}
const saveC=()=>{try{localStorage.setItem(CK,JSON.stringify(cache))}catch(e){}};
const own=new Map(),listeners=[];
let state="idle";// idle | loading | ok | blocked
const emit=id=>listeners.forEach(f=>f(id));
const strip=h=>{const d=document.createElement("div");d.innerHTML=String(h||"");return d.textContent.replace(/\s+/g," ").trim()};
function get(url,ms){const ac=typeof AbortController==="function"?new AbortController():null;const t=setTimeout(()=>ac&&ac.abort(),ms||12000);
  return fetch(url,ac?{signal:ac.signal}:{}).then(r=>{if(!r.ok)throw new Error("HTTP "+r.status);return r.json()}).finally(()=>clearTimeout(t))}
// --- Vikipedi: toplu yükleme ---
async function batch(ids){
  const titles=[...new Set(ids.map(id=>WIKI[id]))];
  const j=await get(API+"action=query&redirects=1&prop=pageimages&piprop=thumbnail|name&pithumbsize=640&pilicense=free&titles="+encodeURIComponent(titles.join("|")));
  const q=j&&j.query||{},fin={};
  for(const t of titles)fin[t]=t;
  for(const n of q.normalized||[])for(const t in fin)if(fin[t]===n.from)fin[t]=n.to;
  for(const r of q.redirects||[])for(const t in fin)if(fin[t]===r.from)fin[t]=r.to;
  const pages={};for(const p of q.pages||[])pages[p.title]=p;
  const now=Date.now();
  const norm={};for(const n of q.normalized||[])norm[n.from]=n.to;
  for(const id of ids){const p=pages[fin[WIKI[id]]];const u=p&&p.thumbnail&&p.thumbnail.source;
    cache[id]=u&&OK_HOST.test(u)?{u,f:p.pageimage||"",t:now,r:fin[WIKI[id]]!==(norm[WIKI[id]]||WIKI[id])?1:0}:{none:1,t:now};}
}
// Aynı fotoğraf birden çok yemeğe düşerse (madde başka bir maddeye yönleniyorsa) yalnızca kendi maddesi olan yemek alır.
function dedupe(){const by={};for(const id in cache){const c=cache[id];if(c&&c.u)(by[c.u]=by[c.u]||[]).push(id)}
  for(const ids of Object.values(by)){if(ids.length<2)continue;const keep=ids.find(id=>!cache[id].r)||ids[0];
    for(const id of ids)if(id!==keep)cache[id]={none:1,t:cache[id].t}}}
async function loadAll(){
  const now=Date.now();
  const need=Object.keys(WIKI).filter(id=>{if(!WIKI[id])return false;const c=cache[id];return !c||(c.u?now-c.t>TTL:now-c.t>MISS)});
  dedupe();
  if(!need.length){state="ok";emit(null);return}
  state="loading";emit(null);
  let failed=0;
  for(let i=0;i<need.length;i+=50){
    try{await batch(need.slice(i,i+50));dedupe();saveC();paintAll()}catch(e){failed++}
  }
  dedupe();saveC();
  state=failed&&failed*50>=need.length?"blocked":"ok";emit(null);paintAll();
}
// Fotoğrafın sahibi ve lisansı: tarif açılınca bir kez sorulur.
const credits={};
async function loadCredit(id){const c=cache[id];if(!c||!c.u||!c.f||c.a||credits[id])return;credits[id]=1;
  try{const j=await get(API+"action=query&prop=imageinfo&iiprop=extmetadata|url&titles="+encodeURIComponent("File:"+c.f));
    const ii=j.query.pages[0].imageinfo[0],m=ii.extmetadata||{};
    c.a=strip(m.Artist&&m.Artist.value).slice(0,120)||"Bilinmiyor";c.l=strip(m.LicenseShortName&&m.LicenseShortName.value).slice(0,40)||"serbest lisans";
    c.p=/^https:\/\/(commons\.wikimedia|en\.wikipedia)\.org\//.test(ii.descriptionurl||"")?ii.descriptionurl:"";saveC();emit(id)}catch(e){}}
// --- kendi fotoğrafın (IndexedDB) ---
let dbp=null;const LK="yilbasi-foto-ben-";
function db(){if(dbp)return dbp;dbp=new Promise((res,rej)=>{try{const q=indexedDB.open("yilbasi-sofram",1);q.onupgradeneeded=()=>q.result.createObjectStore("foto");q.onsuccess=()=>res(q.result);q.onerror=()=>rej(q.error)}catch(e){rej(e)}});return dbp}
function tx(mode,fn){return db().then(d=>new Promise((res,rej)=>{const t=d.transaction("foto",mode),s=t.objectStore("foto");const r=fn(s);t.oncomplete=()=>res(r&&r.result);t.onerror=()=>rej(t.error)}))}
async function loadOwn(){try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith(LK))own.set(k.slice(LK.length),localStorage.getItem(k))}}catch(e){}
  try{const d=await db();await new Promise(res=>{const t=d.transaction("foto","readonly").objectStore("foto").openCursor();t.onsuccess=()=>{const c=t.result;if(c){own.set(c.key,c.value);c.continue()}else res()};t.onerror=()=>res()})}catch(e){}paintAll()}
function shrink(file){return new Promise((res,rej)=>{const fr=new FileReader();fr.onerror=()=>rej(fr.error);fr.onload=()=>{const im=new Image();im.onerror=()=>rej(new Error("resim"));im.onload=()=>{
  const k=Math.min(1,900/Math.max(im.width,im.height)),cv=document.createElement("canvas");cv.width=Math.round(im.width*k);cv.height=Math.round(im.height*k);
  cv.getContext("2d").drawImage(im,0,0,cv.width,cv.height);res(cv.toDataURL("image/jpeg",.82))};im.src=fr.result};fr.readAsDataURL(file)})}
async function setOwn(id,file){const url=await shrink(file);own.set(id,url);try{await tx("readwrite",s=>s.put(url,id))}catch(e){try{localStorage.setItem(LK+id,url)}catch(e2){}}paint(id);emit(id);return url}
async function delOwn(id){own.delete(id);try{localStorage.removeItem(LK+id)}catch(e){}try{await tx("readwrite",s=>s.delete(id))}catch(e){}paint(id);emit(id)}
// --- gösterme ---
function src(id){if(own.has(id))return{u:own.get(id),own:1};const c=cache[id];return c&&c.u?c:null}
const art=id=>ART.draw(id,CUISINES[id.split("-")[0]].renk);
function fill(el){const id=el.dataset.pic,s=src(id);
  if(!s){if(el.dataset.ph||!el.firstChild){el.innerHTML=art(id);delete el.dataset.ph;el.classList.remove("photo")}return}
  if(el.dataset.ph===s.u)return;
  const img=new Image();img.alt="";img.decoding="async";img.loading="lazy";img.referrerPolicy="no-referrer";
  img.onerror=()=>{if(!s.own&&cache[id]===s){cache[id]={none:1,t:Date.now()};saveC()}delete el.dataset.ph;el.classList.remove("photo");el.innerHTML=art(id)};
  img.src=s.u;el.replaceChildren(img);el.dataset.ph=s.u;el.classList.add("photo")}
function paint(id){for(const el of document.querySelectorAll(`[data-pic="${CSS.escape(id)}"]`))fill(el)}
function paintAll(){for(const el of document.querySelectorAll("[data-pic]"))fill(el)}
function apply(root){for(const el of (root||document).querySelectorAll("[data-pic]"))fill(el)}
function credit(id){const s=src(id);if(!s)return null;if(s.own)return{own:1};loadCredit(id);return{a:s.a,l:s.l,p:s.p,f:s.f}}
loadOwn();loadAll();
return{apply,credit,setOwn,delOwn,hasOwn:id=>own.has(id),has:id=>!!src(id),onChange:f=>listeners.push(f),state:()=>state,retry:()=>{for(const k in cache)if(cache[k].none)delete cache[k];saveC();loadAll()}};
})();
