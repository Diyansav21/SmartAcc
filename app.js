
/* ============ НАСТРОЙКИ ============ */
// Formspree: след регистрация и създаване на форма получаваш адрес от типа https://formspree.io/f/abcdwxyz. Постави го тук вместо стария.
const FORM_ENDPOINT = "https://formspree.io/f/maeozwob";
const SHIP = 4.70;                         // ориентировъчна доставка
const PROMOS = { IVA5: 0.05, SMART10: 0.10 }; // промо кодове (главни/малки не се различават)

/* ============ ПРОДУКТИ ============
   images: 3 пътя към снимки в папка images/ ; video: път към .mp4 (само за слушалките) */
const PRODUCTS = [
 {id:1,url:"pro2.html",cat:"Слушалки",name:"Безжични слушалки Pro 2",price:26.99,old:50,badge:"ХИТ / -{pct}%",images:["images/pro2-1.jpg","images/pro2-2.jpg","images/pro2-3.jpg"],video:"images/pro2.mp4",
  desc:"Слушалките, които ще носиш всеки ден: плътен бас, ясни гласове и шумоподтискане, което те откъсва от шума на улицата. Отваряш кутийката и слушалките се свързват мигновено с телефона ти.",
  features:["Активно шумоподтискане (ANC): заглушава шума в градския транспорт и офиса, за да се чуваш с музиката си.","Pop-up анимация при отваряне и мигновено свързване: без настройки, отваряш и слушаш.","Плътен бас и чист звук: за музика, подкасти и видеа.","Вграден GPS (Find My): ако изгубиш слушалките, ги търсиш и намираш от телефона си.","Дълъг живот на батерията: кутийката зарежда слушалките и през деня не мислиш за зарядно.","Тъч контроли: пускаш и спираш музика и вдигаш разговори с докосване.","Съвместими с iOS и Android: работят с всеки модерен смартфон."]},
 {id:2,url:"pro3.html",cat:"Слушалки",name:"Безжични слушалки Pro 3",price:29.99,old:59,badge:"НОВО ПОКОЛЕНИЕ",images:["images/pro3-1.jpg","images/pro3-2.jpg","images/pro3-3.jpg"],video:"images/pro3.mp4",
  desc:"Новото поколение с подобрен звук, по-силна шумоизолация и по-удобно управление. Идеалният избор, ако искаш максимално качество за музика и разговори всеки ден.",
  
  features:["По-силно шумоподтискане + режим „Прозрачност“: изолира шума в градския транспорт, а с едно докосване чуваш хората около теб без да сваляш слушалките.","Регулиране на звука директно от слушалката: плъзгаш пръст нагоре или надолу по стеблото.","По-чисти разговори: подобрени микрофони, които заглушават вятъра и фоновия шум.","По-дълъг живот на батерията + безжично зареждане на кутийката (включително с магнитна батерия).","Говорител в кутийката за Find My: при търсене кутийката издава звук.","Плюс всички стандартни функции: Pop-up анимация, пространствен звук и съвместимост с iOS и Android."]},
 {id:3,url:"ultra2.html",cat:"Смарт часовници",name:"Смарт часовник Ultra 2",price:19.99,old:39,badge:"ТОП ОФЕРТА",images:["images/ultra2-1.jpg","images/ultra2-2.jpg","images/ultra2-3.jpg"],video:"",
  features:["Премиум дизайн в стил Ultra 2","Голям и ярък дисплей","Разговори и известия директно от китката","Спортни режими и проследяване на активността","Удобна спортна каишка"]},
 {id:4,url:"battery.html",cat:"Зареждане и Батерии",name:"Магнитна преносима батерия (Battery Pack)",price:24.99,badge:"НОВО",images:["images/battery-1.jpg","images/battery-2.jpg","images/battery-3.jpg"],video:"",
  features:["Компактна магнитна безжична батерия","Залепва за гърба на телефона, без кабели","Тънък и лек дизайн за ежедневието и пътуване","Интелигентна защита при зареждане"]},
 {id:5,url:"adapter.html",cat:"Зареждане и Батерии",name:"20W USB-C Адаптер за бързо зареждане",price:6.99,images:["images/adapter-1.jpg","images/adapter-2.jpg","images/adapter-3.jpg"],video:"",
  desc:"Надежден адаптер, който зарежда телефона ти до 50% за около 30 минути. Подходящ за iPhone, Samsung, Xiaomi и др., безжични слушалки и преносими батерии. Не загрява при работа, предпазва батерията на устройството и е достатъчно компактен за джоба или чантата. Стандартен европейски щепсел."},
 {id:6,url:"cable.html",cat:"Зареждане и Батерии",name:"60W USB-C Кабел за зареждане (1 м)",price:2.99,images:["images/cable-1.jpg","images/cable-2.jpg","images/cable-3.jpg"],video:"",
  features:["Здрав плетен USB-C кабел","Бързо зареждане до 60W","Дължина 1 метър","Устойчив на прегъване"]}
];

