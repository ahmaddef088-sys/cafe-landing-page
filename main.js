/**
 * Leo Café & Lounge — Main Application Controller (Vanilla JS)
 * Handles bilingual localization (EN/AR + LTR/RTL), navigation & scrollspy,
 * interactive menu filtering & WhatsApp order tray, gallery & accessible lightbox,
 * reservation request validation & WhatsApp workflow, and UI micro-interactions.
 */
(function () {
  'use strict';

  var CONFIG = window.LEO_CONFIG;
  var I18N = window.LEO_I18N;
  var DATA = window.LEO_DATA;
  var UTILS = window.LeoUtils;

  if (!CONFIG || !I18N || !DATA || !UTILS) {
    return;
  }

  var state = {
    lang: getInitialLanguage(),
    activeMenuCategory: 'all',
    activeGalleryCategory: 'all',
    orderTray: {}, // { itemId: quantity }
    lightboxIndex: -1,
    filteredGallery: DATA.GALLERY_ITEMS.slice(),
    lastFocusedElement: null
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  function getInitialLanguage() {
    try {
      var saved = localStorage.getItem(CONFIG.storageKeys.language);
      if (saved === 'ar' || saved === 'en') {
        return saved;
      }
    } catch (e) {}
    return document.documentElement.lang === 'ar' ? 'ar' : 'en';
  }

  function t(path) {
    var parts = path.split('.');
    var node = I18N[state.lang];
    for (var i = 0; i < parts.length; i++) {
      if (!node || typeof node !== 'object') {
        return '';
      }
      node = node[parts[i]];
    }
    return typeof node === 'string' ? node : '';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function getTodayLocalISO() {
    var now = new Date();
    var year = now.getFullYear();
    var month = String(now.getMonth() + 1).padStart(2, '0');
    var day = String(now.getDate()).padStart(2, '0');
    return year + '-' + month + '-' + day;
  }

  var toastTimer = null;
  function showToast(message) {
    var toastEl = document.getElementById('toast-region');
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2600);
  }

  function copyToClipboard(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast(t('common.copied'));
      }).catch(function () {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try {
      document.execCommand('copy');
      showToast(t('common.copied'));
    } catch (e) {}
    document.body.removeChild(area);
  }

  /* ------------------------------------------------------------------------
     Localization Engine (LTR / RTL)
     ------------------------------------------------------------------------ */
  function applyLanguage(lang) {
    state.lang = lang === 'ar' ? 'ar' : 'en';
    var isRtl = state.lang === 'ar';

    document.documentElement.lang = state.lang;
    document.documentElement.dir = isRtl ? 'rtl' : 'ltr';

    try {
      localStorage.setItem(CONFIG.storageKeys.language, state.lang);
    } catch (e) {}

    // Document metadata
    document.title = t('meta.title');
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', t('meta.description'));
    }

    // Bind [data-i18n] text
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n'));
      if (val) el.textContent = val;
    });

    // Bind [data-i18n-placeholder]
    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-placeholder'));
      if (val) el.setAttribute('placeholder', val);
    });

    // Bind [data-i18n-aria]
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-aria'));
      if (val) el.setAttribute('aria-label', val);
    });

    // Bind [data-i18n-alt]
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var val = t(el.getAttribute('data-i18n-alt'));
      if (val) el.setAttribute('alt', val);
    });

    // Bind centralized brand/location/contact config
    document.querySelectorAll('[data-brand="name"]').forEach(function (el) {
      el.textContent = CONFIG.brand.name[state.lang];
    });
    document.querySelectorAll('[data-brand="shortName"]').forEach(function (el) {
      el.textContent = CONFIG.brand.shortName[state.lang];
    });
    document.querySelectorAll('[data-brand="slogan"]').forEach(function (el) {
      el.textContent = CONFIG.brand.slogan[state.lang];
    });
    document.querySelectorAll('[data-brand="category"]').forEach(function (el) {
      el.textContent = CONFIG.brand.category[state.lang];
    });
    document.querySelectorAll('[data-brand="address"]').forEach(function (el) {
      el.textContent = CONFIG.location.address[state.lang];
    });
    document.querySelectorAll('[data-brand="whatsapp"]').forEach(function (el) {
      el.textContent = CONFIG.contact.whatsappDisplay;
    });
    document.querySelectorAll('[data-brand="mapsLink"]').forEach(function (el) {
      el.setAttribute('href', CONFIG.location.mapsUrl);
    });

    // General WhatsApp links
    var generalGreeting = state.lang === 'ar'
      ? 'مرحباً ليو كافيه آند لاونج، أود التواصل معكم للاستفسار.'
      : 'Hello Leo Café & Lounge, I would like to get in touch.';
    var generalUrl = UTILS.buildWhatsAppUrl(generalGreeting);
    document.querySelectorAll('[data-whatsapp-general]').forEach(function (el) {
      el.setAttribute('href', generalUrl);
    });

    // Re-render dynamic sections
    renderExperience();
    renderMenuTabs();
    renderMenuItems();
    renderOrderTray();
    renderGalleryTabs();
    renderGalleryGrid();
    renderReviews();
    populateGuestOptions();
    updateReservationPreview();

    if (state.lightboxIndex >= 0) {
      updateLightboxContent();
    }
  }

  /* ------------------------------------------------------------------------
     Header Scroll State, ScrollSpy & Mobile Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    var header = document.getElementById('site-header');
    var toggleBtn = document.getElementById('mobile-menu-toggle');
    var closeBtn = document.getElementById('mobile-menu-close');
    var drawer = document.getElementById('mobile-drawer');
    var backdrop = document.getElementById('mobile-drawer-backdrop');

    function updateHeaderScroll() {
      if (!header) return;
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    }

    window.addEventListener('scroll', updateHeaderScroll, { passive: true });
    updateHeaderScroll();

    function openDrawer() {
      if (!drawer || !toggleBtn) return;
      state.lastFocusedElement = document.activeElement;
      drawer.hidden = false;
      toggleBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
      if (closeBtn) closeBtn.focus();
    }

    function closeDrawer() {
      if (!drawer || !toggleBtn || drawer.hidden) return;
      drawer.hidden = true;
      toggleBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
        state.lastFocusedElement.focus();
      }
    }

    if (toggleBtn) toggleBtn.addEventListener('click', openDrawer);
    if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);

    document.querySelectorAll('.mobile-nav-link, .mobile-reserve-link').forEach(function (link) {
      link.addEventListener('click', closeDrawer);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer && !drawer.hidden) {
        closeDrawer();
      }
    });

    // ScrollSpy via IntersectionObserver (includes hero to clear active state at top)
    var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav-link[data-section]'));
    var heroEl = document.getElementById('hero');
    var sections = navLinks
      .map(function (link) {
        return document.getElementById(link.getAttribute('data-section'));
      })
      .filter(Boolean);
    if (heroEl) sections.unshift(heroEl);

    if ('IntersectionObserver' in window && sections.length) {
      var spyObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              var id = entry.target.id;
              navLinks.forEach(function (link) {
                link.classList.toggle('is-active', id !== 'hero' && link.getAttribute('data-section') === id);
              });
            }
          });
        },
        { rootMargin: '-38% 0px -52% 0px', threshold: 0.01 }
      );
      sections.forEach(function (sec) {
        spyObserver.observe(sec);
      });
    }
  }

  /* ------------------------------------------------------------------------
     Experience Section
     ------------------------------------------------------------------------ */
  function renderExperience() {
    var grid = document.getElementById('experience-grid');
    if (!grid) return;
    var lang = state.lang;

    grid.innerHTML = DATA.EXPERIENCE_PILLARS.map(function (pillar) {
      var featuredClass = pillar.featured ? ' is-featured' : '';
      return (
        '<article class="exp-card' + featuredClass + '">' +
          '<div class="exp-media">' +
            '<img src="' + escapeHtml(pillar.image) + '" alt="' + escapeHtml(pillar.alt[lang]) + '" loading="lazy">' +
          '</div>' +
          '<div class="exp-body">' +
            '<div>' +
              '<span class="exp-tag">' + escapeHtml(pillar.tag[lang]) + '</span>' +
              '<h3 class="exp-title">' + escapeHtml(pillar.title[lang]) + '</h3>' +
              '<p class="exp-desc">' + escapeHtml(pillar.description[lang]) + '</p>' +
            '</div>' +
            '<button type="button" class="btn btn-outline-light btn-sm exp-cta" data-vibe="' + escapeHtml(pillar.title[lang]) + '">' +
              escapeHtml(t('experience.cardAction')) +
            '</button>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('.exp-cta').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var vibe = btn.getAttribute('data-vibe');
        var notesEl = document.getElementById('res-notes');
        var resSection = document.getElementById('reservation');
        if (notesEl && vibe) {
          notesEl.value = state.lang === 'ar'
            ? 'تفضيل الجلسة: ' + vibe
            : 'Seating preference: ' + vibe;
          updateReservationPreview();
        }
        if (resSection) {
          resSection.scrollIntoView({ behavior: 'smooth' });
        }
        setTimeout(function () {
          var nameInput = document.getElementById('res-name');
          if (nameInput) nameInput.focus();
        }, 450);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Interactive Menu & WhatsApp Ordering
     ------------------------------------------------------------------------ */
  function getCategoryLabel(catId) {
    for (var i = 0; i < DATA.MENU_CATEGORIES.length; i++) {
      if (DATA.MENU_CATEGORIES[i].id === catId) {
        return DATA.MENU_CATEGORIES[i].label[state.lang];
      }
    }
    return '';
  }

  function renderMenuTabs() {
    var tabList = document.getElementById('menu-filter-tabs');
    if (!tabList) return;
    var lang = state.lang;

    var allCount = DATA.MENU_ITEMS.length;
    var tabsHtml =
      '<button type="button" role="tab" class="filter-tab' + (state.activeMenuCategory === 'all' ? ' is-active' : '') + '" ' +
        'aria-selected="' + (state.activeMenuCategory === 'all' ? 'true' : 'false') + '" data-cat="all">' +
        '<span>' + escapeHtml(t('menu.allCategories')) + '</span>' +
        '<span class="tab-count">(' + allCount + ')</span>' +
      '</button>';

    tabsHtml += DATA.MENU_CATEGORIES.map(function (cat) {
      var count = DATA.MENU_ITEMS.filter(function (item) {
        return item.category === cat.id;
      }).length;
      var active = state.activeMenuCategory === cat.id;
      return (
        '<button type="button" role="tab" class="filter-tab' + (active ? ' is-active' : '') + '" ' +
          'aria-selected="' + (active ? 'true' : 'false') + '" data-cat="' + escapeHtml(cat.id) + '">' +
          '<span>' + escapeHtml(cat.label[lang]) + '</span>' +
          '<span class="tab-count">(' + count + ')</span>' +
        '</button>'
      );
    }).join('');

    tabList.innerHTML = tabsHtml;

    var buttons = Array.prototype.slice.call(tabList.querySelectorAll('.filter-tab'));
    buttons.forEach(function (btn, idx) {
      btn.addEventListener('click', function () {
        state.activeMenuCategory = btn.getAttribute('data-cat');
        renderMenuTabs();
        renderMenuItems();
      });

      btn.addEventListener('keydown', function (e) {
        var isRtl = state.lang === 'ar';
        var nextKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
        var prevKey = isRtl ? 'ArrowRight' : 'ArrowLeft';
        var targetIdx = -1;
        if (e.key === nextKey) targetIdx = (idx + 1) % buttons.length;
        else if (e.key === prevKey) targetIdx = (idx - 1 + buttons.length) % buttons.length;
        else if (e.key === 'Home') targetIdx = 0;
        else if (e.key === 'End') targetIdx = buttons.length - 1;
        if (targetIdx >= 0) {
          e.preventDefault();
          buttons[targetIdx].focus();
          buttons[targetIdx].click();
        }
      });
    });
  }

  function buildSingleItemWhatsAppUrl(item) {
    var lang = state.lang;
    var formattedPrice = UTILS.formatPrice(item.price, lang);
    var message =
      t('menu.whatsappSingleGreeting') + '\n' +
      '• ' + t('menu.whatsappItemLine') + ': ' + item.name[lang] +
      (lang === 'ar' ? ' (' + item.name.en + ')' : '') + '\n' +
      '• ' + formattedPrice + ' ' + t('menu.whatsappPriceNote') + '\n\n' +
      t('menu.whatsappClosing');
    return UTILS.buildWhatsAppUrl(message);
  }

  function renderMenuItems() {
    var grid = document.getElementById('menu-grid');
    if (!grid) return;
    var lang = state.lang;

    var visibleItems = state.activeMenuCategory === 'all'
      ? DATA.MENU_ITEMS
      : DATA.MENU_ITEMS.filter(function (item) {
          return item.category === state.activeMenuCategory;
        });

    grid.innerHTML = visibleItems.map(function (item) {
      var badgeHtml = item.badge
        ? '<span class="menu-badge">' + escapeHtml(item.badge[lang]) + '</span>'
        : '';
      var priceText = UTILS.formatPrice(item.price, lang);
      var waUrl = buildSingleItemWhatsAppUrl(item);
      var inTrayQty = state.orderTray[item.id] || 0;
      var trayBtnLabel = inTrayQty > 0
        ? t('menu.addedToTray') + ' (' + inTrayQty + ')'
        : '+ ' + t('menu.addToTray');

      return (
        '<article class="menu-card">' +
          '<div class="menu-card-media">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.name[lang]) + '" loading="lazy">' +
            badgeHtml +
          '</div>' +
          '<div class="menu-card-body">' +
            '<span class="menu-item-cat">' + escapeHtml(getCategoryLabel(item.category)) + '</span>' +
            '<div class="menu-card-top">' +
              '<h3 class="menu-item-name">' + escapeHtml(item.name[lang]) + '</h3>' +
              '<span class="menu-item-price">' + escapeHtml(priceText) + '</span>' +
            '</div>' +
            '<p class="menu-item-desc">' + escapeHtml(item.description[lang]) + '</p>' +
            '<div class="menu-card-actions">' +
              '<a href="' + escapeHtml(waUrl) + '" class="btn btn-gold btn-sm btn-wa-order" target="_blank" rel="noopener noreferrer">' +
                escapeHtml(t('common.orderWhatsApp')) +
              '</a>' +
              '<button type="button" class="btn btn-outline-dark btn-sm btn-tray-add' + (inTrayQty > 0 ? ' is-added' : '') + '" data-item-id="' + escapeHtml(item.id) + '">' +
                escapeHtml(trayBtnLabel) +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    grid.querySelectorAll('.btn-tray-add').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-item-id');
        state.orderTray[id] = (state.orderTray[id] || 0) + 1;
        renderMenuItems();
        renderOrderTray();
      });
    });
  }

  function renderOrderTray() {
    var trayEl = document.getElementById('order-tray');
    var listEl = document.getElementById('order-tray-list');
    var totalEl = document.getElementById('order-tray-total-value');
    var sendLink = document.getElementById('order-tray-send');
    if (!trayEl || !listEl || !totalEl || !sendLink) return;

    var ids = Object.keys(state.orderTray).filter(function (id) {
      return state.orderTray[id] > 0;
    });

    if (ids.length === 0) {
      trayEl.hidden = true;
      return;
    }

    trayEl.hidden = false;
    var lang = state.lang;
    var total = 0;
    var messageLines = [t('menu.whatsappMultiGreeting')];

    listEl.innerHTML = ids.map(function (id) {
      var item = DATA.MENU_ITEMS.find(function (entry) { return entry.id === id; });
      if (!item) return '';
      var qty = state.orderTray[id];
      var sub = item.price * qty;
      total += sub;

      messageLines.push('• ' + qty + ' × ' + item.name[lang] + ' (' + UTILS.formatPrice(sub, lang) + ')');

      return (
        '<li class="tray-row">' +
          '<div class="tray-row-info">' +
            '<span class="tray-row-name">' + escapeHtml(item.name[lang]) + '</span>' +
            '<span class="tray-row-price">' + escapeHtml(UTILS.formatPrice(sub, lang)) + '</span>' +
          '</div>' +
          '<div class="tray-qty-controls">' +
            '<button type="button" class="qty-btn" data-action="dec" data-id="' + escapeHtml(id) + '" aria-label="Decrease quantity">−</button>' +
            '<span class="qty-val">' + qty + '</span>' +
            '<button type="button" class="qty-btn" data-action="inc" data-id="' + escapeHtml(id) + '" aria-label="Increase quantity">+</button>' +
          '</div>' +
        '</li>'
      );
    }).join('');

    totalEl.textContent = UTILS.formatPrice(total, lang);
    messageLines.push('');
    messageLines.push(t('menu.trayTotalLabel') + ': ' + UTILS.formatPrice(total, lang));
    messageLines.push(t('menu.whatsappClosing'));
    sendLink.setAttribute('href', UTILS.buildWhatsAppUrl(messageLines.join('\n')));

    listEl.querySelectorAll('.qty-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var id = btn.getAttribute('data-id');
        var act = btn.getAttribute('data-action');
        if (act === 'inc') {
          state.orderTray[id] = (state.orderTray[id] || 0) + 1;
        } else {
          state.orderTray[id] = Math.max(0, (state.orderTray[id] || 1) - 1);
          if (state.orderTray[id] === 0) {
            delete state.orderTray[id];
          }
        }
        renderMenuItems();
        renderOrderTray();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Gallery & Lightbox
     ------------------------------------------------------------------------ */
  function renderGalleryTabs() {
    var tabList = document.getElementById('gallery-filter-tabs');
    if (!tabList) return;

    var categories = [
      { id: 'all', label: t('gallery.filterAll') },
      { id: 'interior', label: t('gallery.filterInterior') },
      { id: 'outdoor', label: t('gallery.filterOutdoor') },
      { id: 'bar-pastry', label: t('gallery.filterBarPastry') },
      { id: 'exterior', label: t('gallery.filterExterior') }
    ];

    tabList.innerHTML = categories.map(function (cat) {
      var active = state.activeGalleryCategory === cat.id;
      return (
        '<button type="button" role="tab" class="filter-tab' + (active ? ' is-active' : '') + '" ' +
          'aria-selected="' + (active ? 'true' : 'false') + '" data-gcat="' + escapeHtml(cat.id) + '">' +
          escapeHtml(cat.label) +
        '</button>'
      );
    }).join('');

    tabList.querySelectorAll('.filter-tab').forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.activeGalleryCategory = btn.getAttribute('data-gcat');
        renderGalleryTabs();
        renderGalleryGrid();
      });
    });
  }

  function renderGalleryGrid() {
    var grid = document.getElementById('gallery-grid');
    if (!grid) return;
    var lang = state.lang;

    state.filteredGallery = state.activeGalleryCategory === 'all'
      ? DATA.GALLERY_ITEMS.slice()
      : DATA.GALLERY_ITEMS.filter(function (item) {
          return item.category === state.activeGalleryCategory;
        });

    grid.innerHTML = state.filteredGallery.map(function (item, idx) {
      var isWide = item.id === 'gal-slogan-wall' || item.id === 'gal-outdoor-terrace';
      return (
        '<figure class="gallery-card' + (isWide ? ' is-wide' : '') + '">' +
          '<button type="button" class="gallery-trigger" data-idx="' + idx + '" aria-label="' + escapeHtml(t('gallery.viewPhoto') + ': ' + item.title[lang]) + '">' +
            '<img src="' + escapeHtml(item.image) + '" alt="' + escapeHtml(item.title[lang]) + '" loading="lazy">' +
            '<span class="gallery-overlay">' +
              '<span class="gallery-card-title">' + escapeHtml(item.title[lang]) + '</span>' +
              '<span class="gallery-card-sub">' + escapeHtml(item.caption[lang]) + '</span>' +
            '</span>' +
          '</button>' +
        '</figure>'
      );
    }).join('');

    grid.querySelectorAll('.gallery-trigger').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openLightbox(parseInt(btn.getAttribute('data-idx'), 10), btn);
      });
    });
  }

  function openLightbox(index, triggerEl) {
    var modal = document.getElementById('gallery-lightbox');
    if (!modal || !state.filteredGallery.length) return;
    state.lightboxIndex = index;
    state.lastFocusedElement = triggerEl || document.activeElement;
    updateLightboxContent();
    modal.hidden = false;
    document.body.style.overflow = 'hidden';
    var closeBtn = document.getElementById('lightbox-close');
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var modal = document.getElementById('gallery-lightbox');
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    state.lightboxIndex = -1;
    document.body.style.overflow = '';
    if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
      state.lastFocusedElement.focus();
    }
  }

  function stepLightbox(delta) {
    if (!state.filteredGallery.length) return;
    var len = state.filteredGallery.length;
    state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
    updateLightboxContent();
  }

  function updateLightboxContent() {
    var item = state.filteredGallery[state.lightboxIndex];
    if (!item) return;
    var lang = state.lang;
    var imgEl = document.getElementById('lightbox-img');
    var titleEl = document.getElementById('lightbox-title');
    var descEl = document.getElementById('lightbox-desc');
    var counterEl = document.getElementById('lightbox-counter');

    if (imgEl) {
      imgEl.src = item.image;
      imgEl.alt = item.title[lang];
    }
    if (titleEl) titleEl.textContent = item.title[lang];
    if (descEl) descEl.textContent = item.caption[lang];
    if (counterEl) {
      counterEl.textContent = (state.lightboxIndex + 1) + ' ' + t('gallery.lightboxCounter') + ' ' + state.filteredGallery.length;
    }
  }

  function initLightboxEvents() {
    var closeBtn = document.getElementById('lightbox-close');
    var backdrop = document.getElementById('lightbox-backdrop');
    var prevBtn = document.getElementById('lightbox-prev');
    var nextBtn = document.getElementById('lightbox-next');
    var stage = document.getElementById('lightbox-stage');
    var modal = document.getElementById('gallery-lightbox');

    if (closeBtn) closeBtn.addEventListener('click', closeLightbox);
    if (backdrop) backdrop.addEventListener('click', closeLightbox);
    if (prevBtn) prevBtn.addEventListener('click', function () { stepLightbox(-1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { stepLightbox(1); });

    document.addEventListener('keydown', function (e) {
      if (!modal || modal.hidden) return;
      var isRtl = state.lang === 'ar';
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowRight') {
        stepLightbox(isRtl ? -1 : 1);
      } else if (e.key === 'ArrowLeft') {
        stepLightbox(isRtl ? 1 : -1);
      }
    });

    // Touch swipe support on mobile
    if (stage) {
      var touchStartX = 0;
      stage.addEventListener('touchstart', function (e) {
        if (e.changedTouches && e.changedTouches[0]) {
          touchStartX = e.changedTouches[0].screenX;
        }
      }, { passive: true });

      stage.addEventListener('touchend', function (e) {
        if (!e.changedTouches || !e.changedTouches[0]) return;
        var diff = e.changedTouches[0].screenX - touchStartX;
        if (Math.abs(diff) > 45) {
          var isRtl = state.lang === 'ar';
          if (diff < 0) stepLightbox(isRtl ? -1 : 1);
          else stepLightbox(isRtl ? 1 : -1);
        }
      }, { passive: true });
    }
  }

  /* ------------------------------------------------------------------------
     Reviews (Demonstration Content)
     ------------------------------------------------------------------------ */
  function renderReviews() {
    var grid = document.getElementById('reviews-grid');
    if (!grid) return;
    var lang = state.lang;

    grid.innerHTML = DATA.DEMO_REVIEWS.map(function (rev) {
      return (
        '<article class="review-card">' +
          '<div class="review-top">' +
            '<span class="review-highlight">' + escapeHtml(rev.highlight[lang]) + '</span>' +
            '<span class="review-demo-tag">' + escapeHtml(t('common.demoBadge')) + '</span>' +
          '</div>' +
          '<blockquote class="review-quote">“' + escapeHtml(rev.quote[lang]) + '”</blockquote>' +
          '<footer class="review-author">' +
            '<p class="review-author-name">' + escapeHtml(rev.author[lang]) + '</p>' +
            '<p class="review-author-role">' + escapeHtml(rev.role[lang]) + '</p>' +
          '</footer>' +
        '</article>'
      );
    }).join('');
  }

  /* ------------------------------------------------------------------------
     Reservation Validation & WhatsApp Workflow
     ------------------------------------------------------------------------ */
  function populateGuestOptions() {
    var select = document.getElementById('res-guests');
    if (!select) return;
    var currentVal = select.value || String(CONFIG.reservation.defaultGuests);
    var opts = [];
    for (var i = CONFIG.reservation.minGuests; i <= CONFIG.reservation.maxGuests; i++) {
      var label = i === 1
        ? i + ' ' + t('reservation.form.guestSingle')
        : i + ' ' + t('reservation.form.guestsSuffix');
      opts.push('<option value="' + i + '"' + (String(i) === currentVal ? ' selected' : '') + '>' + escapeHtml(label) + '</option>');
    }
    select.innerHTML = opts.join('');
  }

  function isValidEgyptianMobile(raw) {
    var cleaned = raw.replace(/[\s\-().]/g, '');
    return /^(?:\+?20|0020|0)?1[0125]\d{8}$/.test(cleaned);
  }

  function buildReservationMessage() {
    var name = (document.getElementById('res-name').value || '').trim() || '—';
    var phone = (document.getElementById('res-phone').value || '').trim() || '—';
    var guests = document.getElementById('res-guests').value || String(CONFIG.reservation.defaultGuests);
    var date = document.getElementById('res-date').value || '—';
    var time = document.getElementById('res-time').value || '—';
    var notes = (document.getElementById('res-notes').value || '').trim() || t('reservation.form.whatsappNoNotes');

    return [
      t('reservation.form.whatsappTemplateTitle'),
      '------------------------------',
      t('reservation.form.whatsappFieldName') + ': ' + name,
      t('reservation.form.whatsappFieldPhone') + ': ' + phone,
      t('reservation.form.whatsappFieldGuests') + ': ' + guests,
      t('reservation.form.whatsappFieldDate') + ': ' + date,
      t('reservation.form.whatsappFieldTime') + ': ' + time,
      t('reservation.form.whatsappFieldNotes') + ': ' + notes,
      '------------------------------',
      t('reservation.form.whatsappFooterNote')
    ].join('\n');
  }

  function updateReservationPreview() {
    var previewEl = document.getElementById('res-message-preview');
    if (!previewEl) return;
    previewEl.textContent = buildReservationMessage();
  }

  function setFieldError(inputId, errorId, message) {
    var inputEl = document.getElementById(inputId);
    var errEl = document.getElementById(errorId);
    if (!inputEl || !errEl) return;
    if (message) {
      inputEl.setAttribute('aria-invalid', 'true');
      errEl.textContent = message;
      errEl.hidden = false;
    } else {
      inputEl.removeAttribute('aria-invalid');
      errEl.textContent = '';
      errEl.hidden = true;
    }
  }

  function validateReservationForm() {
    var nameVal = (document.getElementById('res-name').value || '').trim();
    var phoneVal = (document.getElementById('res-phone').value || '').trim();
    var guestsVal = parseInt(document.getElementById('res-guests').value, 10);
    var dateVal = document.getElementById('res-date').value;
    var timeVal = document.getElementById('res-time').value;
    var todayISO = getTodayLocalISO();

    var firstInvalid = null;

    if (nameVal.length < 2) {
      setFieldError('res-name', 'err-res-name', t('reservation.form.validation.nameRequired'));
      firstInvalid = firstInvalid || document.getElementById('res-name');
    } else {
      setFieldError('res-name', 'err-res-name', '');
    }

    if (!isValidEgyptianMobile(phoneVal)) {
      setFieldError('res-phone', 'err-res-phone', t('reservation.form.validation.phoneRequired'));
      firstInvalid = firstInvalid || document.getElementById('res-phone');
    } else {
      setFieldError('res-phone', 'err-res-phone', '');
    }

    if (isNaN(guestsVal) || guestsVal < CONFIG.reservation.minGuests || guestsVal > CONFIG.reservation.maxGuests) {
      setFieldError('res-guests', 'err-res-guests', t('reservation.form.validation.guestsInvalid'));
      firstInvalid = firstInvalid || document.getElementById('res-guests');
    } else {
      setFieldError('res-guests', 'err-res-guests', '');
    }

    if (!dateVal) {
      setFieldError('res-date', 'err-res-date', t('reservation.form.validation.dateRequired'));
      firstInvalid = firstInvalid || document.getElementById('res-date');
    } else if (dateVal < todayISO) {
      setFieldError('res-date', 'err-res-date', t('reservation.form.validation.datePast'));
      firstInvalid = firstInvalid || document.getElementById('res-date');
    } else {
      setFieldError('res-date', 'err-res-date', '');
    }

    if (!timeVal) {
      setFieldError('res-time', 'err-res-time', t('reservation.form.validation.timeRequired'));
      firstInvalid = firstInvalid || document.getElementById('res-time');
    } else {
      setFieldError('res-time', 'err-res-time', '');
    }

    return firstInvalid;
  }

  function initReservationForm() {
    var form = document.getElementById('reservation-form');
    var dateInput = document.getElementById('res-date');
    var copyBtn = document.getElementById('res-copy-btn');
    var feedbackBox = document.getElementById('res-feedback');
    var feedbackText = document.getElementById('res-feedback-text');
    var directLink = document.getElementById('res-direct-link');

    if (dateInput) {
      var today = getTodayLocalISO();
      dateInput.setAttribute('min', today);
      if (!dateInput.value) {
        dateInput.value = today;
      }
    }

    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyToClipboard(buildReservationMessage());
      });
    }

    if (!form) return;

    ['res-name', 'res-phone', 'res-guests', 'res-date', 'res-time', 'res-notes'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.addEventListener('input', function () {
        updateReservationPreview();
        if (el.getAttribute('aria-invalid') === 'true') {
          validateReservationForm();
        }
      });
      el.addEventListener('change', function () {
        updateReservationPreview();
        if (el.getAttribute('aria-invalid') === 'true') {
          validateReservationForm();
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var firstInvalid = validateReservationForm();
      if (firstInvalid) {
        if (feedbackBox) feedbackBox.hidden = true;
        firstInvalid.focus();
        return;
      }

      var msg = buildReservationMessage();
      var waUrl = UTILS.buildWhatsAppUrl(msg);
      if (directLink) {
        directLink.setAttribute('href', waUrl);
      }

      var popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
      if (feedbackBox && feedbackText) {
        feedbackBox.hidden = false;
        if (popup) {
          feedbackBox.classList.remove('is-warning');
          feedbackText.textContent = t('reservation.form.successFeedback');
        } else {
          feedbackBox.classList.add('is-warning');
          feedbackText.textContent = t('reservation.form.popupBlockedFeedback');
        }
      }
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal & Global Listeners
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    var nodes = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
    if (!nodes.length) return;

    var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      nodes.forEach(function (n) { n.classList.add('is-visible'); });
      return;
    }

    var obs = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    nodes.forEach(function (n) { obs.observe(n); });
  }

  function initStaticControls() {
    var langBtn = document.getElementById('lang-toggle');
    if (langBtn) {
      langBtn.addEventListener('click', function () {
        applyLanguage(state.lang === 'en' ? 'ar' : 'en');
      });
    }

    var clearTrayBtn = document.getElementById('order-tray-clear');
    if (clearTrayBtn) {
      clearTrayBtn.addEventListener('click', function () {
        state.orderTray = {};
        renderMenuItems();
        renderOrderTray();
      });
    }

    var copyAddr = document.getElementById('copy-address-btn');
    if (copyAddr) {
      copyAddr.addEventListener('click', function () {
        copyToClipboard(CONFIG.location.address[state.lang]);
      });
    }

    var copyPhone = document.getElementById('copy-phone-btn');
    if (copyPhone) {
      copyPhone.addEventListener('click', function () {
        copyToClipboard(CONFIG.contact.whatsappDisplay);
      });
    }

    var footerYear = document.getElementById('footer-year');
    if (footerYear) {
      footerYear.textContent = String(new Date().getFullYear());
    }
  }

  /* ------------------------------------------------------------------------
     Boot Application
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', function () {
    initStaticControls();
    initNavigation();
    initLightboxEvents();
    initReservationForm();
    applyLanguage(state.lang);
    initScrollReveal();
  });
})();
