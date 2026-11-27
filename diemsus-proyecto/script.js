/* ================= DATA ================= */
const COLORS = {
  rojo:    {base:'#c51111', light:'#ff6b6b', dark:'#7a0d0d'},
  azul:    {base:'#132ed1', light:'#5c7cff', dark:'#0b1b82'},
  verde:   {base:'#117f2d', light:'#4ade80', dark:'#0a4d1c'},
  rosa:    {base:'#ed54ba', light:'#ff9be0', dark:'#a52f82'},
  naranja: {base:'#ef7d0d', light:'#ffb15c', dark:'#a5540a'},
  amarillo:{base:'#e0d84a', light:'#fff59d', dark:'#a8a020'},
  purpura: {base:'#6b2fbb', light:'#a67ef0', dark:'#421c7a'},
  cian:    {base:'#2fd6bd', light:'#8ffff0', dark:'#1ba38a'},
  lima:    {base:'#50ef39', light:'#a3ff8f', dark:'#2f9922'},
  negro:   {base:'#3f474e', light:'#6b7280', dark:'#1f2429'},
  blanco:  {base:'#c7d2e6', light:'#ffffff', dark:'#9aa8c2'},
  marron:  {base:'#71491e', light:'#a97b4a', dark:'#452c12'}
};

const PRODUCTS = [
  {id:1, cat:'camisas', name:'Remera Impostor Deluxe', desc:'Corte relajado. Ideal para actuar casual mientras saboteás el reactor.', price:5999, color:'rojo'},
  {id:2, cat:'camisas', name:'Camisa Task Master', desc:'Para completar tareas eléctricas... o para fingir muy bien que las hacés.', price:6499, color:'amarillo'},
  {id:3, cat:'camisas', name:'Polo Crewmate Clásico', desc:'El uniforme oficial de quien jamás hizo nada malo (según él).', price:4999, color:'azul'},
  {id:4, cat:'camisas', name:'Remera "Fui Ejectado"', desc:'Edición conmemorativa para cuando te votan sin pruebas. Otra vez.', price:5499, color:'purpura'},
  {id:5, cat:'pantalones', name:'Cargo Sabotaje', desc:'Bolsillos extra grandes. No hacemos preguntas sobre qué guardás ahí.', price:7299, color:'negro'},
  {id:6, cat:'pantalones', name:'Jean Vent Walker', desc:'Elastizado para escapar por los conductos sin que se note demasiado.', price:6899, color:'verde'},
  {id:7, cat:'pantalones', name:'Pantalón Reunión de Emergencia', desc:'Cómodo para discutir tres horas sobre quién vio a quién.', price:6299, color:'rosa'},
  {id:8, cat:'pantalones', name:'Short Skeld Summer', desc:'Fresco, liviano y muy sospechoso en pleno invierno espacial.', price:4599, color:'cian'},
  {id:9, cat:'uniformes', name:'Uniforme MIRA HQ', desc:'Look completo para gente que definitivamente completa sus tareas.', price:12999, color:'naranja'},
  {id:10, cat:'uniformes', name:'Traje Espacial Polus', desc:'Aislación térmica de primera. El frío no es excusa para no cumplir.', price:14999, color:'blanco'},
  {id:11, cat:'uniformes', name:'Uniforme The Skeld Classic', desc:'El original. Nadie te va a acusar de nada solo por vestirte bien.', price:11999, color:'azul'},
  {id:12, cat:'uniformes', name:'Traje Airship Deluxe', desc:'Detalles metalizados para impostores con buen gusto y mejor coartada.', price:15999, color:'marron'},
  {id:13, cat:'gorros', name:'Gorro Antena', desc:'Mejora tu señal. No mejora tus coartadas.', price:2999, color:'lima'},
  {id:14, cat:'gorros', name:'Gorra Visor Extra', desc:'Doble visera, doble nivel de sospecha sobre vos.', price:2599, color:'negro'},
  {id:15, cat:'gorros', name:'Sombrero de Capitán', desc:'Autoridad instantánea. Los votos en tu contra igual van a llegar.', price:3499, color:'amarillo'},
  {id:16, cat:'gorros', name:'Gorro Fantasma', desc:'Edición "modo espectador", para cuando ya perdiste toda credibilidad.', price:2799, color:'blanco'},
  {id:17, cat:'cosmeticos', name:'Mini Reactor de Mascota', desc:'Tu compañero fiel. No hace tareas, pero acompaña muy bien.', price:8999, color:'cian'},
  {id:18, cat:'cosmeticos', name:'Pack Colores Extra', desc:'6 tonos nuevos para culpar a alguien más con estilo.', price:3999, color:'rosa'},
  {id:19, cat:'cosmeticos', name:'Skin Holográfica', desc:'Brilla tanto que hasta el impostor te va a mirar dos veces.', price:9999, color:'purpura'},
  {id:20, cat:'cosmeticos', name:'Mascota Alien Curioso', desc:'Te sigue a todos lados. Ojo, también vio lo que hiciste.', price:7599, color:'verde'},
];

