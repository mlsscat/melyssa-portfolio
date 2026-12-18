/* ==========================================================
   PORTFÓLIO — MELYSSA REIS
   JavaScript mínimo: menu mobile acessível, foto com fallback,
   rolagem suave, ano do rodapé e botão "voltar ao topo".
   ========================================================== */

(function () {
  "use strict";

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 0. Troca a classe no-js por js (o HTML já inicia com no-js) */
  document.documentElement.classList.remove("no-js");
  document.documentElement.classList.add("js");

  /* 1. Foto de perfil: se a imagem não existir, mostra a inicial do nome */
  var photo = document.getElementById("heroPhoto");
  var img = document.getElementById("profileImg");
  if (photo && img) {
    var showFallback = function () { photo.classList.add("is-fallback"); };
    img.addEventListener("error", showFallback, { once: true });
    if (img.complete && img.naturalWidth === 0) showFallback();
  }

  /* 2. Menu de navegação no mobile */
  var header = document.getElementById("siteHeader");
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("menuPrincipal");
  if (header && toggle && nav) {
    var toggleLabel = toggle.querySelector(".nav-toggle__label");

    var setMenu = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
      if (toggleLabel) toggleLabel.textContent = open ? "Fechar" : "Menu";
    };

    toggle.addEventListener("click", function () {
      setMenu(toggle.getAttribute("aria-expanded") !== "true");
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.closest && event.target.closest("a")) {
        setMenu(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        toggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (toggle.getAttribute("aria-expanded") === "true" && !header.contains(event.target)) {
        setMenu(false);
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 768px)");
    var handleDesktop = function (event) {
      if (event.matches) setMenu(false);
    };
    if (desktopQuery.addEventListener) desktopQuery.addEventListener("change", handleDesktop);
    else if (desktopQuery.addListener) desktopQuery.addListener(handleDesktop);
  }

  /* 3. Rolagem suave para links âncora (e foco no destino, para acessibilidade) */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      var id = link.getAttribute("href");
      if (!id || id.length < 2) return; // ignora href="#" (links placeholder)

      var target = document.getElementById(id.slice(1));
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      history.pushState(null, "", id);
    });
  });

  /* 4. Ano atual no rodapé */
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* 5. Botão "voltar ao topo" */
  var toTop = document.getElementById("toTop");
  if (toTop) {
    var toggleToTop = function () {
      toTop.hidden = window.scrollY < 600;
    };
    window.addEventListener("scroll", toggleToTop, { passive: true });
    toggleToTop();

    toTop.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
    });
  }
})();