/* ============ ОТЗИВИ ============
   Два вида карти:
   • type:"text"  – само текст. Празен text:"" = картата не се показва. За нов отзив попълни name, city, product, rating, date, text.
   • type:"photo" – само снимка (скрийншот или снимка от клиент). Сложи файла в images/ и напиши пътя в image.
     Ако файлът не съществува, картата не се показва. Нов отзив за 10 секунди: копирай ред, смени image/name.
   Показват се в реда, в който са тук. */
const CUSTOMER_REVIEWS = [
 // ---- ТЕКСТОВИ (примерни, замени ги с твои реални отзиви) ----
 {type:"text",name:"Георги М.",city:"София",product:"Слушалки Pro 2",rating:5,date:"12.10.2026",text:"Отворих пратката пред куриера, всичко беше запечатано. Звукът е супер за тази цена."},
 {type:"text",name:"Виктория Т.",city:"Пловдив",product:"Слушалки Pro 3",rating:5,date:"03.11.2026",text:"Режимът „Прозрачност“ е точно каквото ми трябваше за градския транспорт. Препоръчвам!"},
 {type:"text",name:"Николай Д.",city:"Варна",product:"Смарт часовник Ultra 2",rating:5,date:"28.10.2026",text:"За тази цена не очаквах такъв дисплей. Пристигна на следващия ден."},
 {type:"text",name:"Мария К.",city:"Бургас",product:"Батерии и Зарядни",rating:5,date:"19.10.2026",text:"Магнитната батерия е много удобна, залепя се и зарежда без кабели."},
 {type:"text",name:"Стефан И.",city:"Русе",product:"Слушалки Pro 2",rating:4,date:"07.11.2026",text:"Много добро съотношение цена/качество. Свързаха се веднага с телефона ми."},
 {type:"text",name:"Елица Р.",city:"Стара Загора",product:"Смарт часовник Ultra 2",rating:5,date:"15.11.2026",text:"Купих го за подарък и получателят е във възторг. Поръчката мина без никакви проблеми."},
 // ---- 4 СЛОТА САМО ТЕКСТ (попълни text, за да се покажат) ----
 {type:"text",name:"",city:"",product:"Слушалки Pro 2",rating:5,date:"",text:""},
 {type:"text",name:"",city:"",product:"Слушалки Pro 3",rating:5,date:"",text:""},
 {type:"text",name:"",city:"",product:"Смарт часовник Ultra 2",rating:5,date:"",text:""},
 {type:"text",name:"",city:"",product:"Батерии и Зарядни",rating:5,date:"",text:""},
 // ---- 4 СЛОТА САМО СНИМКА (появяват се, когато сложиш файла в images/) ----
 {type:"photo",name:"Доволен клиент",city:"",product:"Слушалки Pro 2",rating:5,date:"",image:"images/client1.jpg"},
 {type:"photo",name:"Доволен клиент",city:"",product:"Слушалки Pro 3",rating:5,date:"",image:"images/client2.jpg"},
 {type:"photo",name:"Доволен клиент",city:"",product:"Смарт часовник Ultra 2",rating:5,date:"",image:"images/client3.jpg"},
 {type:"photo",name:"Доволен клиент",city:"",product:"Батерии и Зарядни",rating:5,date:"",image:"images/client4.jpg"}
];

/* Изпращане през Formspree: връща {ok:true} или {ok:false,msg}; грешката се вижда и в конзолата (F12) */
const w3on=()=>FORM_ENDPOINT&&!FORM_ENDPOINT.includes("YOUR_FORM_ID");
async function w3(fields){
 const {subject,...rest}=fields;
 const em=[fields["Имейл"],fields["Контакт"]].find(x=>x&&/^\S+@\S+\.\S+$/.test(x));
 const data={_subject:subject,...(em?{email:em}:{}),...rest};
 const url=FORM_ENDPOINT.trim();
 try{
  const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify(data)});
  const d=await r.json().catch(()=>({}));
  if(r.ok)return{ok:true};
  console.error("Formspree отказ:",r.status,d);
  return{ok:false,msg:(d.errors&&d.errors.map(e=>e.message).join(", "))||d.error||("код "+r.status)};
 }catch(e){
  console.warn("Formspree AJAX неуспешен, пробвам стандартно изпращане:",e);
  try{await fetch(url,{method:"POST",mode:"no-cors",body:new URLSearchParams(data)});return{ok:true}}
  catch(e2){console.error("Formspree мрежова грешка:",e2);
   return{ok:false,msg:location.protocol==="file:"?"сайтът е отворен като файл, отвори го през адреса му":"заявката е блокирана: изключи рекламен блокер, VPN или антивирус"}}
 }
}
/* ============ ПОМОЩНИ ============ */
const I=n=>`<svg class="i"><use href="#s-${n}"/></svg>`;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const money=n=>n.toFixed(2).replace(".",",")+" €";
const esc=s=>String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
function LS(k,v){try{if(v===undefined){const r=localStorage.getItem("sa_"+k);return r?JSON.parse(r):null}localStorage.setItem("sa_"+k,JSON.stringify(v))}catch(e){return null}}
const toast=t=>{const e=$("#toast");e.textContent=t;e.classList.add("on");setTimeout(()=>e.classList.remove("on"),1800)};
const pct=p=>Math.round((1-p.price/p.old)*100);
const bdg=p=>p.badge?`<span class="bd"${p===gp?' style="position:static;display:inline-block"':""}>${p.badge.replace("{pct}",p.old?pct(p):"")}</span>`:"";
const oldp=p=>p.old?`<s>${money(p.old)}</s><em class="sv">-${pct(p)}%</em>`:"";
const P=id=>PRODUCTS.find(p=>p.id===id);
// Снимка с плейсхолдър: ако файлът липсва, остава стилен тъмен фон
const img=(s,alt="")=>s?`<img src="${esc(s)}" alt="${esc(alt)}" loading="lazy" onerror="this.remove()">`:"";
let cart=LS("cart")||{}, wish=LS("wish")||[], promo=LS("promo")||"", user=LS("user"), cat="Всички", lastOrder=null;
const save=()=>{LS("cart",cart);LS("wish",wish);LS("promo",promo)};

