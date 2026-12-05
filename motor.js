// Propuestas de interfaz para Socio · motor compartido: la tienda de ejemplo, el carrito y las pantallas comunes.
// Son prototipos para probar el recorrido: nada de esto toca la app real ni guarda datos fuera de esta pestaña.
const $ = (s, r) => (r || document).querySelector(s);
const pesos = (n) => '$' + Math.round(n).toLocaleString('es-MX');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

const ICONOS = {
  casa: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>',
  etiqueta: '<path d="M3.5 12.2V5a1.5 1.5 0 0 1 1.5-1.5h7.2L20.5 12 12 20.5z"/><circle cx="8" cy="8" r="1.4"/>',
  personas: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/><path d="M16 5.8a3 3 0 0 1 0 5.6M17.5 14.8c1.9.6 3.1 2.200 3.500 4.700"/>',
  barras: '<path d="M5 20V11M12 20V5M19 20v-6"/>',
  puntos: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
  mas: '<path d="M12 5.5v13M5.500 12h13"/>',
  buscar: '<circle cx="11" cy="11" r="6"/><path d="m19.500 19.500-4-4"/>',
  micro: '<rect x="9" y="3.500" width="6" height="11" rx="3"/><path d="M6 11.500a6 6 0 0 0 12 0M12 17.500v3"/>',
  nota: '<path d="M6 3.500h9l3.500 3.500V20a.5.5 0 0 1-.5.5H6a.5.5 0 0 1-.5-.5V4a.5.5 0 0 1 .5-.5z"/><path d="M9 11h6M9 15h6"/>',
  flecha: '<path d="m9 6 6 6-6 6"/>',
  bien: '<path d="m5.500 12.500 4.200 4.200L18.500 8"/>',
  caja: '<path d="M4 8.500 12 4.500l8 4v7l-8 4-8-4z"/><path d="m4 8.500 8 4 8-4M12 12.500v7"/>',
  cita: '<rect x="4.500" y="5.500" width="15" height="14" rx="2.500"/><path d="M8.500 3.500v4M15.500 3.500v4M4.500 10.500h15"/>',
  gasto: '<path d="M6 4.500h12v15l-3-2-3 2-3-2-3 2z"/><path d="M9.500 9.500h5M9.500 13h5"/>',
};
const ico = (n, t) => `<svg viewBox="0 0 24 24" width="${t || 22}" height="${t || 22}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS[n] || ''}</svg>`;

const TONOS = ['menta', 'durazno', 'cielo', 'mante', 'lila'];
const PRODUCTOS = [
  { id: 'p1', n: 'Playera básica', p: 160, q: 30, c: 'Ropa' }, { id: 'p2', n: 'Blusa bordada', p: 420, q: 11, c: 'Ropa' },
  { id: 'p3', n: 'Vestido de lino', p: 590, q: 4, c: 'Ropa' }, { id: 'p4', n: 'Falda plisada', p: 380, q: 6, c: 'Ropa' },
  { id: 'p5', n: 'Pantalón de mezclilla', p: 520, q: 9, c: 'Ropa' }, { id: 'p6', n: 'Sandalia de tacón', p: 520, q: 8, c: 'Calzado' },
  { id: 'p7', n: 'Tenis blancos', p: 690, q: 5, c: 'Calzado' }, { id: 'p8', n: 'Aretes de chapa', p: 180, q: 25, c: 'Accesorios' },
  { id: 'p9', n: 'Calcetas en paquete', p: 60, q: 48, c: 'Accesorios' }, { id: 'p10', n: 'Bolsa de mano', p: 450, q: 7, c: 'Accesorios' },
  { id: 'p11', n: 'Perfume floral', p: 480, q: 0, c: 'Accesorios' }, { id: 'p12', n: 'Ajuste de vestido', p: 120, q: null, c: 'Servicios' },
].map((x, i) => Object.assign(x, { tono: TONOS[i % TONOS.length] }));
const CATEGORIAS = ['Todo', 'Ropa', 'Calzado', 'Accesorios', 'Servicios'];
const CLIENTES = [
  { n: 'Ana López', debe: 930, nota: 'Debe desde hace 12 días' }, { n: 'Rosa Martínez', debe: 0, nota: 'Cita hoy, 5:00 p. m.' },
  { n: 'Carmen Ruiz', debe: 1450, nota: 'Debe desde hace 5 días' }, { n: 'Lupita Hernández', debe: 1220, nota: 'Debe desde hace 31 días' },
  { n: 'Mariana Soto', debe: 0, nota: 'Última compra: ayer' },
];
const PENDIENTES = [
  { i: 'cita', t: 'lila', a: 'Recuérdale su cita a Ana', b: 'Prueba de vestido, lunes 12:00 p. m.' },
  { i: 'caja', t: 'mante', a: 'Pide más Vestido de lino', b: 'Quedan 4, alcanzan para 3 días' },
  { i: 'personas', t: 'durazno', a: 'Cóbrale a Lupita', b: 'Te debe $1,220 desde hace 31 días' },
];

