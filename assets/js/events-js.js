/* Helper: shorthand for getElementById */
function q(s) { return document.getElementById(s); }

/* ===== DARK MODE TOGGLE ===== */
var html = document.documentElement, tb = q("darkModeToggle"), ic = q("darkModeIcon");
function st(d) {
  if (d) {
    html.classList.add("dark");
    ic.textContent = "dark_mode";
  } else {
    html.classList.remove("dark");
    ic.textContent = "light_mode";
  }
  try {
    localStorage.setItem("svu-theme", d ? "dark" : "light");
  } catch (e) {}
}
if (tb) {
  tb.addEventListener("click", function () {
    st(!html.classList.contains("dark"));
  });
}
try {
  var _s = localStorage.getItem("svu-theme");
  if (_s === "light") {
    st(false);
  } else if (!_s) {
    st(true);
  }
} catch (e) {}

/* ===== SCROLL BUTTON ===== */
var sb = q("scrollToggle"), si = q("scrollIcon"), igt = true;
function usb() {
  var _st = window.scrollY || document.documentElement.scrollTop,
    _ms = document.documentElement.scrollHeight - window.innerHeight,
    _th = 100;
  if (_st < _th) {
    igt = false;
    si.textContent = "expand_more";
    si.className = "material-symbols-outlined text-secondary";
  } else if (_st > _ms - _th) {
    igt = true;
    si.textContent = "expand_less";
    si.className = "material-symbols-outlined text-primary-fixed";
  } else {
    si.textContent = igt ? "expand_less" : "expand_more";
    si.className =
      "material-symbols-outlined " +
      (igt ? "text-primary-fixed" : "text-secondary");
  }
}
if (sb) {
  sb.addEventListener("click", function () {
    if (igt) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({
        top: document.body.scrollHeight,
        behavior: "smooth",
      });
    }
    igt = !igt;
    usb();
  });
}
window.addEventListener("scroll", usb);
usb();
/* ===== NAVBAR HIDE ON SCROLL ===== */
var nb = q("mainNavbar"),
  ls = 0;
if (nb) {
  window.addEventListener("scroll", function () {
    var cs = window.scrollY || document.documentElement.scrollTop;
    if (cs > ls && cs > 80) {
      nb.classList.add("hidden-nav");
    } else {
      nb.classList.remove("hidden-nav");
    }
    ls = cs;
  });
}

