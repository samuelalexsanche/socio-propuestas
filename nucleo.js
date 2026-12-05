// Segunda ronda de propuestas para Socio · motor compartido de TODA la app (prototipo: nada toca la app real).
// Cada estilo (minimal, glass, tactil) trae su hoja de estilos y un ajuste en window.ESTILO; las pantallas y el
// comportamiento son los mismos, lo que cambia es dónde vive cada cosa, cómo se ve y cómo se mueve.
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const pesos = (n) => '$' + Math.round(n).toLocaleString('es-MX');
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const CFG = window.ESTILO, quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const toque = (n) => { try { if (navigator.vibrate && navigator.userActivation && navigator.userActivation.hasBeenActive) navigator.vibrate(n || 8); } catch (e) { /* sin vibración */ } };
const ahora = () => new Date().toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit', hour12: false });

const I = {
  casa: '<path d="M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5h-5v5H5a1 1 0 0 1-1-1z"/>', etiqueta: '<path d="M3.5 12.2V5A1.5 1.5 0 0 1 5 3.5h7.2L20.5 12 12 20.5z"/><circle cx="8" cy="8" r="1.4"/>',
  personas: '<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19.5c.6-3.2 3-5 6-5s5.4 1.8 6 5M16 5.8a3 3 0 0 1 0 5.6M17.5 14.8c1.900.6 3.1 2.2 3.5 4.7"/>',
  barras: '<path d="M5 20V11M12 20V5M19 20v-6"/>', puntos: '<circle cx="6" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="18" cy="12" r="1.3"/>',
  mas: '<path d="M12 5.5v13M5.5 12h13"/>', buscar: '<circle cx="11" cy="11" r="6"/><path d="m19.5 19.5-4-4"/>', flecha: '<path d="m9 6 6 6-6 6"/>', atras: '<path d="m15 6-6 6 6 6"/>',
  bien: '<path d="m5.5 12.5 4.2 4.2L18.5 8"/>', caja: '<path d="M4 8.5 12 4.5l8 4v7l-8 4-8-4z"/><path d="m4 8.5 8 4 8-4M12 12.5v7"/>',
  cita: '<rect x="4.5" y="5.5" width="15" height="14" rx="2.5"/><path d="M8.5 3.5v4M15.5 3.5v4M4.5 10.5h15"/>', gasto: '<path d="M6 4.5h12v15l-3-2-3 2-3-2-3 2z"/><path d="M9.5 9.5h5M9.5 13h5"/>',
  chispa: '<path d="M12 3.5 13.800 9.200 19.500 11 13.800 12.800 12 18.500 10.200 12.800 4.500 11 10.200 9.200z"/><path d="M18.500 16.500v3M17 18h3"/>', bolsa: '<path d="M6 8.500h12l1 11H5z"/><path d="M9 8.500V7a3 3 0 0 1 6 0v1.500"/>',
  equis: '<path d="m6.500 6.500 11 11M17.500 6.500l-11 11"/>', enviar: '<path d="M4.500 12 19.500 5l-4 15-3.500-6z"/>', luna: '<path d="M19 14.500A7.500 7.500 0 0 1 9.500 5 7.500 7.500 0 1 0 19 14.500z"/>',
};
const ico = (n, t) => `<svg viewBox="0 0 24 24" width="${t || 22}" height="${t || 22}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n] || ''}</svg>`;

// --- la tienda de ejemplo ---------------------------------------------------------------------------------
const TONOS = ['menta', 'durazno', 'cielo', 'mante', 'lila'];
const P = [['Playera básica', 160, 70, 30, 'Ropa'], ['Blusa bordada', 420, 210, 11, 'Ropa'], ['Vestido de lino', 590, 330, 4, 'Ropa'], ['Falda plisada', 380, 170, 6, 'Ropa'],
  ['Pantalón de mezclilla', 520, 260, 9, 'Ropa'], ['Sandalia de tacón', 520, 280, 8, 'Calzado'], ['Tenis blancos', 690, 390, 5, 'Calzado'], ['Aretes de chapa', 180, 60, 25, 'Accesorios'],
  ['Calcetas en paquete', 60, 22, 48, 'Accesorios'], ['Bolsa de mano', 450, 230, 7, 'Accesorios'], ['Perfume floral', 480, 300, 0, 'Accesorios'], ['Ajuste de vestido', 120, 0, null, 'Servicios'],
].map((x, i) => ({ id: 'p' + i, n: x[0], p: x[1], costo: x[2], q: x[3], c: x[4], tono: TONOS[i % 5] }));
const CATS = ['Todo', 'Ropa', 'Calzado', 'Accesorios', 'Servicios'];
const C = [['Ana López', 930, 12], ['Rosa Martínez', 0, 0], ['Carmen Ruiz', 1450, 5], ['Lupita Hernández', 1220, 31], ['Mariana Soto', 0, 0], ['Doña Mari', 0, 0]]
  .map((x, i) => ({ id: 'c' + i, n: x[0], debe: x[1], dias: x[2], tono: TONOS[(i + 2) % 5], mov: x[1] ? [{ t: 'Compró a crédito', m: x[1], f: 'hace ' + x[2] + ' días' }] : [{ t: 'Compró', m: 420, f: 'ayer' }] }));
const CITAS = [{ id: 'k1', h: '12:00', c: 'Ana López', s: 'Prueba de vestido', ok: true }, { id: 'k2', h: '17:00', c: 'Rosa Martínez', s: 'Ajuste de vestido', ok: false }, { id: 'k3', h: '18:30', c: 'Carmen Ruiz', s: 'Asesoría de imagen', ok: false }];
const GASTOS = [{ c: 'Paquetería', m: 145, f: 'Hoy' }, { c: 'Luz y agua', m: 894, f: 'Hoy' }, { c: 'Renta del local', m: 6500, f: 'Cada mes, día 1' }, { c: 'Ayudante de mostrador', m: 2400, f: 'Cada quincena' }];
const MOV = [{ h: '10:12', t: 'Venta', d: '2 Playera básica', m: 320, pago: 'Efectivo' }, { h: '11:40', t: 'Abono', d: 'Carmen Ruiz', m: 300, pago: 'Transferencia' },
  { h: '12:05', t: 'Venta', d: 'Blusa bordada', m: 420, pago: 'Tarjeta' }, { h: '13:30', t: 'Gasto', d: 'Paquetería', m: -145, pago: 'Efectivo' }, { h: '15:18', t: 'Venta', d: 'Sandalia de tacón, Aretes de chapa', m: 700, pago: 'Transferencia' }];
const SEMANA = [['Dom', 3120], ['Lun', 1840], ['Mar', 2260], ['Mié', 1510], ['Jue', 2890], ['Vie', 4320], ['Sáb', 2020]];
const PEND = [{ id: 'q1', i: 'cita', t: 'lila', a: 'Recuérdale su cita a Rosa', b: 'Ajuste de vestido, hoy 5:00 p. m.', ir: 'agenda' }, { id: 'q2', i: 'caja', t: 'mante', a: 'Pide más Vestido de lino', b: 'Quedan 4, alcanzan para 3 días', ir: 'producto:p2' },
  { id: 'q3', i: 'personas', t: 'durazno', a: 'Cóbrale a Lupita', b: 'Te debe $1,220 desde hace 31 días', ir: 'cliente:c3' }];
