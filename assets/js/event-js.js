/* ===== DARK MODE TOGGLE ===== */
var html = document.documentElement, tb = document.getElementById("darkModeToggle"), ic = document.getElementById("darkModeIcon");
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
var sb = document.getElementById("scrollToggle"),
  si = document.getElementById("scrollIcon"),
  igt = true;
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
var nb = document.getElementById("mainNavbar"),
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

var events = [
  {
    id: 1,
    title: "AI Ethics in Virtual Governance",
    date: "24 OCT 2026",
    time: "09:00 \u2013 12:00 GT",
    cat: "GLOBAL SYMPOSIUM",
    loc: "SVU VIRTUAL NODE A",
    color: "primary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:cyan%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH6SEkpWLRlRvkh06pI4eh_6WJS47OWTK7viEAvcvrmLazT6VXV89O8gbKyGiiMPZdslxxWqp8xU9ChndcX80xAOOvO4OZZ_x3_0DWKEKvgauPF-713pz6YxSEykSXTllKvf8KLBHZMrbbdxGzllVm1446aZgwSagBlNs3eJE7RdPPQZx6mjUgVUk_zv7bY30dwFNszK_xIoqyqk5l9vkmlLJjknj4w8EkuogwAGTOEETybqCSmo6mtOxjXk4cVWz7upUUIJd7RR0",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbb333XbJBvzuSHapGF1t4Ei3D9a8t303Hyj2Kwfr0QgiLMDo9pby106peCIifwElh311E34SUS0DrDRyVgsGt1vtgcpHDtBZH4tHttjCQguliPD95qsDY4dLiKMmCPIrJ3D_1E_fKTybdnJ5DS41H8qEYghhn2hYcrW0U4sNIEsDTInG3WBs_1jWcy3VKdd7HweTL3tGMylsQPn6qTj19N6T3kO9fKtPOPARXR-CPxvD-Umd9q1tnDz2KPkb7CTmRFLMYql8SY",
    calStart: "20261024T090000",
    calEnd: "20261024T120000",
    desc: "As AI systems increasingly influence public policy and governance, the need for robust ethical frameworks has never been more urgent. This session brings together leading researchers in machine learning ethics, policy architects, and legal scholars to examine the societal implications of autonomous decision-making systems.",
  },
  {
    id: 2,
    title: "Blockchain Scalability Workshop",
    date: "04 DEC 2026",
    time: "14:00 \u2013 17:00 GT",
    cat: "WORKSHOP",
    loc: "ITE DEPT // LAB C",
    color: "secondary",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:magenta%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbb333XbJBvzuSHapGF1t4Ei3D9a8t303Hyj2Kwfr0QgiLMDo9pby106peCIifwElh311E34SUS0DrDRyVgsGt1vtgcpHDtBZH4tHttjCQguliPD95qsDY4dLiKMmCPIrJ3D_1E_fKTybdnJ5DS41H8qEYghhn2hYcrW0U4sNIEsDTInG3WBs_1jWcy3VKdd7HweTL3tGMylsQPn6qTj19N6T3kO9fKtPOPARXR-CPxvD-Umd9q1tnDz2KPkb7CTmRFLMYql8SY",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIrbOCOyxCQOgnxMaQotClkNO2MEXgMuAPnJVghXMn5Ch7fU-WON94PErDN6cHqRfMWCF7OvNo62K2Hrdo8sH2M9S1A6uFDCdUsXWXeQUb8gqmpMuYEnDWME5XfU8N_MIQCH1IJUKghknkdMh7g63NAyzIh_3cRelFR9NMdqA0sTRalBLEN9uL9HoCjHW9skE1L_poG_lM6_AY0ROEW6eGxK0NaXl03LHgVtHMBZbvWfu80Ys0BWCoFsWH4z2IsCginLlp97BCl5Q",
    calStart: "20261204T140000",
    calEnd: "20261204T170000",
    desc: "An intensive deep-dive into the technical challenges and emerging solutions for blockchain network scalability. This workshop covers layer-2 protocols, sharding architectures, consensus mechanism optimization, and real-world case studies from enterprise blockchain deployments.",
  },
  {
    id: 3,
    title: "Quantum Cryptography Seminar",
    date: "LIVE // ACTIVE NOW",
    time: "10:00 \u2013 15:00 GT",
    cat: "SEMINAR",
    loc: "BIT DEPT // QUANTUM LAB",
    color: "tertiary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:lime%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIrbOCOyxCQOgnxMaQotClkNO2MEXgMuAPnJVghXMn5Ch7fU-WON94PErDN6cHqRfMWCF7OvNo62K2Hrdo8sH2M9S1A6uFDCdUsXWXeQUb8gqmpMuYEnDWME5XfU8N_MIQCH1IJUKghknkdMh7g63NAyzIh_3cRelFR9NMdqA0sTRalBLEN9uL9HoCjHW9skE1L_poG_lM6_AY0ROEW6eGxK0NaXl03LHgVtHMBZbvWfu80Ys0BWCoFsWH4z2IsCginLlp97BCl5Q",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH6SEkpWLRlRvkh06pI4eh_6WJS47OWTK7viEAvcvrmLazT6VXV89O8gbKyGiiMPZdslxxWqp8xU9ChndcX80xAOOvO4OZZ_x3_0DWKEKvgauPF-713pz6YxSEykSXTllKvf8KLBHZMrbbdxGzllVm1446aZgwSagBlNs3eJE7RdPPQZx6mjUgVUk_zv7bY30dwFNszK_xIoqyqk5l9vkmlLJjknj4w8EkuogwAGTOEETybqCSmo6mtOxjXk4cVWz7upUUIJd7RR0",
    calStart: "20261024T100000",
    calEnd: "20261024T150000",
    desc: "A comprehensive seminar exploring how quantum computing threatens classical cryptographic systems and what post-quantum solutions are being developed. Topics include Shor\u2019s algorithm and its implications for RSA, lattice-based cryptography, quantum key distribution (QKD) protocols, and NIST post-quantum standardization efforts.",
  },
  {
    id: 4,
    title: "Neural Architecture Search (NAS) Workshop",
    date: "24 OCT 2026",
    time: "13:00 \u2013 17:00 GT",
    cat: "WORKSHOP",
    loc: "ITE DEPT // AI LAB",
    color: "primary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:cyan%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH6SEkpWLRlRvkh06pI4eh_6WJS47OWTK7viEAvcvrmLazT6VXV89O8gbKyGiiMPZdslxxWqp8xU9ChndcX80xAOOvO4OZZ_x3_0DWKEKvgauPF-713pz6YxSEykSXTllKvf8KLBHZMrbbdxGzllVm1446aZgwSagBlNs3eJE7RdPPQZx6mjUgVUk_zv7bY30dwFNszK_xIoqyqk5l9vkmlLJjknj4w8EkuogwAGTOEETybqCSmo6mtOxjXk4cVWz7upUUIJd7RR0",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbb333XbJBvzuSHapGF1t4Ei3D9a8t303Hyj2Kwfr0QgiLMDo9pby106peCIifwElh311E34SUS0DrDRyVgsGt1vtgcpHDtBZH4tHttjCQguliPD95qsDY4dLiKMmCPIrJ3D_1E_fKTybdnJ5DS41H8qEYghhn2hYcrW0U4sNIEsDTInG3WBs_1jWcy3VKdd7HweTL3tGMylsQPn6qTj19N6T3kO9fKtPOPARXR-CPxvD-Umd9q1tnDz2KPkb7CTmRFLMYql8SY",
    calStart: "20261024T130000",
    calEnd: "20261024T170000",
    desc: "A hands-on technical workshop focused on automated machine learning through Neural Architecture Search. Building on the ethical foundations, this session dives deep into the engineering of intelligent systems that design themselves using DARTS, ENAS, and evolutionary approaches.",
  },
  {
    id: 5,
    title: "Advanced Cybersecurity Defense Protocols",
    date: "12 NOV 2026",
    time: "09:00 \u2013 16:00 GT",
    cat: "WORKSHOP",
    loc: "SVU MAIN CAMPUS DM",
    color: "secondary",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:magenta%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbb333XbJBvzuSHapGF1t4Ei3D9a8t303Hyj2Kwfr0QgiLMDo9pby106peCIifwElh311E34SUS0DrDRyVgsGt1vtgcpHDtBZH4tHttjCQguliPD95qsDY4dLiKMmCPIrJ3D_1E_fKTybdnJ5DS41H8qEYghhn2hYcrW0U4sNIEsDTInG3WBs_1jWcy3VKdd7HweTL3tGMylsQPn6qTj19N6T3kO9fKtPOPARXR-CPxvD-Umd9q1tnDz2KPkb7CTmRFLMYql8SY",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIrbOCOyxCQOgnxMaQotClkNO2MEXgMuAPnJVghXMn5Ch7fU-WON94PErDN6cHqRfMWCF7OvNo62K2Hrdo8sH2M9S1A6uFDCdUsXWXeQUb8gqmpMuYEnDWME5XfU8N_MIQCH1IJUKghknkdMh7g63NAyzIh_3cRelFR9NMdqA0sTRalBLEN9uL9HoCjHW9skE1L_poG_lM6_AY0ROEW6eGxK0NaXl03LHgVtHMBZbvWfu80Ys0BWCoFsWH4z2IsCginLlp97BCl5Q",
    calStart: "20261112T090000",
    calEnd: "20261112T160000",
    desc: "A full-day intensive on modern cybersecurity defense strategies for enterprise and academic networks. Building on quantum cryptography concepts, this session extends into zero-trust architectures, SIEM operations, and incident response frameworks with live capture-the-flag exercises.",
  },
  {
    id: 6,
    title: "Business Intelligence & Applied Tech Expo",
    date: "05 DEC 2026",
    time: "10:00 \u2013 18:00 GT",
    cat: "EXPO",
    loc: "VIRTUAL PLAZA 01",
    color: "tertiary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:lime%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIrbOCOyxCQOgnxMaQotClkNO2MEXgMuAPnJVghXMn5Ch7fU-WON94PErDN6cHqRfMWCF7OvNo62K2Hrdo8sH2M9S1A6uFDCdUsXWXeQUb8gqmpMuYEnDWME5XfU8N_MIQCH1IJUKghknkdMh7g63NAyzIh_3cRelFR9NMdqA0sTRalBLEN9uL9HoCjHW9skE1L_poG_lM6_AY0ROEW6eGxK0NaXl03LHgVtHMBZbvWfu80Ys0BWCoFsWH4z2IsCginLlp97BCl5Q",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH6SEkpWLRlRvkh06pI4eh_6WJS47OWTK7viEAvcvrmLazT6VXV89O8gbKyGiiMPZdslxxWqp8xU9ChndcX80xAOOvO4OZZ_x3_0DWKEKvgauPF-713pz6YxSEykSXTllKvf8KLBHZMrbbdxGzllVm1446aZgwSagBlNs3eJE7RdPPQZx6mjUgVUk_zv7bY30dwFNszK_xIoqyqk5l9vkmlLJjknj4w8EkuogwAGTOEETybqCSmo6mtOxjXk4cVWz7upUUIJd7RR0",
    calStart: "20261205T100000",
    calEnd: "20261205T180000",
    desc: "The culminating event of the SVU Academic Summit, the Business Intelligence & Applied Tech Expo showcases how technologies from AI, blockchain, cybersecurity, and neural networks converge in real-world enterprise applications with industry demos and networking.",
  },
  {
    id: 7,
    title: "Digital Antiquities Forum",
    date: "12 OCT 2024",
    time: "10:00 \u2013 16:00 GT",
    cat: "CULTURE",
    loc: "SYRIA_ARCHIVE_HUB",
    color: "primary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:cyan%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-Jq-q50-2IjqP77OO6a8ntd50DtmdVT7Ew_DuaqP6adqi8gBho_isp7r4G_BOn3n4bz-LMBTNzm0AfbNzz2RWLr1KAfD8vNRNOaOmx_euX5MA7XvXOOhuhtfl1BZ8mkWi27ljXd0ik9SDrLx0IXx62PLbnyiH_pkCWOwNWAAxZB3F_lU_BQovRRZEIWIKyyiBRX45Jmft52zVyTySACFXGFI9tf0qxyE5Cq2O4YzomA9CNR8ba_ZUE0E6Tqp_YrWZVrVfzHAf3I4",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuDA-QyKR_il6cVKzyTuIjLYQenIuAQHzjKbyLKxvdL4ziMxFy3qOXylnfxX-25k0fT-mu_gkhSs1SoKPUJqC1jS9yHnD7-M56K9KncUX8lecL7PMl-bmSFUpERXdkOT9dso3HFwFVglPYDE7YLcAoV07-lg2zGAIJd3MKGbBcS9shBt9EwX1Ef3abVOLAKa4g7DXK4mdIxnOfTqwKWax7n0QUGKdEPZjiYBZzTw0pNlzJK02m-rcr9nwH8sMSPBWykNNVrmD1MEvC8",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH6SEkpWLRlRvkh06pI4eh_6WJS47OWTK7viEAvcvrmLazT6VXV89O8gbKyGiiMPZdslxxWqp8xU9ChndcX80xAOOvO4OZZ_x3_0DWKEKvgauPF-713pz6YxSEykSXTllKvf8KLBHZMrbbdxGzllVm1446aZgwSagBlNs3eJE7RdPPQZx6mjUgVUk_zv7bY30dwFNszK_xIoqyqk5l9vkmlLJjknj4w8EkuogwAGTOEETybqCSmo6mtOxjXk4cVWz7upUUIJd7RR0",
    calStart: "20241012T100000",
    calEnd: "20241012T160000",
    desc: "An academic analysis of decentralized storage protocols for historical Syrian artifacts. High-fidelity 3D reconstruction seminar included. This forum explores how emerging technologies can preserve and protect cultural heritage in the digital age.",
  },
  {
    id: 8,
    title: "Synth-Wave Symposia",
    date: "05 NOV 2024",
    time: "20:00 \u2013 23:00 GT",
    cat: "MUSIC",
    loc: "NODE_7_AUDITORIUM",
    color: "secondary",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:magenta%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAFjBqUlCzweqLkyE_BUehYe3cgfSKFtkDLRkXlw54Kfu6owaIc97EzbUnWsSYMqC7T9sU0lITvLLHcYSY7RW2YtU_2sHpHGPWkZz4_qs4faB1gggDxQxn68cHNkwT5i8kX7aQHj0gSnjJaPSPp3aJW9o7i7kGJOOOW4fLIQvDnkFKMbfs8lZChAwOPLERqhAxH3yvKBZifqHrVnYDFcu_mpsJYOUqgluCcQo1PhB2MMOMSwbyaSUwPzjOND4wj7liRkhVHZ0sfCw",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuApzsI2tsv1p9fD-nVkBG1n-EPT2rFfqzPgdm9qugD2aoPjmCg1AoJkKbSZQHNAobORKzuD88EeyETdhg_mIiNps-JYraRIU6eq1WXJIbUOyIK5Z_XPKYiBVTGYo-DKzk57j8QB_rcUBBZCa2er3k11fwmRqF-eoJeenqHXOPfTxoykmn-kNDR3jUsYU8a5WeE-Fzd9uck9-p-NeAEsphHnh-S8lY6YPTUqmsLVtXkF4cJnTgHLvawK2BteODMTPrrbpcmZUfIEbR0",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    calStart: "20241105T200000",
    calEnd: "20241105T230000",
    desc: "Exploring the convergence of algorithmic composition and modular synthesis in the context of urban sonic environments. A showcase of how machine learning models generate and manipulate sound in real-time.",
  },
  {
    id: 9,
    title: "Junior AI Lab Day",
    date: "20 DEC 2024",
    time: "10:00 \u2013 14:00 GT",
    cat: "FAMILY",
    loc: "SVU_CAMPUS_BETA",
    color: "tertiary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:lime%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP6v49yYmoFngJNzFrL_3-sraGu4QP3lvHX1ZQ46BqiQOzM86mY35RzisOfr87mvFY3-u2_LHREBLm_jMTGd61JRZK_vSOhCYACsQnkj5xQ3Bg1ed12nnei26PtOkbRha_aER3obUlp_GGz1fkhfdsP4Yn9O8ePmHMhCI7m7S6k1OzQYCE2kFD_B_ovP1KWtOpiUNOU9sN0XLZs7kVrWpo4F-Scc8cmC-VUOUrK2Fpw_iQOwvCOfiOKFadeZGghbLOGoNHJYbgtJg",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhjfnhxASyQ9CL1B3ctjYKexuLilKn9OhqmaYVJejhuq72UVfSVZxxYMWcIn6Ln91plDF9lg91eFmL6qgYLYdJO09-AugsYIRnUMZ8h1umVMdqv_D8m6vb74FIN7PFVXiGzTlaSqXAGUXl1U6Xyj0XbVla8E6SqpLRhNh_U7HRF-ayNXMue2q7HpbSzJCQgr98lqfBHzcVA7rK89tRpNfFtHkMWzu0ctdHZnxq7TOiqdTxKCO_ibHf_HhbDzjuAwNX799Onok9-_Q",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    calStart: "20241220T100000",
    calEnd: "20241220T140000",
    desc: "A multi-generational workshop focused on collaborative neural network training for household automation tasks. Families work together to train simple AI models that control smart home devices.",
  },
  {
    id: 10,
    title: "Virtual Athletics Cup",
    date: "28 NOV 2024",
    time: "14:00 \u2013 19:00 GT",
    cat: "SPORTS",
    loc: "CENTRAL_STADIUM_VOXEL",
    color: "error",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:red%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuC69FbLF1Y8gHu2SjJQ4EufSR_t6cmDH578ledGXns9dmDp2FXeLrfsaGGfocKE7U4B_Z8_s3U63RCRbKB_gS1UOtw18CMrLDDGclebn8aZriILcj0FrsA5FfasC0PHLGh1YMhCiu_VyfvOrejOXyC7HbulVBz5a9Fo1ijdoPFZCl2vRwHpzpEuZ6DJK0mn470-3yK-BRRo19bH_0Z0e6-7iogeOI9OK6wUoWq48Gt3ifqlev0cz6jPiIYkwwtB0RyZuut56yVtv_E",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4SgV0TWYFqOfEtkPvmAXNOOrJh8tMpa4y2F9DDvmIitMOmA1gnFst26Lw6iM7FHpv7UUXG_l7QHikKjmotc7f9qFlBmikTaUnihPdFU4_F6pusfNtyaiMVihYs-3pfjLAVgLDPG1h2UdmE8AwJbXClQ3-EqQ2BPJ6xp81DmscYgZQDSD7dx-Bmu07hpZgoJ-VxXpgZnrgHxv2hEtt_Uuv1MMlV2Nk0O8ZuqLtV82dDAi-8chRy1Z6gzRBvbPrMfKqIk1wxLOct3E",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    calStart: "20241128T140000",
    calEnd: "20241128T190000",
    desc: "Competitive biathlon involving physical endurance and real-time strategic hacking of opponent navigation sensors. A fusion of traditional athletics with cybersecurity challenges in a virtual arena.",
  },
  {
    id: 11,
    title: "Linguistic AI Summit",
    date: "15 JAN 2025",
    time: "09:00 \u2013 17:00 GT",
    cat: "CULTURE",
    loc: "D-CORE_LEVEL_04",
    color: "primary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:cyan%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuDA-QyKR_il6cVKzyTuIjLYQenIuAQHzjKbyLKxvdL4ziMxFy3qOXylnfxX-25k0fT-mu_gkhSs1SoKPUJqC1jS9yHnD7-M56K9KncUX8lecL7PMl-bmSFUpERXdkOT9dso3HFwFVglPYDE7YLcAoV07-lg2zGAIJd3MKGbBcS9shBt9EwX1Ef3abVOLAKa4g7DXK4mdIxnOfTqwKWax7n0QUGKdEPZjiYBZzTw0pNlzJK02m-rcr9nwH8sMSPBWykNNVrmD1MEvC8",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuC-Jq-q50-2IjqP77OO6a8ntd50DtmdVT7Ew_DuaqP6adqi8gBho_isp7r4G_BOn3n4bz-LMBTNzm0AfbNzz2RWLr1KAfD8vNRNOaOmx_euX5MA7XvXOOhuhtfl1BZ8mkWi27ljXd0ik9SDrLx0IXx62PLbnyiH_pkCWOwNWAAxZB3F_lU_BQovRRZEIWIKyyiBRX45Jmft52zVyTySACFXGFI9tf0qxyE5Cq2O4YzomA9CNR8ba_ZUE0E6Tqp_YrWZVrVfzHAf3I4",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH6SEkpWLRlRvkh06pI4eh_6WJS47OWTK7viEAvcvrmLazT6VXV89O8gbKyGiiMPZdslxxWqp8xU9ChndcX80xAOOvO4OZZ_x3_0DWKEKvgauPF-713pz6YxSEykSXTllKvf8KLBHZMrbbdxGzllVm1446aZgwSagBlNs3eJE7RdPPQZx6mjUgVUk_zv7bY30dwFNszK_xIoqyqk5l9vkmlLJjknj4w8EkuogwAGTOEETybqCSmo6mtOxjXk4cVWz7upUUIJd7RR0",
    calStart: "20250115T090000",
    calEnd: "20250115T170000",
    desc: "A conference on preserving dialectical nuances of Arabic through machine learning and neural phonetic mapping. Bringing together linguists and AI researchers to document and digitize endangered dialects.",
  },
  {
    id: 12,
    title: "Neuro-Audio Rave",
    date: "10 FEB 2025",
    time: "21:00 \u2013 02:00 GT",
    cat: "MUSIC",
    loc: "SUB_LEVEL_9_CLUB",
    color: "secondary",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:magenta%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuApzsI2tsv1p9fD-nVkBG1n-EPT2rFfqzPgdm9qugD2aoPjmCg1AoJkKbSZQHNAobORKzuD88EeyETdhg_mIiNps-JYraRIU6eq1WXJIbUOyIK5Z_XPKYiBVTGYo-DKzk57j8QB_rcUBBZCa2er3k11fwmRqF-eoJeenqHXOPfTxoykmn-kNDR3jUsYU8a5WeE-Fzd9uck9-p-NeAEsphHnh-S8lY6YPTUqmsLVtXkF4cJnTgHLvawK2BteODMTPrrbpcmZUfIEbR0",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuCAFjBqUlCzweqLkyE_BUehYe3cgfSKFtkDLRkXlw54Kfu6owaIc97EzbUnWsSYMqC7T9sU0lITvLLHcYSY7RW2YtU_2sHpHGPWkZz4_qs4faB1gggDxQxn68cHNkwT5i8kX7aQHj0gSnjJaPSPp3aJW9o7i7kGJOOOW4fLIQvDnkFKMbfs8lZChAwOPLERqhAxH3yvKBZifqHrVnYDFcu_mpsJYOUqgluCcQo1PhB2MMOMSwbyaSUwPzjOND4wj7liRkhVHZ0sfCw",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    calStart: "20250210T210000",
    calEnd: "20250211T020000",
    desc: "Direct-to-cortex audio streaming event. Participants experience bio-feedback synced rhythmic lighting and spatialized sound. A cutting-edge exploration of neural music interfaces.",
  },
  {
    id: 13,
    title: "Holo-Park Picnic",
    date: "01 MAR 2025",
    time: "11:00 \u2013 16:00 GT",
    cat: "FAMILY",
    loc: "VIRTUAL_GREEN_ZONE",
    color: "tertiary-fixed",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:lime%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuAhjfnhxASyQ9CL1B3ctjYKexuLilKn9OhqmaYVJejhuq72UVfSVZxxYMWcIn6Ln91plDF9lg91eFmL6qgYLYdJO09-AugsYIRnUMZ8h1umVMdqv_D8m6vb74FIN7PFVXiGzTlaSqXAGUXl1U6Xyj0XbVla8E6SqpLRhNh_U7HRF-ayNXMue2q7HpbSzJCQgr98lqfBHzcVA7rK89tRpNfFtHkMWzu0ctdHZnxq7TOiqdTxKCO_ibHf_HhbDzjuAwNX799Onok9-_Q",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuAP6v49yYmoFngJNzFrL_3-sraGu4QP3lvHX1ZQ46BqiQOzM86mY35RzisOfr87mvFY3-u2_LHREBLm_jMTGd61JRZK_vSOhCYACsQnkj5xQ3Bg1ed12nnei26PtOkbRha_aER3obUlp_GGz1fkhfdsP4Yn9O8ePmHMhCI7m7S6k1OzQYCE2kFD_B_ovP1KWtOpiUNOU9sN0XLZs7kVrWpo4F-Scc8cmC-VUOUrK2Fpw_iQOwvCOfiOKFadeZGghbLOGoNHJYbgtJg",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuBBDbb333XbJBvzuSHapGF1t4Ei3D9a8t303Hyj2Kwfr0QgiLMDo9pby106peCIifwElh311E34SUS0DrDRyVgsGt1vtgcpHDtBZH4tHttjCQguliPD95qsDY4dLiKMmCPIrJ3D_1E_fKTybdnJ5DS41H8qEYghhn2hYcrW0U4sNIEsDTInG3WBs_1jWcy3VKdd7HweTL3tGMylsQPn6qTj19N6T3kO9fKtPOPARXR-CPxvD-Umd9q1tnDz2KPkb7CTmRFLMYql8SY",
    calStart: "20250301T110000",
    calEnd: "20250301T160000",
    desc: "A leisure event in the SVU simulation park featuring interactive holographic flora and fauna. Educational engagement for all age groups in a fully immersive augmented reality environment.",
  },
  {
    id: 14,
    title: "Drone Racing League",
    date: "12 APR 2025",
    time: "15:00 \u2013 20:00 GT",
    cat: "SPORTS",
    loc: "SVU_NORTH_HANGAR",
    color: "error",
    map: "https://maps.googleapis.com/maps/api/staticmap?center=Damascus,Syria&zoom=12&size=800x250&maptype=roadmap&markers=color:red%7CDamascus,Syria",
    img1: "https://lh3.googleusercontent.com/aida-public/AB6AXuA4SgV0TWYFqOfEtkPvmAXNOOrJh8tMpa4y2F9DDvmIitMOmA1gnFst26Lw6iM7FHpv7UUXG_l7QHikKjmotc7f9qFlBmikTaUnihPdFU4_F6pusfNtyaiMVihYs-3pfjLAVgLDPG1h2UdmE8AwJbXClQ3-EqQ2BPJ6xp81DmscYgZQDSD7dx-Bmu07hpZgoJ-VxXpgZnrgHxv2hEtt_Uuv1MMlV2Nk0O8ZuqLtV82dDAi-8chRy1Z6gzRBvbPrMfKqIk1wxLOct3E",
    img2: "https://lh3.googleusercontent.com/aida-public/AB6AXuC69FbLF1Y8gHu2SjJQ4EufSR_t6cmDH578ledGXns9dmDp2FXeLrfsaGGfocKE7U4B_Z8_s3U63RCRbKB_gS1UOtw18CMrLDDGclebn8aZriILcj0FrsA5FfasC0PHLGh1YMhCiu_VyfvOrejOXyC7HbulVBz5a9Fo1ijdoPFZCl2vRwHpzpEuZ6DJK0mn470-3yK-BRRo19bH_0Z0e6-7iogeOI9OK6wUoWq48Gt3ifqlev0cz6jPiIYkwwtB0RyZuut56yVtv_E",
    img3: "https://lh3.googleusercontent.com/aida-public/AB6AXuAlaz-XByb_A240U5Q1SqaSo8BDkv30AOlwDRdbJAaLoPkoBx8iQ0G1L8Z5iVZRDALPYI6TRA12fxoU4P-LBHeMHZ2qnK9i8TM1V4dvs3qQW4y4ohnRcm-SdzJtB3Jl4U_Z0_OkZWwPajwG3wnzZPI7KF50C7p3OipaeHbKsv6Ga7OnLYFnRCSR3SPDPK54WDM_P63_Atuj_1GHVS4w2BtOCj1wxG4e3Bq6H66BNQZpRcp2WijiiNGRwWl9MjfZNzJC26M-Qz5LucM",
    calStart: "20250412T150000",
    calEnd: "20250412T200000",
    desc: "High-speed UAV navigation through complex urban obstacle courses. Mandatory pilot neuro-calibration required. The ultimate test of reflexes, strategy, and drone handling skills.",
  },
];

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

