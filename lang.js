// Shows one language section; picks from #hash, then the browser language, then English.
(function () {
  var supported = ["en", "fr", "zh-Hans", "ja"];
  function pick() {
    var h = location.hash.slice(1);
    if (supported.indexOf(h) >= 0) return h;
    var nav = (navigator.languages || [navigator.language || "en"]);
    for (var i = 0; i < nav.length; i++) {
      var l = nav[i].toLowerCase();
      if (l.indexOf("fr") === 0) return "fr";
      if (l.indexOf("ja") === 0) return "ja";
      if (l.indexOf("zh") === 0) return "zh-Hans";
      if (l.indexOf("en") === 0) return "en";
    }
    return "en";
  }
  function show(lang) {
    document.documentElement.lang = lang;
    document.querySelectorAll("section[lang]").forEach(function (s) { s.classList.toggle("on", s.lang === lang); });
    document.querySelectorAll("nav.langs button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.lang === lang); });
    var t = document.querySelector("section[lang='" + lang + "'] h1");
    if (t) document.title = t.textContent + " · Todaily";
  }
  document.querySelectorAll("nav.langs button").forEach(function (b) {
    b.addEventListener("click", function () { history.replaceState(null, "", "#" + b.dataset.lang); show(b.dataset.lang); });
  });
  show(pick());
})();
