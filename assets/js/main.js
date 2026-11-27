(function () {
  var root = document.documentElement;
  var storageKey = "kentwan-lang";

  function currentLang() {
    return root.getAttribute("data-lang") === "en" ? "en" : "zh";
  }

  function setLang(lang) {
    lang = lang === "en" ? "en" : "zh";
    root.setAttribute("data-lang", lang);
    root.setAttribute("lang", lang === "en" ? "en" : "zh-Hans");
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

  /* ---- Lightbox for portfolio frames ---- */
  var items = Array.prototype.slice.call(document.querySelectorAll("[data-lightbox]"));
  var box = document.querySelector(".lightbox");
  if (box && items.length) {
    var stage = box.querySelector(".lightbox-stage");
    var caption = box.querySelector(".lightbox-caption");
    var inner = box.querySelector(".lightbox-inner");
    var index = 0;
    var lastFocus = null;

    function labelFor(el) {
      var zh = el.getAttribute("data-caption-zh") || "";
      var en = el.getAttribute("data-caption-en") || "";
      return currentLang() === "en" ? (en || zh) : (zh || en);
    }

    function render(i) {
      index = (i + items.length) % items.length;
      var el = items[index];
      var type = el.getAttribute("data-type") || "image";
      var src = el.getAttribute("data-src");
      var poster = el.getAttribute("data-poster") || "";
      stage.replaceChildren();
      inner.classList.toggle("is-vertical", type === "video");
      if (type === "video") {
        var v = document.createElement("video");
        v.src = src;
        if (poster) v.poster = poster;
        v.controls = true;
        v.autoplay = true;
        v.playsInline = true;
        stage.appendChild(v);
      } else {
        var img = document.createElement("img");
        img.src = src;
        img.alt = labelFor(el);
        stage.appendChild(img);
      }
      caption.textContent = labelFor(el);
    }

    function open(i) {
      lastFocus = document.activeElement;
      render(i);
      box.classList.add("is-open");
      box.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      var closeBtn = box.querySelector(".lightbox-close");
      if (closeBtn) closeBtn.focus();
    }

    function close() {
      box.classList.remove("is-open");
      box.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
      stage.replaceChildren();
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    items.forEach(function (el, i) {
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        open(i);
      });
      el.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") {
          ev.preventDefault();
          open(i);
        }
      });
    });

    box.querySelector(".lightbox-close").addEventListener("click", close);
    box.querySelector(".lightbox-prev").addEventListener("click", function () { render(index - 1); });
    box.querySelector(".lightbox-next").addEventListener("click", function () { render(index + 1); });
    box.addEventListener("click", function (ev) {
      if (ev.target === box) close();
    });
    document.addEventListener("keydown", function (ev) {
      if (!box.classList.contains("is-open")) return;
      if (ev.key === "Escape") close();
      if (ev.key === "ArrowLeft") render(index - 1);
      if (ev.key === "ArrowRight") render(index + 1);
    });
  }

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