/* ===== GET EVENT ID FROM URL ===== */
function getEventId() {
  var m = window.location.search.match(/id=(\d+)/);
  return m ? parseInt(m[1]) : null;
}

/* ===== RENDER RELATED EVENTS ===== */
function renderRelated(currentId, cat) {
  var related = events
    .filter(function (x) {
      return x.id !== currentId && x.cat === cat;
    })
    .slice(0, 3);
  if (related.length < 3) {
    events
      .filter(function (x) {
        return x.id !== currentId && x.cat !== cat;
      })
      .slice(0, 3 - related.length)
      .forEach(function (x) {
        related.push(x);
      });
  }
  var html =
    '<section class="space-y-8"><div class="d-flex align-items-center gap-4"><h2 class="font-headline-lg text-headline-lg text-primary-fixed text-uppercase tracking-tighter mb-0">Related Events</h2><div class="flex-grow-1" style="height:1px;background:#3a4a49"></div></div><div class="row row-cols-1 row-cols-md-3 g-4">';
  related.forEach(function (r) {
    var rc = r.color || "primary-fixed";
    html +=
      '<div class="col"><div class="card glass-panel h-100 border-0 border-bottom border-4 border-' +
      rc +
      ' rounded-0"><div class="position-relative overflow-hidden" style="height:8rem"><img class="w-100 h-100 object-cover" src="' +
      r.img1 +
      '" alt="" /><div class="position-absolute top-0 end-0 m-2 bg-background/80 backdrop-blur-md px-2 py-1 font-academic-metadata text-' +
      rc +
      '" style="font-size:9px">' +
      r.cat +
      '</div></div><div class="card-body p-3 d-flex flex-column gap-1"><h4 class="card-title font-label-mono text-label-mono text-on-surface mb-0" style="font-size:12px;line-height:1.3">' +
      r.title +
      '</h4><div class="font-academic-metadata text-outline" style="font-size:10px">' +
      r.date +
      '</div><a href="event.html?id=' +
      r.id +
      '" class="btn w-100 border border-' +
      rc +
      "/30 text-" +
      rc +
      " font-label-mono hover:bg-" +
      rc +
      " hover:text-on-" +
      rc +
      ' transition-all rounded-0 mt-1" style="font-size:11px">VIEW</a></div></div></div>';
  });
  html += "</div></section>";
  return html;
}