// --- estado -----------------------------------------------------------------------------------------------
const E = { carro: {}, metodo: 'Efectivo', vendido: 2020, ventas: 10, cat: 'Todo', busca: '', notas: [
  { h: '10:12', t: 'Venta', d: '2 Playera básica · Efectivo', m: 320 }, { h: '11:40', t: 'Abono', d: 'Carmen Ruiz abonó', m: 300 },
  { h: '12:05', t: 'Venta', d: 'Blusa bordada · Tarjeta', m: 420 }, { h: '13:30', t: 'Gasto', d: 'Paquetería', m: -145 },
  { h: '15:18', t: 'Venta', d: 'Sandalia de tacón, Aretes de chapa · Transferencia', m: 700 },
] };
const piezas = () => Object.values(E.carro).reduce((a, b) => a + b, 0);
const total = () => Object.entries(E.carro).reduce((a, [id, q]) => a + PRODUCTOS.find((p) => p.id === id).p * q, 0);
const lineas = () => Object.entries(E.carro).map(([id, q]) => ({ p: PRODUCTOS.find((x) => x.id === id), q }));
function mover(id, d) {
  const p = PRODUCTOS.find((x) => x.id === id), q = (E.carro[id] || 0) + d;
  if (d > 0 && p.q !== null && q > p.q) return aviso('Solo quedan ' + p.q + ' de ' + p.n);
  if (q <= 0) delete E.carro[id]; else E.carro[id] = q;
  pintar();
}
const filtrados = () => PRODUCTOS.filter((p) => (E.cat === 'Todo' || p.c === E.cat) && (!E.busca || p.n.toLowerCase().includes(E.busca.toLowerCase())));
function cobrar() {
  const t = total(), n = piezas(); if (!n) return;
  const d = lineas().map((l) => (l.q > 1 ? l.q + ' ' : '') + l.p.n).join(', ') + ' · ' + E.metodo;
  lineas().forEach((l) => { if (l.p.q !== null) l.p.q -= l.q; });
  E.vendido += t; E.ventas += 1; E.ultima = { t, n, d, metodo: E.metodo };
  E.notas.push({ h: new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false }), t: 'Venta', d, m: t });
  E.carro = {}; E.metodo = 'Efectivo'; abrir('listo');
}
let _av;
function aviso(t) { const a = $('.aviso'); a.textContent = t; a.classList.add('ver'); clearTimeout(_av); _av = setTimeout(() => a.classList.remove('ver'), 2200); }
function abrir(h) { E.hoja = h; pintar(); }
function cerrar() { E.hoja = null; pintar(); }

// --- piezas comunes ---------------------------------------------------------------------------------------
const METODOS = ['Efectivo', 'Tarjeta', 'Transferencia', 'Crédito'];
const chipsMetodo = () => `<div class="chips" role="group" aria-label="Forma de pago">${METODOS.map((m) => `<button class="chip" aria-pressed="${E.metodo === m}" data-metodo="${m}">${m}</button>`).join('')}</div>`;
const lineasTicket = () => lineas().map((l) => `<div class="fila" style="padding:9px 0"><div class="cuerpo"><b>${esc(l.p.n)}</b><span class="chico">${pesos(l.p.p)} c/u</span></div>
  <div class="paso"><button data-menos="${l.p.id}" aria-label="Quitar uno de ${esc(l.p.n)}">−</button><span>${l.q}</span><button data-mas="${l.p.id}" aria-label="Agregar uno de ${esc(l.p.n)}">+</button></div>
  <div class="der" style="min-width:64px;text-align:right">${pesos(l.p.p * l.q)}</div></div>`).join('');
