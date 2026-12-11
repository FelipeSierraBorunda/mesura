// legal.js — índice de las páginas legales: marca la sección que estás leyendo y, en el celular, se cierra al elegir.
(function () {
  const det = document.querySelector(".legal-indice details");
  const links = [...document.querySelectorAll(".legal-indice nav a")];
  const angosto = matchMedia("(max-width: 900px)");
  // En computadora siempre abierto; en el celular empieza cerrado.
  const ajustar = () => { if (det) det.open = !angosto.matches; };
  ajustar();
  angosto.addEventListener("change", ajustar);
  if (det) det.querySelector("summary").addEventListener("click", (e) => { if (!angosto.matches) e.preventDefault(); });
  links.forEach((a) => a.addEventListener("click", () => { if (angosto.matches) det.removeAttribute("open"); }));
  const secciones = links.map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
  const marcar = () => {
    let actual = secciones[0];
    for (const s of secciones) if (s.getBoundingClientRect().top < 140) actual = s;
    links.forEach((a) => a.classList.toggle("activo", a.getAttribute("href") === "#" + actual.id));
  };
  addEventListener("scroll", marcar, { passive: true });
  marcar();
})();
