// Fecha mínima en inputs de fecha
  document.querySelectorAll('input[type=date]').forEach(el => {
    el.min = new Date().toISOString().split('T')[0];
  });

  // Nav scroll
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').style.borderBottomColor =
      window.scrollY > 40 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.08)';
  });

  // Hamburger mobile
  document.getElementById('ham').addEventListener('click', function() {
    const links = document.querySelector('.nav-links');
    const isOpen = links.style.display === 'flex';
    if (isOpen) {
      links.style.cssText = '';
    } else {
      links.style.display = 'flex';
      links.style.flexDirection = 'column';
      links.style.position = 'fixed';
      links.style.inset = '68px 0 0 0';
      links.style.background = 'rgba(10,10,10,0.98)';
      links.style.alignItems = 'center';
      links.style.justifyContent = 'center';
      links.style.gap = '28px';
      links.style.zIndex = '199';
      links.style.backdropFilter = 'blur(12px)';
    }
  });

  // Cerrar menú al hacer clic en un link
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => {
      const links = document.querySelector('.nav-links');
      if (window.innerWidth <= 900) links.style.cssText = '';
    });
  });

  // ── Carrusel de reseñas ──
  (function() {
    const carousel = document.getElementById('rvCarousel');
    const cards    = carousel ? carousel.querySelectorAll('.rv-card') : [];
    const dotsWrap = document.getElementById('rvDots');
    if (!carousel || !cards.length) return;

    // Cuántas cards se ven según ancho
    function visibleCount() {
      return window.innerWidth <= 900 ? 1 : 3;
    }

    let current = 0;
    const total = cards.length;

    // Crear dots
    function buildDots() {
      dotsWrap.innerHTML = '';
      const pages = Math.ceil(total / visibleCount());
      for (let i = 0; i < pages; i++) {
        const d = document.createElement('div');
        d.className = 'rv-dot' + (i === 0 ? ' active' : '');
        d.addEventListener('click', () => goTo(i * visibleCount()));
        dotsWrap.appendChild(d);
      }
    }

    function updateDots() {
      const dots = dotsWrap.querySelectorAll('.rv-dot');
      const page = Math.floor(current / visibleCount());
      dots.forEach((d, i) => d.classList.toggle('active', i === page));
    }

    function goTo(idx) {
      const max = total - visibleCount();
      current = Math.max(0, Math.min(idx, max));
      const cardW = cards[0].offsetWidth + 20;
      carousel.style.transform = `translateX(-${current * cardW}px)`;
      updateDots();
    }

    document.getElementById('rvPrev').addEventListener('click', () => goTo(current - visibleCount()));
    document.getElementById('rvNext').addEventListener('click', () => goTo(current + visibleCount()));

    // Touch/swipe
    let startX = 0;
    carousel.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    carousel.addEventListener('touchend', e => {
      const diff = startX - e.changedTouches[0].clientX;
      if (Math.abs(diff) > 50) goTo(diff > 0 ? current + 1 : current - 1);
    });

    buildDots();
    window.addEventListener('resize', () => { buildDots(); goTo(0); });
  })();

  // ── FAB: ocultar cuando se ve la sección reservar ──
  const fab = document.getElementById('fabReserve');
  if (fab) {
    const reservaSection = document.getElementById('reservar');
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        fab.classList.toggle('hidden-fab', e.isIntersecting);
      });
    }, { threshold: 0.2 });
    if (reservaSection) io.observe(reservaSection);
  }

  // Filtros de galería
  document.querySelectorAll('.gal-filter').forEach(btn => {
    btn.addEventListener('click', function() {
      // Activar botón
      document.querySelectorAll('.gal-filter').forEach(b => b.classList.remove('active'));
      this.classList.add('active');

      const filter = this.dataset.filter;
      document.querySelectorAll('.gal-item').forEach(item => {
        if (filter === 'all' || item.dataset.cat === filter) {
          item.classList.remove('hidden');
        } else {
          item.classList.add('hidden');
        }
      });
    });
  });