/* ===== RENDER SINGLE EVENT DETAILS ===== */
function renderEvent(id) {
  var e = events.find(function (x) {
    return x.id === id;
  });
  if (!e) {
    document.getElementById("eventContent").innerHTML =
      '<div class="text-center pt-5"><h2 class="font-headline-lg text-headline-lg text-primary-fixed">EVENT NOT FOUND</h2><p class="font-body-md text-body-md text-on-surface-variant mt-3">The requested event does not exist.</p><a href="events.html" class="btn bg-primary-fixed text-on-primary-fixed font-label-mono mt-4 rounded-0 border-0">BACK TO EVENTS</a></div>';
    return;
  }

  var c = e.color || "primary-fixed";
  document.title = "SVU | " + e.title;
  var mc = document.getElementById("eventContent");
  mc.innerHTML =
    '<div class="space-y-8"><section><a href="events.html" class="font-academic-metadata text-' +
    c +
    ' text-decoration-none hover:underline d-inline-flex align-items-center gap-1 mb-4" style="font-size:12px"><span class="material-symbols-outlined" style="font-size:14px">arrow_back</span> BACK TO ALL EVENTS</a><div class="row g-4"><div class="col-12 col-lg-8"><span class="d-inline-block px-3 py-1 bg-' +
    c +
    " text-on-" +
    c +
    ' font-label-mono text-uppercase tracking-widest mb-3" style="font-size:12px">' +
    e.cat +
    '</span><h1 class="font-headline-xl text-headline-xl text-on-surface text-uppercase mb-3" style="line-height:1.1">' +
    e.title +
    '</h1><div class="d-flex flex-wrap gap-4 mb-4"><div><div class="font-academic-metadata text-' +
    c +
    '" style="font-size:10px">DATE</div><div class="font-label-mono text-label-mono text-on-surface" style="font-size:13px">' +
    e.date +
    '</div></div><div><div class="font-academic-metadata text-' +
    c +
    '" style="font-size:10px">TIME</div><div class="font-label-mono text-label-mono text-on-surface" style="font-size:13px">' +
    e.time +
    '</div></div><div><div class="font-academic-metadata text-' +
    c +
    '" style="font-size:10px">LOCATION</div><div class="font-label-mono text-label-mono text-on-surface" style="font-size:13px">' +
    e.loc +
    '</div></div></div><img class="w-100 rounded-1 mb-4" style="height:220px;object-fit:cover" src="' +
    e.map +
    '" alt="Map" onerror="this.style.display=\'none\'" /><div class="row g-2 mb-4"><div class="col-4"><img class="w-100 object-cover rounded-1" style="height:110px" src="' +
    e.img1 +
    '" alt="" /></div><div class="col-4"><img class="w-100 object-cover rounded-1" style="height:110px" src="' +
    e.img2 +
    '" alt="" /></div><div class="col-4"><img class="w-100 object-cover rounded-1" style="height:110px" src="' +
    e.img3 +
    '" alt="" /></div></div><p class="font-body-lg text-body-lg text-on-surface-variant mb-0">' +
    e.desc +
    '</p></div><div class="col-12 col-lg-4"><div class="glass-panel p-4 d-flex flex-column gap-3 sticky-top" style="top:6rem"><h4 class="font-label-mono text-label-mono text-on-surface mb-0">Actions</h4><button onclick="addToCalendar(\'' +
    e.title +
    "','" +
    e.calStart +
    "','" +
    e.calEnd +
    '\')" class="btn bg-' +
    c +
    " text-on-" +
    c +
    ' font-label-mono transition-all rounded-0 w-100 border-0 d-flex align-items-center justify-content-center gap-2" style="font-size:12px"><span class="material-symbols-outlined" style="font-size:16px">calendar_month</span> ADD TO CALENDAR</button><button onclick="shareEvent(\'' +
    e.title +
    '\')" class="btn border border-' +
    c +
    "/30 text-" +
    c +
    " font-label-mono hover:bg-" +
    c +
    " hover:text-on-" +
    c +
    ' transition-all rounded-0 w-100 d-flex align-items-center justify-content-center gap-2" style="font-size:12px"><span class="material-symbols-outlined" style="font-size:16px">share</span> SHARE</button></div></div></div></section>' +
    renderRelated(id, e.cat) +
    "</div>";
}

