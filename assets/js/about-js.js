/* ===== DARK MODE TOGGLE ===== */
(function () {
  var html = document.documentElement;
  var toggleBtn = document.getElementById("darkModeToggle");
  var icon = document.getElementById("darkModeIcon");

  function setTheme(isDark) {
    if (isDark) { html.classList.add("dark"); icon.textContent = "dark_mode"; }
    else { html.classList.remove("dark"); icon.textContent = "light_mode"; }
    try { localStorage.setItem("svu-theme", isDark ? "dark" : "light"); } catch (e) {}
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () { setTheme(!html.classList.contains("dark")); });
  }

  try {
    var stored = localStorage.getItem("svu-theme");
    if (stored === "light") { setTheme(false); }
    else if (!stored) { setTheme(true); }
  } catch (e) {}

  /* ===== SCROLL BUTTON ===== */
  var scrollBtn = document.getElementById("scrollToggle");
  var scrollIcon = document.getElementById("scrollIcon");
  var isGoingToTop = true;

  function updateScrollButton() {
    var st = window.scrollY || document.documentElement.scrollTop;
    var ms = document.documentElement.scrollHeight - window.innerHeight;
    if (st < 100) { isGoingToTop = false; scrollIcon.textContent = "expand_more"; scrollIcon.className = "material-symbols-outlined text-secondary"; }
    else if (st > ms - 100) { isGoingToTop = true; scrollIcon.textContent = "expand_less"; scrollIcon.className = "material-symbols-outlined text-primary-fixed"; }
    else { scrollIcon.textContent = isGoingToTop ? "expand_less" : "expand_more"; scrollIcon.className = "material-symbols-outlined " + (isGoingToTop ? "text-primary-fixed" : "text-secondary"); }
  }

  if (scrollBtn) {
    scrollBtn.addEventListener("click", function () {
      if (isGoingToTop) { window.scrollTo({ top: 0, behavior: "smooth" }); }
      else { window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }); }
      isGoingToTop = !isGoingToTop; updateScrollButton();
    });
  }

  window.addEventListener("scroll", updateScrollButton);
  updateScrollButton();

  /* ===== NAVBAR HIDE ON SCROLL ===== */
  var navbar = document.getElementById("mainNavbar"), lastScroll = 0;
  if (navbar) {
    window.addEventListener("scroll", function () {
      var cs = window.scrollY || document.documentElement.scrollTop;
      if (cs > lastScroll && cs > 80) { navbar.classList.add("hidden-nav"); }
      else { navbar.classList.remove("hidden-nav"); }
      lastScroll = cs;
    });
  }

  /* ===== MOBILE MENU ===== */
  var mt = document.getElementById("menuToggle"), mc = document.getElementById("menuClose"), mn = document.getElementById("mobileNav");
  if (mt && mn) { mt.addEventListener("click", function () { mn.classList.add("open"); }); }
  if (mc && mn) { mc.addEventListener("click", function () { mn.classList.remove("open"); }); }
  if (mn) { mn.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { mn.classList.remove("open"); }); }); }

  /* ===== PULSE KEYFRAMES ===== */
  var style = document.createElement("style");
  style.textContent = "@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }";
  document.head.appendChild(style);
})();
