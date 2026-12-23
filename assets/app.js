'use strict';

document.addEventListener('DOMContentLoaded', () => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  let spendChart = null;
  let branchChart = null;

  function isDark() {
    return root.getAttribute('data-theme') === 'dark';
  }

  function setThemeIcon() {
    if (!themeBtn) return;
    themeBtn.textContent = isDark() ? '\u2600' : '\u263E';
    themeBtn.setAttribute('aria-label', isDark() ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.setAttribute('title', isDark() ? 'Light mode' : 'Dark mode');
  }

  function updateChartColors() {
    const dark = isDark();
    const tickColor = dark ? '#CBD5E1' : '#334155';
    const gridColor = dark ? '#1E3A5F' : '#E2E8F0';
    const primaryBar = dark ? '#E2E8F0' : '#0B1F3A';
    const secondaryBar = dark ? '#60A5FA' : '#1E5B94';

    if (spendChart) {
      spendChart.data.datasets[0].backgroundColor = primaryBar;
      spendChart.data.datasets[1].backgroundColor = secondaryBar;
      spendChart.options.plugins.legend.labels.color = tickColor;
      spendChart.options.scales.x.ticks.color = tickColor;
      spendChart.options.scales.y.ticks.color = tickColor;
      spendChart.options.scales.y.title.color = tickColor;
      spendChart.options.scales.y.grid.color = gridColor;
      spendChart.options.scales.y1.ticks.color = tickColor;
      spendChart.options.scales.y1.title.color = tickColor;
      spendChart.update();
    }

    if (branchChart) {
      branchChart.data.datasets[0].backgroundColor = dark ? '#475569' : '#94A3B8';
      branchChart.data.datasets[1].backgroundColor = dark ? '#60A5FA' : '#0B1F3A';
      branchChart.options.plugins.legend.labels.color = tickColor;
      branchChart.options.scales.x.ticks.color = tickColor;
      branchChart.options.scales.y.ticks.color = tickColor;
      branchChart.options.scales.y.title.color = tickColor;
      branchChart.options.scales.y.grid.color = gridColor;
      branchChart.update();
    }
  }

  // Restore saved theme safely
  try {
    const saved = localStorage.getItem('aa_portfolio_theme');
    if (saved === 'dark') {
      root.setAttribute('data-theme', 'dark');
    }
  } catch (_err) {
    // Ignore storage restrictions
  }
  setThemeIcon();

  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      if (isDark()) {
        root.removeAttribute('data-theme');
        try { localStorage.setItem('aa_portfolio_theme', 'light'); } catch (_err) {}
      } else {
        root.setAttribute('data-theme', 'dark');
        try { localStorage.setItem('aa_portfolio_theme', 'dark'); } catch (_err) {}
      }
      setThemeIcon();
      updateChartColors();
    });
  }

  // Typing effect (roles)
  const typedEl = document.getElementById('typedRole');
  const roles = [
    'Media Buyer (Meta Ads)',
    'Digital Marketing Manager',
    'Performance & Growth Marketer',
    'E-Commerce Store Builder'
  ];
  let roleIndex = 0;
  let charIndex = 0;
  let deleting = false;

  function tickTyping() {
    if (!typedEl) return;
    const current = roles[roleIndex];
    if (!deleting) {
      charIndex += 1;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === current.length) {
        deleting = true;
        setTimeout(tickTyping, 1750);
        return;
      }
      setTimeout(tickTyping, 68);
    } else {
      charIndex -= 1;
      typedEl.textContent = current.slice(0, charIndex);
      if (charIndex === 0) {
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        setTimeout(tickTyping, 320);
        return;
      }
      setTimeout(tickTyping, 36);
    }
  }
  tickTyping();

  // Mobile menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', () => {
      const hidden = mobileMenu.classList.toggle('hidden');
      menuBtn.setAttribute('aria-expanded', String(!hidden));
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll-spy active navigation highlight
  const navLinks = Array.from(document.querySelectorAll('.nav-links .nav-link'));
  const sectionIds = navLinks
    .map((a) => a.getAttribute('href'))
    .filter((href) => href && href.startsWith('#'))
    .map((href) => href.slice(1));

  function updateActiveNav() {
    let activeId = sectionIds[0];
    const scrollPos = window.scrollY + 140;
    sectionIds.forEach((id) => {
      const sec = document.getElementById(id);
      if (sec && sec.offsetTop <= scrollPos) {
        activeId = id;
      }
    });
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === '#' + activeId;
      link.classList.toggle('active', isMatch);
    });
  }
  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();

  // Portfolio filter tabs
  const filterBtns = document.querySelectorAll('.filter-btn');
  const caseCards = document.querySelectorAll('.case-card');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        b.classList.remove('tab-active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('tab-active');
      btn.setAttribute('aria-selected', 'true');
      caseCards.forEach((card) => {
        if (filter === 'all' || card.dataset.client === filter) {
          card.classList.remove('hidden');
        } else {
          card.classList.add('hidden');
        }
      });
    });
  });

  // Lightbox image preview
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function closeLightbox() {
    if (!lightbox || !lightboxImg) return;
    lightbox.classList.add('hidden');
    lightboxImg.removeAttribute('src');
    lightboxImg.setAttribute('alt', '');
  }

  document.querySelectorAll('.img-zoom').forEach((img) => {
    img.addEventListener('click', () => {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lightboxImg.setAttribute('src', img.getAttribute('src') || '');
      lightboxImg.setAttribute('alt', img.getAttribute('alt') || '');
      lightboxCaption.textContent = img.dataset.caption || img.getAttribute('alt') || '';
      lightbox.classList.remove('hidden');
    });
  });

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox && !lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  });

  // Copy helpers with toast notification
  const toast = document.getElementById('toast');
  let toastTimer = null;

  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.add('hidden'), 2400);
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.className = 'hidden';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(label + ' copied: ' + text);
    } catch (_err) {
      showToast(label + ': ' + text);
    }
    document.body.removeChild(ta);
  }

  function copyText(text, label) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(
        () => showToast(label + ' copied: ' + text),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const copyPhoneBtn = document.getElementById('copyPhoneBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', () => copyText('apdelrhmanali@gmail.com', 'Email'));
  }
  if (copyPhoneBtn) {
    copyPhoneBtn.addEventListener('click', () => copyText('+20 106 573 9610', 'Phone'));
  }

  // Charts (Chart.js 4.4.1 — Navy & White / Steel Blue)
  if (typeof Chart !== 'undefined') {
    const dark = isDark();
    const tickColor = dark ? '#CBD5E1' : '#334155';
    const gridColor = dark ? '#1E3A5F' : '#E2E8F0';

    const spendEl = document.getElementById('spendConvChart');
    if (spendEl) {
      spendChart = new Chart(spendEl.getContext('2d'), {
        type: 'bar',
        data: {
          labels: ['Al-Fath Hypermarket', 'El Maadawy Group', 'Guzellik Clinic'],
          datasets: [
            {
              label: 'Ad Spend (EGP)',
              data: [51423, 28377, 76305],
              backgroundColor: dark ? '#E2E8F0' : '#0B1F3A',
              borderRadius: 6,
              yAxisID: 'y'
            },
            {
              label: 'Messaging Conversations',
              data: [1162, 1387, 2016],
              backgroundColor: dark ? '#60A5FA' : '#1E5B94',
              borderRadius: 6,
              yAxisID: 'y1'
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 12, color: tickColor, font: { family: 'Inter', size: 12 } } }
          },
          scales: {
            y: {
              type: 'linear',
              position: 'left',
              ticks: { color: tickColor },
              title: { display: true, text: 'Spend (EGP)', color: tickColor, font: { size: 11 } },
              grid: { color: gridColor }
            },
            y1: {
              type: 'linear',
              position: 'right',
              ticks: { color: tickColor },
              title: { display: true, text: 'Conversations', color: tickColor, font: { size: 11 } },
              grid: { drawOnChartArea: false }
            },
            x: {
              ticks: { color: tickColor },
              grid: { display: false }
            }
          }
        }
      });
    }

    const branchEl = document.getElementById('branchChart');
    if (branchEl) {
      branchChart = new Chart(branchEl.getContext('2d'), {
        type: 'bar',
        data: {
          labels: ['El Maadawy Group', 'Al-Fath Hypermarket*'],
          datasets: [
            {
              label: 'Start',
              data: [1, 1],
              backgroundColor: dark ? '#475569' : '#94A3B8',
              borderRadius: 6
            },
            {
              label: 'Current Active',
              data: [4, 2],
              backgroundColor: dark ? '#60A5FA' : '#0B1F3A',
              borderRadius: 6
            }
          ]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: {
            legend: { position: 'top', labels: { boxWidth: 12, color: tickColor, font: { family: 'Inter', size: 12 } } },
            tooltip: {
              callbacks: {
                afterBody: (items) => {
                  if (items.length && items[0].label.includes('Al-Fath')) {
                    return '* 3rd branch currently in preparation';
                  }
                  return '3 Faggala + Hurghada';
                }
              }
            }
          },
          scales: {
            y: {
              beginAtZero: true,
              max: 5,
              ticks: { stepSize: 1, color: tickColor },
              title: { display: true, text: 'Branches', color: tickColor, font: { size: 11 } },
              grid: { color: gridColor }
            },
            x: {
              ticks: { color: tickColor },
              grid: { display: false }
            }
          }
        }
      });
    }
  }
});
