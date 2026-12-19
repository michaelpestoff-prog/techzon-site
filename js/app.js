(function(){
var P=[
{id:1,c:'gpu',b:'NVIDIA',n:'GeForce RTX 4070 SUPER 12 ГБ',p:64990,o:71990,d:'Отличный выбор для игр в 2K с трассировкой лучей и DLSS 3.',s:['12 ГБ GDDR6X','2475 МГц'],h:92},
{id:2,c:'gpu',b:'NVIDIA',n:'GeForce RTX 4060 Ti 8 ГБ',p:41990,d:'Тихая и экономичная карта для игр в Full HD и 2K.',s:['8 ГБ GDDR6','2535 МГц'],h:80},
{id:3,c:'gpu',b:'AMD',n:'Radeon RX 7800 XT 16 ГБ',p:52990,d:'Большой объём памяти и высокая производительность в растеризации.',s:['16 ГБ GDDR6','2430 МГц'],h:78},
{id:4,c:'gpu',b:'NVIDIA',n:'GeForce RTX 4090 24 ГБ',p:159990,d:'Флагман для 4K, рендеринга и работы с нейросетями.',s:['24 ГБ GDDR6X','2520 МГц'],h:70},
{id:5,c:'cpu',b:'AMD',n:'Ryzen 7 7800X3D',p:38990,d:'Лучший игровой процессор благодаря технологии 3D V-Cache.',s:['8 ядер / 16 потоков','AM5'],h:95},
{id:6,c:'cpu',b:'Intel',n:'Core i5-14600K',p:29990,o:32990,d:'Универсальный процессор для игр и многозадачности с разгоном.',s:['14 ядер','LGA1700'],h:85},
{id:7,c:'cpu',b:'AMD',n:'Ryzen 5 7600',p:19990,d:'Доступная платформа AM5 с отличной энергоэффективностью.',s:['6 ядер / 12 потоков','AM5'],h:88},
{id:8,c:'cpu',b:'Intel',n:'Core i9-14900K',p:54990,d:'Топовая производительность для стримов, монтажа и 3D.',s:['24 ядра','LGA1700'],h:66},
{id:9,c:'pc',b:'TECHZON',n:'TECHZON Nova · i5 + RTX 4060',p:89990,d:'Готовый игровой ПК для Full HD: тихий, холодный и быстрый.',s:['16 ГБ DDR5','1 ТБ NVMe'],h:84},
{id:10,c:'pc',b:'TECHZON',n:'TECHZON Apex · R7 + RTX 4070 SUPER',p:149990,o:164990,d:'Мощная сборка для игр в 2K и работы с видео.',s:['32 ГБ DDR5','2 ТБ NVMe'],h:90},
{id:11,c:'pc',b:'TECHZON',n:'TECHZON Titan · i9 + RTX 4090',p:329990,d:'Максимум производительности: 4K, рендер и нейросети без компромиссов.',s:['64 ГБ DDR5','4 ТБ NVMe'],h:60},
{id:12,c:'mon',b:'ASUS',n:'ROG Strix 27" 2K 165 Гц',p:32990,d:'IPS-матрица, быстрый отклик 1 мс и поддержка G-Sync.',s:['2560×1440','165 Гц'],h:86},
{id:13,c:'mon',b:'LG',n:'UltraGear 27" 4K 144 Гц',p:59990,o:66990,d:'Яркий 4K-дисплей с HDR для игр и творческих задач.',s:['3840×2160','144 Гц'],h:74},
{id:14,c:'mon',b:'Samsung',n:'Odyssey G5 32" 2K 165 Гц',p:27990,d:'Изогнутый VA-экран с глубоким чёрным и широким обзором.',s:['2560×1440','165 Гц'],h:76},
{id:15,c:'mon',b:'MSI',n:'G244F 24" Full HD 180 Гц',p:15990,d:'Компактный монитор для киберспорта по доступной цене.',s:['1920×1080','180 Гц'],h:82}
];
var CN={all:'Все',gpu:'Видеокарты',cpu:'Процессоры',pc:'Компьютеры',mon:'Мониторы'},CL={gpu:'Видеокарта',cpu:'Процессор',pc:'ПК',mon:'Монитор'};
var FREE=50000,S={c:'all',q:'',b:'all',sort:'pop',max:0},cart={};
var $=function(i){return document.getElementById(i)};
var fmt=function(n){return n.toLocaleString('ru-RU')+'\u00A0₽'};
try{cart=JSON.parse(localStorage.getItem('tz_cart')||'{}')||{}}catch(e){cart={}}
function save(){try{localStorage.setItem('tz_cart',JSON.stringify(cart))}catch(e){}}

function art(c,id){
var h=(id%2)?265:215,a='hsl('+h+',85%,62%)',b='hsl('+(h+40)+',85%,55%)',u='g'+c+id+Math.random().toString(36).slice(2,6);
var def='<defs><linearGradient id="'+u+'" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="'+a+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs>',g='url(#'+u+')',s='';
if(c==='gpu'){
s='<rect x="30" y="42" width="140" height="56" rx="8" fill="#1f1f2c" stroke="'+g+'" stroke-width="2"/><rect x="30" y="92" width="140" height="6" fill="'+g+'" opacity=".8"/><rect x="22" y="48" width="8" height="44" rx="2" fill="#2e2e40"/>';
[62,112].forEach(function(x){s+='<circle cx="'+x+'" cy="68" r="21" fill="#12121a" stroke="#34344a"/><g stroke="'+g+'" stroke-width="3" stroke-linecap="round"><path d="M'+x+' 68v-15M'+x+' 68l13 8M'+x+' 68l-13 8"/></g><circle cx="'+x+'" cy="68" r="4" fill="'+g+'"/>'});
s+='<circle cx="152" cy="68" r="9" fill="#12121a" stroke="#34344a"/><rect x="40" y="98" width="60" height="5" rx="1" fill="#c9a24a" opacity=".7"/>'}
else if(c==='cpu'){
s='<g stroke="#8d8da3" stroke-width="2">';for(var i=0;i<8;i++){var p=58+i*12;s+='<path d="M'+p+' 30v10M'+p+' 100v10M54 '+(34+i*10+6)+'h-10M156 '+(34+i*10+6)+'h10"/>'}
s+='</g><rect x="52" y="40" width="96" height="60" rx="10" fill="#22222f" stroke="'+g+'" stroke-width="2.5"/><rect x="76" y="50" width="48" height="40" rx="6" fill="'+g+'" opacity=".85"/><rect x="84" y="58" width="32" height="24" rx="3" fill="#12121a"/><circle cx="62" cy="50" r="3" fill="'+a+'"/>'}
else if(c==='pc'){
s='<rect x="62" y="14" width="76" height="112" rx="9" fill="#1d1d29" stroke="#34344a" stroke-width="2"/><rect x="70" y="22" width="52" height="96" rx="5" fill="#101018" stroke="'+g+'" stroke-width="1.5"/><rect x="127" y="22" width="4" height="96" rx="2" fill="'+g+'"/><rect x="78" y="66" width="36" height="14" rx="3" fill="#2a2a3c"/><g stroke="'+g+'" stroke-width="2.5" stroke-linecap="round"><circle cx="96" cy="40" r="9" fill="none"/><circle cx="96" cy="98" r="9" fill="none"/></g><rect x="78" y="84" width="36" height="3" fill="'+g+'"/><rect x="72" y="126" width="12" height="6" rx="2" fill="#34344a"/><rect x="116" y="126" width="12" height="6" rx="2" fill="#34344a"/>'}
else{
s='<rect x="26" y="22" width="148" height="86" rx="7" fill="#1d1d29" stroke="#3a3a50" stroke-width="2"/><rect x="32" y="28" width="136" height="74" rx="3" fill="'+g+'" opacity=".9"/><path d="M32 90c30-34 54-6 80-26 20-14 38-2 56 10v28H32z" fill="#12121a" opacity=".55"/><circle cx="140" cy="46" r="9" fill="#fff" opacity=".5"/><path d="M92 108h16l4 18H88z" fill="#2a2a3c"/><rect x="72" y="126" width="56" height="5" rx="2.5" fill="#3a3a50"/>'}
return '<svg viewBox="0 0 200 140" role="img" aria-label="'+CL[c]+'">'+def+s+'</svg>'}

function cats(){$('cats').innerHTML=Object.keys(CN).map(function(k){return '<button class="chip'+(S.c===k?' on':'')+'" data-c="'+k+'">'+CN[k]+'</button>'}).join('')}
function brands(){var l=['all'];P.forEach(function(p){if(l.indexOf(p.b)<0&&(S.c==='all'||p.c===S.c))l.push(p.b)});if(l.indexOf(S.b)<0)S.b='all';$('brand').innerHTML=l.map(function(b){return '<option value="'+b+'"'+(b===S.b?' selected':'')+'>'+(b==='all'?'Все бренды':b)+'</option>'}).join('')}
function list(){
var q=S.q.trim().toLowerCase(),r=P.filter(function(p){return(S.c==='all'||p.c===S.c)&&(S.b==='all'||p.b===S.b)&&p.p<=S.max&&(!q||(p.n+' '+p.b+' '+p.d+' '+p.s.join(' ')+' '+CL[p.c]).toLowerCase().indexOf(q)>-1)});
var f={asc:function(a,b){return a.p-b.p},desc:function(a,b){return b.p-a.p},name:function(a,b){return a.n.localeCompare(b.n,'ru')},pop:function(a,b){return b.h-a.h}}[S.sort];
return r.sort(f)}
function grid(){
var r=list();$('found').textContent=r.length?'Найдено товаров: '+r.length:'';
$('grid').innerHTML=r.length?r.map(function(p){
return '<article class="card"><div class="img">'+art(p.c,p.id)+'<span class="tag">'+p.b+'</span>'+(p.o?'<span class="sale">−'+Math.round((1-p.p/p.o)*100)+'%</span>':'')+'</div><div class="body"><h3>'+p.n+'</h3><div class="spec">'+p.s.map(function(x){return '<span>'+x+'</span>'}).join('')+'</div><p>'+p.d+'</p><div class="buy"><div class="price">'+fmt(p.p)+(p.o?'<s>'+fmt(p.o)+'</s>':'')+'</div><button class="add" data-add="'+p.id+'" aria-label="В корзину: '+p.n+'">В корзину</button></div></div></article>'}).join(''):
'<div class="empty"><b>Ничего не найдено</b><br>Измените запрос или сбросьте фильтры.<br><button class="btn p" id="reset">Сбросить фильтры</button></div>'}

function total(){var t=0,n=0;Object.keys(cart).forEach(function(id){var p=P.filter(function(x){return x.id==id})[0];if(p){t+=p.p*cart[id];n+=cart[id]}});return{t:t,n:n}}
function drawCart(){
var T=total(),ids=Object.keys(cart);$('cnt').textContent=T.n;
$('items').innerHTML=ids.length?ids.map(function(id){var p=P.filter(function(x){return x.id==id})[0],q=cart[id];
return '<div class="it"><div class="th">'+art(p.c,p.id)+'</div><div><h4>'+p.n+'</h4><div class="q"><button data-m="'+id+'" aria-label="Уменьшить">−</button><span>'+q+'</span><button data-p="'+id+'" aria-label="Увеличить">+</button></div><button class="rm" data-r="'+id+'">Удалить</button></div><div class="pr">'+fmt(p.p*q)+'</div></div>'}).join(''):'<div class="mt">Корзина пуста.<br>Добавьте товары из каталога.</div>';
var left=Math.max(0,FREE-T.t);
$('df').innerHTML=ids.length?'<div class="bar"><i style="width:'+Math.min(100,T.t/FREE*100)+'%"></i></div><p class="note">'+(left?'До бесплатной доставки: '+fmt(left):'Доставка бесплатна')+'</p><div class="row"><span>Товаров: '+T.n+'</span><span>Доставка: '+(left?'от 590\u00A0₽':'0\u00A0₽')+'</span></div><div class="row t"><span>Итого</span><span>'+fmt(T.t+(left?590:0))+'</span></div><button class="btn p" id="order">Оформить заказ</button><button class="x" style="width:auto;padding:0 12px;height:38px;font-size:14px" id="clear">Очистить корзину</button>':'';
save()}
function toast(m){var t=$('toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(function(){t.classList.remove('on')},1800)}
function open(v){$('drawer').classList.toggle('on',v);$('ov').classList.toggle('on',v);$('drawer').setAttribute('aria-hidden',!v);document.body.style.overflow=v?'hidden':''}
function add(id,d){cart[id]=(cart[id]||0)+d;if(cart[id]<=0)delete cart[id];drawCart()}

document.addEventListener('click',function(e){
var t=e.target.closest('button');if(!t)return;
if(t.dataset.c){S.c=t.dataset.c;cats();brands();grid()}
else if(t.dataset.add){add(t.dataset.add,1);var b=$('open');b.classList.remove('bump');void b.offsetWidth;b.classList.add('bump');toast('Товар добавлен в корзину')}
else if(t.dataset.p)add(t.dataset.p,1);
else if(t.dataset.m)add(t.dataset.m,-1);
else if(t.dataset.r){delete cart[t.dataset.r];drawCart()}
else if(t.id==='open')open(true);
else if(t.id==='close')open(false);
else if(t.id==='clear'){cart={};drawCart()}
else if(t.id==='order'){var s=total().t;cart={};drawCart();$('items').innerHTML='<div class="done"><b>Заказ принят!</b>Сумма: '+fmt(s)+'. Менеджер свяжется с вами для подтверждения.</div>'}
else if(t.id==='reset'){S.c='all';S.b='all';S.q='';S.max=+$('max').max;$('q').value='';$('hq').value='';$('max').value=S.max;$('maxv').textContent=fmt(S.max);cats();brands();grid()}
});
$('ov').onclick=function(){open(false)};
document.addEventListener('keydown',function(e){if(e.key==='Escape')open(false)});
function sq(v){S.q=v;$('q').value=v;$('hq').value=v;grid()}
$('q').oninput=function(){sq(this.value)};
$('hq').oninput=function(){sq(this.value)};
$('hq').onkeydown=function(e){if(e.key==='Enter')$('catalog').scrollIntoView()};
$('brand').onchange=function(){S.b=this.value;grid()};
$('sort').onchange=function(){S.sort=this.value;grid()};
$('max').oninput=function(){S.max=+this.value;$('maxv').textContent=fmt(S.max);grid()};

var mx=Math.ceil(Math.max.apply(null,P.map(function(p){return p.p}))/1000)*1000;
var mi=$('max');mi.min=10000;mi.max=mx;mi.value=mx;S.max=mx;$('maxv').textContent=fmt(mx);
$('heroart').innerHTML=art('gpu',1);
cats();brands();grid();drawCart();
})();
