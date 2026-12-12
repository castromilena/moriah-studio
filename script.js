/* ============ CONFIGURAÇÃO (edite aqui) ============ */
const CONFIG = {
  whatsapp: "55DDDNUMERO",              // substitua pelo número oficial: 55 + DDD + número, só dígitos
  instagram: "https://www.instagram.com/moriah.estudio?bqrl=ejF0bWVudWNheTk3&utm_source=qr",
  email: "contatomoriahestudio@gmail.com",
  messages: {
    header:  "Olá, quero falar com o Moriah.",
    hero:    "Olá, quero conversar sobre meu projeto.",
    service: "Olá, tenho interesse em {servico}.",
    contact: "Olá, quero conversar sobre um projeto.",
    footer:  "Olá, quero falar com o Moriah.",
    float:   "Olá, quero conversar sobre um projeto."
  }
};
const SERVICES = [
  {n:"Estratégia & Posicionamento", s:"s-pink", d:"Analisamos o negócio e definimos posicionamento e prioridades de comunicação.", b:"Direção clara para a marca e suas próximas ações."},
  {n:"Marca & Comunicação", s:"s-green", d:"Desenvolvemos identidade, linguagem e materiais de comunicação para cada marca.", b:"Aplicações alinhadas aos objetivos do projeto."},
  {n:"Conteúdo & Audiovisual", s:"s-blue", d:"Produzimos fotografia, vídeos e conteúdo para diferentes formatos e canais.", b:"Planejamento e produção alinhados ao projeto."},
  {n:"Digital & Experiências", s:"s-yellow", d:"Criamos sites e landing pages para apresentar produtos, serviços e projetos.", b:"Conteúdo, design e estrutura organizados para cada objetivo."},
  {n:"Projetos & Produções", s:"s-pink s-arch", d:"Planejamos e realizamos projetos especiais, coberturas e outras produções.", b:"Escopo e formato definidos conforme cada produção."}
];
/* Para adicionar projetos: preencha title, text e img (URL ou caminho da imagem). */
const PROJECTS = [
  {title:"Calendário de Reels", text:"Planejamento mensal de gravações e captação.", img:"assets/vitalis-calendario-outubro.jpg", href:""},
  {title:"Conteúdo visual", text:"Produção de artes para comunicação e redes sociais.", img:"assets/moriah-conteudo-social.jpg", href:""},
  {title:"Landing Page Profissional", text:"Landing page para apresentar serviços e captar contatos.", video:"assets/projeto-moriah-loop.webm", fallbackVideo:"assets/projeto-moriah-loop.mp4", poster:"assets/projeto-moriah-poster.jpg", href:""},
  {title:"Fale com o Moriah", text:"Conte sobre o seu próximo projeto.", img:"", href:"#contato"}
];
/* ================================================== */

const wa = (key, extra) => {
  let m = CONFIG.messages[key] || CONFIG.messages.hero;
  if (extra) m = m.replace("{servico}", extra);
  return "https://wa.me/" + CONFIG.whatsapp + "?text=" + encodeURIComponent(m);
};
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];

const hero = $(".hero");
const sparks = hero ? $$(".spark", hero) : [];
if (hero && sparks.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  hero.addEventListener("pointermove", event => {
    if (event.pointerType === "touch") return;
    const bounds = hero.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - .5;
    const y = (event.clientY - bounds.top) / bounds.height - .5;
    sparks.forEach((spark, index) => {
      const depth = .5 + (index % 4) * .2;
      spark.style.setProperty("--move-x", `${-x * 24 * depth}px`);
      spark.style.setProperty("--move-y", `${-y * 24 * depth}px`);
    });
  });
  hero.addEventListener("pointerleave", () => {
    sparks.forEach(spark => {
      spark.style.removeProperty("--move-x");
      spark.style.removeProperty("--move-y");
    });
  });
}

/* serviços */
$("#svc").innerHTML = SERVICES.map(v => `
<details class="rv">
  <summary><span class="shape ${v.s}"></span><span>${v.n}</span><span class="plus" aria-hidden="true"></span></summary>
  <div class="det"><span></span>
    <p>${v.d}</p>
    <div><strong>Entregas relacionadas</strong><p>${v.b}</p><p style="margin-top:14px"><a class="btn ink wa" style="padding:10px 20px;font-size:.9rem" data-msg="service" data-extra="${v.n.toLowerCase()}" href="#">Fale sobre este serviço</a></p></div>
  </div>
</details>`).join("");

/* portfólio */
$("#projects").innerHTML = PROJECTS.map(p => {
  const tag = p.href ? "a" : "div";
  const href = p.href ? ` href="${p.href}"` : "";
  const media = p.video
    ? `<video poster="${p.poster}" muted loop playsinline preload="metadata" aria-hidden="true"><source src="${p.video}" type="video/webm"><source src="${p.fallbackVideo}" type="video/mp4"></video>`
    : p.img ? `<img src="${p.img}" alt="${p.title}" loading="lazy">` : `<span class="blob"></span>`;
  const copy = p.title || p.text
    ? `<div>${p.title ? `<h3>${p.title}</h3>` : ""}${p.text ? `<p>${p.text}</p>` : ""}</div>`
    : "";
  return `<${tag} class="proj rv${p.video ? " has-video" : ""}"${href}>${media}${copy}</${tag}>`;
}).join("");

const projectVideos = $$("#projects video");
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  projectVideos.forEach(video => {
    video.addEventListener("error", () => console.error("Não foi possível carregar o vídeo do projeto.", video.error));
    video.play().catch(error => {
      if (error.name !== "AbortError") console.error("Não foi possível iniciar o vídeo do projeto.", error);
    });
  });
}

/* links configuráveis */
$$(".wa").forEach(a => {
  if (a.dataset.msg === "header") { a.addEventListener("click", () => {}); a.href = "#contato"; return; }
  a.href = wa(a.dataset.msg, a.dataset.extra);
  a.target = "_blank"; a.rel = "noopener noreferrer";
});
$("#igLink").href = CONFIG.instagram; $("#igFoot").href = CONFIG.instagram;
$("#mailLink").href = "mailto:" + CONFIG.email; $("#mailLink").textContent = CONFIG.email;
$("#yr").textContent = new Date().getFullYear();

/* menu mobile */
const nav = $("#nav"), btn = $("#menuBtn");
const setMenu = o => { nav.classList.toggle("open", o); btn.setAttribute("aria-expanded", o); btn.textContent = o ? "Fechar" : "Menu"; document.body.style.overflow = o ? "hidden" : ""; };
btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
$$("nav a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape") setMenu(false); });

/* header e reveal */
const hd = $("header");
const updateScrollState = () => {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
  document.documentElement.style.setProperty("--scroll-progress", progress);
  hd.classList.toggle("solid", window.scrollY > 30);
};
addEventListener("scroll", updateScrollState, {passive:true});
addEventListener("resize", updateScrollState);
updateScrollState();

const navLinks = $$('nav a[href^="#"]');
if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(entries => {
    const current = entries
      .filter(entry => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
    if (!current) return;
    navLinks.forEach(link => {
      const active = link.hash === `#${current.target.id}`;
      link.classList.toggle("active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }, {rootMargin:"-30% 0px -50% 0px", threshold:[0,.1,.25,.5]});
  navLinks.forEach(link => {
    const section = $(link.getAttribute("href"));
    if (section) sectionObserver.observe(section);
  });
}

const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), {threshold:.15}) : null;
$$(".rv,.step").forEach(el => io ? io.observe(el) : el.classList.add("in"));