var ev = [
  {
    id: 1,
    title: "AI Ethics in Virtual Governance",
    date: "2026-10-24",
    cat: "GLOBAL SYMPOSIUM",
    loc: "SVU VIRTUAL NODE A",
    dept: "VIRTUAL NODE A",
    color: "primary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH6SEkpWLRlRvkh06pI4eh_6WJS47OWTK7viEAvcvrmLazT6VXV89O8gbKyGiiMPZdslxxWqp8xU9ChndcX80xAOOvO4OZZ_x3_0DWKEKvgauPF-713pz6YxSEykSXTllKvf8KLBHZMrbbdxGzllVm1446aZgwSagBlNs3eJE7RdPPQZx6mjUgVUk_zv7bY30dwFNszK_xIoqyqk5l9vkmlLJjknj4w8EkuogwAGTOEETybqCSmo6mtOxjXk4cVWz7upUUIJd7RR0",
    desc: "Join the elite research division for a deep dive into neural network policy frameworks and the future of AI-driven governance.",
  },
  {
    id: 2,
    title: "Blockchain Scalability Workshop",
    date: "2026-12-04",
    cat: "WORKSHOP",
    loc: "ITE DEPT // LAB C",
    dept: "ITE DEPT",
    color: "secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbb333XbJBvzuSHapGF1t4Ei3D9a8t303Hyj2Kwfr0QgiLMDo9pby106peCIifwElh311E34SUS0DrDRyVgsGt1vtgcpHDtBZH4tHttjCQguliPD95qsDY4dLiKMmCPIrJ3D_1E_fKTybdnJ5DS41H8qEYghhn2hYcrW0U4sNIEsDTInG3WBs_1jWcy3VKdd7HweTL3tGMylsQPn6qTj19N6T3kO9fKtPOPARXR-CPxvD-Umd9q1tnDz2KPkb7CTmRFLMYql8SY",
    desc: "Layer-2 protocols, sharding, and consensus optimization — a hands-on workshop on scaling decentralized networks.",
  },
  {
    id: 3,
    title: "Quantum Cryptography Seminar",
    date: "2026-10-24",
    cat: "SEMINAR",
    loc: "BIT DEPT // QUANTUM LAB",
    dept: "BIT DEPT",
    color: "tertiary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIrbOCOyxCQOgnxMaQotClkNO2MEXgMuAPnJVghXMn5Ch7fU-WON94PErDN6cHqRfMWCF7OvNo62K2Hrdo8sH2M9S1A6uFDCdUsXWXeQUb8gqmpMuYEnDWME5XfU8N_MIQCH1IJUKghknkdMh7g63NAyzIh_3cRelFR9NMdqA0sTRalBLEN9uL9HoCjHW9skE1L_poG_lM6_AY0ROEW6eGxK0NaXl03LHgVtHMBZbvWfu80Ys0BWCoFsWH4z2IsCginLlp97BCl5Q",
    desc: "Post-quantum cryptography, QKD protocols, and NIST standardization efforts for the quantum-resistant future.",
  },
  {
    id: 4,
    title: "Neural Architecture Search Workshop",
    date: "2026-10-24",
    cat: "WORKSHOP",
    loc: "ITE DEPT // AI LAB",
    dept: "ITE DEPT",
    color: "primary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    desc: "Automated machine learning through NAS — design and train optimized neural networks using DARTS and evolutionary search.",
  },
  {
    id: 5,
    title: "Advanced Cybersecurity Defense Protocols",
    date: "2026-11-12",
    cat: "WORKSHOP",
    loc: "SVU MAIN CAMPUS DM",
    dept: "MAIN CAMPUS",
    color: "secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbb333XbJBvzuSHapGF1t4Ei3D9a8t303Hyj2Kwfr0QgiLMDo9pby106peCIifwElh311E34SUS0DrDRyVgsGt1vtgcpHDtBZH4tHttjCQguliPD95qsDY4dLiKMmCPIrJ3D_1E_fKTybdnJ5DS41H8qEYghhn2hYcrW0U4sNIEsDTInG3WBs_1jWcy3VKdd7HweTL3tGMylsQPn6qTj19N6T3kO9fKtPOPARXR-CPxvD-Umd9q1tnDz2KPkb7CTmRFLMYql8SY",
    desc: "Zero-trust architecture, SIEM operations, and AI-driven threat detection in a full-day cybersecurity intensive.",
  },
  {
    id: 6,
    title: "Business Intelligence & Applied Tech Expo",
    date: "2026-12-05",
    cat: "EXPO",
    loc: "VIRTUAL PLAZA 01",
    dept: "VIRTUAL PLAZA",
    color: "tertiary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIrbOCOyxCQOgnxMaQotClkNO2MEXgMuAPnJVghXMn5Ch7fU-WON94PErDN6cHqRfMWCF7OvNo62K2Hrdo8sH2M9S1A6uFDCdUsXWXeQUb8gqmpMuYEnDWME5XfU8N_MIQCH1IJUKghknkdMh7g63NAyzIh_3cRelFR9NMdqA0sTRalBLEN9uL9HoCjHW9skE1L_poG_lM6_AY0ROEW6eGxK0NaXl03LHgVtHMBZbvWfu80Ys0BWCoFsWH4z2IsCginLlp97BCl5Q",
    desc: "Industry demos, case studies, and networking — the convergence of all summit tracks in real-world enterprise applications.",
  },
  {
    id: 7,
    title: "Digital Antiquities Forum",
    date: "2024-10-12",
    cat: "CULTURE",
    loc: "SYRIA_ARCHIVE_HUB",
    dept: "SYRIA_ARCHIVE_HUB",
    color: "primary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-Jq-q50-2IjqP77OO6a8ntd50DtmdVT7Ew_DuaqP6adqi8gBho_isp7r4G_BOn3n4bz-LMBTNzm0AfbNzz2RWLr1KAfD8vNRNOaOmx_euX5MA7XvXOOhuhtfl1BZ8mkWi27ljXd0ik9SDrLx0IXx62PLbnyiH_pkCWOwNWAAxZB3F_lU_BQovRRZEIWIKyyiBRX45Jmft52zVyTySACFXGFI9tf0qxyE5Cq2O4YzomA9CNR8ba_ZUE0E6Tqp_YrWZVrVfzHAf3I4",
    desc: "An academic analysis of decentralized storage protocols for historical Syrian artifacts. High-fidelity 3D reconstruction seminar included.",
  },
  {
    id: 8,
    title: "Synth-Wave Symposia",
    date: "2024-11-05",
    cat: "MUSIC",
    loc: "NODE_7_AUDITORIUM",
    dept: "NODE_7_AUDITORIUM",
    color: "secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAFjBqUlCzweqLkyE_BUehYe3cgfSKFtkDLRkXlw54Kfu6owaIc97EzbUnWsSYMqC7T9sU0lITvLLHcYSY7RW2YtU_2sHpHGPWkZz4_qs4faB1gggDxQxn68cHNkwT5i8kX7aQHj0gSnjJaPSPp3aJW9o7i7kGJOOOW4fLIQvDnkFKMbfs8lZChAwOPLERqhAxH3yvKBZifqHrVnYDFcu_mpsJYOUqgluCcQo1PhB2MMOMSwbyaSUwPzjOND4wj7liRkhVHZ0sfCw",
    desc: "Exploring the convergence of algorithmic composition and modular synthesis in the context of urban sonic environments.",
  },
  {
    id: 9,
    title: "Junior AI Lab Day",
    date: "2024-12-20",
    cat: "FAMILY",
    loc: "SVU_CAMPUS_BETA",
    dept: "SVU_CAMPUS_BETA",
    color: "tertiary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP6v49yYmoFngJNzFrL_3-sraGu4QP3lvHX1ZQ46BqiQOzM86mY35RzisOfr87mvFY3-u2_LHREBLm_jMTGd61JRZK_vSOhCYACsQnkj5xQ3Bg1ed12nnei26PtOkbRha_aER3obUlp_GGz1fkhfdsP4Yn9O8ePmHMhCI7m7S6k1OzQYCE2kFD_B_ovP1KWtOpiUNOU9sN0XLZs7kVrWpo4F-Scc8cmC-VUOUrK2Fpw_iQOwvCOfiOKFadeZGghbLOGoNHJYbgtJg",
    desc: "A multi-generational workshop focused on collaborative neural network training for household automation tasks.",
  },
  {
    id: 10,
    title: "Virtual Athletics Cup",
    date: "2024-11-28",
    cat: "SPORTS",
    loc: "CENTRAL_STADIUM_VOXEL",
    dept: "CENTRAL_STADIUM_VOXEL",
    color: "error",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuC69FbLF1Y8gHu2SjJQ4EufSR_t6cmDH578ledGXns9dmDp2FXeLrfsaGGfocKE7U4B_Z8_s3U63RCRbKB_gS1UOtw18CMrLDDGclebn8aZriILcj0FrsA5FfasC0PHLGh1YMhCiu_VyfvOrejOXyC7HbulVBz5a9Fo1ijdoPFZCl2vRwHpzpEuZ6DJK0mn470-3yK-BRRo19bH_0Z0e6-7iogeOI9OK6wUoWq48Gt3ifqlev0cz6jPiIYkwwtB0RyZuut56yVtv_E",
    desc: "Competitive biathlon involving physical endurance and real-time strategic hacking of opponent navigation sensors.",
  },
  {
    id: 11,
    title: "Linguistic AI Summit",
    date: "2025-01-15",
    cat: "CULTURE",
    loc: "D-CORE_LEVEL_04",
    dept: "D-CORE_LEVEL_04",
    color: "primary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDA-QyKR_il6cVKzyTuIjLYQenIuAQHzjKbyLKxvdL4ziMxFy3qOXylnfxX-25k0fT-mu_gkhSs1SoKPUJqC1jS9yHnD7-M56K9KncUX8lecL7PMl-bmSFUpERXdkOT9dso3HFwFVglPYDE7YLcAoV07-lg2zGAIJd3MKGbBcS9shBt9EwX1Ef3abVOLAKa4g7DXK4mdIxnOfTqwKWax7n0QUGKdEPZjiYBZzTw0pNlzJK02m-rcr9nwH8sMSPBWykNNVrmD1MEvC8",
    desc: "A conference on preserving dialectical nuances of Arabic through machine learning and neural phonetic mapping.",
  },
  {
    id: 12,
    title: "Neuro-Audio Rave",
    date: "2025-02-10",
    cat: "MUSIC",
    loc: "SUB_LEVEL_9_CLUB",
    dept: "SUB_LEVEL_9_CLUB",
    color: "secondary",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuApzsI2tsv1p9fD-nVkBG1n-EPT2rFfqzPgdm9qugD2aoPjmCg1AoJkKbSZQHNAobORKzuD88EeyETdhg_mIiNps-JYraRIU6eq1WXJIbUOyIK5Z_XPKYiBVTGYo-DKzk57j8QB_rcUBBZCa2er3k11fwmRqF-eoJeenqHXOPfTxoykmn-kNDR3jUsYU8a5WeE-Fzd9uck9-p-NeAEsphHnh-S8lY6YPTUqmsLVtXkF4cJnTgHLvawK2BteODMTPrrbpcmZUfIEbR0",
    desc: "Direct-to-cortex audio streaming event. Participants experience bio-feedback synced rhythmic lighting and spatialized sound.",
  },
  {
    id: 13,
    title: "Holo-Park Picnic",
    date: "2025-03-01",
    cat: "FAMILY",
    loc: "VIRTUAL_GREEN_ZONE",
    dept: "VIRTUAL_GREEN_ZONE",
    color: "tertiary-fixed",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhjfnhxASyQ9CL1B3ctjYKexuLilKn9OhqmaYVJejhuq72UVfSVZxxYMWcIn6Ln91plDF9lg91eFmL6qgYLYdJO09-AugsYIRnUMZ8h1umVMdqv_D8m6vb74FIN7PFVXiGzTlaSqXAGUXl1U6Xyj0XbVla8E6SqpLRhNh_U7HRF-ayNXMue2q7HpbSzJCQgr98lqfBHzcVA7rK89tRpNfFtHkMWzu0ctdHZnxq7TOiqdTxKCO_ibHf_HhbDzjuAwNX799Onok9-_Q",
    desc: "A leisure event in the SVU simulation park. Interactive flora and fauna for educational engagement for all age groups.",
  },
  {
    id: 14,
    title: "Drone Racing League",
    date: "2025-04-12",
    cat: "SPORTS",
    loc: "SVU_NORTH_HANGAR",
    dept: "SVU_NORTH_HANGAR",
    color: "error",
    img: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4SgV0TWYFqOfEtkPvmAXNOOrJh8tMpa4y2F9DDvmIitMOmA1gnFst26Lw6iM7FHpv7UUXG_l7QHikKjmotc7f9qFlBmikTaUnihPdFU4_F6pusfNtyaiMVihYs-3pfjLAVgLDPG1h2UdmE8AwJbXClQ3-EqQ2BPJ6xp81DmscYgZQDSD7dx-Bmu07hpZgoJ-VxXpgZnrgHxv2hEtt_Uuv1MMlV2Nk0O8ZuqLtV82dDAi-8chRy1Z6gzRBvbPrMfKqIk1wxLOct3E",
    desc: "High-speed UAV navigation through complex urban obstacle courses. Mandatory pilot neuro-calibration required.",
  },
];