const OFFERS = [PRODUCTS[0], PRODUCTS[8], PRODUCTS[16], PRODUCTS[13], PRODUCTS[5]];

/* ================= STATE (en memoria, sin localStorage) ================= */
let cart = [];
let wishlist = [];
let activeCat = 'todos';

/* ================= HELPERS ================= */
const fmt = n => '$' + n.toLocaleString('es-AR');
let gradCounter = 0;

/* Crewmate propio, estilo 3D/glossy inspirado en el logo de DiemSUS */
function crewSvg(colorKey, size=76){
  gradCounter++;
  const gid = 'bodyGrad'+gradCounter;
  const c = COLORS[colorKey];
  return `
  <svg class="crew-ill" viewBox="0 0 100 150" style="width:${size}px">
    <defs>
      <linearGradient id="${gid}" x1="0.1" y1="0" x2="0.9" y2="1">
        <stop offset="0%" stop-color="${c.light}"/>
        <stop offset="55%" stop-color="${c.base}"/>
        <stop offset="100%" stop-color="${c.dark}"/>
      </linearGradient>
    </defs>
    <ellipse class="ground-shade" cx="50" cy="140" rx="26" ry="6"/>
    <ellipse class="leg" cx="34" cy="134" rx="10" ry="7" fill="${c.dark}"/>
    <ellipse class="leg" cx="66" cy="134" rx="10" ry="7" fill="${c.dark}"/>
    <path class="pack" d="M75,55 h15 a10,10 0 0 1 10,10 v28 a10,10 0 0 1 -10,10 h-15 z" fill="${c.dark}"/>
    <path class="body" d="M50,10 C23,10 11,29 11,56 L11,108 C11,124 23,136 41,136 L59,136 C77,136 89,124 89,108 L89,56 C89,29 77,10 50,10 Z" fill="url(#${gid})" filter="url(#crewShadow)"/>
    <ellipse class="visor-outline" cx="63" cy="45" rx="27" ry="18.5"/>
    <ellipse fill="url(#visorGrad)" cx="63" cy="45" rx="24" ry="16"/>
    <ellipse class="visor-shine" cx="54" cy="37" rx="7.5" ry="4.5" opacity="0.9"/>
    <ellipse class="visor-shine2" cx="73" cy="49" rx="3" ry="2" opacity="0.45"/>
  </svg>`;
}

function productCard(p){
  const inWish = wishlist.includes(p.id);
  return `
  <div class="card" data-id="${p.id}">
    <div class="thumb" style="--cm-bg:${COLORS[p.color].base}22">
      <button class="heart ${inWish?'active':''}" data-heart="${p.id}" aria-label="Agregar a lista de deseados">${inWish?'♥':'♡'}</button>
      ${crewSvg(p.color)}
    </div>
    <div class="info">
      <h4>${p.name}</h4>
      <p>${p.desc}</p>
      <div class="price-row">
        <span class="price">${fmt(p.price)}</span>
        <button class="buy-btn" data-buy="${p.id}">Comprar</button>
      </div>
    </div>
  </div>`;
}