const METODOS = ['Efectivo', 'Tarjeta', 'Transferencia', 'Crédito'];

const S = { tab: CFG.inicio, pila: [], hoja: null, carro: {}, metodo: 'Efectivo', aQuien: null, cat: 'Todo', busca: '', cajon: false, tecla: '', vendido: 2020, ventas: 10, hechos: {},
  chat: [{ de: 'm', t: 'Hola, soy Matteo. Pregúntame por tus ventas, quién te debe o qué resurtir.' }], dia: 6 };
const prod = (id) => P.find((x) => x.id === id), cli = (id) => C.find((x) => x.id === id);
const piezas = () => Object.values(S.carro).reduce((a, b) => a + b, 0);
const total = () => Object.entries(S.carro).reduce((a, [id, q]) => a + prod(id).p * q, 0);
const lineas = () => Object.entries(S.carro).map(([id, q]) => ({ p: prod(id), q }));
const teDeben = () => C.reduce((a, c) => a + c.debe, 0);
const filtrados = () => P.filter((p) => (S.cat === 'Todo' || p.c === S.cat) && (!S.busca || p.n.toLowerCase().includes(S.busca.toLowerCase())));

// --- piezas ------------------------------------------------------------------------------------------------
const num = (k, v, cls) => `<span class="${cls || ''}" data-num="${k}" data-v="${v}">${pesos(v)}</span>`;
const avatar = (t, tono, extra) => `<span class="av ${tono}" ${extra || ''}>${esc(t[0])}</span>`;
const cab = (titulo, o) => { o = o || {}; return `<header class="cab${o.chica ? ' chica' : ''}">${S.pila.length ? `<button class="redondo" data-atras aria-label="Regresar">${ico('atras')}</button>` : ''}
  <div class="tit">${o.sobre ? `<p class="sobre">${esc(o.sobre)}</p>` : ''}<h1>${esc(titulo)}</h1></div>${o.der || `<button class="redondo" data-hoja="matteo" aria-label="Preguntarle a Matteo">${ico('chispa')}</button>`}</header>`; };
const fila = (o) => `<${o.div ? 'div' : 'button'} class="fila" ${o.attr || ''}>${o.izq || ''}<span class="cuerpo"><b>${esc(o.a)}</b>${o.b ? `<span class="sub">${esc(o.b)}</span>` : ''}</span>${o.der || ''}</${o.div ? 'div' : 'button'}>`;
const chips = (lista, activo, attr) => `<div class="chips">${lista.map((c) => `<button class="chip" aria-pressed="${activo === c}" data-${attr}="${esc(c)}">${esc(c)}</button>`).join('')}</div>`;
const paso = (p, q) => `<span class="paso"><button data-menos="${p.id}" aria-label="Quitar uno de ${esc(p.n)}">−</button><span class="cu">${q}</span><button data-mas="${p.id}" aria-label="Agregar uno de ${esc(p.n)}">+</button></span>`;
function teclado(titulo, ok, etiqueta, rapidos) {
  const v = Number(S.tecla || 0);
  return `<div class="asa" data-asa></div><div class="hcab"><button class="texto" data-cerrar>Cancelar</button><h2>${esc(titulo)}</h2><span></span></div>
    <div class="monto"><span class="mon">$</span><span class="val">${v.toLocaleString('es-MX')}</span></div>
    ${rapidos ? `<div class="chips centro">${rapidos.map((r) => `<button class="chip" data-pon="${r}">${pesos(r)}</button>`).join('')}</div>` : ''}
    <div class="teclas">${['1', '2', '3', '4', '5', '6', '7', '8', '9', '00', '0', '←'].map((k) => `<button data-tecla="${k}" aria-label="${k === '←' ? 'Borrar' : k}">${k}</button>`).join('')}</div>
    <div class="hpie"><button class="btn primario ancho" data-ok="${ok}" ${v ? '' : 'disabled'}>${esc(etiqueta)}${v ? ' ' + pesos(v) : ''}</button></div>`;
}

