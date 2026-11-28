/**
 * Leo Café & Lounge — Centralized Brand & Business Configuration
 * All business contact details, location references, and WhatsApp URL builders
 * are defined in one place to avoid hardcoding across templates or scripts.
 */
(function (global) {
  'use strict';

  var LEO_CONFIG = {
    brand: {
      name: {
        en: 'Leo Café & Lounge',
        ar: 'ليو كافيه آند لاونج'
      },
      shortName: {
        en: 'LEO',
        ar: 'ليو'
      },
      slogan: {
        en: 'Awaken The King In You',
        ar: 'أيقظ الملك بداخلك'
      },
      secondaryTagline: {
        en: 'A Royal Escape In Every Cup',
        ar: 'ملاذٌ ملكي في كل فنجان'
      },
      category: {
        en: 'Specialty Coffee & Lounge',
        ar: 'قهوة مختصة ولاونج'
      }
    },
    location: {
      address: {
        en: 'Roman Theater, Below CYBEX Gym, Ring Road, Ismailia, Egypt',
        ar: 'المسرح الروماني، أسفل جيم CYBEX، الطريق الدائري، الإسماعيلية، مصر'
      },
      city: {
        en: 'Ismailia, Egypt',
        ar: 'الإسماعيلية، مصر'
      },
      mapsUrl: 'https://maps.app.goo.gl/FVs62WEcy17E1Tm4A',
      // Approximate Ismailia Ring Road / Roman Theater search query for static map preview link
      mapsDirectionsLabel: {
        en: 'Roman Theater, Ring Road, Ismailia',
        ar: 'المسرح الروماني، الطريق الدائري، الإسماعيلية'
      }
    },
    contact: {
      whatsappDisplay: '+201097084511',
      whatsappDigits: '201097084511',
      phoneTel: 'tel:+201097084511'
    },
    currency: {
      code: 'EGP',
      symbol: {
        en: 'EGP',
        ar: 'ج.م'
      }
    },
    storageKeys: {
      language: 'leo_cafe_lang'
    },
    reservation: {
      minGuests: 1,
      maxGuests: 20,
      defaultGuests: 2
    }
  };

  /**
   * Build a properly encoded WhatsApp click-to-chat URL.
   * @param {string} message - Plain text message to prefill in WhatsApp.
   * @returns {string} Valid wa.me URL.
   */
  function buildWhatsAppUrl(message) {
    var base = 'https://wa.me/' + LEO_CONFIG.contact.whatsappDigits;
    if (!message) {
      return base;
    }
    return base + '?text=' + encodeURIComponent(message);
  }

  /**
   * Format a numeric price in EGP according to active locale.
   * @param {number} amount
   * @param {'en'|'ar'} lang
   * @returns {string}
   */
  function formatPrice(amount, lang) {
    var locale = lang === 'ar' ? 'ar-EG' : 'en-EG';
    var formattedNumber = new Intl.NumberFormat(locale).format(amount);
    return formattedNumber + ' ' + LEO_CONFIG.currency.symbol[lang];
  }

  global.LEO_CONFIG = LEO_CONFIG;
  global.LeoUtils = {
    buildWhatsAppUrl: buildWhatsAppUrl,
    formatPrice: formatPrice
  };
})(window);