function hojaListo() {
  const u = E.ultima || { t: 0, d: '', metodo: '' };
  return `<div class="cont" style="text-align:center;padding-top:26px"><div class="ico menta" style="width:64px;height:64px;border-radius:999px;margin:0 auto">${ico('bien', 30)}</div>
    <p class="num" style="margin-top:14px">${pesos(u.t)}</p><p class="chico">Venta registrada</p><p class="chico">${esc(u.d)}</p>
    <button class="btn suave ancho" data-aviso="Ticket listo para mandar por WhatsApp">Mandar ticket por WhatsApp</button>
    <button class="btn primario ancho" data-otra>Otra venta</button><button class="enlace" data-cerrar>Terminar</button></div>`;
}
function vistaCatalogo() {
  return `<h1 class="t1">Catálogo</h1><input class="campo" type="search" placeholder="Buscar producto…" aria-label="Buscar producto" value="${esc(E.busca)}" data-busca>
    <div class="chips">${CATEGORIAS.map((c) => `<button class="chip" aria-pressed="${E.cat === c}" data-cat="${c}">${c}</button>`).join('')}</div>
    <div class="tarjeta lista sep" style="padding:4px 14px">${filtrados().map((p) => `<button class="fila" data-aviso="Aquí se edita ${esc(p.n)}"><span class="ico ${p.tono}">${esc(p.n[0])}</span>
      <span class="cuerpo"><b>${esc(p.n)}</b><span class="chico">${p.q === null ? 'Servicio' : p.q === 0 ? 'Agotado' : 'Quedan ' + p.q}</span></span><span class="der">${pesos(p.p)}</span></button>`).join('')}</div>
    <button class="btn plano ancho" data-aviso="Aquí se agrega un producto o se importa una lista">${ico('mas', 18)} Agregar producto</button>`;
}
function vistaClientes() {
  return `<h1 class="t1">Clientes</h1><div class="tarjeta" style="background:var(--durazno);color:var(--durazno-ink);box-shadow:none"><p style="font-weight:600">Te deben</p><p class="num">${pesos(CLIENTES.reduce((a, c) => a + c.debe, 0))}</p></div>
    <div class="tarjeta lista sep" style="padding:4px 14px">${CLIENTES.map((c) => `<button class="fila" data-aviso="Aquí se abre ${esc(c.n)}: lo que debe, sus compras y el recordatorio de cobro"><span class="ico">${esc(c.n[0])}</span>
      <span class="cuerpo"><b>${esc(c.n)}</b><span class="chico">${esc(c.nota)}</span></span>${c.debe ? `<span class="der" style="color:var(--durazno-ink)">${pesos(c.debe)}</span>` : ''}</button>`).join('')}</div>
    <button class="btn plano ancho" data-aviso="Aquí se anota lo que ya te debía alguien, sin hacer una venta">${ico('mas', 18)} Anotar una deuda que ya existía</button>`;
}
// «Más» agrupado: en la app actual son 17 renglones seguidos en 4 pantallas.
function vistaMas(grupos) {
  return `<h1 class="t1">Más</h1><input class="campo" type="search" placeholder="Buscar en ajustes…" aria-label="Buscar en ajustes">` + grupos.map((g) => `<div><p class="chico" style="font-weight:700;margin:6px 4px">${g.t}</p>
    <div class="tarjeta lista sep" style="padding:4px 14px">${g.f.map((x) => `<button class="fila" data-aviso="${esc(x[1])}"><span class="cuerpo"><b>${esc(x[0])}</b><span class="chico">${esc(x[1])}</span></span>${ico('flecha', 18)}</button>`).join('')}</div></div>`).join('');
}
const GRUPOS_MAS = [
  { t: 'Tu dinero', f: [['Gastos', 'Renta, sueldos y lo del día'], ['Historial de ventas', 'Revisa, corrige o elimina'], ['Cierre del día', 'Cuenta tu efectivo']] },
  { t: 'Tu negocio', f: [['Equipo y sucursales', 'Conecta los celulares de tu gente'], ['Funciones', 'Crédito, inventario, citas…'], ['Impresora de tickets', 'Bluetooth o del celular']] },
  { t: 'Tus datos', f: [['Respaldar o restaurar', 'Tu copia de seguridad'], ['Excel para tu asesor', 'Resultados por mes'], ['Importar', 'Ventas o productos desde Excel']] },
  { t: 'Socio', f: [['Instalar en tu celular', 'Para abrirla como app'], ['Ayuda y recorrido', 'Guías cortas'], ['Tu cuenta', 'Plan y pago']] },
];

// --- eventos comunes --------------------------------------------------------------------------------------
document.addEventListener('click', (e) => {
  const b = e.target.closest('button, [data-ir]'); if (!b) return; const d = b.dataset;
  if (d.ir) { E.tab = d.ir; E.hoja = null; E.busca = ''; pintar(); $('.vista') && ($('.vista').scrollTop = 0); }
  else if (d.mas) mover(d.mas, 1); else if (d.menos) mover(d.menos, -1);
  else if (d.metodo) { E.metodo = d.metodo; pintar(); }
  else if (d.cat) { E.cat = d.cat; pintar(); }
  else if (d.abrir) abrir(d.abrir); else if ('cerrar' in d) cerrar();
  else if ('cobrar' in d) cobrar(); else if ('otra' in d) { E.hoja = null; if (window.otraVenta) window.otraVenta(); else E.tab = 'vender'; pintar(); }
  else if ('vaciar' in d) { E.carro = {}; pintar(); }
  else if (d.aviso) aviso(d.aviso);
});
document.addEventListener('input', (e) => { if ('busca' in e.target.dataset) { E.busca = e.target.value; const pos = e.target.selectionStart; pintar(); const n = $('[data-busca]'); if (n) { n.focus(); n.setSelectionRange(pos, pos); } } });
document.addEventListener('click', (e) => { if (e.target.classList && e.target.classList.contains('velo')) cerrar(); });
