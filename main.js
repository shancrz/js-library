document.addEventListener('DOMContentLoaded', () => {

// AOS
  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });

// Glide.js
  const glideEl = document.getElementById('destinationsGlide');

  if (glideEl) {
    const glide = new Glide('#destinationsGlide', {
      type: 'carousel',
      startAt: 0,
      perView: 3,
      gap: 24,
      autoplay: 3500,
      hoverpause: true,
      animationDuration: 600,
      breakpoints: {
        1200: { perView: 2.5 },
        900:  { perView: 2 },
        600:  { perView: 1.2 },
        480:  { perView: 1 },
      },
    });

    // Arrows gallery (Glide.js)
    const customArrows = document.querySelectorAll('.glide__arrow-custom');
    customArrows.forEach(btn => {
      btn.addEventListener('click', () => {
        const dir = btn.getAttribute('data-glide-dir');
        if (dir === '<') glide.go('<');
        if (dir === '>') glide.go('>');
      });
    });

    glide.mount();
  }

  // Chart.js
  const ACCENT_BLUE   = '#9eb3d6';
  const ACCENT_ORANGE  = '#e27247';
  const ACCENT_BEIGE   = '#EDDCBC';
  const ACCENT_BROWN   = '#412B2E';
  const MUTED         = '#8899aa';
  const GRID_COLOR    = 'rgba(0,0,0,0.06)';

  Chart.defaults.font.family   = "'Outfit', sans-serif";
  Chart.defaults.font.size     = 12;
  Chart.defaults.color         = MUTED;

  // Monthly Bookings Bar Chart
  const bookingsCtx = document.getElementById('bookingsChart');
  if (bookingsCtx) {
    new Chart(bookingsCtx, {
      type: 'bar',
      data: {
        labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
        datasets: [{
          label: 'Bookings',
          data: [1200, 1400, 1900, 2100, 2800, 3400, 4100, 3900, 2700, 2200, 1700, 2600],
          backgroundColor: (ctx) => {
            const gradient = ctx.chart.ctx.createLinearGradient(0, 0, 0, 260);
            gradient.addColorStop(0, ACCENT_BLUE);
            gradient.addColorStop(1, 'rgba(37,99,235,0.2)');
            return gradient;
          },
          borderRadius: 8,
          borderSkipped: false,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        plugins: { legend: { display: false } },
        scales: {
          x: { grid: { color: GRID_COLOR } },
          y: {
            grid: { color: GRID_COLOR },
            ticks: { callback: v => v >= 1000 ? `${v/1000}k` : v },
          },
        },
      },
    });
  }

  // Regional Chart
  const regionsCtx = document.getElementById('regionsChart');
  if (regionsCtx) {
    new Chart(regionsCtx, {
      type: 'doughnut',
      data: {
        labels: ['Asia Pacific','Europe','Americas','Middle East','Africa'],
        datasets: [{
          data: [38, 27, 19, 10, 6],
          backgroundColor: [ACCENT_BLUE, ACCENT_BEIGE, ACCENT_ORANGE, ACCENT_BROWN, '#CEB45B'],
          borderWidth: 0,
          hoverOffset: 8,
        }],
      },
      options: {
        responsive: true,
        maintainAspectRatio: true,
        cutout: '68%',
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              padding: 14,
              usePointStyle: true,
              pointStyleWidth: 8,
            },
          },
        },
      },
    });
  }

  // Lightbox - Gallery Viewer
  if (typeof lightbox !== 'undefined') {
    lightbox.option({
      resizeDuration: 250,
      wrapAround: true,
      albumLabel: 'Image %1 of %2',
      fadeDuration: 300,
      imageFadeDuration: 300,
      positionFromTop: 60,
    });
  }

  // Navbar Scroll Effect
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });


// Search tab
  const tabs = document.querySelectorAll('.search-tab');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
    });
  });


// Burger menu
  const hamburger = document.getElementById('hamburger');
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
    });
  }


// Smooth active nav link highlight
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav__links a');

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.style.color = '';
          if (link.getAttribute('href') === `#${id}`) {
            link.style.color = '#e27247';
          }
        });
      }
    });
  }, { threshold: 0.45 });

  sections.forEach(s => observer.observe(s));

});