/* ===== RENDER EVENT CARDS ===== */
function renderCards(data) {
  var grid = q("eventGrid");
  grid.innerHTML = "";
  data.forEach(function (e) {
    var parts = e.date.split("-");
    var months = [
      "JAN",
      "FEB",
      "MAR",
      "APR",
      "MAY",
      "JUN",
      "JUL",
      "AUG",
      "SEP",
      "OCT",
      "NOV",
      "DEC",
    ];
    var dateDisplay =
      parseInt(parts[2]) +
      " " +
      months[parseInt(parts[1]) - 1] +
      " " +
      parts[0];
    var c = e.color;
    grid.innerHTML +=
      '<div class="col"><div class="card glass-panel h-100 border-0 border-bottom border-4 border-' +
      c +
      ' rounded-0"><div class="position-relative overflow-hidden" style="height:10rem"><img class="w-100 h-100 object-cover" src="' +
      e.img +
      '" alt="" /><div class="position-absolute top-0 end-0 m-2 bg-background/80 backdrop-blur-md px-2 py-1 font-academic-metadata text-' +
      c +
      '" style="font-size:10px">' +
      e.cat +
      '</div></div><div class="card-body d-flex flex-column gap-2 p-3"><div class="d-flex justify-content-between font-academic-metadata text-outline" style="font-size:10px"><span>' +
      dateDisplay +
      "</span><span>" +
      e.dept +
      '</span></div><h4 class="card-title font-label-mono text-label-mono text-on-surface mb-0" style="font-size:13px;line-height:1.3">' +
      e.title +
      '</h4><p class="font-body-md text-body-md text-on-surface-variant mb-0" style="font-size:13px">' +
      e.desc +
      '</p><a href="event.html?id=' +
      e.id +
      '" class="btn w-100 border border-' +
      c +
      "/30 text-" +
      c +
      " font-label-mono hover:bg-" +
      c +
      " hover:text-on-" +
      c +
      ' transition-all rounded-0 mt-auto" style="font-size:12px">DETAILS</a></div></div></div>';
  });
  q("eventCount").textContent = data.length;
}

