// apps.js — TODO lo que cambia de las apps vive aquí: nombre, lema, descripción, color e icono.
// Para renombrar una app (o agregar otra) solo se cambia este archivo; la página, el menú, el pie y los textos
// de privacidad (<span data-app="id">) toman el nombre de aquí.

window.MESURA = {
  empresa: "Mesura",
  correo: "felipesierraborunda@gmail.com",
  apps: [
    {
      id: "ciclos",
      nombre: "Ciclos",
      lema: "Divide lo grande en pasos y avanza cada día.",
      descripcion: "Un gestor de tareas sencillo: cada tarea se divide en pasos y cada paso tiene su propia fecha. Ve lo que toca hoy, tu avance y tu racha, y tu mes completo en un calendario.",
      puntos: ["Pasos con su propia fecha", "Hoy, tu avance y tu racha", "Listas, calendario y recordatorios"],
      color: "#0F6E56", claro: "#1D9E75",
      icono: '<path d="M12 4a8 8 0 1 1-7.4 5" /><path d="M4 4v5h5" /><circle cx="12" cy="12" r="2.2" fill="currentColor" stroke="none"/>',
      estado: "Próximamente en App Store",
      pantalla: [["Tu avance de hoy", "68 %"], ["Racha", "12 días"], ["Próximo paso", "Mañana"]]
    },
    {
      id: "finanzas",
      nombre: "Finanzas",
      lema: "Cuánto te queda hoy, sin hojas de cálculo.",
      descripcion: "Reparte tu dinero en apartados, anota tus gastos en segundos y sabe cada día cuánto puedes gastar. Tarjetas de crédito, ahorro y rendimiento en un solo lugar, sin conectar tu banco.",
      puntos: ["Límite diario", "Apartados y tarjetas", "Rendimiento de tu ahorro"],
      color: "#185FA5", claro: "#378ADD",
      icono: '<rect x="3" y="6" width="18" height="13" rx="3" /><path d="M3 10h18" /><circle cx="16.5" cy="14.5" r="1.4" fill="currentColor" stroke="none"/>',
      estado: "Próximamente en App Store",
      pantalla: [["Te queda hoy", "$420"], ["Apartados", "$25,430"], ["Rendimiento", "+$186"]]
    },
    {
      id: "viajes",
      nombre: "Viajes",
      lema: "Tu viaje, día por día y sin sorpresas.",
      descripcion: "Planea cada día de tu viaje: lugares, horarios, traslados y lo que vas a gastar en las monedas del destino. La app te avisa si no da tiempo y funciona aunque no tengas internet.",
      puntos: ["Itinerario por día", "Traslados y horarios", "Gastos en cualquier moneda"],
      color: "#993C1D", claro: "#D85A30",
      icono: '<path d="M21 15.5 13.5 11V5.5a1.5 1.5 0 0 0-3 0V11L3 15.5v2l7.5-2.3V19l-2 1.5V22l3.5-1 3.5 1v-1.5l-2-1.5v-3.8l7.5 2.3z" />',
      estado: "Próximamente en App Store",
      pantalla: [["Día 2 · Kioto", "6 lugares"], ["Siguiente", "10:30"], ["Gastado", "¥ 8,200"]]
    }
  ]
};

(function () {
  const M = window.MESURA;
  const svg = (p, t = 24) => `<svg viewBox="0 0 24 24" width="${t}" height="${t}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
  const nombre = (a) => `${M.empresa} ${a.nombre}`;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

  // Nombres dentro de cualquier texto: <span data-app="finanzas"></span>
  document.querySelectorAll("[data-app]").forEach((el) => {
    const a = M.apps.find((x) => x.id === el.dataset.app);
    if (a) el.textContent = el.dataset.completo !== undefined ? nombre(a) : a.nombre;
  });
  // Lista de nombres ("Ciclos, Finanzas y Viajes")
  document.querySelectorAll("[data-lista-apps]").forEach((el) => {
    const n = M.apps.map((a) => a.nombre);
    el.textContent = n.length > 1 ? n.slice(0, -1).join(", ") + " y " + n[n.length - 1] : n.join("");
  });
  document.querySelectorAll("[data-numero-apps]").forEach((el) => {
    const t = ["Cero", "Una", "Dos", "Tres", "Cuatro", "Cinco", "Seis"];
    el.textContent = t[M.apps.length] || M.apps.length;
  });
  document.querySelectorAll("[data-correo]").forEach((el) => { el.href = "mailto:" + M.correo; if (!el.textContent.trim()) el.textContent = M.correo; });

  // Tarjetas de apps
  const tarjetas = document.querySelector("[data-tarjetas]");
  if (tarjetas) tarjetas.innerHTML = M.apps.map((a) => `
    <a class="app-tarjeta" href="#${a.id}" style="--c:${a.color};--c2:${a.claro}">
      <span class="app-icono">${svg(a.icono, 28)}</span>
      <h3>${esc(nombre(a))}</h3>
      <p>${esc(a.lema)}</p>
      <span class="app-mas">Conocer más ${svg('<path d="M5 12h14M13 6l6 6-6 6"/>', 16)}</span>
    </a>`).join("");

  // Banner grande de cada app, con una pantalla de teléfono dibujada
  const banners = document.querySelector("[data-banners]");
  if (banners) banners.innerHTML = M.apps.map((a, i) => `
    <section class="banner ${i % 2 ? "invertido" : ""}" id="${a.id}" style="--c:${a.color};--c2:${a.claro}">
      <div class="banner-texto">
        <span class="etiqueta">${svg(a.icono, 16)} ${esc(nombre(a))}</span>
        <h2>${esc(a.lema)}</h2>
        <p>${esc(a.descripcion)}</p>
        <ul class="puntos">${a.puntos.map((p) => `<li>${svg('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 18)}${esc(p)}</li>`).join("")}</ul>
        <span class="estado">${esc(a.estado)}</span>
      </div>
      <div class="telefono" aria-hidden="true">
        <div class="pantalla">
          <div class="pantalla-barra"><span>9:41</span><span class="isla"></span><span>●●●</span></div>
          <div class="pantalla-titulo">${esc(a.nombre)}</div>
          <div class="pantalla-hero"><span>${esc(a.pantalla[0][0])}</span><strong>${esc(a.pantalla[0][1])}</strong>
            <svg viewBox="0 0 200 50" preserveAspectRatio="none"><path d="M0 40 L30 34 L55 37 L85 24 L115 28 L145 14 L170 18 L200 6" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </div>
          ${a.pantalla.slice(1).map((f) => `<div class="pantalla-fila"><span>${esc(f[0])}</span><strong>${esc(f[1])}</strong></div>`).join("")}
          <div class="pantalla-fila corta"></div>
        </div>
      </div>
    </section>`).join("");

  // Bloques con el color de su app (páginas legales): <div data-app-color="finanzas"> … <span data-app-icono>
  document.querySelectorAll("[data-app-color]").forEach((el) => {
    const a = M.apps.find((x) => x.id === el.dataset.appColor);
    if (!a) { el.remove(); return; }
    el.style.setProperty("--c", a.color); el.style.setProperty("--c2", a.claro);
    el.querySelectorAll("[data-app-icono]").forEach((i) => { i.innerHTML = svg(a.icono, 22); });
  });

  // Menú y pie
  document.querySelectorAll("[data-menu-apps]").forEach((el) => {
    el.innerHTML = M.apps.map((a) => `<li><a href="./#${a.id}">${esc(nombre(a))}</a></li>`).join("");
  });
  const anio = document.querySelector("[data-anio]");
  if (anio) anio.textContent = new Date().getFullYear();
})();