// --- pantallas ---------------------------------------------------------------------------------------------
const V = {};
V.hoy = () => {
  const faltan = PEND.filter((x) => !S.hechos[x.id]);
  return cab('Hoy', { sobre: 'Sábado, 5 de diciembre' }) + `
    <section class="bloque heroe-dia"><p class="rot">Vendido hoy</p>${num('vendido', S.vendido, 'grande')}<p class="sub">${S.ventas} ventas · ${pesos(S.vendido / S.ventas)} en promedio</p>
      <div class="barritas" aria-hidden="true">${[10, 96, 18, 40, 12, 30, 22, 8, 14, 26, 12, 6].map((h, i) => `<i style="--h:${h}%;--i:${i}" class="${h > 90 ? 'pico' : ''}"></i>`).join('')}</div>
      <div class="par"><button class="mini durazno" data-ir="clientes"><span>Te deben</span>${num('deben', teDeben())}</button><button class="mini menta" data-abrir="numeros"><span>Ganancia, 30 días</span><b>$32,330</b></button></div></section>
    <div class="atajos">${[['gasto', 'Gasto', 'gasto'], ['abonoDe', 'Abono', 'personas'], ['cita', 'Cita', 'cita']].map((a) => `<button class="atajo" data-hoja="${a[0]}">${ico(a[2], 18)}<span>${a[1]}</span></button>`).join('')}</div>
    <section class="bloque"><div class="enc"><h2>Para hoy</h2><span class="sub">${faltan.length ? faltan.length + ' por hacer' : 'Todo listo'}</span></div>
      <div class="lista">${PEND.map((x) => `<div class="tarea${S.hechos[x.id] ? ' hecha' : ''}"><button class="palomita" data-hecho="${x.id}" aria-pressed="${!!S.hechos[x.id]}" aria-label="Marcar como hecho: ${esc(x.a)}">${ico('bien', 16)}</button>
        <button class="fila" data-abrir="${x.ir}"><span class="cuerpo"><b>${esc(x.a)}</b><span class="sub">${esc(x.b)}</span></span>${ico('flecha', 16)}</button></div>`).join('')}</div></section>
    <section class="bloque"><div class="enc"><h2>Lo de hoy</h2><button class="texto" data-abrir="historial">Ver todo</button></div>
      <div class="lista">${MOV.slice(-4).reverse().map((m) => fila({ div: true, izq: `<span class="hora">${m.h}</span>`, a: m.d, b: m.t + ' · ' + m.pago, der: `<span class="der${m.m < 0 ? ' menos' : ''}">${m.m < 0 ? '−' : ''}${pesos(Math.abs(m.m))}</span>` })).join('')}</div></section>`;
};
V.vender = () => {
  const n = piezas(), lista = filtrados();
  const item = (p) => { const q = S.carro[p.id] || 0, sin = p.q === 0; return `<div class="art${q ? ' lleva' : ''}${sin ? ' agotado' : ''}" ${sin ? '' : `data-suma="${p.id}" role="button" tabindex="0"`} aria-label="${esc(p.n)}, ${pesos(p.p)}${q ? ', llevas ' + q : ''}">
      <span class="foto ${p.tono}">${esc(p.n[0])}</span><span class="cuerpo"><b>${esc(p.n)}</b><span class="sub">${p.q === null ? 'Servicio' : sin ? 'Agotado' : 'Quedan ' + p.q}</span></span><span class="precio">${pesos(p.p)}</span>
      ${sin ? '' : q ? paso(p, q) : `<span class="sumar" aria-hidden="true">${ico('mas', 18)}</span>`}</div>`; };
  return cab('Vender', { chica: true, der: `<button class="redondo" data-aviso="Aquí dictas la venta o pegas un pedido de WhatsApp" aria-label="Dictar o pegar un pedido">${ico('chispa')}</button>` }) + `
    <div class="pegado"><label class="busca">${ico('buscar', 18)}<input type="search" placeholder="Buscar producto…" aria-label="Buscar producto" value="${esc(S.busca)}" data-busca></label>${chips(CATS, S.cat, 'cat')}</div>
    <div class="arts ${CFG.rejilla ? 'rejilla' : 'renglones'}">${lista.map(item).join('') || '<p class="vacio">Nada con ese nombre. Prueba con otra palabra.</p>'}</div>
    <div class="cajon${S.cajon && n ? ' abierto' : ''}${n ? '' : ' sinNada'}" id="cajon"><div class="asa" data-asa-cajon></div>
      <div class="cuerpoCajon"><div class="dentro">${n ? `<div class="lista">${lineas().map((l) => fila({ div: true, a: l.p.n, b: pesos(l.p.p) + ' c/u', der: paso(l.p, l.q) + `<span class="der fijo">${pesos(l.p.p * l.q)}</span>` })).join('')}</div>
        ${chips(METODOS, S.metodo, 'metodo')}${S.metodo === 'Crédito' ? `<p class="sub pad">¿A quién se lo apuntas?</p>${chips(C.map((c) => c.n), S.aQuien, 'quien')}` : ''}
        <div class="chips">${['Descuento', 'Mayoreo', 'Dividir pago'].map((o) => `<button class="chip" data-aviso="Aquí va: ${o.toLowerCase()}">${o}</button>`).join('')}<button class="chip" data-vaciar>Vaciar</button></div>` : ''}</div></div>
      <div class="resumen"><button class="cuenta" data-cajon ${n ? '' : 'disabled'} aria-expanded="${S.cajon}"><span class="sub">${n ? n + (n === 1 ? ' artículo' : ' artículos') + (S.cajon ? ' · ocultar' : ' · ver ticket') : 'Toca un producto para agregarlo'}</span>${num('total', total(), 'tot')}</button>
        <button class="btn primario" data-cobrar ${n && (S.metodo !== 'Crédito' || S.aQuien) ? '' : 'disabled'}>Cobrar</button></div></div>`;
};
V.catalogo = () => cab('Catálogo', { der: `<button class="redondo" data-hoja="nuevo" aria-label="Agregar producto">${ico('mas')}</button>` }) + `
  <div class="pegado"><label class="busca">${ico('buscar', 18)}<input type="search" placeholder="Buscar producto…" aria-label="Buscar producto" value="${esc(S.busca)}" data-busca></label>${chips(CATS, S.cat, 'cat')}</div>
  <section class="bloque"><div class="lista">${filtrados().map((p) => fila({ attr: `data-abrir="producto:${p.id}"`, izq: `<span class="foto ${p.tono}" data-heroe>${esc(p.n[0])}</span>`, a: p.n, b: p.q === null ? 'Servicio' : p.q === 0 ? 'Agotado' : p.q <= 5 ? 'Quedan ' + p.q + ' · por acabarse' : 'Quedan ' + p.q, der: `<span class="der">${pesos(p.p)}</span>` })).join('')}</div></section>
  <button class="texto centro" data-aviso="Aquí compartes el link de tu catálogo para que te pidan por WhatsApp">Compartir mi catálogo</button>`;
V.producto = (id) => { const p = prod(id), g = p.p - p.costo; return cab(p.n, { chica: true, sobre: p.c, der: '<span></span>' }) + `
  <div class="ficha"><span class="foto grande ${p.tono} heroe">${esc(p.n[0])}</span><p class="grande">${pesos(p.p)}</p><p class="sub">Te cuesta ${pesos(p.costo)} · te deja ${pesos(g)}</p></div>
  ${p.q !== null ? `<section class="bloque"><div class="enc"><h2>Existencia</h2><span class="sub">${p.q <= 5 ? 'Por acabarse' : 'Bien'}</span></div>
    <div class="fila sinpad"><span class="cuerpo"><b>${p.q} piezas</b><span class="sub">Se descuenta sola con cada venta</span></span><span class="paso"><button data-exist="${p.id}:-1" aria-label="Quitar una pieza">−</button><span class="cu">${p.q}</span><button data-exist="${p.id}:1" aria-label="Agregar una pieza">+</button></span></div></section>` : ''}
  <section class="bloque"><div class="lista">${[['Precio de mayoreo', 'Desde 6 piezas: ' + pesos(p.p * 0.85)], ['Colores y tallas', 'Agrega variantes'], ['Fotos', 'Hasta 6 por producto']].map((x) => fila({ attr: `data-aviso="Aquí se edita: ${x[0].toLowerCase()}"`, a: x[0], b: x[1], der: ico('flecha', 16) })).join('')}</div></section>
  <button class="btn suave ancho" data-vendeya="${p.id}">Vender este producto</button>`; };
V.clientes = () => cab('Clientes', { der: `<button class="redondo" data-aviso="Aquí agregas un cliente" aria-label="Agregar cliente">${ico('mas')}</button>` }) + `
  <section class="bloque durazno plano"><p class="rot">Te deben</p>${num('deben', teDeben(), 'grande')}<p class="sub">${C.filter((c) => c.debe).length} personas</p></section>
  <section class="bloque"><div class="lista">${C.slice().sort((a, b) => b.debe - a.debe).map((c) => `<div class="desliza"><div class="tras"><button data-hoja="abono:${c.id}">Abono</button></div>${fila({ attr: `data-abrir="cliente:${c.id}"`, izq: avatar(c.n, c.tono, 'data-heroe'), a: c.n, b: c.debe ? 'Debe desde hace ' + c.dias + ' días' : 'Al corriente', der: c.debe ? `<span class="der debe">${pesos(c.debe)}</span>` : '' })}</div>`).join('')}</div></section>
  <p class="sub centro">Desliza un renglón hacia la izquierda para anotar un abono.</p>`;
V.cliente = (id) => { const c = cli(id); return cab(c.n, { chica: true, der: '<span></span>' }) + `
  <div class="ficha">${avatar(c.n, c.tono + ' grande heroe')}<p class="rot">${c.debe ? 'Te debe' : 'Al corriente'}</p>${c.debe ? num('debe' + c.id, c.debe, 'grande') : ''}${c.debe ? `<p class="sub">Desde hace ${c.dias} días</p>` : ''}</div>
  <div class="par">${c.debe ? `<button class="btn primario" data-hoja="abono:${c.id}">Anotar abono</button>` : ''}<button class="btn suave" data-hoja="deuda:${c.id}">Anotar deuda</button></div>
  ${c.debe ? `<button class="btn plano ancho" data-aviso="Se abre WhatsApp con el recordatorio ya escrito para ${esc(c.n)}">Mandar recordatorio por WhatsApp</button>` : ''}
  <section class="bloque"><div class="enc"><h2>Movimientos</h2></div><div class="lista">${c.mov.slice().reverse().map((m) => fila({ div: true, a: m.t, b: m.f, der: `<span class="der${m.m < 0 ? ' bien' : ''}">${m.m < 0 ? '−' : ''}${pesos(Math.abs(m.m))}</span>` })).join('')}</div></section>`; };
