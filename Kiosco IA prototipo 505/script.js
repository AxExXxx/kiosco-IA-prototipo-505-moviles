// Script principal para el kiosco móvil con asistente mejorado y huella simulada

let carrito = [];
let usuario = null;
let recomendaciones = [];
let leyendoHuella = false;

// Elementos del DOM
const prodList = document.getElementById('prod-list');
const recs = document.getElementById('recs');
const cartCount = document.getElementById('cart-count');
const cartItems = document.getElementById('cart-items');
const cartTotal = document.getElementById('cart-total');
const studentStatus = document.getElementById('student-status');
const loginModal = document.getElementById('login-modal');
const cartModal = document.getElementById('cart-modal');
const historyModal = document.getElementById('history-modal');
const ticketModal = document.getElementById('ticket-modal');
const ticketBox = document.getElementById('ticket');
const assistantText = document.getElementById('assistant-text');
const assistantTip = document.getElementById('assistant-tip');
const recReason = document.getElementById('rec-reason');

// Productos de ejemplo
const productos = [
  { id: 1, nombre: "Agua mineral", categoria: "Bebidas", precio: 600 },
  { id: 2, nombre: "Yerba mate", categoria: "Infusiones", precio: 1800 },
  { id: 3, nombre: "Alfajor", categoria: "Snacks", precio: 500 },
  { id: 4, nombre: "Lapicera", categoria: "Útiles", precio: 350 },
  { id: 5, nombre: "Galletitas", categoria: "Snacks", precio: 700 },
  { id: 6, nombre: "Café", categoria: "Infusiones", precio: 900 },
  { id: 7, nombre: "Barra de cereal", categoria: "Snacks", precio: 450 },
  { id: 8, nombre: "Jugo natural", categoria: "Bebidas", precio: 800 }
];

// Renderiza productos en el catálogo
function renderProductos(lista) {
  prodList.innerHTML = '';
  lista.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product-row';
    div.innerHTML = `
      <div>
        <strong>${prod.nombre}</strong>
        <div style="font-size:.9rem;opacity:.7">${prod.categoria}</div>
      </div>
      <div>
        <span class="price">$${prod.precio}</span>
        <button class="btn secondary" onclick="agregarAlCarrito(${prod.id})">+</button>
      </div>
    `;
    prodList.appendChild(div);
  });
}

// Renderiza recomendaciones personalizadas
function renderRecomendaciones() {
  recs.innerHTML = '';
  if (!usuario) {
    recs.innerHTML = '<div style="opacity:.7">Iniciá sesión para ver recomendaciones.</div>';
    recReason.textContent = 'nuevo';
    return;
  }
  // Simula recomendaciones según nombre
  recomendaciones = [];
  if (usuario.name.toLowerCase().includes('valen')) {
    recomendaciones = [productos[2], productos[5]]; // Alfajor y Café
    recReason.textContent = 'para estudiar';
  } else if (usuario.name.toLowerCase().includes('jose')) {
    recomendaciones = [productos[0], productos[4]]; // Agua y Galletitas
    recReason.textContent = 'hidratación';
  } else {
    recomendaciones = [productos[1], productos[6]]; // Yerba y Barra
    recReason.textContent = 'energía';
  }
  recomendaciones.forEach(prod => {
    const div = document.createElement('div');
    div.className = 'product-row';
    div.innerHTML = `
      <div>
        <strong>${prod.nombre}</strong>
        <div style="font-size:.9rem;opacity:.7">${prod.categoria}</div>
      </div>
      <div>
        <span class="price">$${prod.precio}</span>
        <button class="btn secondary" onclick="agregarAlCarrito(${prod.id})">+</button>
      </div>
    `;
    recs.appendChild(div);
  });
}

// Agrega producto al carrito
window.agregarAlCarrito = function(id) {
  const prod = productos.find(p => p.id === id);
  if (!prod) return;
  carrito.push(prod);
  actualizarCarrito();
}

