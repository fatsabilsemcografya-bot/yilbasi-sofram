// Yemek çizimleri: her yemek için koddan üretilen, üstten bakış bir tabak çizimi (SVG).
// Fotoğraf değildir; renkler ve şekiller yemeğin görünüşünü kabaca anlatır.
const ART=(()=>{
const P={yog:"#f7f2e6",oil:"#d9a52b",dill:"#6fa83c",herb:"#4f8f34",red:"#c63a24",chili:"#9e1d12",humus:"#e2c48e",walnut:"#7a4a2a",
eggp:"#4a2340",tom:"#de4a2f",lemon:"#f4d64a",green:"#5f9a3d",cuc:"#8cc15a",pink:"#f1a5a0",black:"#2a2522",olive:"#4b4a2a",
meat:"#7c3a1e",dark:"#5a2814",gold:"#d99a35",crust:"#c9822e",rice:"#f5ecd6",saffron:"#f2b632",white:"#fbf9f2",cream:"#f1e2c0",
orange:"#e8782a",salmon:"#f2875a",avo:"#8fb339",nori:"#1f3a2b",choc:"#4a2a1a",tortilla:"#e8c47a",corn:"#f2c230",onion:"#f3ecf0",
redon:"#a0306a",chick:"#e9cf9a",bean:"#7a2a20",curry:"#e0782a",tea:"#c9862a",wine:"#7a1730",mint:"#4fa15a",berry:"#a3123a"};
const C=c=>P[c]||c;
const T={
"tr-su-boregi":["squares","#e6b25a","#f4ead0"],"tr-patatesli-kol-boregi":["spiral","#d99a35","#2a2522"],"tr-kiymali-tepsi-boregi":["squares","#d6973e","#7c3a1e"],
"tr-ispanakli-borek":["squares","#dca552","#3f7a3a","#e9d6a0"],"tr-talas-boregi":["cups","#e3a84a","#8a4a24","#6fa83c"],"tr-peynirli-milfoy":["tri","#e8b65a"],
"tr-sosisli-milfoy":["roll","#e3ab4f","#c63a24"],"tr-kiymali-milfoy-muska":["tri","#dda048","yog"],"tr-cig-borek":["moons","#e2b866","yog"],
"tr-pacanga-boregi":["roll","#c98a3a","#de4a2f"],"tr-gozleme":["folded","#e6c27e","#f7f2e6"],"tr-peynirli-pogaca":["moons","#d9963a",null,"#2a2522"],
"tr-acma":["knots","#d99a35","#f3e6c8"],"bk-burek":["spiral","#c98a3a"],"bk-banitsa":["squares","#e0b05a","#f7f2e6"],"gr-tiropita":["tri","#e0a848","yog"],
"fr-vol-au-vent":["cups","#e8b65a","#f1e2c0","#8a5a3a"],"es-empanada-gallega":["squares","#c98a3a","#c0391e"],"ru-pirozhki":["moons","#c47a2e","#f1e2c0"],
"ma-pastilla":["pie","#c98a3a","#a0622a"],"lb-fatayer":["tri","#d9a55a","#3f7a3a"],"tr-baklava":["diamonds","#d39a3a","#6aa03a","#6aa03a"],
"tr-laz-boregi":["squares","#e2ac52","#f7efd8"],"fr-mille-feuille":["cake","#f7f2e6","#e0b060","#f3e6c8"],"fr-palmier":["palms","#c98a3a"],
"tr-haydari":["dip","yog","oil","dill"],"tr-atom":["dip","yog","#c2361f","chili"],"tr-saksuka":["bowl","tom","eggp","green"],
"tr-yaprak-sarma":["sarma","#5a7a32","lemon"],"tr-fava":["block","#dcc56a","dill","lemon"],"tr-cig-kofte":["kofte","#a2341f","#6fae3e","lemon",1],
"tr-mercimek-koftesi":["kofte","#e08a3a","#6fae3e","lemon",1],"gr-tzatziki":["dip","yog","oil","cuc"],"gr-taramasalata":["dip","pink","oil","black"],
"es-gazpacho":["bowl","#d23b2a","cuc","oil"],"lb-hummus":["dip","humus","oil","red"],"lb-mutabbal":["dip","#cdb48d","oil","berry"],
"lb-muhammara":["dip","#b6402a","oil","walnut"],"ma-zaalouk":["dip","#a8462e","oil","herb"],"ir-mast-o-khiar":["dip","yog","cuc","#c04a6a"],
"ir-kashk-e-bademjan":["dip","#a37a52","cream","walnut"],"ge-pkhali":["balls","#3f7a3a",null,"berry"],"ge-badrijani-nigvzit":["sarma","eggp","cream","berry"],
"ru-selyodka-pod-shuboy":["dip","#8c2a5a",null,"#f0c84a"],"in-raita":["dip","yog","cuc","#a0522d"],"cn-pai-huang-gua":["salad","#5f9a3d","#e7f0c8","red"],
"jp-maki-sushi":["sushi","nori","salmon","avo"],"jp-edamame":["pods","#6cae3e"],"mx-guacamole":["dip","avo","tom","#f0e6c8","chips"],
"mx-pico-de-gallo":["salad","tom","onion","green"],"pe-ceviche":["salad","#f4efe2","redon","orange"],"pe-causa-limena":["block","#f2cf4a","avo","red"],
"bk-ajvar":["dip","#c0391e","oil","#7a2a10"],"sk-gravlax":["slices","salmon","dill","lemon"],
"tr-sigara-boregi":["roll","gold",null],"gr-spanakopita":["tray","#dca552","#b8742a"],"it-bruschetta":["toast","#d9a55a","tom","herb"],
"it-arancini":["fried","#d98a2a","tom"],"fr-gougeres":["fried","#dfa84a",null],"fr-soupe-a-l-oignon":["bowl","#b8762e","#ecc56a","#8a5a2a"],
"es-patatas-bravas":["salad","#e6b04a","red","white"],"es-gambas-al-ajillo":["shrimp","#e0a23a","salmon","white"],"lb-falafel":["fried","#8a5a2a","cream"],
"ma-harira":["bowl","#b5562a","chick","herb"],"ir-kuku-sabzi":["wedges","#4f8a2f","#2f5a1a"],"ge-khachapuri-adjaruli":["flat","#cf8a3a","#f6e2a8","#f6b81c"],
"ru-blini":["pancake","#e8c27a","white","red"],"in-samosa":["tri","#d99a3a","#5f9a3d"],"cn-spring-rolls":["roll","#d6902e","#e0782a"],
"cn-jiaozi":["dumpling","#f4efe4","#5a2a14"],"jp-gyoza":["dumpling","#f0e2c4","#5a2a14",1],"jp-miso-soup":["bowl","#c9945a","white","nori",1],
"th-tom-kha-gai":["bowl","#f2e2c2","#e8d4b0","red"],"th-satay":["skewer","#c98a3a",null,null,"#b8742a"],"mx-quesadilla":["wedges","tortilla","#f2c94a"],
"tr-icli-kofte":["fried","#9a4e26","lemon",1],"es-albondigas":["balls","meat","tom","herb"],"kr-kimchi-jeon":["wedges","#e07a3a","#c0392b"],
"tr-kalamar-tava":["rings","#e2b25a","cream","lemon"],
"tr-hunkar-begendi":["center","#efe2c4","#9a3a1e","meat"],"gr-moussaka":["tray","#e0b25a","#a8641f"],"it-lasagne-alla-bolognese":["tray","#e2a03f","#b5301e"],
"it-risotto-ai-funghi":["rice","#efe0bb","#7a5a3a","herb"],"fr-boeuf-bourguignon":["bowl","#5a1f1a","meat","orange"],"es-paella-de-marisco":["paella","saffron","salmon","black"],
"ma-chicken-tagine-with-preserved-lemon":["bowl","#d4a03a","#c98a3a","olive"],"ir-fesenjan":["bowl","#4a2418","#8a5a3a","berry"],
"ge-khinkali":["purse","#efe4cc"],"ge-chakhokhbili":["bowl","#c0392b","#d99a5a","herb"],"ru-pelmeni":["dumpling","#f2e8d0","white",2],
"ru-beef-stroganoff":["center","#f0dcaa","#c9a07a","meat"],"in-butter-chicken":["bowl","curry","#f0b070","cream"],"in-palak-paneer":["bowl","#3f7a2a","white","cream",1],
"cn-kung-pao-chicken":["salad","#c98a4a","#e9cf9a","red",0,1],"cn-mapo-tofu":["bowl","#b5301e","white","green",1],"jp-chicken-teriyaki":["slices","#8a4a1f","#f3ecd8","green"],
"th-pad-thai":["noodles","#e8c27a","salmon","green"],"th-green-curry":["bowl","#a8c25a","#efe0c0","red"],"mx-chicken-tacos":["tacos","tortilla","#c98a4a","tom"],
"pe-lomo-saltado":["salad","meat","tom","#e6b04a",0,1],"pe-aji-de-gallina":["center","white","#f2c94a","#e8d4b0"],
"bk-cevapcici":["kofte","meat","red","onion"],"bk-pljeskavica":["patty","meat","white","onion",1],"tr-inegol-kofte":["kofte","meat","#6fae3e","tom"],
"tr-izmir-kofte":["bowl","#c8452a","meat","#e6b04a"],"tr-kadinbudu-kofte":["patty","#b8722a","#6fae3e","tom",3,1],"lb-kafta":["kebab","meat","#ead9b0","tom"],
"sk-kottbullar":["balls","#7a3a1e","#d9b48a","berry"],"it-polpette-al-sugo":["balls","meat","#c63a24","herb"],"in-lamb-kofta-curry":["balls","dark","curry","herb"],
"kr-tteokgalbi":["patty","dark","#f3ecd8","green",2],"tr-adana-kebab":["kebab","#8a3a1f","#ead9b0","tom"],"tr-kuzu-sis":["skewer","meat","#6fae3e","#ead9b0"],
"gr-souvlaki":["skewer","#9a5a2a","redon","#e8cf9a"],"ru-shashlik":["skewer","dark","onion",null],"kr-bulgogi":["salad","dark","green","#f3ecd8",0,1],
"tr-kuzu-pirzola":["chops","meat","herb"],"tr-kuzu-tandir":["roast","#8a4020","#e6b04a","onion"],"tr-karniyarik":["boats","eggp","meat","tom"],
"tr-kagitta-levrek":["fish","#f4ead8","tom","dill"],
"tr-ic-pilav":["rice","rice","walnut","black"],"gr-horiatiki":["salad","tom","cuc","white","black"],"it-caprese":["ring",["tom","white"],"herb"],
"fr-gratin-dauphinois":["tray","#f0d79a","#b8742a"],"fr-ratatouille":["ring",["eggp","#7aa84a","tom"],"herb"],"lb-tabbouleh":["rice","#5f9a3d","tom","#e8d4a0"],
"ma-vegetable-couscous":["rice","#f0d48a","orange","#7aa84a"],"ir-tahdig":["wedges","#e0a02a","#c9822e"],"ge-lobio":["bowl","bean","#9a3a2a","herb",2],
"ru-olivier-salad":["salad","#efe2b8","orange","#7aa84a"],"in-jeera-rice":["rice","white","#7a5a3a",null],"cn-egg-fried-rice":["rice","#f6e8c4","#f2c230","#7aa84a"],
"th-som-tam":["noodles","#c9e08a","tom","#e9cf9a"],"mx-elote":["corn","corn","white","red"],"pe-papa-a-la-huancaina":["dip","#f2c94a",null,"black"],
"bk-shopska-salad":["salad","tom","cuc","white",0,0,1],
"tr-kabak-tatlisi":["slices","orange","walnut","white"],"gr-loukoumades":["balls","#d99a35","#f2c45a","walnut"],"it-tiramisu":["cake","#6b3a1f","#f3e6c8","#8a5a3a"],
"fr-creme-brulee":["ramekin","#efc46a","#a8641f"],"es-churros-con-chocolate":["churros","#d99a3a","choc"],"ma-moroccan-orange-salad":["ring",["#f39a2a","#f6b84a"],"mint"],
"ir-sholeh-zard":["bowl","#f2c230","#c9822e","#7aa84a",3],"in-gulab-jamun":["balls","#6b2f14","#e8b04a",null],"jp-dorayaki":["pancake","#b5702a","#5a2a2a",null,1],
"th-mango-sticky-rice":["mango","white","#f6b81c"],
"es-sangria":["drink","wine","orange"],"lb-limonana":["drink","#c9e27a","mint"],"ma-moroccan-mint-tea":["drink","tea","mint",1],"ru-kompot":["drink","#b5304a","berry"],
"in-masala-chai":["drink","#c9905a","#7a4a2a",2],"mx-agua-de-jamaica":["drink","berry","#8fc04a"],"pe-chicha-morada":["drink","#4a1a4a","#f2c94a"]
};
if(typeof EXTRA_ART!=="undefined")Object.assign(T,EXTRA_ART);
function rng(s){let h=2166136261;for(const c of s)h=Math.imul(h^c.charCodeAt(0),16777619);return()=>{h=Math.imul(h^h>>>15,2246822507);h=Math.imul(h^h>>>13,3266489909);h^=h>>>16;return(h>>>0)/4294967296}}
function sh(hex,a){hex=C(hex);let n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;const f=v=>Math.max(0,Math.min(255,Math.round(a<0?v*(1+a):v+(255-v)*a)));return"#"+[f(r),f(g),f(b)].map(v=>v.toString(16).padStart(2,"0")).join("")}
const f1=v=>Math.round(v*10)/10;
let R,out;
const fa=(fill,ex)=>/fill=/.test(ex)?"":` fill="${C(fill)}"`;
const ci=(x,y,r,fill,ex="")=>out.push(`<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}"${fa(fill,ex)} ${ex}/>`);
const el=(x,y,rx,ry,a,fill,ex="")=>out.push(`<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${f1(rx)}" ry="${f1(ry)}" transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"${fa(fill,ex)} ${ex}/>`);
const rr=(x,y,w,h,rad,a,fill,ex="")=>out.push(`<rect x="${f1(x-w/2)}" y="${f1(y-h/2)}" width="${f1(w)}" height="${f1(h)}" rx="${f1(rad)}" transform="rotate(${f1(a)} ${f1(x)} ${f1(y)})"${fa(fill,ex)} ${ex}/>`);
const pa=(d,fill,ex="")=>out.push(`<path d="${d}"${/fill=/.test(ex)?"":` fill="${fill==="none"?"none":C(fill)}"`} ${ex}/>`);
const ln=(x1,y1,x2,y2,st,w,ex="")=>out.push(`<line x1="${f1(x1)}" y1="${f1(y1)}" x2="${f1(x2)}" y2="${f1(y2)}" stroke="${C(st)}" stroke-width="${w}" stroke-linecap="round" ${ex}/>`);
const inR=(r)=>{const a=R()*6.283,d=Math.sqrt(R())*r;return[100+Math.cos(a)*d,75+Math.sin(a)*d*0.98]};
const sprinkle=(n,r,col,sz=1.6)=>{if(!col)return;for(let i=0;i<n;i++){const[x,y]=inR(r);el(x,y,sz*(1+R()),sz*.7,R()*180,col)}};
const leaves=(n,r,col)=>{if(!col)return;for(let i=0;i<n;i++){const[x,y]=inR(r);el(x,y,3.6,1.8,R()*180,col)}};
const grill=(x,y,a,len,col)=>{for(let k=-1;k<=1;k++){const ox=x+Math.cos((a+90)*Math.PI/180)*0+Math.cos(a*Math.PI/180)*k*len,oy=y+Math.sin(a*Math.PI/180)*k*len;ln(ox-3,oy-3,ox+3,oy+3,sh(col,-.45),1.6,'opacity=".7"')}};
const lemonW=(x,y,a)=>{pa(`M${x} ${y} l14 0 a14 14 0 0 1 -14 14 z`,"lemon",`transform="rotate(${a} ${x} ${y})" stroke="#e3b52a" stroke-width="1.5"`)};
const dipBowl=(x,y,col)=>{ci(x,y,13,"#fff",'stroke="#d8cfc0" stroke-width="1.5"');ci(x,y,10,col)};
const plate=(deep)=>{el(102,80,64,60,0,"#0000001f");ci(100,75,62,"#fffdf8",'stroke="#e5dccd" stroke-width="1.2"');ci(100,75,deep?54:50,deep?"#f1ebdf":"#faf6ee")};
const S={
squares(a,b,c){plate();for(let i=0;i<9;i++){const x=72+(i%3)*28,y=47+Math.floor(i/3)*28;rr(x,y,25,25,3,R()*6-3,b,`stroke="${sh(a,-.35)}" stroke-width="1"`);rr(x,y-1.5,25,22,3,0,a,`stroke="${sh(a,-.3)}" stroke-width=".8"`);for(let k=0;k<4;k++)pa(`M${f1(x-9+R()*4)} ${f1(y-7+k*4.5)} q5 ${f1(R()*3-1.5)} 9 0 t9 0`,"none",`stroke="${sh(a,.25)}" stroke-width="1.1" fill="none" opacity=".8"`);if(c)sprinkle(5,10,c,1)}},
spiral(a,b){plate();let d="M100 75";for(let t=0;t<=6.283*3.2;t+=.25){const r=4+t*2.4;d+=` L${f1(100+Math.cos(t)*r)} ${f1(75+Math.sin(t)*r*.92)}`}pa(d,"none",`stroke="${sh(a,-.35)}" stroke-width="14" fill="none" stroke-linecap="round" stroke-linejoin="round"`);pa(d,"none",`stroke="${C(a)}" stroke-width="11" fill="none" stroke-linecap="round" stroke-linejoin="round"`);pa(d,"none",`stroke="${sh(a,.25)}" stroke-width="2.5" fill="none" stroke-linecap="round" opacity=".7"`);if(b)sprinkle(40,44,b,1.1)},
moons(a,b,c){plate();const pos=[[74,58,-20],[118,54,15],[70,96,10],[112,94,-12],[146,78,40]];for(const[x,y,r]of pos){pa(`M${x-22} ${y+6} Q${x} ${y-26} ${x+22} ${y+6} Z`,a,`stroke="${sh(a,-.35)}" stroke-width="1.4" transform="rotate(${r} ${x} ${y})" stroke-linejoin="round"`);for(let k=-3;k<=3;k++)ln(x+k*6,y+6,x+k*6.4,y+2,sh(a,-.3),1.2,`transform="rotate(${r} ${x} ${y})"`);el(x-4,y-6,7,3,r-20,"#ffffff",'opacity=".22"');if(c)for(let k=0;k<7;k++)ci(x+R()*20-10,y-R()*10,.9,c,`transform="rotate(${r} ${x} ${y})"`)}if(b)dipBowl(140,116,b)},
folded(a,b){plate();for(let i=0;i<4;i++){const x=76+(i%2)*48,y=55+Math.floor(i/2)*40;rr(x,y,44,34,4,i%2?4:-4,a,`stroke="${sh(a,-.35)}" stroke-width="1.2"`);for(let k=0;k<7;k++)el(x+R()*32-16,y+R()*22-11,3+R()*4,2+R()*2,R()*180,sh(a,-.28),'opacity=".55"');rr(x,y+15,40,3,1.5,i%2?4:-4,b,'opacity=".9"')}},
diamonds(a,b,c){plate();for(let r=0;r<4;r++)for(let k=0;k<4;k++){const x=62+k*24+(r%2)*12,y=46+r*19;if(x>146)continue;pa(`M${x} ${y-11} L${x+12} ${y} L${x} ${y+11} L${x-12} ${y}Z`,a,`stroke="${sh(a,-.4)}" stroke-width="1.2" stroke-linejoin="round"`);ci(x,y,2.6,b,`stroke="${sh(b,-.3)}" stroke-width=".6"`)}if(c)sprinkle(14,40,c,1.3)},
cups(a,b,c){plate();for(const[x,y]of[[76,58],[122,56],[74,98],[120,96]]){ci(x,y,19,a,`stroke="${sh(a,-.35)}" stroke-width="1.5"`);ci(x,y,16,sh(a,.12),`stroke="${sh(a,-.2)}" stroke-width="1"`);ci(x,y,11,b,`stroke="${sh(b,-.25)}"`);for(let k=0;k<4;k++)el(x+R()*10-5,y+R()*10-5,2.5,1.6,R()*180,c||sh(b,-.3))}leaves(5,44,"herb")},
palms(a){plate();for(const[x,y]of[[74,56],[124,56],[74,96],[124,96]]){for(const s of[-1,1]){let d=`M${x} ${y+12}`;for(let t=0;t<=6.283*1.6;t+=.3){const r=11-t*1.05;d+=` L${f1(x+s*9+Math.cos(t*s+3.14)*r*s)} ${f1(y-2+Math.sin(t)*r*.9)}`}pa(d,"none",`stroke="${sh(a,-.35)}" stroke-width="7" fill="none" stroke-linecap="round"`);pa(d,"none",`stroke="${C(a)}" stroke-width="5" fill="none" stroke-linecap="round"`)}for(let k=0;k<10;k++)ci(x+R()*24-12,y+R()*20-10,.8,"#fff",'opacity=".8"')}},
knots(a,b){plate();for(const[x,y]of[[76,58],[124,58],[100,98]]){for(let k=0;k<2;k++){const o=k?6:-6;pa(`M${x-18} ${y+o} C${x-18} ${y-24} ${x+18} ${y-24} ${x+18} ${y-o} C${x+18} ${y+24} ${x-18} ${y+24} ${x-18} ${y+o}Z`,"none",`stroke="${sh(a,-.35)}" stroke-width="12" fill="none"`);pa(`M${x-18} ${y+o} C${x-18} ${y-24} ${x+18} ${y-24} ${x+18} ${y-o} C${x+18} ${y+24} ${x-18} ${y+24} ${x-18} ${y+o}Z`,"none",`stroke="${C(a)}" stroke-width="9" fill="none"`)}for(let k=0;k<16;k++){const an=R()*6.283;ci(x+Math.cos(an)*16,y+Math.sin(an)*14,1,b||"#f3e6c8")}}},
pie(a,b){plate();ci(100,75,50,a,`stroke="${sh(a,-.35)}" stroke-width="2"`);for(let k=0;k<26;k++){const an=k/26*6.283;ln(100+Math.cos(an)*44,75+Math.sin(an)*44,100+Math.cos(an)*50,75+Math.sin(an)*50,sh(a,-.3),1.2)}ci(100,75,42,"#f6efe2",'opacity=".85"');for(let k=-3;k<=3;k++){ln(70,75+k*10-20,130,75+k*10+20,b,2.5,'opacity=".9"');ln(70,75+k*10+20,130,75+k*10-20,b,2.5,'opacity=".9"')}ci(100,75,46,"none",`stroke="${sh(a,-.2)}" stroke-width="10" fill="none" opacity=".35"`)},
dip(a,b,c,v){plate(1);ci(100,75,46,a);for(let k=0;k<3;k++)ci(100,75,36-k*11,"none",`stroke="${sh(a,-.1)}" stroke-width="2.4" opacity=".7"`);
 if(b)el(100+R()*6-3,75,13,9,R()*90,b,'opacity=".85"');sprinkle(26,36,c);if(v==="chips")for(let i=0;i<5;i++){const an=i*72*Math.PI/180;pa(`M${f1(100+Math.cos(an)*40)} ${f1(75+Math.sin(an)*38)} l12 -7 l2 13 z`,"#f0d28a",'stroke="#d6b060"')}},
bowl(a,b,c,v){ci(102,80,58,"#0000001f");ci(100,75,58,"#efe7da",'stroke="#d3c6b2" stroke-width="2"');ci(100,75,47,a);el(84,60,16,7,-30,"#ffffff",'opacity=".18"');
 const n=v===2?26:v===3?0:11;for(let i=0;i<n;i++){const[x,y]=inR(34);v===1?rr(x,y,9,9,2,R()*90,b,'stroke="#0001"'):el(x,y,v===2?4:6+R()*3,v===2?2.6:4.5+R()*2,R()*180,b,`stroke="${sh(b,-.25)}" stroke-width=".8"`)}
 if(v===3){ln(78,60,122,90,b,3);ln(122,60,78,90,b,3);ln(100,52,100,98,b,2.5)}leaves(v===1?8:10,34,c)},
kofte(a,b,c,fp){plate();for(let g=0;g<2;g++)for(let i=0;i<4;i++){const cx=g?112:80,cy=g?86:60,an=g?-25:20,r=an*Math.PI/180,o=(i-1.5)*11;const x=cx-Math.sin(r)*o,y=cy+Math.cos(r)*o;rr(x,y,34,10,5,an,a,`stroke="${sh(a,-.3)}" stroke-width=".8"`);if(!fp)grill(x,y,an,8,a);else for(let k=0;k<3;k++)ln(x-10+k*10,y-3,x-8+k*10,y+3,sh(a,-.25),1)}
 if(b)dipBowl(128,52,b);if(c){for(let i=0;i<6;i++){const[x,y]=[64+R()*20,92+R()*12];el(x,y,5,2.2,R()*180,c,`stroke="${sh(c,-.2)}"`)}}},
patty(a,b,c,n=1,oval){plate();const pos=n===1?[[96,75]]:n===2?[[84,70],[114,82]]:[[80,62],[112,60],[96,90]];
 for(const[x,y]of pos){oval?el(x,y,19,13,R()*40,a,`stroke="${sh(a,-.3)}"`):(n===2?rr(x,y,34,30,7,R()*20-10,a,`stroke="${sh(a,-.3)}"`):ci(x,y,n===1?32:20,a,`stroke="${sh(a,-.3)}" stroke-width="1"`));if(!oval)for(let k=-2;k<=2;k++)ln(x-14,y+k*6-4,x+12,y+k*6+4,sh(a,-.45),1.6,'opacity=".6"')}
 if(b)el(n===1?100:120,n===1?62:70,9,6,R()*50,b);if(c)for(let i=0;i<8;i++){const[x,y]=inR(46);el(x,y,4,1.8,R()*180,c)}},
balls(a,b,c){plate(1);if(b)pa("M60 75 C60 40 140 38 142 72 C144 108 62 112 60 75z",b,'opacity=".95"');
 for(let i=0;i<8;i++){const an=i/8*6.283,d=i===7?0:26;const x=100+Math.cos(an)*d,y=75+Math.sin(an)*d*0.9;ci(x,y,11,a,`stroke="${sh(a,-.35)}"`);ci(x-3,y-4,3.5,"#fff",'opacity=".22"')}leaves(9,38,c)},
skewer(a,b,c,lav){plate();if(lav)el(100,78,52,38,-10,lav);
 for(let s=0;s<3;s++){const y0=50+s*22;ln(42,y0+12,158,y0-6,"#8a6a40",2.6);for(let k=0;k<6;k++){const x=58+k*16,y=y0+9.5-k*2.9;rr(x,y,13,13,3.5,-9+R()*16,b&&k%2?b:a,`stroke="${sh(b&&k%2?b:a,-.3)}"`)}}
 if(c&&!lav)el(100,118,30,8,0,c)},
kebab(a,b,c){plate();el(100,78,56,40,-6,b,`stroke="${sh(b,-.1)}"`);for(let s=0;s<2;s++){const y=64+s*20;rr(100,y,92,13,6.5,-4,a,`stroke="${sh(a,-.35)}"`);for(let k=0;k<8;k++)ln(62+k*11,y-5,64+k*11,y+5,sh(a,-.4),1.4,'opacity=".7"')}
 el(78,104,14,5,10,"#3f8a2f");ci(122,104,8,c);ci(122,104,4,sh(c,.25))},
sarma(a,b,c){plate();for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=70+k*18+(r%2)*8,y=55+r*19;el(x,y,9,8,0,a,`stroke="${sh(a,-.35)}" stroke-width="1"`);ln(x-6,y-2,x+6,y-2,sh(a,-.3),.8);ln(x-6,y+3,x+6,y+3,sh(a,-.3),.8)}
 if(b&&b!=="lemon")for(let i=0;i<10;i++){const[x,y]=inR(36);ci(x,y,1.6,b)}lemonW(122,92,0);if(c)sprinkle(10,38,c,1.3)},
block(a,b,c){plate();rr(96,74,62,44,6,-4,a,`stroke="${sh(a,-.2)}"`);sprinkle(18,24,b,1.4);pa("M70 60 q26 6 52 0","none",'stroke-width="2" stroke="#d9a52b" opacity=".8"');if(c==="lemon")lemonW(124,92,10);else for(let i=0;i<6;i++){const[x,y]=inR(24);ci(x,y,2,c)}},
salad(a,b,c,d,round,heap){plate(1);const cols=[a,b,c];for(let i=0;i<34;i++){const[x,y]=inR(40);const col=cols[i%3];round?el(x,y,5+R()*3,3.5+R()*2,R()*180,col,`stroke="${sh(col,-.25)}" stroke-width=".7"`):rr(x,y,8+R()*4,7+R()*3,2,R()*90,col,`stroke="${sh(col,-.2)}" stroke-width=".7"`)}
 if(d)for(let i=0;i<6;i++){const[x,y]=inR(34);el(x,y,4,3,R()*90,d)}if(heap)for(let i=0;i<60;i++){const[x,y]=inR(20);ci(x,y-4,2+R()*1.5,"white")}leaves(6,36,"herb")},
rice(a,b,c){plate();ci(100,75,42,a,`stroke="${sh(a,-.12)}"`);for(let i=0;i<120;i++){const[x,y]=inR(39);el(x,y,2,1,R()*180,sh(a,R()>.5?.35:-.08))}sprinkle(14,34,b,1.8);sprinkle(12,34,c,1.5)},
dumpling(a,b,v){plate();ci(100,75,50,"#33403f");const n=v===2?14:7;for(let i=0;i<n;i++){const an=i/n*6.283,d=v===2?(i%2?18:32):28,x=100+Math.cos(an)*d-6,y=75+Math.sin(an)*d*.9,s=v===2?.55:1;
 pa(`M${f1(x-16*s)} ${f1(y+4*s)} Q${f1(x)} ${f1(y-22*s)} ${f1(x+16*s)} ${f1(y+4*s)} Z`,a,`stroke="${sh(a,-.25)}" stroke-width="1" transform="rotate(${f1(an*57.3+90)} ${f1(x)} ${f1(y)})"`);if(v===1)el(x,y+3,10,3,an*57.3+90,"#b8742a",'opacity=".7"')}
 if(b)dipBowl(146,112,b)},
purse(a){plate();for(let i=0;i<5;i++){const an=i/5*6.283,x=100+Math.cos(an)*26,y=75+Math.sin(an)*24;ci(x,y,15,a,`stroke="${sh(a,-.25)}"`);for(let k=0;k<10;k++){const b=k/10*6.283;ln(x,y,x+Math.cos(b)*13,y+Math.sin(b)*13,sh(a,-.2),.8)}ci(x,y,4,sh(a,-.1),`stroke="${sh(a,-.3)}"`)}sprinkle(10,44,"#3a2a20",1)},
roll(a,b){plate();for(let i=0;i<6;i++){const y=48+i*9,x=92+(i%2)*6;rr(x,y,46,10,5,-18,a,`stroke="${sh(a,-.3)}"`);ci(x+21,y-7,3,sh(a,.2),`stroke="${sh(a,-.3)}"`)}if(b)dipBowl(136,102,b)},
tri(a,b){plate();for(let i=0;i<5;i++){const an=i/5*6.283,x=96+Math.cos(an)*25,y=75+Math.sin(an)*23;pa(`M${f1(x)} ${f1(y-14)} L${f1(x+14)} ${f1(y+10)} L${f1(x-14)} ${f1(y+10)} Z`,a,`stroke="${sh(a,-.3)}" stroke-linejoin="round" stroke-width="1.5" transform="rotate(${f1(an*57.3)} ${f1(x)} ${f1(y)})"`)}if(b)dipBowl(140,112,b)},
fried(a,b,lemon){plate();for(let i=0;i<7;i++){const an=i/7*6.283,d=i===6?0:24;const x=94+Math.cos(an)*d,y=75+Math.sin(an)*d*.9;
 if(lemon)pa(`M${f1(x-15)} ${f1(y)} Q${f1(x)} ${f1(y-13)} ${f1(x+15)} ${f1(y)} Q${f1(x)} ${f1(y+13)} ${f1(x-15)} ${f1(y)}Z`,a,`stroke="${sh(a,-.35)}" transform="rotate(${f1(an*57.3)} ${f1(x)} ${f1(y)})"`);
 else{ci(x,y,11,a,`stroke="${sh(a,-.3)}"`);for(let k=0;k<5;k++)ci(x+R()*12-6,y+R()*12-6,1.1,sh(a,-.3))}}if(b&&b!=="lemon")dipBowl(140,112,b);if(b==="lemon")lemonW(132,104,20)},
flat(a,b,c){plate();pa("M44 75 Q100 20 156 75 Q100 130 44 75Z",a,`stroke="${sh(a,-.3)}" stroke-width="1.5"`);pa("M62 75 Q100 40 138 75 Q100 110 62 75Z",b);ci(100,75,11,"white");ci(100,75,7,c);rr(116,70,9,7,2,15,"#f8e9a8")},
toast(a,b,c){plate();for(let i=0;i<4;i++){const x=72+(i%2)*40,y=56+Math.floor(i/2)*36;rr(x,y,38,26,8,R()*16-8,a,`stroke="${sh(a,-.3)}"`);for(let k=0;k<7;k++)rr(x+R()*22-11,y+R()*12-6,5,5,1,R()*90,b);el(x+R()*10-5,y,4,2,R()*180,c)}},
slices(a,b,c){plate();for(let i=0;i<7;i++){const an=(-70+i*22)*Math.PI/180,x=104+Math.cos(an)*10-i*4,y=50+i*8;el(x,y,26,9,-15+i*5,a,`stroke="${sh(a,-.2)}"`);ln(x-14,y,x+14,y-2,sh(a,.3),1.2,'opacity=".8"')}
 if(b)leaves(8,40,b);if(c==="lemon")lemonW(128,98,0);else if(c)for(let i=0;i<6;i++){const[x,y]=inR(30);ci(x,y,3,c)}},
ring(cols,g){plate();let k=0;for(const[r,n]of[[34,14],[18,8],[0,1]])for(let i=0;i<n;i++){const an=i/n*6.283;const x=100+Math.cos(an)*r,y=75+Math.sin(an)*r*.95,col=cols[k++%cols.length];ci(x,y,10,col,`stroke="${sh(col,-.25)}"`);if(col==="white"||C(col)===P.white)ci(x,y,6,"#f5f0e4")}leaves(7,36,g)},
sushi(a,b,c){plate();for(let i=0;i<7;i++){const an=i/7*6.283,d=i===6?0:26,x=96+Math.cos(an)*d,y=75+Math.sin(an)*d*.9;ci(x,y,11,a);ci(x,y,8.5,"#fbf8ef");pa(`M${f1(x-4)} ${f1(y)} a4 4 0 0 1 8 0z`,b);pa(`M${f1(x-4)} ${f1(y)} a4 4 0 0 0 8 0z`,c)}
 el(140,110,9,6,20,"#f2b3b0");dipBowl(56,110,"#3a1e10")},
tray(a,b){el(102,82,72,52,0,"#0000001f");rr(100,75,148,104,14,0,"#8a5a3a");rr(100,75,132,88,8,0,a);for(let i=0;i<22;i++)el(40+R()*120,37+R()*76,4+R()*7,2+R()*4,R()*180,b,'opacity=".55"');
 for(const x of[78,122])ln(x,33,x,117,sh(a,-.25),1.2);ln(36,75,164,75,sh(a,-.25),1.2)},
pancake(a,b,c,stack){plate();const pos=stack?[[100,75]]:[[84,66],[112,70],[96,92]];for(const[x,y]of pos){ci(x,y,stack?36:22,a,`stroke="${sh(a,-.3)}" stroke-width="2"`);if(!stack)ci(x,y,18,sh(a,.12))}
 if(stack){ci(100,75,30,sh(a,.15));el(100,75,18,8,0,b)}else{el(100,70,10,6,10,b);sprinkle(14,14,c,1.2)}},
wedges(a,b){plate();for(let i=0;i<6;i++){const a0=i*60*Math.PI/180,a1=(i*60+56)*Math.PI/180,m=(i*60+28)*Math.PI/180,ox=Math.cos(m)*3,oy=Math.sin(m)*3;
 pa(`M${f1(100+ox)} ${f1(75+oy)} L${f1(100+ox+Math.cos(a0)*44)} ${f1(75+oy+Math.sin(a0)*44)} A44 44 0 0 1 ${f1(100+ox+Math.cos(a1)*44)} ${f1(75+oy+Math.sin(a1)*44)}Z`,a,`stroke="${sh(a,-.3)}"`)}sprinkle(30,38,b,1.6)},
center(a,b,c){plate(1);ci(100,75,46,a);ci(100,75,26,b,`stroke="${sh(b,-.2)}"`);for(let i=0;i<9;i++){const[x,y]=inR(18);el(x,y,5,4,R()*90,c,`stroke="${sh(c,-.3)}"`)}leaves(5,40,"herb")},
paella(a,b,c){ci(102,80,60,"#0000001f");rr(24,75,22,8,3,0,"#2a2522");rr(176,75,22,8,3,0,"#2a2522");ci(100,75,58,"#2f2b28");ci(100,75,52,a);for(let i=0;i<90;i++){const[x,y]=inR(50);el(x,y,2,1,R()*180,sh(a,R()>.5?.3:-.12))}
 for(let i=0;i<6;i++){const an=i/6*6.283,x=100+Math.cos(an)*30,y=75+Math.sin(an)*28;pa(`M${f1(x-8)} ${f1(y)} a8 8 0 1 1 8 8`,"none",`stroke="${C(b)}" stroke-width="5" stroke-linecap="round" fill="none"`)}
 for(let i=0;i<5;i++){const an=(i/5+.1)*6.283;el(100+Math.cos(an)*16,75+Math.sin(an)*15,7,4,an*57,c)}lemonW(100,75,30);sprinkle(14,48,"herb",1.3)},
shrimp(a,b,c){ci(102,80,58,"#0000001f");ci(100,75,56,"#b5502a");ci(100,75,48,a);for(let i=0;i<8;i++){const[x,y]=inR(30);pa(`M${f1(x-7)} ${f1(y)} a7 7 0 1 1 7 7`,"none",`stroke="${C(b)}" stroke-width="5" stroke-linecap="round" fill="none"`)}
 for(let i=0;i<10;i++){const[x,y]=inR(36);el(x,y,3,2,R()*180,c)}for(let i=0;i<4;i++){const[x,y]=inR(36);el(x,y,4,1.2,R()*180,"red")}},
tacos(a,b,c){plate();for(let i=0;i<3;i++){const x=66+i*34,y=75; pa(`M${x-15} ${y+26} Q${x-20} ${y-30} ${x+15} ${y-26} Q${x+20} ${y+20} ${x-15} ${y+26}Z`,a,`stroke="${sh(a,-.3)}" stroke-width="1.2"`);for(let k=0;k<6;k++)rr(x+R()*12-6,y+R()*30-15,6,5,2,R()*90,k%2?b:c);leaves(0,0,null)}leaves(8,44,"herb")},
noodles(a,b,c){plate();for(let i=0;i<26;i++){const y=40+i*2.8,x=58+R()*8;out.push(`<path d="M${f1(x)} ${f1(y)} q14 ${f1(R()*10-5)} 28 0 t28 0 t28 0" fill="none" stroke="${C(a)}" stroke-width="3" stroke-linecap="round" opacity=".95"/>`)}
 for(let i=0;i<6;i++){const[x,y]=inR(30);pa(`M${f1(x-6)} ${f1(y)} a6 6 0 1 1 6 6`,"none",`stroke="${C(b)}" stroke-width="4" stroke-linecap="round" fill="none"`)}sprinkle(20,34,c,1.8)},
chops(a,b){plate();for(let i=0;i<4;i++){const an=-30+i*35,x=88+i*8,y=52+i*14;rr(x+22,y-6,26,5,2.5,an/3,"#f3ece0",'stroke="#d8cdb8"');el(x,y,17,12,an/3,a,`stroke="${sh(a,-.35)}"`);grill(x,y,an/3,6,a)}leaves(6,44,b)},
roast(a,b,c){plate(1);pa("M62 78 C58 48 98 40 122 50 C146 58 146 92 124 102 C100 112 66 106 62 78Z",a,`stroke="${sh(a,-.35)}" stroke-width="1.5"`);for(let i=0;i<5;i++)pa(`M${70+i*12} 60 q4 20 0 40`,"none",`stroke="${sh(a,-.3)}" stroke-width="1.4" fill="none" opacity=".6"`);
 el(96,62,20,7,-15,"#fff",'opacity=".15"');for(let i=0;i<5;i++){const an=(i/5)*6.283;el(100+Math.cos(an)*46,75+Math.sin(an)*42,7,5,an*57,i%2?b:c,`stroke="${sh(i%2?b:c,-.25)}"`)}},
boats(a,b,c){plate();for(let i=0;i<3;i++){const y=50+i*25;el(100,y,46,11,-6,a,`stroke="${sh(a,-.4)}"`);el(100,y,36,6,-6,b);ci(88,y,4.5,c);ci(108,y-1,4.5,c);el(98,y,6,2,-6,"#3f8a2f")}},
corn(a,b,c){plate();for(let i=0;i<3;i++){const y=52+i*23;rr(100,y,86,20,10,-4,a,`stroke="${sh(a,-.3)}"`);for(let k=0;k<12;k++)ln(64+k*6.5,y-8,66+k*6.5,y+8,sh(a,-.2),.7);for(let k=0;k<10;k++)ci(66+R()*68,y+R()*12-6,1.8,b);sprinkle(0,0,null);for(let k=0;k<8;k++)ci(66+R()*68,y+R()*12-6,.9,c)}},
fish(a,b,c){plate();pa("M50 60 L148 46 L156 96 L58 110Z","#efe4cf",'stroke="#d6c7a8"');pa("M64 80 Q100 56 140 72 Q104 100 64 80Z",a,`stroke="${sh(a,-.2)}"`);for(let i=0;i<5;i++)ln(80+i*11,72,84+i*11,86,sh(a,-.15),1);for(let i=0;i<5;i++)ci(72+i*16,98-i*3,5,b);leaves(8,30,c)},
rings(a,b,c){plate();for(let i=0;i<11;i++){const[x,y]=inR(30);ci(x-6,y,8,"none",`stroke="${C(a)}" stroke-width="6" fill="none"`);ci(x-6,y,8,"none",`stroke="${sh(a,-.3)}" stroke-width=".8" fill="none"`)}dipBowl(140,112,b);lemonW(128,46,-30)},
pods(a){plate();for(let i=0;i<9;i++){const[x,y]=inR(30),an=R()*180,r=an*Math.PI/180;for(let k=-1;k<=1;k++)ci(x+Math.cos(r)*k*7,y+Math.sin(r)*k*7,6,a,`stroke="${sh(a,-.3)}" stroke-width=".8"`)}sprinkle(30,40,"#ffffff",1)},
cake(a,b,c){plate();pa("M66 64 L112 52 L140 66 L94 80Z",a);pa("M66 64 L94 80 L94 110 L66 94Z",b,`stroke="${sh(b,-.2)}"`);pa("M94 80 L140 66 L140 96 L94 110Z",sh(b,-.08));
 for(const y of[10,20])ln(66,64+y,94,80+y,c,3),ln(94,80+y,140,66+y,c,3);for(let i=0;i<20;i++)ci(80+R()*44,58+R()*16,1,sh(a,-.3));el(118,62,4,2,30,"mint")},
ramekin(a,b){ci(102,80,52,"#0000001f");ci(100,75,50,"#fbf8f0",'stroke="#e0d6c4" stroke-width="3" stroke-dasharray="3 3"');ci(100,75,42,a);for(let i=0;i<9;i++){const[x,y]=inR(30);el(x,y,6+R()*6,3+R()*3,R()*180,b,'opacity=".6"')}ci(122,58,4,"berry");ci(127,63,4,"berry");el(116,64,4,2,40,"mint")},
churros(a,b){plate();for(let i=0;i<5;i++){const y=48+i*10;rr(86,y,70,8,4,-10,a,`stroke="${sh(a,-.3)}"`);ln(54,y+5,118,y-6,sh(a,-.25),.8);for(let k=0;k<6;k++)ci(60+R()*50,y-3+R()*6,.9,"#fff")}dipBowl(140,106,b)},
mango(a,b){plate();ci(80,75,28,a,`stroke="${sh(a,-.1)}"`);for(let i=0;i<60;i++){const[x,y]=[80+R()*44-22,75+R()*44-22];if((x-80)**2+(y-75)**2<600)el(x,y,2,1,R()*180,"#e8e0cc")}
 for(let i=0;i<5;i++)el(126,50+i*12,16,6,-20,b,`stroke="${sh(b,-.2)}"`);pa("M64 64 q16 10 32 0","none",'stroke="#f3e6c8" stroke-width="3" fill="none"');leaves(3,10,"mint")},
drink(a,b,kind){out.push('<ellipse cx="100" cy="128" rx="44" ry="8" fill="#0000001c"/>');
 if(kind===2){rr(100,92,62,62,10,0,"#f7f3ea",'stroke="#d8cfc0" stroke-width="2"');pa("M131 78 q22 0 22 16 q0 16 -22 16","none",'stroke="#d8cfc0" stroke-width="6" fill="none"');rr(100,72,54,10,4,0,a);ln(120,48,134,30,b,4);return}
 if(kind===1){pa("M80 52 Q76 90 86 122 L114 122 Q124 90 120 52Z","#ffffff",'opacity=".5" stroke="#d8cfc0" stroke-width="2"');pa("M81 66 Q78 92 87 120 L113 120 Q122 92 119 66Z",a,'opacity=".9"');for(let i=0;i<4;i++)el(96+i*3,48-i*5,7,3,-30+i*25,b);return}
 pa("M70 30 L76 124 L124 124 L130 30Z","#ffffff",'opacity=".55" stroke="#d8cfc0" stroke-width="2"');pa("M72 52 L77 121 L123 121 L128 52Z",a,'opacity=".92"');for(let i=0;i<4;i++)rr(88+i*9,62+(i%2)*14,12,12,2,R()*30,"#ffffff",'opacity=".35"');
 ci(124,40,14,b,`stroke="${sh(b,-.25)}" stroke-width="2"`);ci(124,40,9,sh(b,.3));el(82,36,8,3.5,-30,"mint");ln(108,20,116,118,"#ffffff",3,'opacity=".6"')}
};
const cache=new Map();
function draw(id,cz){if(cache.has(id))return cache.get(id);const t=T[id]||["dip","cream",null,"herb"];R=rng(id);out=[];
 const bg=sh(cz||"#c8102e",.86),bg2=sh(cz||"#c8102e",.78);
 out.push(`<rect width="200" height="150" fill="${bg}"/><path d="M0 18h200M0 54h200M0 90h200M0 126h200M26 0v150M74 0v150M126 0v150M174 0v150" stroke="${bg2}" stroke-width="10" opacity=".55"/>`);
 S[t[0]](...t.slice(1).map(v=>Array.isArray(v)?v:v));
 const svg=`<svg viewBox="0 0 200 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false">${out.join("")}</svg>`;cache.set(id,svg);return svg}
return{draw,has:id=>id in T};
})();
