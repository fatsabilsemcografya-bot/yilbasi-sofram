// Yılbaşı Sofram: yemekleri adet adet seçip karışık tabaklar kurma, tarifler ve birleşik alışveriş listesi.
// Veriler js/data.js, çizimler js/art.js, fotoğraflar js/photos.js içindedir.
{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const lc=s=>String(s).toLocaleLowerCase("tr");
const byId=Object.fromEntries(DISHES.map(x=>[x.id,x]));
const GRP={};for(const s of SECTIONS)for(const [k,[ad,ids]] of Object.entries(s.gr))GRP[k]={ad,sec:s.k,ids:ids.split(" ").filter(id=>byId[id])};
const SEC_AD={meze:"Mezeler",hamurisi:"Hamur işleri",tavuk:"Tavuklar",et:"Etler",deniz:"Deniz ürünleri",diger:"Pilav, tatlı ve içecek"};

// --- Birimler: bir kişiye kaç adet/kaşık/dilim düşer ---
const UG={yogurt:["kaşık",3],ezme:["kaşık",3],zeytinyagli:["kaşık",3],deniz:["porsiyon",1],kofmeze:["adet",3],borek:["adet",3],
  sicakmeze:["porsiyon",1],corba:["kase",1],kofte:["adet",4],kebap:["şiş",1],firin:["porsiyon",1],sote:["porsiyon",1],hamur:["adet",6],
  tavuk:["porsiyon",1],balik:["porsiyon",1],borekler:["dilim",1],milfoy:["adet",2],pogaca:["adet",2],dunyahamur:["adet",2],
  hamurtatli:["dilim",1],etsiz:["porsiyon",1],salata:["porsiyon",1],pilav:["porsiyon",1],tatli:["porsiyon",1],icecek:["bardak",1]};
const UID={"tr-yaprak-sarma":["adet",5],"jp-maki-sushi":["adet",4],"jp-edamame":["porsiyon",1],"pe-causa-limena":["dilim",1],
  "ge-khachapuri-adjaruli":["dilim",1],"ru-blini":["adet",2],"mx-quesadilla":["dilim",2],"it-bruschetta":["adet",2],"cn-spring-rolls":["adet",2],
  "in-samosa":["adet",2],"it-arancini":["adet",2],"th-satay":["şiş",2],"ir-kuku-sabzi":["dilim",1],"kr-kimchi-jeon":["dilim",2],
  "bk-pljeskavica":["adet",1],"lb-kafta":["şiş",2],"sk-kottbullar":["adet",5],"kr-tteokgalbi":["adet",1],"tr-icli-kofte":["adet",2],
  "in-lamb-kofta-curry":["porsiyon",1],"tr-kuzu-pirzola":["adet",2],"kr-bulgogi":["porsiyon",1],"it-lasagne-alla-bolognese":["dilim",1],
  "gr-moussaka":["dilim",1],"tr-sigara-boregi":["adet",3],"tr-pacanga-boregi":["adet",2],"tr-cig-borek":["adet",1],"tr-gozleme":["adet",1],
  "ma-pastilla":["dilim",1],"tr-baklava":["dilim",3],"fr-palmier":["adet",3],"gr-loukoumades":["adet",5],"es-churros-con-chocolate":["adet",3],
  "in-gulab-jamun":["adet",2],"jp-dorayaki":["adet",1],"it-tiramisu":["dilim",1],"fr-mille-feuille":["dilim",1],"ru-pelmeni":["adet",8]};
if(typeof EXTRA_UID!=="undefined")Object.assign(UID,EXTRA_UID);
const unit=x=>UID[x.id]||UG[x.og||x.g[0]]||(x.t==="icecek"?["bardak",1]:["porsiyon",1]);
const amt=(x,q)=>q+" "+unit(x)[0];

// --- Durum ---
const KEY="yilbasi-sofram-v2",OLD="yilbasi-sofram-v1";
const uid=()=>Math.random().toString(36).slice(2,9);
let st=null;
try{st=JSON.parse(localStorage.getItem(KEY)||"null")}catch(e){}
if(!st||!Array.isArray(st.plates)){
  st={plates:[],active:"",checked:{},open:{},sec:"meze"};
  try{const o=JSON.parse(localStorage.getItem(OLD)||"null");
    if(o&&Array.isArray(o.menu)&&o.menu.length){const items={};for(const id of o.menu)if(byId[id])items[id]=unit(byId[id])[1];
      st.plates.push({id:uid(),name:"Menüm",count:Math.max(1,+o.guests||1),items});}}catch(e){}
}
st.checked=st.checked||{};st.open=st.open||{};if(!SEC_AD[st.sec])st.sec="meze";
for(const p of st.plates){for(const id in p.items)if(!byId[id]||!(p.items[id]>0))delete p.items[id];p.count=Math.max(1,Math.min(99,p.count|0||1))}
if(!st.plates.length)st.plates.push({id:uid(),name:"Karışık tabak",count:1,items:{}});
if(!st.plates.some(p=>p.id===st.active))st.active=st.plates[0].id;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(st))}catch(e){}};
save();
const plate=id=>st.plates.find(p=>p.id===id);
const act=()=>plate(st.active);
const kinds=p=>Object.keys(p.items).length;