/* ============ НАВИГАЦИЯ ============ */

/* ============ КАТАЛОГ ============ */

/* ============ ДЕТАЙЛИ + ГАЛЕРИЯ ============ */
let gp=null,gi=0;
function media(){return gp.images.map(s=>({t:"i",s})).concat(gp.video?[{t:"v",s:gp.video}]:[])}
function gal(){
 const m=media(),c=m[gi];
 $("#stg").innerHTML=`<span>Smart Accessories</span>`+(c.t==="v"?`<video src="${esc(c.s)}" controls playsinline></video>`:`<img src="${esc(c.s)}" alt="${esc(gp.name)}" onerror="this.remove()" onclick="zoom('${esc(c.s)}')">`)+
 `<button class="ar" style="left:8px" onclick="gal2(-1)">‹</button><button class="ar" style="right:8px" onclick="gal2(1)">›</button>`;
 $("#th").innerHTML=m.map((x,i)=>`<button class="${i===gi?"on":""}" onclick="gi=${i};gal()">${x.t==="v"?I("play"):img(x.s)}</button>`).join("");
}
function gal2(d){const n=media().length;gi=(gi+d+n)%n;gal()}
function zoom(s){$("#lb").innerHTML=`<img src="${esc(s)}" alt="">`;$("#lb").classList.add("on")}

/* ============ МОДАЛИ / ПАНЕЛИ ============ */
function modal(h,small){$("#M").innerHTML=`<div class="mc ${small?"s":""}"><button class="x" onclick="closeM()">✕</button>${h}</div>`;$("#M").classList.add("on");document.body.style.overflow="hidden"}
function closeM(){authFrom=0;$("#M").classList.remove("on");document.body.style.overflow=""}
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeM();drawer("cart",0);drawer("wish",0);$("#lb").classList.remove("on")}})
$("#M").addEventListener("click",e=>{if(e.target.id==="M")closeM()});
function drawer(n,o){if(o){renderCart();renderWish()}$("#"+n).classList.toggle("on",!!o);$("#bk").classList.toggle("on",!!o)}

/* ============ LЮБИМИ ============ */
const wl=id=>`${I("heart")} ${wish.includes(id)?"Премахни от любими":"Добави в любими"}`;
function toggleW(id){wish=wish.includes(id)?wish.filter(x=>x!==id):[...wish,id];save();renderGrid();renderWish();badges();const b=$("#wb");if(b&&gp)b.innerHTML=wl(gp.id)}
function renderWish(){
 $("#wish").innerHTML=`<div class="dh">Любими<button onclick="drawer('wish',0)">✕</button></div><div class="db">${wish.length?wish.map(id=>{const p=P(id);return`<div class="li"><div class="im">${img(p.images[0])}</div><div><b>${p.name}</b><br>${money(p.price)}<br><a class="gn" style="cursor:pointer" onclick="add(${id});toggleW(${id})">Премести в количката</a> · <a class="mu" style="cursor:pointer" onclick="toggleW(${id})">Премахни</a></div></div>`}).join(""):`<p class="mu">Нямаш любими продукти.</p>`}</div>`;
}