V.agenda = () => cab('Agenda', { chica: !!S.pila.length, der: `<button class="redondo" data-hoja="cita" aria-label="Agendar cita">${ico('mas')}</button>` }) + `
  <div class="dias">${['D', 'L', 'M', 'M', 'J', 'V', 'S'].map((d, i) => `<button class="dia" aria-pressed="${S.dia === i}" data-dia="${i}"><span>${d}</span><b>${29 + i > 30 ? i - 1 : 29 + i}</b></button>`).join('')}</div>
  <section class="bloque"><div class="lista">${S.dia === 6 ? CITAS.map((k) => `<div class="tarea${k.ok ? ' hecha' : ''}"><button class="palomita" data-atendida="${k.id}" aria-pressed="${k.ok}" aria-label="Marcar atendida la cita de ${esc(k.c)}">${ico('bien', 16)}</button>
    ${fila({ div: true, izq: `<span class="hora">${k.h}</span>`, a: k.s, b: k.c })}</div>`).join('') : '<p class="vacio">Sin citas este día. Toca + para agendar una.</p>'}</div></section>`;
V.numeros = () => { const max = Math.max(...SEMANA.map((x) => x[1])), d = S.barra == null ? 6 : S.barra; return cab('Números', { chica: !!S.pila.length }) + `
  <section class="bloque"><p class="rot">${SEMANA[d][0] === 'Sáb' ? 'Hoy' : SEMANA[d][0]} · ventas</p>${num('semana', d === 6 ? S.vendido : SEMANA[d][1], 'grande')}
    <div class="grafica" data-grafica>${SEMANA.map((x, i) => `<button class="col" aria-pressed="${d === i}" data-barra="${i}" aria-label="${x[0]}: ${pesos(i === 6 ? S.vendido : x[1])}"><i style="--h:${Math.round((i === 6 ? S.vendido : x[1]) / max * 100)}%;--i:${i}"></i><span>${x[0]}</span></button>`).join('')}</div>
    <p class="sub">Arrastra el dedo sobre las barras para ver cada día.</p></section>
  <div class="par"><div class="mini menta"><span>Ganancia, 30 días</span><b>$32,330</b></div><div class="mini cielo"><span>Venta promedio</span><b>${pesos(S.vendido / S.ventas)}</b></div></div>
  <section class="bloque"><div class="enc"><h2>Lo que va bien</h2></div><div class="lista">${[['Tu estrella: Vestido de lino', '42 vendidos en 30 días', '$10,920'], ['Tu día fuerte es el viernes', 'Vendes $4,320 en promedio', ''], ['Lo que no se mueve: Perfume floral', '48 días sin venderse', '']].map((x) => fila({ div: true, a: x[0], b: x[1], der: `<span class="der">${x[2]}</span>` })).join('')}</div></section>`; };
const MAS = [['Tu dinero', [['gastos', 'Gastos', 'Renta, sueldos y lo del día', 'gasto'], ['historial', 'Historial de ventas', 'Revisa, corrige o elimina', 'barras'], ['numeros', 'Números', 'Ganancia y lo más vendido', 'barras']]],
  ['Tu negocio', [['agenda', 'Agenda', 'Citas y recordatorios', 'cita'], ['equipo', 'Equipo y sucursales', '3 celulares conectados', 'personas'], ['', 'Impresora de tickets', 'Bluetooth o del celular', 'etiqueta']]],
  ['Socio', [['instalar', 'Instalar en tu celular', 'Para abrirla como app', 'casa'], ['respaldo', 'Respaldar o restaurar', 'Tu copia de seguridad', 'caja'], ['', 'Tu cuenta', 'Plan Pro · $99 al mes', 'chispa']]]];
V.mas = () => cab('Más') + MAS.map(([t, f]) => `<section class="bloque"><div class="enc"><h2>${t}</h2></div><div class="lista">${f.map((x) => fila({ attr: x[0] ? `data-abrir="${x[0]}"` : `data-aviso="Aquí va: ${esc(x[1]).toLowerCase()}"`, izq: `<span class="glifo">${ico(x[3], 18)}</span>`, a: x[1], b: x[2], der: ico('flecha', 16) })).join('')}</div></section>`).join('') +
  `<section class="bloque"><div class="enc"><h2>Ver otra propuesta</h2></div><div class="chips">${[['minimal', 'Minimalista'], ['glass', 'Liquid Glass'], ['tactil', 'Táctil']].map((e) => `<a class="chip" href="${e[0]}.html" aria-current="${CFG.id === e[0]}">${e[1]}</a>`).join('')}</div></section>`;
V.gastos = () => cab('Gastos', { chica: true, der: `<button class="redondo" data-hoja="gasto" aria-label="Anotar gasto">${ico('mas')}</button>` }) + `<section class="bloque"><p class="rot">Este mes</p>${num('gastos', GASTOS.reduce((a, g) => a + g.m, 0), 'grande')}</section>
  <section class="bloque"><div class="lista">${GASTOS.map((g) => fila({ div: true, a: g.c, b: g.f, der: `<span class="der">${pesos(g.m)}</span>` })).join('')}</div></section>`;
V.historial = () => cab('Historial', { chica: true, sobre: 'Hoy' }) + `<section class="bloque"><div class="lista">${MOV.slice().reverse().map((m, i) => `<div class="desliza"><div class="tras rojo"><button data-borra="${MOV.length - 1 - i}">Borrar</button></div>${fila({ div: true, izq: `<span class="hora">${m.h}</span>`, a: m.d, b: m.t + ' · ' + m.pago, der: `<span class="der${m.m < 0 ? ' menos' : ''}">${m.m < 0 ? '−' : ''}${pesos(Math.abs(m.m))}</span>` })}</div>`).join('')}</div></section>
  <p class="sub centro">Desliza un renglón hacia la izquierda para borrarlo. Se puede deshacer.</p>`;
V.equipo = () => cab('Equipo', { chica: true }) + `<section class="bloque"><div class="lista">${[['Tú', 'Dueña · este celular', 'menta'], ['Ana', 'Caja 1 · vendió $840 hoy', 'cielo'], ['Sucursal Norte', 'Vendió $1,260 hoy', 'lila']].map((x) => fila({ div: true, izq: avatar(x[0], x[2]), a: x[0], b: x[1], der: '<span class="punto"></span>' })).join('')}</div></section>
  <button class="btn suave ancho" data-aviso="Se crea un link de un solo uso para conectar otro celular">Invitar a alguien</button>`;
V.instalar = () => cab('Instalar', { chica: true }) + `<section class="bloque"><ol class="pasos"><li><b>Abre el menú del navegador</b><span class="sub">Los tres puntos, arriba a la derecha</span></li><li><b>Toca «Agregar a pantalla de inicio»</b><span class="sub">En iPhone: Compartir y luego Agregar a inicio</span></li><li><b>Ábrela desde su ícono</b><span class="sub">Funciona sin internet</span></li></ol></section>`;
V.respaldo = () => cab('Respaldo', { chica: true }) + `<section class="bloque"><p class="rot">Último respaldo</p><p class="grande">${S.respaldado ? 'Ahora' : 'Hace 3 días'}</p><div class="progreso${S.respaldando ? ' va' : ''}"><i></i></div></section>
  <button class="btn primario ancho" data-respaldar ${S.respaldando ? 'disabled' : ''}>${S.respaldando ? 'Guardando…' : 'Respaldar ahora'}</button>`;