// --- Miktarlar ---
function parseIng(str){const [l,name]=str.split("|");const m=l.trim().match(/^([\d.]+)\s*(.*)$/);return m?{q:parseFloat(m[1]),u:m[2],n:name.trim()}:{q:null,u:"",n:name.trim()}}
const FR={0.25:"¼",0.5:"½",0.75:"¾"};
function fmtQ(q,u){
  if(/^(g|ml)$/.test(u)){q=q>=100?Math.round(q/10)*10:Math.round(q/5)*5||5}
  else if(/^(kg|lt)$/.test(u)){q=Math.round(q*10)/10}
  else if(/^(adet|demet|tutam)$/.test(u)){q=Math.max(0.5,Math.round(q*2)/2)}
  else if(/^(diş|dal|sap|baş|dilim|yaprak|paket|parça)$/.test(u)){q=Math.max(1,Math.round(q))}
  else{q=Math.max(0.25,Math.round(q*4)/4)}
  if(u==="g"&&q>=1000){q=Math.round(q/100)/10;u="kg"}
  if(u==="ml"&&q>=1000){q=Math.round(q/100)/10;u="lt"}
  const w=Math.floor(q),f=+(q-w).toFixed(2);
  const s=FR[f]&&!/^(kg|lt)$/.test(u)?(w?w+" ":"")+FR[f]:String(q).replace(".",",");
  return s+(u?" "+u:"");
}
// Bir yemekten bütün tabaklarda toplam kaç birim var, bu kaç kişilik eder
const totalUnits=id=>st.plates.reduce((s,p)=>s+(p.items[id]||0)*p.count,0);
const servings=x=>totalUnits(x.id)/unit(x)[1];
const fmtK=k=>{const r=Math.round(k*2)/2;return String(r).replace(".",",")};

// --- Çizim yardımcıları ---
const stepHTML=(x)=>{const q=act().items[x.id]||0;
  return q?`<div class="stepper on"><button type="button" data-act="dec" data-id="${x.id}" aria-label="${esc(x.n)}: bir azalt">−</button><span class="sv"><b>${q}</b> ${esc(unit(x)[0])}</span><button type="button" data-act="inc" data-id="${x.id}" aria-label="${esc(x.n)}: bir artır">+</button></div>`
  :`<button class="addbtn" type="button" data-act="inc" data-id="${x.id}">+ Ekle <small>1 ${esc(unit(x)[0])}</small></button>`};
const meta=x=>`${esc(CUISINES[x.c].ad)} · ${x.m} dk${x.v?' · <span class="veg">vejetaryen</span>':""}`;
const card=x=>`<article class="card${act().items[x.id]?" picked":""}" data-card="${x.id}">
  <button class="pic" type="button" data-pic="${x.id}" data-act="open" data-id="${x.id}" aria-label="${esc(x.n)} tarifini aç"></button>
  <div class="cb"><h3><button type="button" data-act="open" data-id="${x.id}">${esc(x.n)}</button></h3><p class="meta">${meta(x)}</p>
  <div class="stepwrap" data-step="${x.id}">${stepHTML(x)}</div></div></article>`;
