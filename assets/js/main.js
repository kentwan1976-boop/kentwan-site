(function () {
  var root = document.documentElement;
  var storageKey = "kentwan-lang";
  var screenshot = document.querySelector("img[data-alt-en]");

  function setLang(lang) {
    lang = lang === "en" ? "en" : "zh";
    root.setAttribute("data-lang", lang);
    root.lang = lang === "en" ? "en" : "zh-Hans";
    if (screenshot) screenshot.alt = screenshot.getAttribute("data-alt-" + lang);
    try { localStorage.setItem(storageKey, lang); } catch (e) {}
    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  var saved = null;
  try { saved = localStorage.getItem(storageKey); } catch (e) {}
  if (saved === "en" || saved === "zh") setLang(saved);
  else setLang("zh");

  document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLang(btn.getAttribute("data-lang"));
    });
  });

  /* ---- One load sequence (GSAP), skipped if reduced motion or no library ---- */
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var name = document.querySelector(".hero-name");
  if (!reduce && window.gsap && name) {
    var lines = name.querySelectorAll("span");
    window.gsap.set(lines, { yPercent: 28, opacity: 0 });
    window.gsap.to(lines, {
      yPercent: 0,
      opacity: 1,
      duration: 1.05,
      stagger: 0.12,
      ease: "power3.out",
      delay: 0.08
    });
  }
})();