// --- hojas -------------------------------------------------------------------------------------------------
const H = {};
H.abono = (id) => teclado('Abono de ' + cli(id).n.split(' ')[0], 'abono:' + id, 'Anotar abono', [100, 200, 500].filter((r) => r <= cli(id).debe).concat(cli(id).debe ? [cli(id).debe] : []));
H.deuda = (id) => teclado('Deuda de ' + cli(id).n.split(' ')[0], 'deuda:' + id, 'Anotar deuda');
H.abonoDe = () => `<div class="asa" data-asa></div><div class="hcab"><button class="texto" data-cerrar>Cancelar</button><h2>¿Quién abona?</h2><span></span></div><div class="hcont lista">${C.filter((c) => c.debe).map((c) => fila({ attr: `data-hoja="abono:${c.id}"`, izq: avatar(c.n, c.tono), a: c.n, der: `<span class="der debe">${pesos(c.debe)}</span>` })).join('')}</div>`;
H.gasto = () => (S.concepto ? teclado(S.concepto, 'gasto', 'Anotar gasto') : `<div class="asa" data-asa></div><div class="hcab"><button class="texto" data-cerrar>Cancelar</button><h2>¿En qué gastaste?</h2><span></span></div>
  <div class="hcont"><div class="chips envuelve">${['Mercancía', 'Paquetería', 'Luz y agua', 'Renta', 'Sueldos', 'Comida', 'Otro'].map((g) => `<button class="chip" data-concepto="${g}">${g}</button>`).join('')}</div></div>`);
H.cita = () => `<div class="asa" data-asa></div><div class="hcab"><button class="texto" data-cerrar>Cancelar</button><h2>Nueva cita</h2><span></span></div><div class="hcont"><p class="sub">¿Con quién?</p>${chips(C.map((c) => c.n), S.citaQuien, 'citaq')}
  <p class="sub">¿A qué hora?</p>${chips(['10:00', '12:00', '16:00', '17:30', '19:00'], S.citaHora, 'citah')}</div><div class="hpie"><button class="btn primario ancho" data-ok="cita" ${S.citaQuien && S.citaHora ? '' : 'disabled'}>Agendar</button></div>`;
H.nuevo = () => `<div class="asa" data-asa></div><div class="hcab"><button class="texto" data-cerrar>Cancelar</button><h2>Producto nuevo</h2><span></span></div><div class="hcont"><label class="campo"><span>Nombre</span><input id="nNombre" placeholder="Bufanda tejida…" autocomplete="off"></label>
  <label class="campo"><span>Precio</span><input id="nPrecio" inputmode="numeric" placeholder="250…" autocomplete="off"></label></div><div class="hpie"><button class="btn primario ancho" data-ok="nuevo">Agregar al catálogo</button></div>`;
H.listo = () => { const u = S.ultima; return `<div class="asa" data-asa></div><div class="hcont centro"><div class="sello">${ico('bien', 34)}</div>
  <div class="papel"><p class="rot">Venta registrada</p><p class="grande">${pesos(u.t)}</p>${u.l.map((l) => `<div class="linea"><span>${l.q > 1 ? l.q + ' × ' : ''}${esc(l.n)}</span><span>${pesos(l.m)}</span></div>`).join('')}<div class="linea total"><span>${esc(u.pago)}${u.quien ? ' · ' + esc(u.quien) : ''}</span><span>${ahora()}</span></div></div>
  <button class="btn suave ancho" data-aviso="Se abre WhatsApp con el ticket como imagen">Mandar ticket por WhatsApp</button><button class="btn primario ancho" data-otra>Otra venta</button><button class="texto" data-cerrar>Terminar</button></div>`; };
H.matteo = () => `<div class="asa" data-asa></div><div class="hcab"><span></span><h2>Matteo</h2><button class="texto" data-cerrar>Cerrar</button></div>
  <div class="hcont chat" id="chat">${S.chat.map((m, i) => `<p class="msg ${m.de}${i === S.chat.length - 1 ? ' nuevo' : ''}">${m.t === '…' ? '<i></i><i></i><i></i>' : esc(m.t)}</p>`).join('')}</div>
  <div class="chips">${['¿Cuánto vendí hoy?', '¿Quién me debe?', '¿Qué resurto?'].map((q) => `<button class="chip" data-pregunta="${q}">${q}</button>`).join('')}</div>
  <form class="hpie escribe" data-chat><input id="pregunta" placeholder="Pregúntale a Matteo…" aria-label="Pregúntale a Matteo" autocomplete="off"><button class="redondo lleno" aria-label="Enviar">${ico('enviar', 18)}</button></form>`;