function refreshDish(id){const x=byId[id];
  for(const el of $$(`[data-step="${id}"]`))el.innerHTML=stepHTML(x);
  for(const el of $$(`[data-card="${id}"]`))el.classList.toggle("picked",!!act().items[id]);
  if(sheetId===id)renderSheetIng();
}

// --- Yemekler ---
const cs=$("#cuisine");
cs.innerHTML+=Object.entries(CUISINES).sort((a,b)=>a[1].ad.localeCompare(b[1].ad,"tr")).map(([k,c])=>`<option value="${k}">${esc(c.ad)} (${DISHES.filter(x=>x.c===k).length})</option>`).join("");
$("#pills").innerHTML=SECTIONS.map(s=>`<button type="button" role="tab" class="pill" data-act="sec" data-sec="${s.k}">${esc(SEC_AD[s.k])}</button>`).join("");
let fQ="",fC="",fV=false;
const pass=x=>(!fC||x.c===fC)&&(!fV||x.v);
function matchQ(x,q){return lc(x.n+" "+x.o+" "+CUISINES[x.c].ad).includes(q)||x.i.some(i=>lc(i.split("|")[1]).includes(q))}
function renderList(){
  for(const b of $$(".pill")){const on=!fQ&&b.dataset.sec===st.sec;b.classList.toggle("on",on);b.setAttribute("aria-selected",on)}
  const L=$("#list");
  if(fQ){const q=lc(fQ.trim());const r=DISHES.filter(x=>pass(x)&&matchQ(x,q));
    L.innerHTML=`<p class="count">“${esc(fQ.trim())}” için ${r.length} yemek</p>`+(r.length?`<div class="grid">${r.map(card).join("")}</div>`:`<div class="empty">Bu aramaya uyan yemek yok. Başka bir kelime dene.</div>`);
  }else{const s=SECTIONS.find(s=>s.k===st.sec);let n=0;
    const html=Object.entries(s.gr).map(([k,[ad]])=>{const ds=GRP[k].ids.map(id=>byId[id]).filter(pass);if(!ds.length)return"";n+=ds.length;
      const open=st.open[k]!==0;
      return `<details class="grp" data-g="${k}"${open?" open":""}><summary><span>${esc(ad)}</span><small>${ds.length}</small></summary><div class="grid">${ds.map(card).join("")}</div></details>`}).join("");
    L.innerHTML=n?html:`<div class="empty">Bu bölümde seçtiğin süzgece uyan yemek yok.</div>`;
  }
  PHOTO.apply(L);
}
$("#list").addEventListener("toggle",e=>{const d=e.target.closest&&e.target.closest("details.grp");if(!d)return;st.open[d.dataset.g]=d.open?1:0;save()},true);
let qt;$("#q").addEventListener("input",e=>{clearTimeout(qt);qt=setTimeout(()=>{fQ=e.target.value;renderList()},150)});
cs.onchange=()=>{fC=cs.value;renderList()};
$("#veg").onchange=e=>{fV=e.target.checked;renderList()};

function photoNote(){const s=PHOTO.state(),n=$("#photonote");
  if(s==="blocked"){n.hidden=false;n.innerHTML=`Vikipedi fotoğraflarına şu an ulaşılamadı, yemeklerin çizimleri görünüyor. <button type="button" class="link" data-act="retry">Tekrar dene</button>`}
  else if(s==="loading"){n.hidden=false;n.textContent="Fotoğraflar Vikipedi'den yükleniyor…"}
  else n.hidden=true}
PHOTO.onChange(id=>{if(id===null)photoNote();if(sheetId&&(id===sheetId||id===null))renderCredit()});