// Actualiza el contador y lista del carrito
function actualizarCarrito() {
  cartCount.textContent = carrito.length;
  cartItems.innerHTML = '';
  let total = 0;
  carrito.forEach((prod, idx) => {
    total += prod.precio;
    const row = document.createElement('div');
    row.className = 'row';
    row.innerHTML = `
      <div>${prod.nombre}</div>
      <div>
        <span class="price">$${prod.precio}</span>
        <button class="btn danger" onclick="eliminarDelCarrito(${idx})">x</button>
      </div>
    `;
    cartItems.appendChild(row);
  });
  cartTotal.textContent = `$${total}`;
}

// Elimina producto del carrito
window.eliminarDelCarrito = function(idx) {
  carrito.splice(idx, 1);
  actualizarCarrito();
}

// Vacía el carrito
document.getElementById('clear-cart').onclick = () => {
  carrito = [];
  actualizarCarrito();
};

// Muestra el modal de carrito
document.getElementById('open-cart').onclick = () => {
  cartModal.showModal();
  actualizarCarrito();
};

// Cierra modales con el botón "Cerrar"
window.cartModal = cartModal;
window.loginModal = loginModal;
window.historyModal = historyModal;
window.ticketModal = ticketModal;

// Login simple
document.getElementById('btn-login').onclick = () => loginModal.showModal();
document.getElementById('do-login').onclick = () => {
  const mat = document.getElementById('mat-input').value.trim();
  const name = document.getElementById('name-input').value.trim();
  if (mat && name) {
    usuario = { mat, name };
    studentStatus.textContent = `Hola, ${name}`;
    loginModal.close();
    localStorage.setItem('usuario', JSON.stringify(usuario));
    // Asistente da la bienvenida
    assistantText.innerHTML = `¡Bienvenido/a, <b>${name}</b>! Iniciaste sesión como alumno. Ya podés empezar a comprar.`;
    assistantTip.innerText = "¿Querés una recomendación? Probá la sección de abajo 👇";
    renderRecomendaciones();
  }
};

// Recupera sesión si existe
window.onload = () => {
  const u = localStorage.getItem('usuario');
  if (u) {
    usuario = JSON.parse(u);
    studentStatus.textContent = `Hola, ${usuario.name}`;
    assistantText.innerHTML = `¡Bienvenido/a de nuevo, <b>${usuario.name}</b>!`;
    assistantTip.innerText = "¿Querés una recomendación? Probá la sección de abajo 👇";
  }
  renderProductos(productos);
  renderRecomendaciones();
};

// Filtros de búsqueda
document.getElementById('search').oninput = function() {
  const q = this.value.toLowerCase();
  const f = document.getElementById('filter').value;
  const lista = productos.filter(p =>
    p.nombre.toLowerCase().includes(q) &&
    (f === "" || p.categoria === f)
  );
  renderProductos(lista);
};
document.getElementById('filter').onchange = function() {
  document.getElementById('search').oninput();
};

// Finalizar compra (simulado)
document.getElementById('checkout').onclick = () => {
  if (!usuario) {
    assistantText.innerHTML = "Debés iniciar sesión para comprar. Tocá 'Iniciar sesión' arriba.";
    assistantTip.innerText = "";
    alert("Iniciá sesión para comprar.");
    return;
  }
  if (carrito.length === 0) {
    assistantText.innerHTML = "El carrito está vacío. Agregá productos para comprar.";
    assistantTip.innerText = "";
    alert("El carrito está vacío.");
    return;
  }
  // Simula ticket
  ticketBox.innerHTML = `
    <div><b>Gracias por tu compra, ${usuario.name}!</b></div>
    <div>Productos: ${carrito.map(p=>p.nombre).join(', ')}</div>
    <div>Total: <b>$${carrito.reduce((a,b)=>a+b.precio,0)}</b></div>
  `;
  ticketModal.showModal();
  // Asistente agradece y despide
  assistantText.innerHTML = `¡Muchas gracias por tu compra, <b>${usuario.name}</b>! Que tengas un gran día.`;
  assistantTip.innerText = "¡Vuelve pronto!";
  carrito = [];
  actualizarCarrito();
  renderRecomendaciones();
};