/* ============ КОЛИЧКА ============ */
function add(id){cart[id]=(cart[id]||0)+1;save();renderCart();badges();toast("Добавено в количката ✓");bump()}
function qty(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];save();renderCart();badges()}
function totals(){
 const sub=Object.entries(cart).reduce((s,[id,q])=>s+P(+id).price*q,0);
 const disc=promo?+(sub*PROMOS[promo]).toFixed(2):0;
 const ship=sub?SHIP:0; return{sub,disc,ship,total:sub-disc+ship}
}
function applyPromo(){
 const c=$("#pc").value.trim().toUpperCase();
 if(PROMOS[c]){promo=c;save();renderCart();toast("Промо кодът е приложен ✓")}else $("#pm").innerHTML=`<span class="er">Невалиден промо код.</span>`;
}
function renderCart(){
 const ids=Object.keys(cart),t=totals();
 const rec=(cart[1]||cart[2])&&!cart[5]?`<div class="rec"><span>Добави 20W USB-C адаптер само за 6,99 €</span><button class="btn" style="padding:6px 12px;font-size:.8rem" onclick="add(5)">Добави</button></div>`:"";
 $("#cart").innerHTML=`<div class="dh">Количка<button onclick="drawer('cart',0)">✕</button></div><div class="db">${ids.length?ids.map(id=>{const p=P(+id);return`<div class="li"><div class="im">${img(p.images[0])}</div><div><b>${p.name}</b><br>${money(p.price)}<div class="q"><button onclick="qty(${id},-1)">−</button>${cart[id]}<button onclick="qty(${id},1)">+</button></div></div><button onclick="qty(${id},-99)" aria-label="Премахни">${I("trash")}</button></div>`}).join("")+rec+
 `<div class="pro"><input id="pc" placeholder="Промо код"><button class="btn" onclick="applyPromo()">Приложи</button></div><div id="pm"></div>`:`<p class="mu">Количката е празна.</p>`}</div>
 ${ids.length?`<div class="df"><div class="tr"><span>Междинна сума</span><span>${money(t.sub)}</span></div>${promo?`<div class="tr gn"><span>Отстъпка (${promo}): <a style="cursor:pointer;text-decoration:underline" onclick="promo='';save();renderCart()">премахни</a></span><span>-${money(t.disc)}</span></div>`:""}<div class="tr"><span>Ориентировъчна доставка</span><span>${money(t.ship)}</span></div><div class="tr t"><span>Обща сума</span><span>${money(t.total)}</span></div><br><button class="btn big" onclick="checkout()">Продължи към поръчка</button></div>`:""}`;
}
function badges(){
 const c=Object.values(cart).reduce((a,b)=>a+b,0);
 $("#cc").textContent=c||"";$("#wc").textContent=wish.length||"";$("#pd").classList.toggle("z",!user);
 $("#pd").textContent="●";
}

/* ============ ПРОФИЛ ============ */
let authFrom=0;
const users=()=>LS("users")||[];
function profile(){
 if(!user){authModal("in");return}
 const orders=(LS("orders")||{})[user.email]||[];
 modal(`<h2>Моят профил</h2><p class="mu">${esc(user.name)}</p><br>
 <div class="row"><div class="fg"><label>Име и фамилия</label><input id="pn" value="${esc(user.name)}"></div><div class="fg"><label>Телефон</label><input id="pt" value="${esc(user.phone)}"></div></div>
 <div class="row"><div class="fg"><label>Куриер</label><input id="pcu" value="${esc(user.courier||"")}" placeholder="Еконт / Спиди"></div><div class="fg"><label>Град</label><input id="pci" value="${esc(user.city||"")}"></div></div>
 <div class="fg"><label>Офис / адрес</label><input id="pa" value="${esc(user.addr||"")}"></div>
 <div class="bt"><button class="btn" onclick="saveProfile()">Запази</button><button class="btn o" onclick="closeM();drawer('wish',1)">Любими</button><button class="btn o" onclick="user=null;LS('user',null);badges();closeM()">Изход</button></div>
 <h3 style="margin:20px 0 8px">История на поръчките</h3>${orders.length?orders.map(o=>`<div class="rv" style="margin-bottom:8px"><b>${o.no}</b> • ${o.date}<br><span class="mu">${esc(o.items)}${o.promo?` • код ${o.promo}`:""}</span><br>${money(o.total)} • <span class="gn">Приета</span></div>`).join(""):`<p class="mu">Все още нямаш поръчки.</p>`}`);
}
function saveProfile(){
 Object.assign(user,{name:$("#pn").value.trim()||user.name,phone:$("#pt").value.trim(),courier:$("#pcu").value,city:$("#pci").value,addr:$("#pa").value});
 LS("user",user);LS("users",users().map(u=>u.email===user.email?{...u,...user}:u));toast("Данните са запазени ✓");closeM();
}
function authModal(t){
 modal(`<div class="tabs"><button class="${t==="in"?"on":""}" onclick="authModal('in')">Вход</button><button class="${t==="up"?"on":""}" onclick="authModal('up')">Регистрация</button></div>
 ${t==="up"?`<div class="fg"><label>Име и фамилия*</label><input id="an" autocomplete="name"></div><div class="fg"><label>Телефон*</label><input id="ap" type="tel" autocomplete="tel"></div>`:""}
 <div class="fg"><label>Имейл*</label><input id="ae" type="email" autocomplete="email"></div><div class="fg"><label>Парола*${t==="up"?" (мин. 6 символа)":""}</label><input id="aw" type="password" autocomplete="${t==="up"?"new-password":"current-password"}"></div><div id="aer" class="er"></div><br>
 <button class="btn big" onclick="${t==="up"?"reg()":"login()"}">${t==="up"?"Създай профил":"Влез в профила"}</button>`,1);
}
function done(){const f=authFrom;closeM();if(f&&Object.keys(cart).length)checkout()}
function reg(){
 const n=$("#an").value.trim(),e=$("#ae").value.trim().toLowerCase(),ph=$("#ap").value.trim(),w=$("#aw").value,er=$("#aer");
 if(n.length<3||!n.includes(" "))return er.textContent="Въведи име и фамилия.";
 if(!/^\S+@\S+\.\S+$/.test(e))return er.textContent="Въведи валиден имейл.";
 if(ph.replace(/\D/g,"").length<9)return er.textContent="Въведи валиден телефон.";
 if(w.length<6)return er.textContent="Паролата трябва да е поне 6 символа.";
 if(users().some(u=>u.email===e))return er.textContent="Вече има профил с този имейл.";
 const u={name:n,email:e,phone:ph,pw:btoa(unescape(encodeURIComponent(w)))};LS("users",[...users(),u]);user=u;LS("user",u);badges();toast("Профилът е създаден ✓");done();
}
function login(){
 const e=$("#ae").value.trim().toLowerCase(),w=btoa(unescape(encodeURIComponent($("#aw").value)));
 const u=users().find(x=>x.email===e&&x.pw===w);
 if(!u)return $("#aer").textContent="Грешен имейл или парола.";
 user=u;LS("user",u);badges();toast("Добре дошъл, "+u.name.split(" ")[0]+" ✓");done();
}