// --- Tabaklar ---
function change(pid,id,d){const p=plate(pid);if(!p)return;const q=Math.max(0,Math.min(99,(p.items[id]||0)+d));
  if(q)p.items[id]=q;else delete p.items[id];save();refreshDish(id);renderBar();renderPlates();renderShop();
  if(d>0&&q===1&&pid===st.active)toast(`${byId[id].n} “${p.name}” tabağına eklendi`)}
function renderBar(){const p=act(),sel=$("#activeSel");
  sel.innerHTML=st.plates.map(x=>`<option value="${x.id}"${x.id===st.active?" selected":""}>${esc(x.name)}</option>`).join("");
  const k=kinds(p),pieces=Object.values(p.items).reduce((a,b)=>a+b,0);
  $("#pbsum").textContent=k?`${k} çeşit, ${pieces} parça${p.count>1?` · ${p.count} tabak`:""}`:"Tabak boş, yemeklerdeki + ile ekle";
  $("#platebar").hidden=location.hash==="#tabaklar"||location.hash==="#alisveris";
  const tot=st.plates.reduce((a,p)=>a+kinds(p),0),b=$("#nb-plates");b.hidden=!tot;b.textContent=tot;
}
$("#activeSel").onchange=e=>{st.active=e.target.value;save();renderAll()};
function plateRow(p,x){const q=p.items[x.id];
  return `<li class="prow"><button class="thumb" type="button" data-pic="${x.id}" data-act="open" data-id="${x.id}" aria-label="${esc(x.n)} tarifini aç"></button>
  <div class="pn"><button type="button" class="link name" data-act="open" data-id="${x.id}">${esc(x.n)}</button><small>${esc(CUISINES[x.c].ad)}${p.count>1?` · toplam ${amt(x,q*p.count)}`:""}</small></div>
  <div class="stepper on sm"><button type="button" data-act="pdec" data-p="${p.id}" data-id="${x.id}" aria-label="${esc(x.n)}: bir azalt">−</button><span class="sv"><b>${q}</b> ${esc(unit(x)[0])}</span><button type="button" data-act="pinc" data-p="${p.id}" data-id="${x.id}" aria-label="${esc(x.n)}: bir artır">+</button></div>
  <button class="rm" type="button" data-act="prm" data-p="${p.id}" data-id="${x.id}" aria-label="${esc(x.n)} tabaktan çıkar">×</button></li>`}
function renderPlates(){
  const tot=st.plates.reduce((a,p)=>a+(kinds(p)?p.count:0),0);
  $("#plsub").textContent=st.plates.length>1||tot?`${st.plates.length} tabak çeşidi, toplam ${tot} tabak hazırlanacak. + ile eklediklerin seçili tabağa gider.`:"Yemekler'de + ile eklediklerin buradaki seçili tabağa gider.";
  $("#plates").innerHTML=st.plates.map(p=>{const ids=Object.keys(p.items),on=p.id===st.active;
    const groups={};for(const id of ids){const s=GRP[byId[id].g[0]];const k=s?s.sec:"diger";(groups[k]=groups[k]||[]).push(byId[id])}
    const body=ids.length?Object.entries(groups).map(([k,xs])=>`<h4>${esc(SEC_AD[k]||"Diğer")}</h4><ul>${xs.map(x=>plateRow(p,x)).join("")}</ul>`).join("")
      :`<div class="empty sm">Bu tabak boş. <a href="#yemekler" data-act="activate" data-p="${p.id}">Yemekler'e git</a> ve + ile ekle.</div>`;
    return `<section class="plate${on?" on":""}" data-plate="${p.id}">
      <header class="ph"><input class="pname" value="${esc(p.name)}" data-p="${p.id}" aria-label="Tabağın adı" maxlength="40">
        ${on?'<span class="tag">Eklemeler buraya</span>':`<button type="button" class="btn sm" data-act="activate" data-p="${p.id}">Buna ekle</button>`}</header>
      <div class="pcount"><span>Bu tabaktan kaç tane?</span><div class="stepper on sm"><button type="button" data-act="cdec" data-p="${p.id}" aria-label="Bir tabak az">−</button><span class="sv"><b>${p.count}</b> tabak</span><button type="button" data-act="cinc" data-p="${p.id}" aria-label="Bir tabak fazla">+</button></div></div>
      ${body}
      <footer class="pf"><button type="button" class="btn ghost sm" data-act="dup" data-p="${p.id}">Kopyasını oluştur</button>${st.plates.length>1?`<button type="button" class="btn ghost sm danger" data-act="del" data-p="${p.id}">Tabağı sil</button>`:ids.length?`<button type="button" class="btn ghost sm danger" data-act="empty" data-p="${p.id}">Tabağı boşalt</button>`:""}</footer>
    </section>`}).join("");
  PHOTO.apply($("#plates"));
}
$("#plates").addEventListener("change",e=>{const i=e.target.closest(".pname");if(!i)return;const p=plate(i.dataset.p);p.name=i.value.trim()||"Tabak";i.value=p.name;save();renderBar()});

