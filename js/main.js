// Clarity Dental & Implant — Shared Site Engine

document.addEventListener('DOMContentLoaded', () => {

  /* 1. Subtle Sticky Navbar on Scroll */
  const nav = document.querySelector('.nav');
  if (nav) {
    const onScroll = () => {
      if (window.scrollY > 20) nav.classList.add('is-solid');
      else nav.classList.remove('is-solid');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 2. Hero Background Slideshow (Automated Smooth Crossfade, No Buttons) */
  const heroSlides = document.querySelectorAll('.hero-slide');
  if (heroSlides.length > 1) {
    let currentHeroSlide = 0;
    setInterval(() => {
      heroSlides[currentHeroSlide].classList.remove('is-active');
      currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
      heroSlides[currentHeroSlide].classList.add('is-active');
    }, 5500);
  }

  /* 3. Our Story: Scroll-Driven Horizontal Card Conveyor (Exact Original Motion, Zero Blank Space) */
  const storyContainer = document.getElementById('story-scroll-container');
  const storyTrack = document.getElementById('story-carousel-track');
  const storyFill = document.getElementById('story-progress-fill');

  if (storyContainer && storyTrack) {
    const navOffset = 68;
    const stickyEl = storyContainer.querySelector('.story-sticky-container');
    const viewportEl = storyTrack.parentElement || document.documentElement;
    const cards = storyTrack.querySelectorAll('.stat-card');
    const lastCard = cards.length ? cards[cards.length - 1] : null;
    let currentX = 0;
    let maxScrollX = 0;

    const measure = () => {
      if (window.innerWidth <= 900) {
        storyContainer.style.height = '';
        if (stickyEl) stickyEl.style.height = '';
        maxScrollX = 0;
        currentX = 0;
        return;
      }
      if (stickyEl) stickyEl.style.height = '';
      const stickyH = stickyEl ? stickyEl.offsetHeight : (window.innerHeight - navOffset);
      const rightPad = parseFloat(window.getComputedStyle(storyTrack).paddingRight) || 24;
      const trackScrollWidth = lastCard
        ? (lastCard.offsetLeft + lastCard.offsetWidth + rightPad)
        : storyTrack.scrollWidth;
      const containerWidth = (viewportEl && viewportEl.clientWidth)
        ? viewportEl.clientWidth
        : document.documentElement.clientWidth;

      maxScrollX = Math.max(0, trackScrollWidth - containerWidth);
      storyContainer.style.height = `${stickyH + maxScrollX}px`;
      currentX = Math.max(0, Math.min(maxScrollX, currentX));
    };

    measure();
    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(measure);
      ro.observe(storyTrack);
      ro.observe(viewportEl);
      if (lastCard) ro.observe(lastCard);
      if (stickyEl) ro.observe(stickyEl);
    }
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    const onStoryScroll = () => {
      if (window.innerWidth <= 900 || maxScrollX === 0) {
        storyTrack.style.transform = 'none';
        requestAnimationFrame(onStoryScroll);
        return;
      }

      const rect = storyContainer.getBoundingClientRect();
      const scrolled = navOffset - rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / maxScrollX));
      const targetX = progress * maxScrollX;

      currentX += (targetX - currentX) * 0.25;
      if (Math.abs(targetX - currentX) < 0.5) currentX = targetX;
      currentX = Math.max(0, Math.min(maxScrollX, currentX));

      storyTrack.style.transform = `translateX(${-currentX}px)`;
      if (storyFill) {
        storyFill.style.width = `${progress * 100}%`;
      }

      requestAnimationFrame(onStoryScroll);
    };

    requestAnimationFrame(onStoryScroll);
  }

  /* 4. Mobile Navigation Drawer */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const mobileOverlay = document.getElementById('mobile-overlay');
  const mobileClose = document.getElementById('mobile-close');

  const openDrawer = () => {
    mobileDrawer?.classList.add('is-open');
    mobileOverlay?.classList.add('is-open');
    mobileToggle?.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  };
  const closeDrawer = () => {
    mobileDrawer?.classList.remove('is-open');
    mobileOverlay?.classList.remove('is-open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  const toggleDrawer = () => {
    if (mobileDrawer?.classList.contains('is-open')) closeDrawer();
    else openDrawer();
  };

  mobileToggle?.addEventListener('click', toggleDrawer);
  mobileClose?.addEventListener('click', closeDrawer);
  mobileOverlay?.addEventListener('click', closeDrawer);
  mobileDrawer?.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeDrawer);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileDrawer?.classList.contains('is-open')) {
      closeDrawer();
    }
  });

  /* 6. Quick Callback Form Submission */
  document.querySelectorAll('.booking-card form:not(#contact-appointment-form)').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const nameInput = form.querySelector('input[type="text"]');
      const phoneInput = form.querySelector('input[type="tel"]');
      const name = nameInput ? nameInput.value.trim() : '';
      const phone = phoneInput ? phoneInput.value.trim() : '';

      if (!name || !phone) {
        alert('Please enter your name and phone number.');
        return;
      }

      form.innerHTML = `
        <div style="text-align:center;padding:16px 8px;">
          <div style="width:48px;height:48px;border-radius:50%;background:#e0f7f3;color:#0d9488;display:inline-flex;align-items:center;justify-content:center;margin-bottom:12px">
            <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <h4 style="font-size:18px;color:#0e1e3e;margin-bottom:6px">Callback Requested!</h4>
          <p style="font-size:13.5px;color:#5c4e41">Thank you, <strong>${name}</strong>. Our team at Clarity Dental & Implant will contact <strong>${phone}</strong> shortly.</p>
        </div>
      `;
    });
  });

  /* 7. Multi-Service & Multi-Doctor Tab Engine (Hash-aware) */
  const detailTabBtns = document.querySelectorAll('.detail-tab-btn');
  const detailPanes = document.querySelectorAll('.detail-pane');

  if (detailTabBtns.length && detailPanes.length) {
    const activateTab = (targetId, updateHistory = true) => {
      if (!targetId) return false;
      const cleanId = targetId.startsWith('#') ? targetId : `#${targetId}`;
      const targetPane = document.querySelector(cleanId);
      const targetBtn = document.querySelector(`.detail-tab-btn[data-target="${cleanId}"]`);

      if (targetPane && targetBtn) {
        detailTabBtns.forEach((btn) => {
          btn.classList.remove('is-active');
          btn.setAttribute('aria-selected', 'false');
        });
        detailPanes.forEach((pane) => pane.classList.remove('is-active'));

        targetBtn.classList.add('is-active');
        targetBtn.setAttribute('aria-selected', 'true');
        targetPane.classList.add('is-active');

        if (updateHistory && window.location.hash !== cleanId) {
          history.replaceState(null, '', cleanId);
        }
        return true;
      }
      return false;
    };

    detailTabBtns.forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = btn.getAttribute('data-target');
        activateTab(targetId);
      });
    });

    if (window.location.hash) {
      activateTab(window.location.hash, false);
    }

    window.addEventListener('hashchange', () => {
      if (window.location.hash) {
        activateTab(window.location.hash, false);
      }
    });
  }

  /* 8. Interactive Services Treatment Estimator Widget */
  const estimatorBtns = document.querySelectorAll('.estimator-opt-btn');
  const estimatorData = {
    'virtual-consult': {
      title: 'Complimentary 15-Min Virtual Dental Implant Consultation',
      cost: 'Complimentary ($0)',
      duration: '15 Minutes (Virtual)',
      anesthesia: 'Online Video Consultation',
      longevity: 'In-Person Follow-Up to Finalize',
      coverage: 'Local & Out-of-Town Patients',
      financing: 'No Cost • Loved Ones Welcome'
    },
    'implants': {
      title: 'Dental Implants & All-on-X Full-Mouth Restoration',
      cost: 'Custom Plan',
      duration: 'Guided Multi-Stage Care',
      anesthesia: 'IV Sedation Available',
      longevity: '20+ Years / Lifelong',
      coverage: '3D CBCT Precision Planning',
      financing: 'Transparent Upfront Estimate'
    },
    'sedation': {
      title: 'IV Sedation Dentistry (High-Risk Patients Welcome)',
      cost: 'Custom Plan',
      duration: 'Tailored to Procedure',
      anesthesia: 'Monitored IV Sedation',
      longevity: 'Stress-Free Comfort',
      coverage: 'Advanced High-Risk Protocols',
      financing: 'Discussed at Consultation'
    },
    'cosmetic': {
      title: 'Cosmetic Dentistry, Smile Makeovers & Veneers',
      cost: 'Custom Plan',
      duration: '2 – 3 Clinical Visits',
      anesthesia: 'Gentle Local Comfort',
      longevity: '10 – 15+ Years',
      coverage: 'Custom Digital Smile Design',
      financing: 'Flexible Payment Options'
    },
    'restorative': {
      title: 'Comprehensive Restorative, General & Root Canal Care',
      cost: 'Transparent',
      duration: '45 – 90 Minutes',
      anesthesia: 'Gentle Local / Sedation',
      longevity: 'Long-Term Tooth Preservation',
      coverage: 'Digital Diagnostics & Care',
      financing: 'Itemized Treatment Plan'
    }
  };

  estimatorBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      estimatorBtns.forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      const key = btn.getAttribute('data-treatment');
      const d = estimatorData[key];
      if (d) {
        const titleEl = document.getElementById('est-title');
        const costEl = document.getElementById('est-cost');
        const durEl = document.getElementById('est-dur');
        const anesEl = document.getElementById('est-anes');
        const longEl = document.getElementById('est-long');
        const covEl = document.getElementById('est-cov');
        const finEl = document.getElementById('est-fin');
        const estBookBtn = document.getElementById('est-book-btn');

        if (titleEl) titleEl.textContent = d.title;
        if (costEl) costEl.textContent = d.cost;
        if (durEl) durEl.textContent = d.duration;
        if (anesEl) anesEl.textContent = d.anesthesia;
        if (longEl) longEl.textContent = d.longevity;
        if (covEl) covEl.textContent = d.coverage;
        if (finEl) finEl.textContent = d.financing;
        if (estBookBtn) estBookBtn.href = `contact.html?service=${key}`;
      }
    });
  });

  /* 9. Interactive Before & After Drag Slider (Dynamic Resizing & Preset Buttons) */
  const baContainer = document.getElementById('ba-container');
  const baBefore = document.getElementById('ba-before');
  const baHandle = document.getElementById('ba-handle');

  if (baContainer && baBefore && baHandle) {
    let isDragging = false;

    const syncBaDimensions = () => {
      const w = baContainer.offsetWidth;
      const h = baContainer.offsetHeight;
      const beforeImg = baBefore.querySelector('img');
      if (beforeImg) {
        beforeImg.style.width = `${w}px`;
        beforeImg.style.height = `${h}px`;
      }
    };
    syncBaDimensions();
    window.addEventListener('resize', syncBaDimensions);

    const updateSlider = (clientX) => {
      const rect = baContainer.getBoundingClientRect();
      let x = clientX - rect.left;
      x = Math.max(0, Math.min(x, rect.width));
      const percent = (x / rect.width) * 100;
      baBefore.style.width = `${percent}%`;
      baHandle.style.left = `${percent}%`;
    };

    baContainer.addEventListener('mousedown', (e) => {
      isDragging = true;
      updateSlider(e.clientX);
    });
    window.addEventListener('mouseup', () => { isDragging = false; });
    window.addEventListener('mousemove', (e) => {
      if (isDragging) updateSlider(e.clientX);
    });

    baContainer.addEventListener('touchstart', (e) => {
      isDragging = true;
      if (e.touches[0]) updateSlider(e.touches[0].clientX);
    }, { passive: true });
    window.addEventListener('touchend', () => { isDragging = false; });
    window.addEventListener('touchmove', (e) => {
      if (isDragging && e.touches[0]) updateSlider(e.touches[0].clientX);
    }, { passive: true });

    // Slider Quick Preset Buttons (Pre-Op / 50-50 / Post-Op)
    const presetBtns = document.querySelectorAll('.ba-preset-btn');
    const setPercent = (percent) => {
      percent = Math.max(0, Math.min(100, percent));
      baBefore.style.transition = 'width 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      baHandle.style.transition = 'left 0.4s cubic-bezier(0.22, 1, 0.36, 1)';
      baBefore.style.width = `${percent}%`;
      baHandle.style.left = `${percent}%`;
      setTimeout(() => {
        baBefore.style.transition = 'none';
        baHandle.style.transition = 'none';
      }, 420);
    };

    presetBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const val = parseFloat(btn.getAttribute('data-preset') || '50');
        setPercent(val);
      });
    });
  }

  /* 10. URL Parameter Autofill for Booking Form (contact.html) */
  const urlParams = new URLSearchParams(window.location.search);
  const doctorParam = urlParams.get('doctor');
  const serviceParam = urlParams.get('service');

  if (doctorParam) {
    const docSelect = document.getElementById('book-doctor');
    if (docSelect) {
      for (let i = 0; i < docSelect.options.length; i++) {
        const opt = docSelect.options[i];
        if (opt.value === doctorParam || opt.value.toLowerCase().includes(doctorParam.toLowerCase())) {
          docSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  if (serviceParam) {
    const svcSelect = document.getElementById('book-service');
    if (svcSelect) {
      for (let i = 0; i < svcSelect.options.length; i++) {
        const opt = svcSelect.options[i];
        if (opt.value === serviceParam || opt.value.toLowerCase().includes(serviceParam.toLowerCase())) {
          svcSelect.selectedIndex = i;
          break;
        }
      }
    }
  }

  /* 11. Appointment Booking Form Submission with Receipt (contact.html) */
  const bookingForm = document.getElementById('contact-appointment-form');
  const bookingSuccessMsg = document.getElementById('booking-success-message');
  if (bookingForm && bookingSuccessMsg) {
    bookingForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('book-name')?.value.trim() || 'Patient';
      const phone = document.getElementById('book-phone')?.value.trim() || '';
      const email = document.getElementById('book-email')?.value.trim() || 'Not specified';
      const serviceEl = document.getElementById('book-service');
      const serviceText = serviceEl ? serviceEl.options[serviceEl.selectedIndex].text : 'General Dentistry';
      const locationEl = document.getElementById('book-location');
      const locationText = locationEl ? locationEl.options[locationEl.selectedIndex].text : 'Georgetown Office';
      const doctorEl = document.getElementById('book-doctor');
      const doctorText = doctorEl ? doctorEl.options[doctorEl.selectedIndex].text : 'Dr. Saeid Abbasiyan, DDS (Dentist / Owner)';
      const datetimeVal = document.getElementById('book-datetime')?.value || '';
      
      let dateStr = 'First Available Priority Slot';
      if (datetimeVal) {
        try {
          const d = new Date(datetimeVal);
          dateStr = d.toLocaleString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true });
        } catch(err) {
          dateStr = datetimeVal;
        }
      }

      const submitBtn = document.getElementById('book-submit-btn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Securing Appointment Reservation...';
      }

      setTimeout(() => {
        bookingForm.style.display = 'none';
        bookingSuccessMsg.style.display = 'block';
        bookingSuccessMsg.innerHTML = `
          <div style="width:64px;height:64px;border-radius:50%;background:#ccfbf1;color:#0d9488;display:inline-flex;align-items:center;justify-content:center;margin-bottom:18px;box-shadow:0 8px 20px rgba(13, 148, 136,0.25)">
            <svg viewBox="0 0 24 24" width="32" height="32" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
          </div>
          <div style="margin-bottom:8px">
            <span style="background:#e0f7f3;color:#0d9488;font-weight:700;padding:4px 14px;border-radius:999px;font-size:12px;display:inline-block">APPOINTMENT REQUEST RECEIVED</span>
          </div>
          <h3 style="font-size:26px;color:#0e1e3e;margin:0 0 8px">Visit Requested, ${name}!</h3>
          <p style="font-size:15px;color:#5c4e41;max-width:540px;margin:0 auto 24px;line-height:1.6">
            Thank you for choosing <strong>Clarity Dental &amp; Implant</strong>. Our team will contact <strong>${phone}</strong> shortly to confirm your appointment.
          </p>

          <div style="background:#ffffff;border:1px solid #e2e8f0;border-radius:16px;padding:20px;max-width:520px;margin:0 auto 24px;text-align:left;font-size:14px;display:flex;flex-direction:column;gap:10px;box-shadow:0 4px 16px rgba(0,0,0,0.04)">
            <div style="display:flex;justify-content:space-between"><span>Office / Format:</span><strong style="color:#0e1e3e">${locationText}</strong></div>
            <div style="display:flex;justify-content:space-between"><span>Doctor:</span><strong style="color:#0e1e3e">${doctorText}</strong></div>
            <div style="display:flex;justify-content:space-between"><span>Selected Service:</span><strong style="color:#0d9488">${serviceText}</strong></div>
            <div style="display:flex;justify-content:space-between"><span>Requested Time:</span><strong style="color:#0e1e3e">${dateStr}</strong></div>
            <div style="display:flex;justify-content:space-between"><span>Booking Reference:</span><strong style="color:#0e1e3e">#CDI-${Math.floor(100000 + Math.random() * 900000)}</strong></div>
          </div>

          <div style="display:flex;justify-content:center;gap:14px;flex-wrap:wrap">
            <a href="index.html" class="btn btn--navy btn--sm">Return to Home</a>
            <button type="button" id="book-another-btn" class="btn btn--white btn--sm" style="border:1px solid #e2d7c5">Book Another Visit</button>
          </div>
        `;

        document.getElementById('book-another-btn')?.addEventListener('click', () => {
          bookingForm.reset();
          bookingForm.style.display = 'flex';
          bookingSuccessMsg.style.display = 'none';
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = `Confirm Appointment Request <span class="icon-badge"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17L17 7M9 7h8v8"/></svg></span>`;
          }
        });
      }, 600);
    });
  }

  /* 12. Live Clinic Operating Hours Status Pill */
  const statusPill = document.getElementById('clinic-live-status-pill');
  if (statusPill) {
    const now = new Date();
    const day = now.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
    const hour = now.getHours();
    const minute = now.getMinutes();
    const currentMins = hour * 60 + minute;

    const isMonToSat = day >= 1 && day <= 6;
    const openMins = 10 * 60; // 10:00 AM
    const closeMins = 20 * 60; // 8:00 PM

    if (isMonToSat && currentMins >= openMins && currentMins < closeMins) {
      statusPill.innerHTML = `🟢 Open Now &bull; Closes 8:00 PM`;
      statusPill.style.background = '#dcfce7';
      statusPill.style.color = '#15803d';
    } else if (day === 0) {
      statusPill.innerHTML = `🟡 Sunday &bull; By Appointment`;
      statusPill.style.background = '#fef3c7';
      statusPill.style.color = '#b45309';
    } else {
      const nextOpenStr = (day === 6 && currentMins >= closeMins) ? 'Monday 10:00 AM' : (currentMins < openMins ? 'Today 10:00 AM' : 'Tomorrow 10:00 AM');
      statusPill.innerHTML = `🟡 Closed Now &bull; Opens ${nextOpenStr}`;
      statusPill.style.background = '#fef3c7';
      statusPill.style.color = '#b45309';
    }
  }

  /* 13. Reading Progress Bar for Clinical Guides (blog-details.html) */
  const progressBar = document.getElementById('reading-progress-bar');
  if (progressBar) {
    window.addEventListener('scroll', () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        const scrolled = (window.scrollY / totalScroll) * 100;
        progressBar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
      }
    }, { passive: true });
  }


  /* 13. Doctor Image Clean Fallback Placeholder (so user can drop photos into images/doctors/ anytime) */
  document.querySelectorAll('img[data-doc-initials]').forEach((img) => {
    const applyFallback = () => {
      if (img.dataset.fallbackApplied) return;
      img.dataset.fallbackApplied = '1';
      const initials = img.getAttribute('data-doc-initials') || 'DR';
      const label = img.getAttribute('data-doc-label') || 'Clarity Dental & Implant';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 720" width="600" height="720">
        <defs>
          <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#0b1b3a"/>
            <stop offset="100%" stop-color="#1e3f78"/>
          </linearGradient>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2dd4bf"/>
            <stop offset="100%" stop-color="#4f86f5"/>
          </linearGradient>
        </defs>
        <rect width="600" height="720" fill="url(#bg)"/>
        <circle cx="300" cy="255" r="96" fill="rgba(255,255,255,0.08)" stroke="url(#ring)" stroke-width="4"/>
        <text x="300" y="275" text-anchor="middle" fill="#ffffff" font-family="Plus Jakarta Sans, -apple-system, sans-serif" font-size="68" font-weight="800" letter-spacing="2">${initials}</text>
        <path d="M165 540 C165 445 225 405 300 405 C375 405 435 445 435 540" fill="rgba(255,255,255,0.06)" stroke="rgba(45,212,191,0.35)" stroke-width="3"/>
        <text x="300" y="610" text-anchor="middle" fill="#9cc7ff" font-family="Plus Jakarta Sans, -apple-system, sans-serif" font-size="22" font-weight="700">${label}</text>
        <text x="300" y="646" text-anchor="middle" fill="rgba(255,255,255,0.55)" font-family="Plus Jakarta Sans, -apple-system, sans-serif" font-size="16">Photo ready in images/doctors/</text>
      </svg>`;
      img.src = 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);
    };
    img.addEventListener('error', applyFallback);
    if (img.complete && img.naturalWidth === 0) applyFallback();
  });

});