// --- pintar y moverse --------------------------------------------------------------------------------------
const antes = { vendido: 0 }, raizDoc = document.documentElement;
let yAntes = 0;   // hasta dónde iba la pantalla: sirve para saber si se está bajando o subiendo
function contenido() { const t = S.pila[S.pila.length - 1]; return t ? V[t.v](t.p) : V[S.tab](); }
// En lugar de repintar todo, se ajusta solo lo que cambió: cada pieza conserva su transición, su foco y su lugar.
function hijos(a, b) { const va = [...a.childNodes], vb = [...b.childNodes]; vb.forEach((n, i) => { if (va[i]) morfa(va[i], n); else a.appendChild(n); }); va.slice(vb.length).forEach((n) => n.remove()); }
function morfa(a, b) {
  if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName) return void a.replaceWith(b);
  if (a.nodeType !== 1) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
  [...b.attributes].forEach((x) => { if (a.getAttribute(x.name) !== x.value) a.setAttribute(x.name, x.value); });
  [...a.attributes].forEach((x) => { if (!b.hasAttribute(x.name) && x.name !== 'style') a.removeAttribute(x.name); });
  if (a.nodeName === 'INPUT' && b.hasAttribute('value') && document.activeElement !== a) a.value = b.getAttribute('value');
  hijos(a, b);
}
const molde = (html) => { const t = document.createElement('div'); t.innerHTML = html; return t; };
function barra() {
  const b = $('#barra'), ex = $('#extra'), arriba = !S.pila.length, i = Math.max(0, CFG.tabs.findIndex((t) => t[0] === S.tab));
  if (!b.firstChild) {
    b.style.setProperty('--n', CFG.tabs.length);
    b.innerHTML = '<span class="lente"><i></i></span>' + CFG.tabs.map((t) => `<button data-ir="${t[0]}" class="${t[0] === 'vender' ? 'esVender' : ''}">${ico(t[2])}<span>${t[1]}</span></button>`).join('');
    if (CFG.flotante) ex.innerHTML = `<button class="vender-flota" data-abrir="vender" aria-label="Nueva venta">${ico('mas', 22)}<span>Vender</span></button>`;
  }
  const l = b.firstChild;
  if (l.dataset.i !== String(i)) { l.style.setProperty('--i', i); if (l.dataset.i) { l.classList.remove('corre'); void l.offsetWidth; l.classList.add('corre'); } l.dataset.i = String(i); }
  $$('button', b).forEach((x) => x.setAttribute('aria-current', arriba && x.dataset.ir === S.tab ? 'page' : 'false'));
  b.classList.toggle('oculta', !arriba); ex.classList.toggle('oculta', !arriba);
}
function refresca(nueva) {
  const p = $('#pantalla'), cel = $('.cel'), t = S.pila[S.pila.length - 1];
  if (nueva) { p.innerHTML = contenido(); p.scrollTop = 0; yAntes = 0; cel.classList.remove('bajo', 'desciende'); } else hijos(p, molde(contenido()));
  p.dataset.vista = cel.dataset.vista = t ? t.v : S.tab; p.dataset.nivel = cel.dataset.nivel = t ? 'dentro' : 'raiz';
  barra();
  const h = $('#hoja');
  if (S.hoja) {
    const clave = S.hoja.h + ':' + (S.hoja.p || '') + (S.hoja.h === 'gasto' && S.concepto ? ':monto' : ''), html = H[S.hoja.h](S.hoja.p);
    if (h.dataset.clave === clave) hijos(h, molde(html));
    else { const habia = !!h.dataset.clave; h.innerHTML = html; h.dataset.clave = clave; h.classList.remove('cambia'); if (habia) { void h.offsetWidth; h.classList.add('cambia'); } }
    h.dataset.tipo = S.hoja.h;
  } else delete h.dataset.clave;
  h.classList.toggle('abierta', !!S.hoja); $('#velo').classList.toggle('abierta', !!S.hoja); cel.classList.toggle('conHoja', !!S.hoja);
  enlaza();
}
// Cambio de pantalla: la que se va queda como una copia que sale, la nueva entra, y si hay una pieza en común
// (la foto del producto, la inicial del cliente) esa viaja de un lugar al otro.
function mueve(dir, cambia, o) {
  o = o || {}; const p = $('#pantalla'), cel = $('.cel'), caja = cel.getBoundingClientRect();
  $$('.fantasma, .heroe-vuela').forEach((x) => x.remove()); p.className = 'pant';
  let f = null, r0 = null; const sel = o.ruta ? `[data-abrir="${o.ruta}"] [data-heroe]` : o.vuelve && o.vuelve.heroe ? '.heroe' : null;
  if (!quieto) {
    const viejo = sel && $(sel, p); r0 = viejo ? viejo.getBoundingClientRect() : null;
    f = p.cloneNode(true); f.removeAttribute('id'); f.className = 'pant fantasma'; f.setAttribute('aria-hidden', 'true'); f.inert = true; $$('[id]', f).forEach((x) => x.removeAttribute('id'));
    f.style.top = p.offsetTop + 'px'; f.style.height = p.offsetHeight + 'px'; const y = p.scrollTop; p.after(f); f.scrollTop = y;
  }
  cambia(); refresca(true); if (o.vuelve) { p.scrollTop = o.vuelve.y || 0; yAntes = p.scrollTop; }
  if (!f) return;
  const nuevo = r0 && (o.vuelve ? $(`[data-abrir="${o.vuelve.v}:${o.vuelve.p}"] [data-heroe]`, p) : $('.heroe', p));
  if (nuevo) { const enF = $(sel, f); if (enF) enF.style.visibility = 'hidden'; vuelaHeroe(nuevo, r0, caja); }
  f.classList.add('sale-' + dir); p.classList.add('entra-' + dir);
  let ya = false; const fin = () => { if (ya) return; ya = true; f.remove(); p.classList.remove('entra-' + dir); };
  p.addEventListener('animationend', (e) => { if (e.target === p) fin(); }, { once: true }); setTimeout(fin, 900);
}
function vuelaHeroe(el, r0, caja) {
  const r1 = el.getBoundingClientRect(); if (!r1.width || !r0.width) return;
  const c = el.cloneNode(true), cierra = () => { c.remove(); el.style.visibility = ''; };
  c.classList.add('heroe-vuela'); c.style.cssText = `position:absolute;left:${r1.left - caja.left}px;top:${r1.top - caja.top}px;width:${r1.width}px;height:${r1.height}px;margin:0;z-index:8;transform-origin:0 0;pointer-events:none`;
  $('.cel').appendChild(c); el.style.visibility = 'hidden';
  const cuadros = [{ transform: `translate(${r0.left - r1.left}px, ${r0.top - r1.top}px) scale(${r0.width / r1.width}, ${r0.height / r1.height})` }, { transform: 'none' }];
  let a; try { a = c.animate(cuadros, { duration: CFG.heroeMs || 520, easing: getComputedStyle(raizDoc).getPropertyValue('--resorte').trim() || 'ease' }); } catch (e) { a = c.animate(cuadros, { duration: 380, easing: 'cubic-bezier(.2,.9,.25,1.05)' }); }
  a.finished.then(cierra, cierra);
}
const ir = (tab) => {
  if (tab === S.tab && !S.pila.length) return $('#pantalla').scrollTo({ top: 0, behavior: quieto ? 'auto' : 'smooth' });
  const a = CFG.tabs.findIndex((t) => t[0] === S.tab), b = CFG.tabs.findIndex((t) => t[0] === tab);
  mueve(S.pila.length ? 'atras' : b > a ? 'der' : 'izq', () => { S.tab = tab; S.pila = []; S.busca = ''; S.cat = 'Todo'; });
};
const abre = (ruta, origen) => {
  const [v, p] = ruta.split(':'); if (!p && CFG.tabs.some((t) => t[0] === v)) return ir(v);
  const flota = !!(origen && origen.classList.contains('vender-flota')), con = !!(origen && origen.querySelector('[data-heroe]')), y = $('#pantalla').scrollTop;
  mueve(flota ? 'sube' : 'adelante', () => { S.pila.push({ v, p, y, heroe: con, sube: flota }); if (v === 'vender') { S.busca = ''; S.cat = 'Todo'; } }, con ? { ruta } : null);
};
const atras = () => { const t = S.pila[S.pila.length - 1]; if (!t) return; mueve(t.sube ? 'baja' : 'atras', () => { S.pila.pop(); if (t.v === 'vender') { S.busca = ''; S.cat = 'Todo'; } }, { vuelve: t }); };
function hoja(ruta) { const [h, p] = (ruta || '').split(':'); S.tecla = ''; if (h !== 'gasto') S.concepto = null; S.hoja = ruta ? { h, p } : null; refresca(); }
let _av; function aviso(t, deshacer) { const a = $('#aviso'); a.innerHTML = `<span>${esc(t)}</span>${deshacer ? '<button data-deshacer>Deshacer</button>' : ''}`; a.classList.add('ver'); clearTimeout(_av); _av = setTimeout(() => a.classList.remove('ver'), deshacer ? 4200 : 2300); S.deshacer = deshacer || null; }