// Historial (simulado)
document.getElementById('btn-history').onclick = () => {
  document.getElementById('history-content').innerHTML = "<div>No hay compras previas.</div>";
  historyModal.showModal();
};

// Chat asistente (simulado)
document.getElementById('chat-send').onclick = () => {
  const input = document.getElementById('chat-input').value.trim();
  if (!input) return;
  // Respuesta simple
  if (input.toLowerCase().includes("estudiar")) {
    assistantText.innerHTML = "Te recomiendo café y galletitas para estudiar 😉";
  } else if (input.toLowerCase().includes("desayuno")) {
    assistantText.innerHTML = "Un alfajor y un café es un buen desayuno rápido.";
  } else if (input.toLowerCase().includes("estres")) {
    assistantText.innerHTML = "Si estás estresado, tomate un jugo natural y una barra de cereal. ¡Te va a ayudar!";
  } else {
    assistantText.innerHTML = "¡Preguntame lo que quieras sobre el kiosco!";
  }
  assistantTip.innerText = "";
  document.getElementById('chat-input').value = "";
};

// --- Huella digital simulada ---
// Agrega el botón de huella si no existe
if (!document.getElementById('btn-huella')) {
  const btnHuella = document.createElement('button');
  btnHuella.id = 'btn-huella';
  btnHuella.className = 'btn ghost';
  btnHuella.style = "margin:18px auto 0;display:block;font-size:2.2rem;padding:12px 0;width:90px;border-radius:50%;background:#121830;color:#00c6fb;border:2px solid #00c6fb;box-shadow:0 2px 8px #0003";
  btnHuella.innerHTML = '🔵<br><span style="font-size:1.2rem">Huella</span>';
  // Inserta antes del footer
  document.body.insertBefore(btnHuella, document.querySelector('.footer'));
  // Apartado de resultados de huella
  const huellaBox = document.createElement('div');
  huellaBox.id = 'huella-box';
  huellaBox.style = "display:none;text-align:center;margin:10px auto 24px;background:#232e5c;border-radius:14px;padding:16px;color:#e3eafc;max-width:340px;box-shadow:0 2px 8px #0002";
  document.body.insertBefore(huellaBox, document.querySelector('.footer'));
}

// Evento de huella
document.getElementById('btn-huella').onclick = () => {
  if (leyendoHuella) return;
  leyendoHuella = true;
  const box = document.getElementById('huella-box');
  box.style.display = 'block';
  box.innerHTML = "<b>Colocá tu dedo en la huella...</b><br><span style='font-size:2.5rem'>🔵</span><br><span style='color:#00c6fb'>Leyendo...</span>";
  assistantText.innerHTML = "Leyendo huella digital...";
  assistantTip.innerText = "";
  setTimeout(() => {
    // Simula resultados
    const pulso = Math.floor(Math.random() * 40) + 60; // 60-100
    const estres = Math.floor(Math.random() * 100);
    let rec = "";
    if (estres > 70) {
      rec = "Te recomiendo jugo natural y barra de cereal para bajar el estrés.";
    } else if (estres > 40) {
      rec = "Un alfajor y agua mineral pueden ayudarte a relajarte.";
    } else {
      rec = "¡Estás muy bien! Un café para seguir con energía.";
    }
    box.innerHTML = `<b>Huella leída</b> <span style="font-size:2rem">✅</span><br>
    <div>Pulso: <b>${pulso} bpm</b></div>
    <div>Estrés: <b>${estres}%</b></div>
    <div style="margin-top:10px">${rec}</div>`;
    assistantText.innerHTML = "¡Huella leída correctamente! Consulta tus resultados abajo.";
    assistantTip.innerText = "";
    leyendoHuella = false;
  }, 1800);
};
