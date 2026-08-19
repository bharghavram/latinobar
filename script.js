/* ============================================================
   script.js — LatinoBar Interactive Logic
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ============ RENDER FUNCTIONS ============ */

  // Render Menu Section
  function renderMenu() {
    const tabsEl = document.getElementById('menuTabs');
    const listEl = document.getElementById('menuList');
    if (!tabsEl || !listEl || typeof menuData === 'undefined') return;

    const categories = Object.keys(menuData);
    if (categories.length === 0) return;

    tabsEl.innerHTML = categories.map((cat, i) =>
      `<button class="menu-tab${i === 0 ? ' active' : ''}" data-cat="${cat}" role="tab" aria-selected="${i === 0}">${cat}</button>`
    ).join('');

    function paint(cat) {
      const items = (menuData[cat] || []).filter(item => item.name && item.name.trim() !== '');
      listEl.innerHTML = items.map(item => `
        <div class="menu-item">
          <span class="m-icon">${item.icon || '🍹'}</span>
          <div class="m-body">
            <div class="m-name">${item.name}</div>
            <div class="m-desc">${item.desc || ''}</div>
          </div>
          <span class="dotted"></span>
          <span class="m-price">${item.price || ''}</span>
        </div>
      `).join('');
    }

    paint(categories[0]);

    tabsEl.addEventListener('click', e => {
      const btn = e.target.closest('.menu-tab');
      if (!btn) return;
      tabsEl.querySelectorAll('.menu-tab').forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-selected', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-selected', 'true');
      paint(btn.dataset.cat);
    });
  }

  // Render Signature Drinks
  function renderDrinks() {
    const scroller = document.getElementById('drinksScroller');
    if (!scroller || typeof drinksData === 'undefined') return;

    scroller.innerHTML = drinksData.map(d => `
      <div class="drink-card">
        <div class="glow"></div>
        <h3>${d.name}</h3>
        <p>${d.desc || ''}</p>
        <span class="price">${d.price || ''}</span>
      </div>
    `).join('');
  }

  // Render Weekly Events
  function renderEvents() {
    const list = document.getElementById('eventsList');
    if (!list || typeof eventsData === 'undefined') return;

    list.innerHTML = eventsData.map(e => `
      <div class="event-card">
        <div class="event-day">${e.day}<small>${e.sub || ''}</small></div>
        <div class="event-body">
          <h3>${e.name}</h3>
          <p>${e.info || ''}</p>
        </div>
      </div>
    `).join('');
  }

  // Render Gallery Grid / Carousel (Single Image Center Showcase) & Lightbox Handler
  function renderGallery() {
    const grid = document.getElementById('galleryGrid');
    const dotsEl = document.getElementById('galleryDots');
    if (!grid || typeof galleryData === 'undefined') return;

    grid.innerHTML = galleryData.map((item, idx) => `
      <div class="gallery-card" data-idx="${idx}">
        <img src="${item.img}" alt="${item.title}" class="gallery-card-img" loading="lazy">
        <div class="gallery-card-overlay">
          <div class="gallery-card-title">${item.title}</div>
          <div class="gallery-card-desc">${item.desc || ''}</div>
        </div>
      </div>
    `).join('');

    if (dotsEl) {
      dotsEl.innerHTML = galleryData.map((_, i) =>
        `<span class="gallery-dot${i === 0 ? ' active' : ''}" data-dot="${i}"></span>`
      ).join('');

      dotsEl.addEventListener('click', e => {
        const dot = e.target.closest('.gallery-dot');
        if (!dot) return;
        const i = parseInt(dot.dataset.dot, 10);
        grid.scrollTo({ left: i * grid.offsetWidth, behavior: 'smooth' });
      });
    }

    function updateDots() {
      if (!dotsEl) return;
      const index = Math.round(grid.scrollLeft / grid.offsetWidth);
      dotsEl.querySelectorAll('.gallery-dot').forEach((d, i) => {
        d.classList.toggle('active', i === index);
      });
    }

    grid.addEventListener('scroll', updateDots, { passive: true });

    const prevBtn = document.getElementById('galleryPrev');
    const nextBtn = document.getElementById('galleryNext');

    function triggerRipple(btn) {
      btn.classList.remove('clicked');
      void btn.offsetWidth;
      btn.classList.add('clicked');
      setTimeout(() => btn.classList.remove('clicked'), 500);
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', () => {
        triggerRipple(prevBtn);
        const cardWidth = grid.offsetWidth;
        if (grid.scrollLeft <= 10) {
          grid.scrollTo({ left: (galleryData.length - 1) * cardWidth, behavior: 'smooth' });
        } else {
          grid.scrollBy({ left: -cardWidth, behavior: 'smooth' });
        }
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        triggerRipple(nextBtn);
        const cardWidth = grid.offsetWidth;
        const maxScroll = grid.scrollWidth - grid.clientWidth;
        if (grid.scrollLeft + 10 >= maxScroll) {
          grid.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          grid.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
      });
    }

    // Auto-scroll loop (pauses on hover)
    let autoScrollTimer = null;
    function startAutoScroll() {
      if (autoScrollTimer) return;
      autoScrollTimer = setInterval(() => {
        const cardWidth = grid.offsetWidth;
        const maxScroll = grid.scrollWidth - grid.clientWidth;
        if (grid.scrollLeft + 10 >= maxScroll) {
          grid.scrollTo({ left: 0, behavior: 'smooth' });
        } else {
          grid.scrollBy({ left: cardWidth, behavior: 'smooth' });
        }
      }, 4000);
    }

    function stopAutoScroll() {
      if (autoScrollTimer) {
        clearInterval(autoScrollTimer);
        autoScrollTimer = null;
      }
    }

    startAutoScroll();

    const wrapper = grid.closest('.gallery-carousel-wrapper');
    if (wrapper) {
      wrapper.addEventListener('mouseenter', stopAutoScroll);
      wrapper.addEventListener('mouseleave', startAutoScroll);
    }

    const lightbox = document.getElementById('lightbox');
    const lbImg = document.getElementById('lightboxImg');
    const lbTitle = document.getElementById('lightboxTitle');
    const lbText = document.getElementById('lightboxText');
    const lbClose = document.getElementById('lightboxClose');

    if (lightbox) {
      grid.addEventListener('click', e => {
        const card = e.target.closest('.gallery-card');
        if (!card) return;
        const idx = card.dataset.idx;
        const item = galleryData[idx];
        if (!item) return;

        if (lbImg) {
          lbImg.src = item.img;
          lbImg.alt = item.title;
        }
        if (lbTitle) lbTitle.textContent = item.title;
        if (lbText) lbText.textContent = item.desc || '';
        lightbox.classList.add('open');
      });

      if (lbClose) {
        lbClose.addEventListener('click', () => lightbox.classList.remove('open'));
      }
      lightbox.addEventListener('click', e => {
        if (e.target === lightbox) lightbox.classList.remove('open');
      });
    }
  }

  // Render Opening Hours Table
  function renderHours() {
    const hoursTable = document.getElementById('hoursTable');
    if (!hoursTable || typeof hoursData === 'undefined') return;

    hoursTable.innerHTML = hoursData.map(h => `
      <tr>
        <td>${h.day}</td>
        <td>${h.hours}</td>
      </tr>
    `).join('');
  }

  // Initialize Renders
  renderMenu();
  renderDrinks();
  renderEvents();
  renderGallery();
  renderHours();

  /* ============ NAVBAR SCROLL & MOBILE MENU ============ */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });
  }

  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobileMenu');
  if (burger && mobileMenu) {
    burger.addEventListener('click', () => {
      const open = mobileMenu.classList.toggle('open');
      burger.classList.toggle('open', open);
      burger.setAttribute('aria-expanded', open);
      document.body.style.overflow = open ? 'hidden' : '';
    });

    document.querySelectorAll('#mobileMenu a').forEach(a => {
      a.addEventListener('click', () => {
        mobileMenu.classList.remove('open');
        burger.classList.remove('open');
        burger.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ============ ACTIVE SECTION HIGHLIGHT ============ */
  const navAnchors = document.querySelectorAll('[data-nav]');
  const sections = document.querySelectorAll('section[id]');
  if (sections.length > 0 && navAnchors.length > 0) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navAnchors.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-45% 0px -45% 0px' });

    sections.forEach(s => navObserver.observe(s));
  }

  /* ============ REVEAL ON SCROLL ============ */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

  /* ============ RESERVATION FORM ============ */
  const resForm = document.getElementById('resForm');
  const resConfirm = document.getElementById('resConfirm');
  const resConfirmText = document.getElementById('resConfirmText');
  const resAgain = document.getElementById('resAgain');

  if (resForm && resConfirm) {
    function validateField(field) {
      const input = field.querySelector('input, select');
      if (!input) return true;
      let valid = input.checkValidity() && input.value.trim() !== '';
      field.classList.toggle('error', !valid);
      return valid;
    }

    resForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const requiredFields = resForm.querySelectorAll('.field[data-field]');
      let allValid = true;
      requiredFields.forEach(f => {
        if (!validateField(f)) allValid = false;
      });

      if (!allValid) {
        resForm.querySelector('.field.error input, .field.error select')?.focus();
        return;
      }

      const name = resForm.name ? resForm.name.value.trim() : '';
      const guests = resForm.guests ? resForm.guests.value : '';
      const date = resForm.date ? resForm.date.value : '';
      const time = resForm.time ? resForm.time.value : '';

      if (resConfirmText) {
        resConfirmText.textContent = `Thank you, ${name} — your request for ${guests} guest(s) on ${date} at ${time} has been noted. This is a preview experience; a member of our team will reach out once online booking goes live.`;
      }
      resForm.style.display = 'none';
      resConfirm.classList.add('show');
    });

    if (resAgain) {
      resAgain.addEventListener('click', (e) => {
        e.preventDefault();
        resForm.reset();
        resForm.style.display = 'grid';
        resConfirm.classList.remove('show');
        resForm.querySelectorAll('.field').forEach(f => f.classList.remove('error'));
      });
    }
  }
});