/* ============ ПОРЪЧКА ============ */
function checkout(){
 if(!Object.keys(cart).length)return;drawer("cart",0);const t=totals(),u=user||{};
 modal(`<h2>Завършване на поръчката</h2>${user?"":`<p class="mu" style="font-size:.88rem">Имаш профил? <a style="color:var(--ach);cursor:pointer" onclick="authFrom=1;authModal('in')">Влез за автоматично попълване</a></p>`}<br>
 <h3>Данни за контакт</h3><br><div class="row"><div class="fg"><label>Име и фамилия*</label><input id="cn" value="${esc(u.name)}"></div><div class="fg"><label>Телефон*</label><input id="cp" type="tel" value="${esc(u.phone)}"></div></div>
 <div class="fg"><label>Имейл (по избор)</label><input id="ce" type="email" value="${esc(u.email)}"></div>
 <h3 style="margin:8px 0 10px">Доставка</h3><div class="opt fg"><label><input type="radio" name="co" value="Еконт" ${u.courier==="Спиди"?"":"checked"}>Еконт</label><label><input type="radio" name="co" value="Спиди" ${u.courier==="Спиди"?"checked":""}>Спиди</label></div>
 <div class="opt fg"><label><input type="radio" name="ty" value="До офис на куриера" checked>До офис</label><label><input type="radio" name="ty" value="До личен адрес">До личен адрес</label></div>
 <div class="row"><div class="fg"><label>Град*</label><input id="cg" value="${esc(u.city)}"></div><div class="fg"><label>Име на офис или точен адрес*</label><input id="ca" value="${esc(u.addr)}"></div></div>
 <div class="fg"><label>Бележка към поръчката</label><textarea id="cb" rows="2"></textarea></div>
 <h3 style="margin:8px 0 6px">Плащане</h3><p class="mu" style="margin-bottom:12px">Наложен платеж при получаване, с включена опция ПРЕГЛЕД.</p>
 <div class="rv" style="margin-bottom:14px">${Object.entries(cart).map(([id,q])=>`<div class="tr"><span>${q} × ${P(+id).name}</span><span>${money(P(+id).price*q)}</span></div>`).join("")}
 <div class="tr"><span>Междинна сума</span><span>${money(t.sub)}</span></div>${promo?`<div class="tr gn"><span>Отстъпка (${promo})</span><span>-${money(t.disc)}</span></div>`:""}<div class="tr"><span>Ориентировъчна доставка</span><span>${money(t.ship)}</span></div><div class="tr t"><span>Крайна сума</span><span>${money(t.total)}</span></div></div>
 <label style="display:flex;gap:8px;align-items:flex-start;font-size:.88rem"><input type="checkbox" id="ct" style="width:auto;margin-top:4px"><span>Съгласен съм с <a style="color:var(--ach);cursor:pointer" onclick="$('#tt').classList.toggle('hid')">Общите условия</a>.</span></label><p id="tt" class="mu hid" style="font-size:.85rem;margin-top:8px">${INFO.terms[1]}</p><div id="cer" class="er"></div><br>
 <button class="btn big" id="sub" onclick="submitOrder()">Завърши поръчката</button>`);
}
async function submitOrder(){
 const v=i=>$("#"+i).value.trim(),er=$("#cer");
 if(v("cn").length<3)return er.textContent="Въведи име и фамилия.";
 if(v("cp").replace(/\D/g,"").length<9)return er.textContent="Въведи валиден телефон.";
 if(v("ce")&&!/^\S+@\S+\.\S+$/.test(v("ce")))return er.textContent="Имейлът не е валиден.";
 if(!v("cg"))return er.textContent="Въведи град.";
 if(!v("ca"))return er.textContent="Въведи офис или точен адрес.";
 if(!$("#ct").checked)return er.textContent="Трябва да се съгласиш с Общите условия.";
 $("#sub").disabled=true;$("#sub").textContent="Изпращане…";
 const t=totals(),no="#SA-2026-"+String(Math.floor(1000+Math.random()*9000));
 const items=Object.entries(cart).map(([id,q])=>`${q} × ${P(+id).name}`).join(", ");
 const co=document.querySelector("[name=co]:checked").value,ty=document.querySelector("[name=ty]:checked").value;
 const addr=`${v("cg")}, ${v("ca")}`;
 lastOrder={no,items,addr,total:t.total};
 // Изпращане през Web3Forms (ако ключът е сменен). При грешка поръчката НЕ се показва като приета.
 if(w3on()){
  const res=await w3({subject:`Нова поръчка ${no} – Smart Accessories`,"Номер на поръчка":no,"Клиент":v("cn"),"Телефон":v("cp"),"Имейл":v("ce")||"-","Куриер":co,"Тип доставка":ty,"Адрес / офис":addr,"Продукти":items,"Промо код":promo||"-","Бележка":v("cb")||"-","Сума продукти":money(t.sub),"Отстъпка":money(t.disc),"Доставка":money(t.ship),"Обща сума":money(t.total),"Плащане":"Наложен платеж с ПРЕГЛЕД"});
  if(!res.ok){er.textContent="Поръчката не можа да бъде изпратена ("+res.msg+"). Опитай отново или се обади на 0886 758 379.";$("#sub").disabled=false;$("#sub").textContent="Завърши поръчката";return}
 }else console.warn("Formspree адресът не е сложен – имейл не се изпраща.");
 if(user){const o=LS("orders")||{};(o[user.email]=o[user.email]||[]).unshift({no,date:new Date().toLocaleDateString("bg-BG"),items,promo,total:t.total});LS("orders",o)}
 cart={};promo="";save();badges();renderCart();
 modal(`<div style="text-align:center"><div style="font-size:3rem;color:var(--gr)"><svg class="i "><use href="#s-check"/></svg></div><h2>Поръчката ви е приета!</h2><p class="gn"><b>${no}</b></p><br>
 <p class="mu">Ще я обработим и изпратим с избрания куриер. Доставката е 1–2 работни дни.</p><br><div class="rv" style="text-align:left"><b>Продукти:</b> ${esc(items)}<br><b>Доставка:</b> ${co}, ${esc(addr)}<br><b>Сума за плащане:</b> ${money(t.total)}</div><br>
 <div class="bt" style="justify-content:center"><a class="btn" href="tel:0886758379">Обади се</a><a class="btn o" href="https://www.facebook.com/share/16QgQCWy3R2/?mibextid=wwXIfr" target="_blank" rel="noopener">Facebook</a></div></div>`);
}