// --- Alışveriş ---
function shopList(){
  const items={},pantry=new Set();let n=0;
  for(const x of DISHES){const sv=servings(x);if(!sv)continue;n++;const f=sv/x.k;
    for(const g of x.i.map(parseIng)){
      if(g.q==null){g.n.split(",").map(s=>s.trim()).filter(Boolean).forEach(s=>pantry.add(lc(s)));continue}
      let q=g.q*f,u=g.u;if(u==="kg"){q*=1000;u="g"}if(u==="lt"){q*=1000;u="ml"}
      const k=lc(g.n)+"|"+u;(items[k]=items[k]||{n:g.n,u,q:0,from:new Set()}).q+=q;items[k].from.add(x.n)}}
  return{n,items:Object.entries(items).sort((a,b)=>a[1].n.localeCompare(b[1].n,"tr")),pantry:[...pantry].sort((a,b)=>a.localeCompare(b,"tr"))};
}
function renderShop(){const {n,items,pantry}=shopList();
  $("#copyshop").hidden=!n;const b=$("#nb-shop");b.hidden=!n;b.textContent=items.length;
  if(!n){$("#shopsub").textContent="";$("#shop").innerHTML=`<div class="empty">Tabaklarına yemek ekleyince malzemeler burada tek liste olarak çıkar.</div>`;return}
  $("#shopsub").textContent=`${n} yemek, bütün tabaklarındaki adetlere göre hesaplandı. Aldıklarını işaretle.`;
  const li=(k,label,q,from)=>{const on=!!st.checked[k];return `<li><label><input type="checkbox" data-k="${esc(k)}"${on?" checked":""}><span class="${on?"done":""}">${esc(label)}${from?`<small>${esc(from)}</small>`:""}</span>${q?`<b class="q ${on?"done":""}">${esc(q)}</b>`:""}</label></li>`};
  $("#shop").innerHTML=`<ul class="shop">${items.map(([k,v])=>li(k,v.n,fmtQ(v.q,v.u),[...v.from].join(", "))).join("")}</ul>${pantry.length?`<h3>Dolapta var mı?</h3><ul class="shop">${pantry.map(p=>li("p|"+p,p.charAt(0).toLocaleUpperCase("tr")+p.slice(1),"","")).join("")}</ul>`:""}`;
}
$("#shop").addEventListener("change",e=>{const k=e.target.dataset.k;if(!k)return;if(e.target.checked)st.checked[k]=1;else delete st.checked[k];save();renderShop()});
$("#copyshop").onclick=()=>{const {items,pantry}=shopList();
  const plates=st.plates.filter(kinds).map(p=>`${p.name} × ${p.count}: `+Object.entries(p.items).map(([id,q])=>`${byId[id].n} ${amt(byId[id],q)}`).join(", ")).join("\n");
  copy("Yılbaşı alışveriş listesi\n\n"+plates+"\n\n"+items.filter(([k])=>!st.checked[k]).map(([,v])=>"☐ "+v.n+" – "+fmtQ(v.q,v.u)).join("\n")+(pantry.length?"\n\nDolapta kontrol et: "+pantry.join(", "):""))};