var eid = getEventId();
if (eid) {
  renderEvent(eid);
} else {
  renderEvent(1);
}

var _stEl = document.createElement("style");
_stEl.textContent = "@keyframes pulse{0%,100%{opacity:1}50%{opacity:.3}}";
document.head.appendChild(_stEl);

/* ===== ADD TO GOOGLE CALENDAR ===== */
function addToCalendar(t, s, e) {
  var url =
    "https://www.google.com/calendar/render?action=TEMPLATE&text=" +
    encodeURIComponent(t) +
    "&dates=" +
    s +
    "/" +
    e +
    "&details=" +
    encodeURIComponent(t) +
    "&location=" +
    encodeURIComponent("Syrian Virtual University, Damascus");
  window.open(url, "_blank");
}
/* ===== SHARE EVENT ===== */
function shareEvent(t) {
  if (navigator.share) {
    navigator.share({
      title: t,
      text: "Check out this event at SVU: " + t,
      url: window.location.href,
    });
  } else {
    navigator.clipboard.writeText(window.location.href).then(function () {
      Swal.fire({
        icon: "success",
        title: "LINK COPIED",
        html: "Event link copied to clipboard.",
        confirmButtonText: "OK",
        customClass: {
          popup: "swal-theme-svu",
          confirmButton: "swal2-confirm",
        },
        background: "transparent",
        backdrop: "rgba(0,0,0,0.6)",
      });
    });
  }
}