/* ============ ОТЗИВИ ============ */
let rfp="Всички";
const meta=r=>[r.name||"Доволен клиент",r.city].filter(Boolean).join(", ");
const stars=r=>`<div class="st">${"★".repeat(r.rating)}${"☆".repeat(5-r.rating)}</div>`;
const sub=r=>`<span class="mu" style="font-size:.85rem">${esc(r.product)}${r.date?" • "+r.date:""}</span>`;
const rvCard=r=>r.type==="photo"
 ?`<div class="rv ph"><div class="im" onclick="zoom('${esc(r.image)}')"><img src="${esc(r.image)}" alt="${esc(meta(r))}" onerror="this.closest('.rv').remove()"></div>${stars(r)}<p style="margin-top:6px"><b>${esc(meta(r))}</b><br>${sub(r)}</p><span class="vf">✓ Потвърдена поръчка</span></div>`
 :`<div class="rv">${stars(r)}<p style="margin-top:6px">„${esc(r.text)}“</p><p style="margin-top:10px"><b>${esc(meta(r))}</b><br>${sub(r)}</p><span class="vf">✓ Потвърдена поръчка</span></div>`;
const okR=r=>r.type==="photo"?!!r.image:!!r.text;

/* ============ ЗАДАЙ ВЪПРОС (изпраща се през Web3Forms) ============ */
function ask(){$("#fm").classList.remove("on");modal(`<h2>Задай въпрос</h2><p class="mu" style="margin:6px 0 18px">Попитай ни за продукт, доставка или поръчка. Ще ти отговорим възможно най-скоро.</p>
 <div class="fg"><label>Име*</label><input id="qn" autocomplete="name"></div><div class="fg"><label>Телефон или имейл за отговор*</label><input id="qc"></div>
 <div class="fg"><label>Продукт (по избор)</label><select id="qp"><option value="">Общ въпрос</option>${PRODUCTS.map(p=>`<option>${p.name}</option>`).join("")}</select></div>
 <div class="fg"><label>Въпрос*</label><textarea id="qt" rows="4"></textarea></div><div id="qe" class="er"></div><br><button class="btn big" id="qb" onclick="sendQ()">Изпрати въпроса</button>`,1)}