function renderGrid(){
  const grid = document.getElementById('productGrid');
  const list = activeCat === 'todos' ? PRODUCTS : PRODUCTS.filter(p => p.cat === activeCat);
  grid.innerHTML = list.map((p,i) => productCard(p).replace('class="card"', `class="card" style="animation-delay:${Math.min(i,10)*35}ms"`)).join('');
  document.getElementById('catalogCount').textContent = list.length + ' productos';
  const titles = {todos:'Todos los productos', camisas:'Camisas', pantalones:'Pantalones', uniformes:'Uniformes', gorros:'Gorros', cosmeticos:'Cosméticos'};
  document.getElementById('catalogTitle').textContent = titles[activeCat];
}

function renderOffers(){
  document.getElementById('offersRow').innerHTML = OFFERS.map(p => {
    const discounted = Math.round(p.price*0.8);
    return `
    <div class="offer-card">
      <span class="pct">-20%</span>
      <div class="stage">${crewSvg(p.color,70)}</div>
      <h4>${p.name}</h4>
      <div><span class="old mono">${fmt(p.price)}</span><span class="new">${fmt(discounted)}</span></div>
    </div>`;
  }).join('');
}

function updateBadges(){
  const cartBadge = document.getElementById('cartBadge');
  const wishBadge = document.getElementById('wishBadge');
  cartBadge.textContent = cart.length;
  cartBadge.style.display = cart.length ? 'flex' : 'none';
  wishBadge.textContent = wishlist.length;
  wishBadge.style.display = wishlist.length ? 'flex' : 'none';
}

function drawerItemHTML(p, mode){
  return `
  <div class="drawer-item" data-id="${p.id}">
    <div class="mini-thumb" style="--cm-bg:${COLORS[p.color].base}22">${crewSvg(p.color,32)}</div>
    <div class="di-info">
      <h5>${p.name}</h5>
      <div class="price mono">${fmt(p.price)}</div>
      ${mode==='wish' ? `<button class="di-move" data-movecart="${p.id}">Mover al carrito</button>` : ''}
    </div>
    <button class="di-remove" data-remove="${p.id}" data-mode="${mode}" aria-label="Quitar">✕</button>
  </div>`;
}

function renderCart(){
  const body = document.getElementById('cartBody');
  if(cart.length === 0){
    body.innerHTML = `<div class="empty-state">Tu carrito está vacío.<br>Sumá algo antes de que suene la alarma 🚨</div>`;
  } else {
    body.innerHTML = cart.map(id => drawerItemHTML(PRODUCTS.find(p=>p.id===id), 'cart')).join('');
  }
  const total = cart.reduce((s,id)=> s + PRODUCTS.find(p=>p.id===id).price, 0);
  document.getElementById('cartTotal').textContent = fmt(total);
  updateBadges();
}

function renderWish(){
  const body = document.getElementById('wishBody');
  if(wishlist.length === 0){
    body.innerHTML = `<div class="empty-state">Todavía no marcaste favoritos.<br>Tocá el corazón ♡ en cualquier producto.</div>`;
  } else {
    body.innerHTML = wishlist.map(id => drawerItemHTML(PRODUCTS.find(p=>p.id===id), 'wish')).join('');
  }
  updateBadges();
  renderGrid(); // refresh heart states
}

