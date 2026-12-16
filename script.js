/* ============ CONFIGURAÇÃO (edite aqui) ============ */
const CONFIG = {
  instagram: "https://www.instagram.com/moriah.estudio?bqrl=ejF0bWVudWNheTk3&utm_source=qr",
  instagramDirect: "https://ig.me/m/moriah.estudio",
  email: "contatomoriahestudio@gmail.com",
};
const SERVICES = [
  {n:"Estratégia & Posicionamento", s:"s-pink", d:"Analisamos o negócio e definimos posicionamento e prioridades de comunicação.", b:"Direção clara para a marca e suas próximas ações."},
  {n:"Conteúdo & Audiovisual", s:"s-blue", d:"Produzimos ensaios editoriais, coberturas de eventos com storymaker e filmaker, além de fotografia e vídeos para diferentes formatos e canais.", b:"Planejamento, captação e produção alinhados ao projeto."},
  {n:"Digital & Experiências", s:"s-yellow", d:"Criamos sites e landing pages para apresentar produtos, serviços e projetos.", b:"Conteúdo, design e estrutura organizados para cada objetivo."},
  {n:"Tráfego Pago", s:"s-green s-arch", d:"Planejamos e gerenciamos campanhas pagas para fortalecer alcance, visibilidade e geração de oportunidades.", b:"Estratégia de mídia, acompanhamento e otimização das campanhas."},
  {n:"Projetos & Produções", s:"s-pink s-arch", d:"Planejamos e realizamos projetos especiais, coberturas e outras produções.", b:"Escopo e formato definidos conforme cada produção."}
];
/* ================================================== */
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
    <div><strong>Entregas relacionadas</strong><p>${v.b}</p><p style="margin-top:14px"><a class="btn ink ig" style="padding:10px 20px;font-size:.9rem" href="#">Fale sobre este serviço</a></p></div>
  </div>
</details>`).join("");

/* links configuráveis */
$$(".ig").forEach(a => {
  a.href = CONFIG.instagramDirect;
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
addEventListener("resize", () => {
  if (window.innerWidth > 900) setMenu(false);
});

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