async function sendQ(){
 const v=i=>$("#"+i).value.trim(),e=$("#qe");
 if(v("qn").length<2)return e.textContent="Въведи името си.";
 if(v("qc").length<5)return e.textContent="Въведи телефон или имейл, на който да ти отговорим.";
 if(v("qt").length<5)return e.textContent="Напиши въпроса си.";
 $("#qb").disabled=true;$("#qb").textContent="Изпращане…";
 if(w3on()){
  const res=await w3({subject:"Нов въпрос от сайта – Smart Accessories","Име":v("qn"),"Контакт":v("qc"),"Продукт":v("qp")||"-","Въпрос":v("qt")});
  if(!res.ok){e.textContent="Въпросът не можа да бъде изпратен ("+res.msg+"). Опитай отново или се обади на 0886 758 379.";$("#qb").disabled=false;$("#qb").textContent="Изпрати въпроса";return}
 }
 modal(`<div style="text-align:center"><div style="font-size:3rem;color:var(--gr)">${I("check")}</div><h2>Благодарим ти!</h2><p class="mu" style="margin:8px 0 18px">Получихме въпроса ти и ще ти отговорим възможно най-скоро.</p><a class="btn o" href="tel:0886758379">Обади се: 0886 758 379</a></div>`,1);
}
/* ============ ИНФО МОДАЛИ ============ */
const INFO={
 terms:["Общи условия","Поръчките се правят през сайта или по телефон 0886 758 379. С изпращането на поръчката потвърждаваш, че си запознат с тези условия. Цените са в евро и включват ДДС, когато е приложимо. Доставката се заплаща отделно, ориентировъчно 4,70 €. Всички продукти са нови и фабрично запечатани. Запазваме си правото да се свържем с теб за потвърждение на поръчката."],
 ship:["Доставка и плащане","Изпращаме с Еконт или Спиди, а доставката е 1–2 работни дни след потвърждаване на поръчката, до офис или личен адрес. Плащането е с наложен платеж при получаване. Предлагаме ПРЕГЛЕД на пратката преди плащане. Тест на слушалките не се предлага поради хигиенни норми, за да получиш фабрично запечатан и неизползван продукт."],
 ret:["Връщане и замяна (14 дни)","Имаш 14 дни от получаването да върнеш или замениш продукт. При фабричен дефект го заменяме бързо. Продуктът трябва да е в оригиналния си вид и опаковка. Свържи се с нас на 0886 758 379 или във Facebook и ще те насочим."],
 priv:["Политика за поверителност","Събираме само данните, нужни за обработка на поръчката: име, телефон, имейл (по избор) и адрес за доставка. Не ги продаваме на трети страни. Предоставяме ги само на куриерската фирма за доставката. Данните от профила се пазят в твоя браузър. Използваме бисквитки за работата на магазина и за измерване на рекламата."]
};
function info(k){modal(`<h2>${INFO[k][0]}</h2><br><p class="mu">${INFO[k][1]}</p>`,1)}

