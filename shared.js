// =====================================================================
// MiniMarketWeb v4 — shared.js
// Aprendiz: David Felipe Gómez Benavides | Ficha 3186664 | SENA ADSO
// =====================================================================

// ===================== CATÁLOGO DE PRODUCTOS =====================
const PRODUCTS = [
  { id: 1,  name: 'Arroz Diana 500g',         price: 3200,  category: 'granos',    img: 'img/arroz.png',    badge: '' },
  { id: 2,  name: 'Aceite Girasol 1L',        price: 8500,  category: 'aceites',   img: 'img/aceite.png',   badge: '' },
  { id: 3,  name: 'Azúcar Riopaila 1kg',      price: 4800,  category: 'granos',    img: 'img/azucar.png',   badge: 'Oferta' },
  { id: 4,  name: 'Harina Preparada 1kg',     price: 4200,  category: 'granos',    img: 'img/harina.png',   badge: '' },
  { id: 5,  name: 'Leche Entera 1L',          price: 3900,  category: 'lacteos',   img: 'img/leche.png',    badge: '' },
  { id: 6,  name: 'Huevos x12',               price: 9800,  category: 'lacteos',   img: 'img/huevos.png',   badge: 'Oferta' },
  { id: 7,  name: 'Atún en Agua 170g',        price: 4500,  category: 'enlatados', img: 'img/atun.png',     badge: '' },
  { id: 8,  name: 'Pasta Espagueti 500g',     price: 3100,  category: 'granos',    img: 'img/pastas.png',   badge: '' },
  { id: 9,  name: 'Agua Cristal 600ml',       price: 1800,  category: 'bebidas',   img: 'img/agua.png',     badge: '' },
  { id: 10, name: 'Nescafé 50g',              price: 7900,  category: 'bebidas',   img: 'img/nescafe.png',  badge: '' },
  { id: 11, name: 'Nesquik Chocolate 200g',   price: 6500,  category: 'bebidas',   img: 'img/nesquik.png',  badge: '' },
  { id: 12, name: 'Maruchan Pollo',           price: 2500,  category: 'enlatados', img: 'img/maruchan.png', badge: 'Nuevo' },
  { id: 13, name: 'Ariel Detergente 500g',    price: 8200,  category: 'aseo',      img: 'img/ariel.png',    badge: '' },
  { id: 14, name: 'Papel Higiénico x4',       price: 6800,  category: 'aseo',      img: 'img/papel.png',    badge: '' },
  { id: 15, name: 'Pan Tajado Bimbo',         price: 5500,  category: 'panaderia', img: 'img/pan.png',      badge: '' },
  { id: 16, name: 'Chips Pringles 40g',       price: 4200,  category: 'snacks',    img: 'img/chips.png',    badge: 'Nuevo' },
];

// Packs de descuento
const DISCOUNTS = [
  { id: 1, title: 'Pack Desayuno',  description: 'Leche + Pan + Huevos',      discount: 15, products: [5, 15, 6],  img: 'img/leche.png' },
  { id: 2, title: 'Pack Limpieza', description: 'Ariel + Papel Higiénico',    discount: 10, products: [13, 14],    img: 'img/ariel.png' },
  { id: 3, title: 'Pack Básico',   description: 'Arroz + Aceite + Azúcar',    discount: 12, products: [1, 2, 3],   img: 'img/arroz.png' },
];

// ===================== CARRITO =====================
let cart = JSON.parse(localStorage.getItem('mm_cart') || '[]');

function saveCart() {
  localStorage.setItem('mm_cart', JSON.stringify(cart));
}

function addToCart(productId) {
  const id = parseInt(productId);
  const prod = PRODUCTS.find(p => p.id === id);
  if (!prod) return;
  const existing = cart.find(c => c.id === id);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ id: prod.id, name: prod.name, price: prod.price, img: prod.img, qty: 1 });
  }
  saveCart();
  updateCartBadges();
  showToast(`✓ ${prod.name} agregado`);
}

function removeFromCart(productId) {
  const id = parseInt(productId);
  cart = cart.filter(c => c.id !== id);
  saveCart();
  updateCartBadges();
  if (typeof renderCartItems === 'function') renderCartItems();
}