function copy(text){const fb=$("#shopfb");fb.innerHTML="";
  const show=()=>{fb.innerHTML=`<p class="sub">Kopyalama izni yok; metni buradan seçip kopyalayabilirsin.</p><textarea class="fallback" readonly>${esc(text)}</textarea>`;fb.querySelector("textarea").select()};
  try{navigator.clipboard.writeText(text).then(()=>toast("Liste kopyalandı"),show)}catch(e){show()}}

// --- Tarif ---
let sheetId=null,sheetP=null,lastFocus=null;
function openSheet(id){const x=byId[id];if(!x)return;sheetId=id;lastFocus=document.activeElement;
  const sv=servings(x);sheetP=sv?Math.max(1,Math.round(sv*2)/2):x.k;
  $("#sheetbody").innerHTML=`<div class="shpic" data-pic="${x.id}"></div><p class="credit" id="credit"></p>
  <div class="shin"><p class="kicker">${meta(x)} · ${esc((GRP[x.g[0]]||{}).ad||TYPES[x.t])}</p>
  <h2 id="sh-title">${esc(x.n)}</h2>${lc(x.o)!==lc(x.n)?`<p class="orig">${esc(x.o)}</p>`:""}${typeof INSPIRE!=="undefined"&&INSPIRE[x.id]?`<p class="insp">İlham: ${esc(INSPIRE[x.id])}</p>`:""}
  <div class="shadd"><span>“<span id="shplate"></span>” tabağında:</span><div class="stepwrap" data-step="${x.id}">${stepHTML(x)}</div></div>
  <div class="inghead"><h3>Malzemeler</h3><div class="stepper on sm"><button type="button" data-act="sp" data-d="-1" aria-label="Bir kişi az">−</button><span class="sv" id="shk"></span><button type="button" data-act="sp" data-d="1" aria-label="Bir kişi fazla">+</button></div></div>
  <p class="sub" id="shnote"></p><ul class="ing" id="shing"></ul>
  <h3>Yapılışı</h3><ol class="steps">${x.s.map(s=>`<li>${esc(s)}</li>`).join("")}</ol>
  <div class="own"><label class="btn ghost sm"><input type="file" accept="image/*" id="ownfile" hidden> <span id="ownlbl"></span></label><button type="button" class="btn ghost sm danger" id="owndel" hidden>Fotoğrafımı kaldır</button></div></div>`;
  $("#shplate").textContent=act().name;
  PHOTO.apply($("#sheetbody"));renderCredit();renderSheetIng();renderOwn();
  $("#sheet").hidden=false;document.body.classList.add("noscroll");$("#sheet .sheet").focus();
  $("#ownfile").onchange=async e=>{const f=e.target.files[0];if(!f)return;try{await PHOTO.setOwn(id,f);renderOwn();renderCredit();toast("Fotoğrafın eklendi")}catch(err){toast("Bu dosya açılamadı")}};
  $("#owndel").onclick=async()=>{await PHOTO.delOwn(id);renderOwn();renderCredit()};
}
function renderOwn(){const has=PHOTO.hasOwn(sheetId);$("#ownlbl").textContent=has?"Fotoğrafımı değiştir":"Kendi fotoğrafını ekle";$("#owndel").hidden=!has}
function renderCredit(){const el=$("#credit");if(!el)return;const c=PHOTO.credit(sheetId);
  if(!c){el.textContent=PHOTO.state()==="blocked"?"Fotoğraf yüklenemedi, çizim gösteriliyor.":"Bu yemeğin serbest lisanslı fotoğrafı yok, çizim gösteriliyor.";return}
  if(c.own){el.textContent="Senin fotoğrafın";return}
  const who=c.a?`${esc(c.a)}${c.l?", "+esc(c.l):""}`:"Vikipedi";
  el.innerHTML=`Fotoğraf: ${who}`+(c.p?` · <a href="${esc(c.p)}" target="_blank" rel="noopener">kaynak</a>`:"")}