/* ============ СТАРТ ============ */
/* ===== Многостранична навигация и анимации ===== */
const QP=new URLSearchParams(location.search);
let gridDone=false;
let FILE=(location.pathname.split("/").pop()||"index.html");if(!FILE.includes("."))FILE+=".html";
function openP(id){location.href=P(id).url}
function bump(){const e=$("#cc");if(!e)return;e.classList.remove("bump");void e.offsetWidth;e.classList.add("bump")}
function menu(o){$("#sd").classList.toggle("on",!!o);$("#bk2").classList.toggle("on",!!o);document.body.style.overflow=o?"hidden":""}
document.addEventListener("keydown",e=>{if(e.key==="Escape")menu(0)});
function reveal(){const els=$$(".rise:not(.in)");
 if(!("IntersectionObserver" in window)){els.forEach(e=>e.classList.add("in"));return}
 const io=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");io.unobserve(x.target)}}),{threshold:.1});els.forEach(e=>io.observe(e))}
function searchIn(e){if(FILE!=="magazin.html")return;cat="Всички";renderGrid()}
function searchKey(e){if(e.key==="Enter"&&FILE!=="magazin.html"&&e.target.value.trim())location.href="magazin.html?q="+encodeURIComponent(e.target.value.trim())}
const card=p=>`<div class="pc ${gridDone?"in":"rise"}"><div class="im" onclick="location.href='${p.url}'" style="cursor:pointer">${bdg(p)}<span>Smart Accessories</span>${img(p.images[0],p.name)}${p.images[1]?`<img class="alt" src="${esc(p.images[1])}" alt="" loading="lazy" onerror="this.remove()">`:""}<span class="gi">${p.video?`<span style="display:flex;align-items:center;gap:5px">${I("play")}Видео</span><span style="opacity:.5">|</span>`:""}<span style="display:flex;align-items:center;gap:5px">${I("cam")}${p.images.length}</span></span><button class="hs${wish.includes(p.id)?" f":""}" aria-label="Любими" onclick="event.stopPropagation();toggleW(${p.id})">${I("heart")}</button></div><div class="pb"><h3><a href="${p.url}">${p.name}</a></h3><div class="pr">${money(p.price)}${oldp(p)}</div><div class="bt"><a class="btn o" href="${p.url}">Виж детайли</a><button class="btn" onclick="add(${p.id})">Добави в количката</button></div></div></div>`;
function renderGrid(){
 const g=$("#grid");
 if(g){
  const cats=["Всички","Слушалки","Смарт часовници","Зареждане и Батерии"];
  $("#fl").innerHTML=cats.map(c=>`<button class="${c===cat?"on":""}" onclick="cat='${c}';renderGrid()">${c}</button>`).join("");
  const q=($("#q").value||"").toLowerCase().trim();
  const list=PRODUCTS.filter(p=>(cat==="Всички"||p.cat===cat)&&(p.name+p.cat+(p.desc||"")).toLowerCase().includes(q));
  g.innerHTML=list.map(card).join("")||`<p class="mu">Няма намерени продукти.</p>`;
 }
 const rel=$("#rel");if(rel&&gp)rel.innerHTML=PRODUCTS.filter(p=>p!==gp).slice(0,3).map(card).join("");
 gridDone=true;reveal();
}
function productPage(){
 const el=$("#pp");if(!el)return;gp=P(+el.dataset.id);gi=0;
 el.innerHTML=`<div class="crumb"><a href="index.html">Начало</a> / <a href="magazin.html?cat=${encodeURIComponent(gp.cat)}">${gp.cat}</a> / ${gp.name}</div>
 <div class="pm"><div><div class="stg" id="stg"></div><div class="th" id="th"></div></div><div>
 ${bdg(gp)}<h1 class="pn">${gp.name}</h1><div class="pr" style="font-size:1.6rem">${money(gp.price)}${oldp(gp)}</div>
 ${gp.desc?`<p class="mu" style="margin-top:12px">${gp.desc}</p>`:""}
 ${gp.features?`${gp.featTitle?`<p style="margin-top:12px"><b>${gp.featTitle}</b></p>`:""}<ul class="f">${gp.features.map(f=>`<li>${f}</li>`).join("")}</ul>`:""}
 <p class="gn" style="font-size:.88rem;margin:8px 0 14px">✓ Опция ПРЕГЛЕД • ✓ 14 дни връщане • ✓ Доставка 1–2 работни дни</p>
 <button class="btn big" onclick="add(${gp.id})">Добави в количката</button><button class="btn o big" id="wb" style="margin-top:8px" onclick="toggleW(gp.id)">${wl(gp.id)}</button></div></div>`;
 gal();
}
function renderReviews(){
 const a=$("#rvall");if(!a)return;
 const f=["Всички","Слушалки Pro 2","Слушалки Pro 3","Смарт часовник Ultra 2","Батерии и Зарядни"];
 $("#rf").innerHTML=f.map(x=>`<button class="${x===rfp?"on":""}" onclick="rfp='${x}';renderReviews()">${x}</button>`).join("");
 a.innerHTML=CUSTOMER_REVIEWS.filter(r=>okR(r)&&(rfp==="Всички"||r.product===rfp)).map(rvCard).join("");
}
/* ============ СТАРТ ============ */
if(QP.get("cat"))cat=QP.get("cat");
if(QP.get("q")&&$("#q")){$("#q").value=QP.get("q");$("#sb").classList.add("on")}
productPage();renderGrid();renderCart();renderWish();renderReviews();badges();
$$(".sn a").forEach(a=>{if(a.getAttribute("href")===FILE){a.classList.add("act");const d=a.closest("details");if(d)d.open=true}});
reveal();
const hv=$("#hv");if(hv){hv.muted=true;const pp=hv.play();if(pp&&pp.catch)pp.catch(()=>{})}
if(!LS("ck"))$("#ck").classList.add("on");

/* Връщане с бутона „Назад“: обновява количката и любимите от запазеното */
window.addEventListener("pageshow",e=>{if(e.persisted){cart=LS("cart")||{};wish=LS("wish")||[];promo=LS("promo")||"";user=LS("user");renderGrid();renderCart();renderWish();badges()}});