function changeQtyInCart(productId, delta) {
  const id = parseInt(productId);
  const item = cart.find(c => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) {
    removeFromCart(id);
  } else {
    saveCart();
    updateCartBadges();
    if (typeof renderCartItems === 'function') renderCartItems();
  }
}

function addPackToCart(productIds) {
  productIds.forEach(id => addToCart(id));
}

function updateCartBadges() {
  const total = cart.reduce((s, c) => s + c.qty, 0);
  document.querySelectorAll('.cart-badge').forEach(el => {
    el.textContent = total;
    el.style.display = total > 0 ? 'flex' : 'none';
  });
}

function showToast(msg) {
  let t = document.getElementById('mm-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'mm-toast';
    t.className = 'toast';
    document.body.appendChild(t);
  }
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timeout);
  t._timeout = setTimeout(() => t.classList.remove('show'), 2500);
}

function renderCartItems() {
  const list = document.getElementById('cart-list');
  const empty = document.getElementById('cart-empty');
  if (!list) return;
  if (cart.length === 0) {
    list.innerHTML = '';
    if (empty) empty.style.display = 'flex';
    updateSummary();
    return;
  }
  if (empty) empty.style.display = 'none';
  list.innerHTML = cart.map(item => `
    <div class="cart-item">
      <img src="${item.img}" alt="${item.name}" class="cart-img" onerror="this.src='img/logo.png'">
      <div class="cart-info">
        <p class="cart-name">${item.name}</p>
        <p class="cart-price">$${item.price.toLocaleString('es-CO')}</p>
        <div class="cart-row">
          <div class="qty-ctrl">
            <button class="qty-btn" onclick="changeQtyInCart(${item.id}, -1)">−</button>
            <span class="qty-num">${item.qty}</span>
            <button class="qty-btn" onclick="changeQtyInCart(${item.id}, 1)">+</button>
          </div>
          <span style="font-size:14px;font-weight:700;color:#1B2F6B;">$${(item.price * item.qty).toLocaleString('es-CO')}</span>
          <button class="del-btn" onclick="removeFromCart(${item.id})">🗑</button>
        </div>
      </div>
    </div>
  `).join('');
  updateSummary();
}

function updateSummary() {
  const discount = parseFloat(localStorage.getItem('mm_coupon_discount') || '0');
  const subtotal = cart.reduce((s, c) => s + c.price * c.qty, 0);
  const descuento = Math.round(subtotal * discount);
  const delivery = (subtotal - descuento) > 0 ? 3500 : 0;
  const total = subtotal - descuento + delivery;
  const el = id => document.getElementById(id);
  if (el('summary-subtotal')) el('summary-subtotal').textContent = '$' + subtotal.toLocaleString('es-CO');
  if (el('summary-discount') && discuento > 0) {
    el('summary-discount').textContent = '−$' + descuento.toLocaleString('es-CO');
    const row = el('summary-discount-row');
    if (row) row.style.display = '';
  }
  if (el('summary-delivery')) el('summary-delivery').textContent = delivery > 0 ? '$' + delivery.toLocaleString('es-CO') : 'Gratis';
  if (el('summary-total'))    el('summary-total').textContent    = '$' + total.toLocaleString('es-CO');
}

function applyCoupon(code) {
  const coupons = { 'SENA10': 0.10, 'MARKET15': 0.15, 'BIENVENIDO': 0.05 };
  const disc = coupons[code.toUpperCase()];
  if (disc) {
    localStorage.setItem('mm_coupon_discount', disc);
    localStorage.setItem('mm_coupon_code', code.toUpperCase());
    showToast(`✅ Cupón aplicado: ${Math.round(disc*100)}% de descuento`);
    updateSummary();
    return true;
  } else {
    showToast('❌ Cupón no válido');
    return false;
  }
}

// Verificar si hay sesión activa
function isLoggedIn() {
  return !!localStorage.getItem('mm_user');
}

function getUser() {
  const u = localStorage.getItem('mm_user');
  return u ? JSON.parse(u) : null;
}

// Inicializar badges al cargar
document.addEventListener('DOMContentLoaded', updateCartBadges);