/* ===== FILTER FUNCTIONS ===== */
function applyFilters() {
  var date = q("filterDate").value;
  var cat = q("filterCategory").value;
  var loc = q("filterLocation").value;
  var filtered = ev.filter(function (e) {
    if (date !== "all" && e.date !== date) return false;
    if (cat !== "all" && e.cat !== cat) return false;
    if (loc !== "all" && e.dept !== loc) return false;
    return true;
  });
  renderCards(filtered);
}

function resetFilters() {
  q("filterDate").value = "all";
  q("filterCategory").value = "all";
  q("filterLocation").value = "all";
  renderCards(ev);
}

/* ===== MOBILE MENU ===== */
var mt = document.getElementById("menuToggle"),
  mc = document.getElementById("menuClose"),
  mn = document.getElementById("mobileNav");
if (mt && mn) {
  mt.addEventListener("click", function () {
    mn.classList.add("open");
  });
}
if (mc && mn) {
  mc.addEventListener("click", function () {
    mn.classList.remove("open");
  });
}
if (mn) {
  mn.querySelectorAll("a").forEach(function (a) {
    a.addEventListener("click", function () {
      mn.classList.remove("open");
    });
  });
}

renderCards(ev);

/* ===== AUTO-FILTER FROM URL PARAM ===== */
var catParam = window.location.search.match(/cat=([^&]+)/);
if (catParam) {
  var decoded = decodeURIComponent(catParam[1]);
  var catSelect = document.getElementById("filterCategory");
  for (var i = 0; i < catSelect.options.length; i++) {
    if (catSelect.options[i].value === decoded) {
      catSelect.value = decoded;
      break;
    }
  }
  applyFilters();
}

var _stEl = document.createElement("style");
_stEl.textContent = "@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}";
document.head.appendChild(_stEl);
