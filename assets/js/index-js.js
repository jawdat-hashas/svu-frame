/* ===== DARK / LIGHT MODE TOGGLE ===== */
(function () {
  var html = document.documentElement;
  var toggleBtn = document.getElementById("darkModeToggle");
  var icon = document.getElementById("darkModeIcon");

  // Switches <html> class and icon between dark_mode / light_mode
  function setTheme(isDark) {
    if (isDark) {
      html.classList.add("dark");
      icon.textContent = "dark_mode";
    } else {
      html.classList.remove("dark");
      icon.textContent = "light_mode";
    }
    // Persist preference across sessions
    try { localStorage.setItem("svu-theme", isDark ? "dark" : "light"); } catch (e) {}
  }

  if (toggleBtn) {
    toggleBtn.addEventListener("click", function () {
      setTheme(!html.classList.contains("dark"));
    });
  }

  // Restore preference on page load
  try {
    var stored = localStorage.getItem("svu-theme");
    if (stored === "light") { setTheme(false); }
    else if (!stored) { setTheme(true); }
  } catch (e) {}

  /* ===== DUAL-PURPOSE SCROLL BUTTON ===== */
  // Single button that toggles between scroll-to-top and scroll-to-bottom
  var scrollBtn = document.getElementById("scrollToggle");
  var scrollIcon = document.getElementById("scrollIcon");
  var isGoingToTop = true;

  function updateScrollButton() {
    var scrollTop = window.scrollY || document.documentElement.scrollTop;
    var maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    var threshold = 100;

    if (scrollTop < threshold) {
      isGoingToTop = false;
      scrollIcon.textContent = "expand_more";
      scrollIcon.className = "material-symbols-outlined text-secondary";
    } else if (scrollTop > maxScroll - threshold) {
      isGoingToTop = true;
      scrollIcon.textContent = "expand_less";
      scrollIcon.className = "material-symbols-outlined text-primary-fixed";
    } else {
      scrollIcon.textContent = isGoingToTop ? "expand_less" : "expand_more";
      scrollIcon.className = "material-symbols-outlined " + (isGoingToTop ? "text-primary-fixed" : "text-secondary");
    }
  }

  if (scrollBtn) {
    scrollBtn.addEventListener("click", function () {
      if (isGoingToTop) { window.scrollTo({ top: 0, behavior: "smooth" }); }
      else { window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" }); }
      isGoingToTop = !isGoingToTop;
      updateScrollButton();
    });
  }

  window.addEventListener("scroll", updateScrollButton);
  updateScrollButton();

  /* ===== NAVBAR HIDE ON SCROLL DOWN ===== */
  var navbar = document.getElementById("mainNavbar");
  var lastScroll = 0;
  if (navbar) {
    window.addEventListener("scroll", function () {
      var currentScroll = window.scrollY || document.documentElement.scrollTop;
      if (currentScroll > lastScroll && currentScroll > 80) {
        navbar.classList.add("hidden-nav");
      } else {
        navbar.classList.remove("hidden-nav");
      }
      lastScroll = currentScroll;
    });
  }

  /* ===== ACTIVE NAV LINK TRACKING ===== */
  // Highlights the nav link corresponding to the section currently in view
  var navLinks = document.querySelectorAll(".nav-link-svu");
  var sections = [];
  document.querySelectorAll("section[id]").forEach(function (s) { sections.push(s); });

  function updateActiveNav() {
    var scrollY = window.scrollY + 120;
    var currentId = "";
    sections.forEach(function (s) {
      if (s.offsetTop <= scrollY) { currentId = s.id; }
    });
    navLinks.forEach(function (link) {
      var href = link.getAttribute("href");
      link.classList.remove("active", "text-primary-fixed");
      link.classList.add("text-on-surface-variant");
      if (href === "#" + currentId) {
        link.classList.add("active", "text-primary-fixed");
        link.classList.remove("text-on-surface-variant");
      }
    });
  }

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();

  /* ===== CONTACT FORM VALIDATION ===== */
  // Validates YOUR_ID, EMAIL_NODE, TRANSMIT_MESSAGE on submit
  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var id = document.getElementById("contactId");
      var email = document.getElementById("contactEmail");
      var msg = document.getElementById("contactMessage");
      var errors = [];
      if (!id.value.trim()) errors.push("YOUR_ID is required");
      if (!email.value.trim()) { errors.push("EMAIL_NODE is required"); }
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { errors.push("EMAIL_NODE format is invalid"); }
      if (!msg.value.trim()) errors.push("TRANSMIT_MESSAGE is required");

      // Show error popup or simulate successful transmission
      if (errors.length) {
        Swal.fire({
          icon: "error", title: "TRANSMISSION FAILED", html: errors.join("<br>"),
          confirmButtonText: "RETRY",
          customClass: { popup: "swal-theme-svu", confirmButton: "swal2-confirm" },
          background: "transparent", backdrop: "rgba(0,0,0,0.6)",
        });
        return;
      }
      Swal.fire({
        icon: "success", title: "TRANSMISSION SENT",
        html: "Establishing secure channel to SVU servers...",
        timer: 2500, timerProgressBar: true,
        didOpen: function () { Swal.showLoading(); },
        customClass: { popup: "swal-theme-svu", confirmButton: "swal2-confirm" },
        background: "transparent", backdrop: "rgba(0,0,0,0.6)",
      }).then(function () { id.value = ""; email.value = ""; msg.value = ""; });
    });
  }

  /* ===== MOBILE MENU TOGGLE ===== */
  var mt = document.getElementById("menuToggle"), mc = document.getElementById("menuClose"), mn = document.getElementById("mobileNav");
  if (mt && mn) { mt.addEventListener("click", function () { mn.classList.add("open"); }); }
  if (mc && mn) { mc.addEventListener("click", function () { mn.classList.remove("open"); }); }
  if (mn) { mn.querySelectorAll("a").forEach(function (a) { a.addEventListener("click", function () { mn.classList.remove("open"); }); }); }

  /* ===== PULSE KEYFRAMES ===== */
  var style = document.createElement("style");
  style.textContent = "@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }";
  document.head.appendChild(style);
})();