/* ================= EVENTS: catalog filter ================= */
function movePill(){
  const activeBtn = document.querySelector('#catNav button.active');
  const pill = document.getElementById('navPill');
  if(!activeBtn || !pill) return;
  pill.style.width = activeBtn.offsetWidth + 'px';
  pill.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

function setActiveCat(cat){
  activeCat = cat;
  document.querySelectorAll('#catNav button, #mobileMenu button').forEach(b=>{
    b.classList.toggle('active', b.dataset.cat === cat);
  });
  movePill();
  const grid = document.getElementById('productGrid');
  grid.classList.add('fading');
  setTimeout(()=>{
    renderGrid();
    grid.classList.remove('fading');
  }, 180);
  document.getElementById('mobileMenu').classList.remove('show');
}
window.addEventListener('resize', movePill);
document.getElementById('catNav').addEventListener('click', e=>{
  if(e.target.dataset.cat) setActiveCat(e.target.dataset.cat);
});
document.getElementById('mobileMenu').addEventListener('click', e=>{
  if(e.target.dataset.cat) setActiveCat(e.target.dataset.cat);
});
document.getElementById('hamburgerBtn').addEventListener('click', ()=>{
  document.getElementById('mobileMenu').classList.toggle('show');
});

/* ================= EVENTS: grid (buy / heart) ================= */
document.getElementById('productGrid').addEventListener('click', e=>{
  const buyId = e.target.dataset.buy;
  const heartId = e.target.dataset.heart;
  if(buyId){
    addToCart(parseInt(buyId));
    e.target.textContent = 'Agregado ✓';
    e.target.classList.add('added');
    setTimeout(()=>{ e.target.textContent='Comprar'; e.target.classList.remove('added'); }, 1200);
  }
  if(heartId){
    toggleWish(parseInt(heartId));
  }
});

function addToCart(id){
  cart.push(id);
  renderCart();
}
function toggleWish(id){
  const idx = wishlist.indexOf(id);
  if(idx === -1) wishlist.push(id); else wishlist.splice(idx,1);
  renderWish();
}

/* ================= DRAWERS open/close ================= */
const overlay = document.getElementById('overlay');
const cartDrawer = document.getElementById('cartDrawer');
const wishDrawer = document.getElementById('wishDrawer');

function openDrawer(which){
  overlay.classList.add('show');
  if(which==='cart'){ cartDrawer.classList.add('show'); showCartFace(); }
  if(which==='wish'){ wishDrawer.classList.add('show'); }
}
function closeDrawers(){
  overlay.classList.remove('show');
  cartDrawer.classList.remove('show');
  wishDrawer.classList.remove('show');
}
document.getElementById('cartBtn').addEventListener('click', ()=>{ renderCart(); openDrawer('cart'); });
document.getElementById('wishlistBtn').addEventListener('click', ()=>{ renderWish(); openDrawer('wish'); });
overlay.addEventListener('click', closeDrawers);
document.querySelectorAll('[data-close="cart"]').forEach(b=>b.addEventListener('click', closeDrawers));
document.querySelectorAll('[data-close="wish"]').forEach(b=>b.addEventListener('click', closeDrawers));

/* remove / move items */
document.addEventListener('click', e=>{
  const rid = e.target.dataset.remove;
  if(rid){
    const id = parseInt(rid);
    const mode = e.target.dataset.mode;
    if(mode==='cart'){ cart.splice(cart.indexOf(id),1); renderCart(); }
    if(mode==='wish'){ wishlist.splice(wishlist.indexOf(id),1); renderWish(); }
  }
  const mid = e.target.dataset.movecart;
  if(mid){
    const id = parseInt(mid);
    wishlist.splice(wishlist.indexOf(id),1);
    cart.push(id);
    renderWish(); renderCart();
  }
});

/* ================= CHECKOUT FLOW ================= */
const cartBody = document.getElementById('cartBody');
const cartFoot = document.getElementById('cartFoot');
const checkoutForm = document.getElementById('checkoutForm');
const orderOk = document.getElementById('orderOk');

function showCartFace(){
  cartBody.style.display='flex'; cartBody.style.flexDirection='column';
  cartFoot.style.display='block';
  checkoutForm.classList.remove('show');
  orderOk.classList.remove('show');
}
document.getElementById('goCheckoutBtn').addEventListener('click', ()=>{
  if(cart.length===0) return;
  cartBody.style.display='none';
  cartFoot.style.display='none';
  checkoutForm.classList.add('show');
});
document.getElementById('backToCartBtn').addEventListener('click', showCartFace);
document.getElementById('confirmOrderBtn').addEventListener('click', ()=>{
  const name = document.getElementById('ckName').value.trim();
  const age = document.getElementById('ckAge').checked;
  if(!name){ document.getElementById('ckName').focus(); return; }
  if(!age){ document.getElementById('ckAge').closest('label').style.color = 'var(--red)'; return; }
  checkoutForm.classList.remove('show');
  orderOk.classList.add('show');
  cart = [];
  updateBadges();
});
document.getElementById('orderOkClose').addEventListener('click', ()=>{
  closeDrawers();
  setTimeout(showCartFace, 300);
});

/* ================= LOGIN MODAL ================= */
const loginModal = document.getElementById('loginModal');
const loginFields = document.getElementById('loginFields');
const registerFields = document.getElementById('registerFields');
let isRegisterMode = false;

function openLogin(){ loginModal.classList.add('show'); }
function closeLogin(){ loginModal.classList.remove('show'); }
document.getElementById('loginBtn').addEventListener('click', openLogin);
document.querySelectorAll('[data-close="login"]').forEach(b=>b.addEventListener('click', closeLogin));

document.getElementById('switchBtn').addEventListener('click', ()=>{
  isRegisterMode = !isRegisterMode;
  loginFields.style.display = isRegisterMode ? 'none' : 'block';
  registerFields.style.display = isRegisterMode ? 'block' : 'none';
  document.getElementById('modalTitle').textContent = isRegisterMode ? 'Creá tu cuenta' : 'Bienvenido de nuevo';
  document.getElementById('modalSub').textContent = isRegisterMode ? 'Completá tus datos para unirte a la tripulación.' : 'Ingresá tus datos para acceder a tu cuenta.';
  document.getElementById('modalSubmit').textContent = isRegisterMode ? 'Crear cuenta' : 'Ingresar';
  document.getElementById('switchText').textContent = isRegisterMode ? '¿Ya tenés cuenta?' : '¿No tenés cuenta?';
  document.getElementById('switchBtn').textContent = isRegisterMode ? 'Iniciar sesión' : 'Registrate';
});
document.getElementById('modalSubmit').addEventListener('click', ()=>{
  document.getElementById('modalSub').textContent = '¡Listo! (esto es una demo, no se envían datos a ningún lado)';
  setTimeout(closeLogin, 900);
});

/* ================= DECOR: stars + walking crewmates ================= */
(function initStars(){
  const wrap = document.getElementById('stars');
  let html = '';
  for(let i=0;i<70;i++){
    const top = Math.random()*100, left = Math.random()*100, delay = Math.random()*4;
    html += `<span style="top:${top}%;left:${left}%;animation-delay:${delay}s"></span>`;
  }
  wrap.innerHTML = html;
})();

(function initWalkers(){
  const strip = document.getElementById('walkStrip');
  const cols = ['rojo','cian','amarillo','verde','rosa','purpura'];
  let html = '';
  cols.forEach((c,i)=>{
    const delay = i*2.3, dur = 12 + Math.random()*6;
    html += `<div class="walker" style="animation-delay:${delay}s;animation-duration:${dur}s">${crewSvg(c,46)}</div>`;
  });
  strip.innerHTML = html;
})();

/* ================= HERO CREWMATES ================= */
(function initHero(){
  const stage = document.getElementById('heroStage');
  stage.insertAdjacentHTML('beforeend', `<div class="hero-crew">${crewSvg('cian',190)}</div>`);
  stage.insertAdjacentHTML('beforeend', `<div class="side-crew one">${crewSvg('rosa',80)}</div>`);
  stage.insertAdjacentHTML('beforeend', `<div class="side-crew two">${crewSvg('amarillo',60)}</div>`);
})();

/* ================= INIT ================= */
renderGrid();
renderOffers();
renderCart();
renderWish();
movePill();