function renderSheetIng(){if(!sheetId)return;const x=byId[sheetId],sv=servings(x);
  $("#shk").textContent=fmtK(sheetP)+" kişilik";
  $("#shnote").textContent=sv?`Tabaklarındaki toplam ${amt(x,totalUnits(x.id))} yaklaşık ${fmtK(sv)} kişilik eder. Bir kişiye ${amt(x,unit(x)[1])} saydık.`:`Tarif ${x.k} kişilik. Tabağa ekleyince miktarlar ona göre ayarlanır.`;
  $("#shing").innerHTML=x.i.map(parseIng).map(g=>`<li><span>${esc(g.n)}</span><b>${g.q==null?"":esc(fmtQ(g.q*sheetP/x.k,g.u))}</b></li>`).join("")}
function closeSheet(){if(!sheetId)return;sheetId=null;$("#sheet").hidden=true;document.body.classList.remove("noscroll");if(lastFocus&&lastFocus.focus)try{lastFocus.focus()}catch(e){}}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeSheet()});

// --- Tıklamalar ---
document.addEventListener("click",e=>{const b=e.target.closest("[data-act]");if(!b)return;const a=b.dataset.act,id=b.dataset.id,p=b.dataset.p;
  switch(a){
    case"inc":change(st.active,id,1);break;
    case"dec":change(st.active,id,-1);break;
    case"pinc":change(p,id,1);break;
    case"pdec":change(p,id,-1);break;
    case"prm":change(p,id,-99);break;
    case"open":openSheet(id);break;
    case"close":closeSheet();break;
    case"sec":st.sec=b.dataset.sec;fQ="";$("#q").value="";save();renderList();window.scrollTo({top:0});break;
    case"sp":sheetP=Math.max(1,Math.min(60,Math.round(sheetP)+ +b.dataset.d));renderSheetIng();break;
    case"cinc":case"cdec":{const pl=plate(p);pl.count=Math.max(1,Math.min(99,pl.count+(a==="cinc"?1:-1)));save();renderPlates();renderBar();renderShop();if(sheetId)renderSheetIng();break}
    case"activate":st.active=p;save();renderAll();if(b.tagName!=="A")toast(`Eklemeler artık “${act().name}” tabağına`);break;
    case"newplate":{const n=st.plates.length+1;const pl={id:uid(),name:"Tabak "+n,count:1,items:{}};st.plates.push(pl);st.active=pl.id;save();renderAll();
      const i=$(`.pname[data-p="${pl.id}"]`);if(i){i.focus();i.select()}break}
    case"dup":{const s=plate(p);const pl={id:uid(),name:(s.name+" (kopya)").slice(0,40),count:s.count,items:{...s.items}};st.plates.splice(st.plates.indexOf(s)+1,0,pl);save();renderAll();toast("Tabağın kopyası oluşturuldu");break}
    case"del":case"empty":if(!b.dataset.sure){b.dataset.sure=1;b.textContent="Emin misin? Tekrar dokun";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent=a==="del"?"Tabağı sil":"Tabağı boşalt"}},4000);break}
      if(a==="del"){st.plates=st.plates.filter(x=>x.id!==p);if(st.active===p)st.active=st.plates[0].id}else plate(p).items={};
      save();renderAll();toast(a==="del"?"Tabak silindi":"Tabak boşaltıldı");break;
    case"retry":PHOTO.retry();break;
  }
});

// --- Diğer ---
let tt;function toast(m){const t=$("#toast");t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),2200)}
function route(){const v=(location.hash||"#yemekler").slice(1);const ok=["yemekler","tabaklar","alisveris"].includes(v)?v:"yemekler";
  for(const s of $$(".view"))s.hidden=s.id!=="v-"+ok;
  for(const a of $$(".tabs a"))a.classList.toggle("on",a.dataset.v===ok);
  closeSheet();renderBar()}
function renderAll(){renderList();renderPlates();renderShop();renderBar()}
window.addEventListener("hashchange",()=>{route();window.scrollTo(0,0)});
renderAll();route();photoNote();
}
