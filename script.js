// Coloque o número da escola: 55 + DDD + número, só dígitos. Ex.: "5531900000000"
const WHATSAPP = "553184417026";

const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", () => setMenu(false));

const slides = document.querySelectorAll(".carousel img");
if (slides.length) {
  let i = 0;
  const go = step => {
    slides[i].classList.remove("on");
    i = (i + step + slides.length) % slides.length;
    slides[i].classList.add("on");
  };
  let timer = setInterval(() => go(1), 5000);
  document.querySelectorAll("[data-step]").forEach(b => b.addEventListener("click", () => {
    clearInterval(timer);
    go(Number(b.dataset.step));
  }));
}

document.getElementById("form")?.addEventListener("submit", e => {
  e.preventDefault();
  if (!WHATSAPP) {
    document.getElementById("aviso").textContent = "O número de WhatsApp ainda não foi configurado.";
    return;
  }
  const d = new FormData(e.target);
  const texto = `Olá! Sou ${d.get("nome")}. Série do aluno: ${d.get("serie")}. ${d.get("msg")}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`, "_blank", "noopener");
});