// --- lo que pasa al tocar ----------------------------------------------------------------------------------
function suma(id, d, origen) {
  const p = prod(id), q = (S.carro[id] || 0) + d;
  if (d > 0 && p.q !== null && q > p.q) return aviso('Solo quedan ' + p.q + ' de ' + p.n);
  if (q <= 0) delete S.carro[id]; else S.carro[id] = q;
  if (!piezas()) S.cajon = false;
  toque(6); if (d > 0 && origen) vuela(origen);
  refresca();
}
function vuela(origen) {   // un punto viaja de la foto del producto al total: se entiende a dónde fue a dar
  const a = origen.querySelector('.foto') || origen, b = $('#cajon .tot'); if (!a || !b || quieto) return;
  const o = a.getBoundingClientRect().width ? a : origen, r = o.getBoundingClientRect(), t = b.getBoundingClientRect(), c = $('.cel').getBoundingClientRect(), g = document.createElement('i');
  g.className = 'vuela'; g.style.left = (r.left - c.left + r.width / 2 - 9) + 'px'; g.style.top = (r.top - c.top + r.height / 2 - 9) + 'px'; $('.cel').appendChild(g);
  const dx = t.left + 24 - (r.left + r.width / 2), dy = t.top + t.height / 2 - (r.top + r.height / 2);
  g.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * 0.45}px, ${dy * 0.25 - 34}px) scale(.9)`, opacity: 1, offset: 0.45 },
    { transform: `translate(${dx}px, ${dy}px) scale(.3)`, opacity: 0.2 }], { duration: 520, easing: 'cubic-bezier(.3,.7,.2,1)' }).finished.then(() => g.remove(), () => g.remove());
}
function cobra() {
  const t = total(), l = lineas().map((x) => ({ n: x.p.n, q: x.q, m: x.p.p * x.q })), quien = S.metodo === 'Crédito' ? S.aQuien : null;
  lineas().forEach((x) => { if (x.p.q !== null) x.p.q -= x.q; });
  if (quien) { const c = C.find((x) => x.n === quien); c.debe += t; c.dias = c.dias || 0; c.mov.push({ t: 'Compró a crédito', m: t, f: 'hoy' }); } else { S.vendido += t; }
  S.ventas += 1; MOV.push({ h: ahora(), t: 'Venta', d: l.map((x) => (x.q > 1 ? x.q + ' ' : '') + x.n).join(', '), m: t, pago: S.metodo });
  S.ultima = { t, l, pago: S.metodo, quien }; S.carro = {}; S.metodo = 'Efectivo'; S.aQuien = null; S.cajon = false; toque(18); hoja('listo');
}
const OK = {
  abono: (id) => { const c = cli(id), v = Math.min(Number(S.tecla), c.debe || Infinity); c.debe = Math.max(0, c.debe - v); c.mov.push({ t: 'Abonó', m: -v, f: 'hoy' }); S.vendido += v; MOV.push({ h: ahora(), t: 'Abono', d: c.n, m: v, pago: 'Efectivo' }); hoja(); aviso(c.n + ' abonó ' + pesos(v)); },
  deuda: (id) => { const c = cli(id), v = Number(S.tecla); c.debe += v; c.dias = c.dias || 0; c.mov.push({ t: 'Deuda anotada', m: v, f: 'hoy' }); hoja(); aviso('Anotado: ' + c.n + ' te debe ' + pesos(v) + ' más'); },
  gasto: () => { const v = Number(S.tecla); GASTOS.unshift({ c: S.concepto, m: v, f: 'Hoy' }); MOV.push({ h: ahora(), t: 'Gasto', d: S.concepto, m: -v, pago: 'Efectivo' }); hoja(); aviso('Gasto anotado: ' + pesos(v)); },
  cita: () => { CITAS.push({ id: 'k' + Date.now(), h: S.citaHora, c: S.citaQuien, s: 'Cita', ok: false }); CITAS.sort((a, b) => a.h.localeCompare(b.h)); S.citaQuien = S.citaHora = null; S.dia = 6; hoja(); aviso('Cita agendada'); },
  nuevo: () => { const n = $('#nNombre').value.trim(), p = Number($('#nPrecio').value); if (!n || !p) return aviso('Ponle nombre y precio'); P.unshift({ id: 'p' + Date.now(), n, p, costo: Math.round(p * 0.5), q: 1, c: 'Accesorios', tono: TONOS[P.length % 5] }); hoja(); aviso(n + ' ya está en tu catálogo'); },
};
function matteo(q) {
  S.chat.push({ de: 'u', t: q }, { de: 'm', t: '…' }); refresca();
  const r = /deb/i.test(q) ? C.filter((c) => c.debe).map((c) => c.n + ' ' + pesos(c.debe)).join(', ') + '. En total ' + pesos(teDeben()) + '.'
    : /resurt|acab|pedir/i.test(q) ? 'Vestido de lino: quedan ' + prod('p2').q + '. Perfume floral está agotado.' : /vend|hoy|cu[aá]nto/i.test(q) ? 'Hoy llevas ' + pesos(S.vendido) + ' en ' + S.ventas + ' ventas. Tu mejor hora fue a las 10 a. m.' : 'Eso lo veo en tus números: toca Números y te lo enseño.';
  setTimeout(() => { S.chat[S.chat.length - 1].t = r; if (S.hoja && S.hoja.h === 'matteo') refresca(); }, quieto ? 0 : 900);
}
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-ir],[data-abrir],[data-hoja],[data-atras],[data-cerrar],[data-mas],[data-menos],[data-suma],[data-metodo],[data-quien],[data-cat],[data-cajon],[data-cobrar],[data-vaciar],[data-tecla],[data-pon],[data-ok],[data-aviso],[data-hecho],[data-atendida],[data-dia],[data-barra],[data-concepto],[data-citaq],[data-citah],[data-otra],[data-borra],[data-deshacer],[data-pregunta],[data-exist],[data-vendeya],[data-respaldar]');
  if (e.target.id === 'velo') return hoja(); if (!el) return; const d = el.dataset;
  const tr = el.closest('.tras'); if (tr && tr.parentNode._cierra) tr.parentNode._cierra();
  if (d.mas) return suma(d.mas, 1); if (d.menos) return suma(d.menos, -1); if (d.suma) return suma(d.suma, 1, el);
  toque(5);
  if (d.ir) ir(d.ir); else if (d.abrir) abre(d.abrir, el); else if (d.hoja) hoja(d.hoja); else if ('atras' in d) atras(); else if ('cerrar' in d) hoja();
  else if (d.metodo) { S.metodo = d.metodo; refresca(); } else if (d.quien) { S.aQuien = d.quien; refresca(); } else if (d.cat) { S.cat = d.cat; refresca(); }
  else if ('cajon' in d) { S.cajon = !S.cajon; refresca(); } else if ('cobrar' in d) cobra(); else if ('vaciar' in d) { S.carro = {}; S.cajon = false; refresca(); }
  else if (d.tecla) { S.tecla = d.tecla === '←' ? S.tecla.slice(0, -1) : (S.tecla + d.tecla).replace(/^0+/, '').slice(0, 6); refresca(); } else if (d.pon) { S.tecla = d.pon; refresca(); }
  else if (d.ok) { const [k, p] = d.ok.split(':'); OK[k](p); } else if (d.aviso) aviso(d.aviso);
  else if (d.hecho) { S.hechos[d.hecho] = !S.hechos[d.hecho]; toque(10); refresca(); } else if (d.atendida) { const k = CITAS.find((x) => x.id === d.atendida); k.ok = !k.ok; toque(10); refresca(); }
  else if (d.dia) { S.dia = Number(d.dia); refresca(); } else if (d.barra) { S.barra = Number(d.barra); refresca(); } else if (d.concepto) { S.concepto = d.concepto; S.tecla = ''; refresca(); }
  else if (d.citaq) { S.citaQuien = d.citaq; refresca(); } else if (d.citah) { S.citaHora = d.citah; refresca(); }
  else if ('otra' in d) { S.hoja = null; if (S.tab === 'vender' || S.pila.some((x) => x.v === 'vender')) refresca(); else abre('vender'); }
  else if (d.borra) { const i = Number(d.borra), m = MOV.splice(i, 1)[0]; if (m.t !== 'Gasto') S.vendido -= m.m; refresca(); aviso('Borrado: ' + m.d, () => { MOV.splice(i, 0, m); if (m.t !== 'Gasto') S.vendido += m.m; refresca(); }); }
  else if ('deshacer' in d) { if (S.deshacer) S.deshacer(); $('#aviso').classList.remove('ver'); } else if (d.pregunta) matteo(d.pregunta);
  else if (d.exist) { const [id, n] = d.exist.split(':'), p = prod(id); p.q = Math.max(0, p.q + Number(n)); refresca(); }
  else if (d.vendeya) { S.carro[d.vendeya] = (S.carro[d.vendeya] || 0) + 1; S.pila = []; abre('vender'); }
  else if ('respaldar' in d) { S.respaldando = true; refresca(); setTimeout(() => { S.respaldando = false; S.respaldado = true; refresca(); aviso('Respaldo guardado'); }, 1600); }
});
document.addEventListener('keydown', (e) => { const f = e.target.closest && e.target.closest('[data-suma]'); if (f && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); suma(f.dataset.suma, 1, f); } if (e.key === 'Escape' && S.hoja) hoja(); });
document.addEventListener('input', (e) => { if (e.target.dataset && 'busca' in e.target.dataset) { S.busca = e.target.value; refresca(); } });
document.addEventListener('submit', (e) => { e.preventDefault(); const c = $('#pregunta'); if (c && c.value.trim()) { const q = c.value.trim(); c.value = ''; matteo(q); } });

// --- después de pintar: números que cuentan, arrastres y deslizamientos ------------------------------------
function enlaza() {
  $$('[data-num]').forEach((el) => { const k = el.dataset.num, v = Number(el.dataset.v), a = antes[k]; antes[k] = v; if (a == null || a === v || quieto) return;
    const tk = el._tk = (el._tk || 0) + 1, t0 = performance.now(), cuenta = (t) => { if (el._tk !== tk || !el.isConnected) return; const x = Math.min(1, (t - t0) / 460), y = 1 - Math.pow(1 - x, 3); el.textContent = pesos(a + (v - a) * y); if (x < 1) requestAnimationFrame(cuenta); };
    requestAnimationFrame(cuenta); el.classList.remove('late'); void el.offsetWidth; el.classList.add('late'); });
  $$('#hoja [data-asa], #hoja .hcab').forEach((x) => { if (x._ya) return; x._ya = 1; arrastra(x, $('#hoja'), (dy, v) => { if (dy > 110 || v > 0.6) hoja(); }, () => 0); });
  const ac = $('[data-asa-cajon]'), cj = $('#cajon');
  if (ac && cj && !ac._ya) { ac._ya = 1; arrastra(ac, cj, (dy, v) => { if (!S.cajon && (dy < -24 || v < -0.4)) { S.cajon = true; refresca(); } else if (S.cajon && (dy > 24 || v > 0.4)) { S.cajon = false; refresca(); } }, () => (S.cajon ? 0 : -70), () => piezas() > 0); }
  $$('.desliza').forEach((d) => { if (d._ya) return; d._ya = 1; let x0 = null, dx = 0, abierto = false; const f = () => d.querySelector('.fila');
    d._cierra = () => { abierto = false; f().style.transform = ''; };
    d.addEventListener('pointerdown', (e) => { if (e.target.closest('.tras')) return; x0 = e.clientX; dx = 0; });
    d.addEventListener('pointermove', (e) => { if (x0 == null) return; dx = e.clientX - x0; if (Math.abs(dx) > 8) { try { d.setPointerCapture(e.pointerId); } catch (_) { /* sin captura */ } const lim = dx + (abierto ? -92 : 0); f().style.transition = 'none'; f().style.transform = `translateX(${lim > 0 ? lim * 0.15 : lim < -92 ? -92 + (lim + 92) * 0.25 : lim}px)`; } });
    const fin = () => { if (x0 == null) return; const movio = Math.abs(dx) > 8; x0 = null; f().style.transition = ''; abierto = movio ? dx < -40 || (abierto && dx < 40) : false; f().style.transform = abierto ? 'translateX(-92px)' : '';
      if (movio) { toque(4); const tapa = (ev) => { ev.stopPropagation(); ev.preventDefault(); }; d.addEventListener('click', tapa, { capture: true, once: true }); setTimeout(() => d.removeEventListener('click', tapa, { capture: true }), 350); } };
    d.addEventListener('pointerup', fin); d.addEventListener('pointercancel', fin); });
  const g = $('[data-grafica]'); if (g && !g._ya) { g._ya = 1; g.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' && !e.buttons) return; const c = document.elementFromPoint(e.clientX, e.clientY), b = c && c.closest('[data-barra]'); if (b && Number(b.dataset.barra) !== (S.barra == null ? 6 : S.barra)) { S.barra = Number(b.dataset.barra); toque(4); refresca(); } }); }
  const c = $('#chat'); if (c) c.scrollTop = c.scrollHeight;
}
function arrastra(asa, objetivo, fin, tope, puede) {
  let y0 = null, t0 = 0, dy = 0;
  asa.addEventListener('pointerdown', (e) => { if (e.target.closest('button') || (puede && !puede())) return; y0 = e.clientY; t0 = e.timeStamp; dy = 0; try { asa.setPointerCapture(e.pointerId); } catch (_) { /* sin captura */ } objetivo.style.transition = 'none'; });
  asa.addEventListener('pointermove', (e) => { if (y0 == null) return; dy = e.clientY - y0; const m = tope(); objetivo.style.transform = `translateY(${dy < m ? m + (dy - m) * 0.2 : dy}px)`; });
  // primero se decide (abrir o cerrar) y luego se suelta: así la pieza sigue desde donde quedó el dedo, sin brincar
  const suelta = (e) => { if (y0 == null) return; const v = dy / Math.max(e.timeStamp - t0, 1); y0 = null; objetivo.style.transition = ''; fin(dy, v); objetivo.style.transform = ''; };
  asa.addEventListener('pointerup', suelta); asa.addEventListener('pointercancel', suelta);
}
$('#pantalla').addEventListener('scroll', (e) => { const y = e.target.scrollTop, cel = $('.cel'); cel.classList.toggle('bajo', y > 28);
  if (Math.abs(y - yAntes) > 6) { cel.classList.toggle('desciende', y > yAntes && y > 80); yAntes = y; } }, { passive: true });
// el punto donde cae el dedo: los estilos lo usan para que el botón responda justo ahí
document.addEventListener('pointerdown', (e) => { const b = e.target.closest('button, .btn, .art, .chip'); if (!b) return; const r = b.getBoundingClientRect(); if (!r.width) return;
  b.style.setProperty('--mx', Math.round((e.clientX - r.left) / r.width * 100) + '%'); b.style.setProperty('--my', Math.round((e.clientY - r.top) / r.height * 100) + '%'); }, { passive: true });
refresca(true);
