/**
 * Leo Café & Lounge — Bilingual Translation Dictionary (EN / AR)
 * Centralized localization strings for complete LTR (English) and RTL (Arabic) parity.
 */
(function (global) {
  'use strict';

  var LEO_I18N = {
    en: {
      meta: {
        title: 'Leo Café & Lounge | Awaken The King In You — Ismailia',
        description: 'Leo Café & Lounge in Ismailia, Egypt — specialty coffee, fresh pastries, refined indoor lounge and open-air terrace. Roman Theater, Below CYBEX Gym, Ring Road.'
      },
      common: {
        brandName: 'Leo Café & Lounge',
        slogan: 'Awaken The King In You',
        secondaryTagline: 'A Royal Escape In Every Cup',
        skipToContent: 'Skip to main content',
        langSwitchLabel: 'Switch language to Arabic',
        langButtonText: 'العربية',
        reserveNow: 'Request a Table',
        exploreMenu: 'Explore Menu',
        orderWhatsApp: 'Order via WhatsApp',
        chatWhatsApp: 'Message on WhatsApp',
        getDirections: 'Get Directions',
        copyText: 'Copy',
        copied: 'Copied',
        close: 'Close',
        previous: 'Previous',
        next: 'Next',
        demoBadge: 'Illustrative Showcase'
      },
      nav: {
        ariaLabel: 'Primary navigation',
        about: 'About',
        experience: 'Experience',
        menu: 'Menu',
        gallery: 'Gallery',
        reserve: 'Reserve',
        reviews: 'Impressions',
        contact: 'Contact',
        openMenu: 'Open navigation menu',
        closeMenu: 'Close navigation menu'
      },
      hero: {
        eyebrow: 'Ismailia · Ring Road · Roman Theater',
        titleLine1: 'Awaken The',
        titleLine2: 'King In You',
        subtitle: 'A refined café and lounge sanctuary beneath CYBEX Gym at the Roman Theater — crafted coffee, warm hospitality, sculpted interiors, and open-air serenity.',
        primaryCta: 'Request a Table',
        secondaryCta: 'Explore the Menu',
        scrollHint: 'Scroll to discover',
        photoCaption: 'Evening Facade · Leo Café & Lounge, Ismailia',
        highlight1Label: 'Atmosphere',
        highlight1Value: 'Indoor Lounge & Terrace',
        highlight2Label: 'Craft',
        highlight2Value: 'La Cimbali Espresso Bar',
        highlight3Label: 'Location',
        highlight3Value: 'Roman Theater, Ismailia'
      },
      about: {
        eyebrow: 'About Leo',
        title: 'A Royal Escape In Every Cup',
        lead: 'Designed as an inviting urban retreat in the heart of Ismailia, Leo Café & Lounge brings together architectural calm, warm hospitality, and attentive coffee craftsmanship.',
        paragraph1: 'Step inside past the sunlit glass frontage into a thoughtfully composed lounge — where curved stone-toned banquettes, living greenery, rich oxblood leather seating, and an open coffee bar invite unhurried conversation and quiet focus alike.',
        paragraph2: 'Whether you settle in beneath our signature "Awaken The King In You" wall, gather outdoors beneath amber terrace umbrellas, or stop by for an espresso and freshly sliced cake, every visit is shaped around comfort and presence.',
        quoteText: '"A royal escape in every cup — where atmosphere, craft, and hospitality meet."',
        photoAlt: 'Leo Café & Lounge interior accent wall featuring Awaken the king in you above wooden café tables and indoor greenery',
        pillar1Title: 'Architectural Calm',
        pillar1Body: 'Sculpted curved seating, warm wood tones, and natural daylight balanced with refined evening lighting.',
        pillar2Title: 'Curated Coffee Bar',
        pillar2Body: 'Precision espresso preparation on our white La Cimbali bar alongside chilled signatures and fresh patisserie.',
        pillar3Title: 'Indoor & Open-Air',
        pillar3Body: 'Choose between plush indoor lounge corners, communal island seating, or our vibrant outdoor patio.'
      },
      experience: {
        eyebrow: 'The Leo Experience',
        title: 'Spaces Crafted For Every Moment',
        subtitle: 'From quiet morning espressos at the marble bar to relaxed evening gatherings on the terrace, explore the atmosphere that defines Leo Café & Lounge.',
        cardAction: 'Reserve This Vibe'
      },
      menu: {
        eyebrow: 'Curated Selection',
        title: 'The Leo Menu',
        subtitle: 'Explore specialty espresso creations, chilled refreshments, fresh juices, hot classics, cakes, and light café bites. Select any item to initiate an order directly on WhatsApp.',
        demoNoticeTitle: 'Demonstration Menu & Illustrative Prices',
        demoNoticeBody: 'Items and prices shown in EGP below are demonstration showcase content. Please confirm live availability and daily pricing directly with Leo Café & Lounge via WhatsApp.',
        allCategories: 'All Selections',
        itemCountSuffix: 'items',
        addToTray: 'Add to Order',
        addedToTray: 'Added',
        trayTitle: 'Your WhatsApp Order Selection',
        trayEmpty: 'Select items or click "Order via WhatsApp" on any item.',
        trayClear: 'Clear',
        traySendAll: 'Send Full Order on WhatsApp',
        trayTotalLabel: 'Estimated Demo Total',
        whatsappSingleGreeting: 'Hello Leo Café & Lounge, I would like to inquire/order:',
        whatsappMultiGreeting: 'Hello Leo Café & Lounge, I would like to request the following selection:',
        whatsappItemLine: 'Item',
        whatsappPriceNote: '(Listed demo price)',
        whatsappClosing: 'Please confirm availability and current pricing. Thank you.'
      },
      gallery: {
        eyebrow: 'Visual Tour',
        title: 'Inside Leo Café & Lounge',
        subtitle: 'Authentic photography of our Ismailia lounge — from evening illuminated signage and marble espresso bar craftsmanship to sunlit terrace afternoons.',
        filterAll: 'All Photos',
        filterInterior: 'Interior Lounge',
        filterOutdoor: 'Outdoor Terrace',
        filterBarPastry: 'Bar & Patisserie',
        filterExterior: 'Facade & Details',
        viewPhoto: 'Open photograph in lightbox',
        lightboxCounter: 'of'
      },
      reservation: {
        eyebrow: 'Table Requests',
        title: 'Reserve Your Lounge Moment',
        subtitle: 'Send a table request directly to our hospitality team on WhatsApp with your preferred date, time, and guest count.',
        requestNoticeTitle: 'Request-Based Booking',
        requestNoticeBody: 'Submitting this form opens WhatsApp with your pre-filled reservation details. Your booking is only confirmed once a member of the Leo Café & Lounge team replies to confirm.',
        imageCaption: 'Crafted Hospitality · Roman Theater, Ismailia',
        imageAlt: 'View through white interior archway framing the Leo lion emblem and modern ceiling lighting',
        form: {
          nameLabel: 'Full Name',
          namePlaceholder: 'e.g., Karim Mahmoud',
          phoneLabel: 'Egyptian Mobile Number',
          phonePlaceholder: '010XXXXXXXX or +2010XXXXXXXX',
          guestsLabel: 'Number of Guests',
          guestsSuffix: 'Guests',
          guestSingle: 'Guest',
          dateLabel: 'Preferred Date',
          timeLabel: 'Preferred Time',
          notesLabel: 'Preferences or Notes (Optional)',
          notesPlaceholder: 'Indoor lounge, outdoor terrace, quiet corner, celebration...',
          submitBtn: 'Send Request via WhatsApp',
          copyFallbackBtn: 'Copy Request Text',
          previewTitle: 'Formatted WhatsApp Request Preview',
          validation: {
            nameRequired: 'Please enter your full name (at least 2 characters).',
            phoneRequired: 'Please enter a valid Egyptian mobile number (e.g. 01012345678 or +201012345678).',
            guestsInvalid: 'Please choose between 1 and 20 guests.',
            dateRequired: 'Please select a reservation date.',
            datePast: 'Please select today or a future date.',
            timeRequired: 'Please select a preferred arrival time.'
          },
          successFeedback: 'Your reservation request has been prepared and WhatsApp is opening. Please press Send inside WhatsApp to deliver your request — our team will reply to confirm availability.',
          popupBlockedFeedback: 'Your browser blocked opening WhatsApp automatically. Use the direct button below or copy your prepared request text.',
          openPreparedLink: 'Open WhatsApp Now',
          whatsappTemplateTitle: 'Table Reservation Request — Leo Café & Lounge',
          whatsappFieldName: 'Guest Name',
          whatsappFieldPhone: 'Phone',
          whatsappFieldGuests: 'Party Size',
          whatsappFieldDate: 'Date',
          whatsappFieldTime: 'Time',
          whatsappFieldNotes: 'Notes',
          whatsappNoNotes: 'None',
          whatsappFooterNote: 'Kindly let me know once this table request is confirmed.'
        }
      },
      reviews: {
        eyebrow: 'Guest Atmosphere',
        title: 'Impressions & Voices',
        subtitle: 'Illustrative hospitality impressions reflecting the atmosphere, coffee bar, and lounge setting at Leo Café & Lounge.',
        disclaimerBadge: 'Demonstration Content',
        disclaimerText: 'The quotes below are illustrative demonstration testimonials created to preview the layout and do not represent published or verified customer reviews.'
      },
      contact: {
        eyebrow: 'Visit Us',
        title: 'Find Leo Café & Lounge',
        subtitle: 'Located at the Roman Theater on Ring Road, directly below CYBEX Gym in Ismailia. Reach us directly on WhatsApp for inquiries, orders, or table requests.',
        addressLabel: 'Address',
        whatsappLabel: 'WhatsApp Direct',
        hoursLabel: 'Inquiries & Availability',
        hoursNote: 'Message us directly on WhatsApp for today’s operating hours and live table availability.',
        directionsCta: 'Open in Google Maps',
        whatsappCta: 'Chat on WhatsApp',
        copyAddress: 'Copy Address',
        copyPhone: 'Copy Number',
        mapCardTitle: 'Google Maps Directions',
        mapCardDesc: 'Google Maps short links cannot be embedded securely as an inline map frame without third-party APIs; launch the verified Google Maps pin directly for live GPS routing to Leo Café & Lounge.',
        entranceAlt: 'Daytime storefront entrance of Leo Café & Lounge showing illuminated logo, outdoor hanging chair, and terrace seating'
      },
      footer: {
        navigationHeading: 'Explore',
        contactHeading: 'Location & Contact',
        whatsappDirect: 'Direct WhatsApp',
        mapsLink: 'View Google Maps Pin',
        backToTop: 'Back to top',
        copyright: 'Leo Café & Lounge. All rights reserved.',
        craftedNote: 'Ismailia, Egypt · Bilingual Digital Hospitality Experience'
      },
      floatingWhatsApp: {
        ariaLabel: 'Contact Leo Café & Lounge on WhatsApp',
        tooltip: 'Order or Reserve on WhatsApp'
      }
    },

    ar: {
      meta: {
        title: 'ليو كافيه آند لاونج | أيقظ الملك بداخلك — الإسماعيلية',
        description: 'ليو كافيه آند لاونج في الإسماعيلية، مصر — قهوة مختصة، حلويات طازجة، لاونج داخلي أنيق وتراس خارجي. المسرح الروماني، أسفل جيم CYBEX، الطريق الدائري.'
      },
      common: {
        brandName: 'ليو كافيه آند لاونج',
        slogan: 'أيقظ الملك بداخلك',
        secondaryTagline: 'ملاذٌ ملكي في كل فنجان',
        skipToContent: 'انتقل إلى المحتوى الرئيسي',
        langSwitchLabel: 'Switch language to English',
        langButtonText: 'English',
        reserveNow: 'اطلب حجز طاولة',
        exploreMenu: 'تصفح المنيو',
        orderWhatsApp: 'اطلب عبر واتساب',
        chatWhatsApp: 'تواصل عبر واتساب',
        getDirections: 'الاتجاهات على الخريطة',
        copyText: 'نسخ',
        copied: 'تم النسخ',
        close: 'إغلاق',
        previous: 'السابق',
        next: 'التالي',
        demoBadge: 'محتوى استعراضي'
      },
      nav: {
        ariaLabel: 'القائمة الرئيسية',
        about: 'عن ليو',
        experience: 'التجربة',
        menu: 'المنيو',
        gallery: 'المعرض',
        reserve: 'الحجز',
        reviews: 'الآراء',
        contact: 'تواصل معنا',
        openMenu: 'فتح قائمة التنقل',
        closeMenu: 'إغلاق قائمة التنقل'
      },
      hero: {
        eyebrow: 'الإسماعيلية · الطريق الدائري · المسرح الروماني',
        titleLine1: 'أيقظ الملك',
        titleLine2: 'بداخلك',
        subtitle: 'وجهة راقية للقهوة واللاونج في المسرح الروماني أسفل جيم CYBEX — قهوة مُحضّرة بإتقان، ضيافة دافئة، تصميم داخلي أنيق، وجلسات خارجية هادئة.',
        primaryCta: 'اطلب حجز طاولة',
        secondaryCta: 'استكشف المنيو',
        scrollHint: 'مرّر لاكتشاف المزيد',
        photoCaption: 'الواجهة المسائية · ليو كافيه آند لاونج، الإسماعيلية',
        highlight1Label: 'الأجواء',
        highlight1Value: 'لاونج داخلي وتراس خارجي',
        highlight2Label: 'التحضير',
        highlight2Value: 'بار إسبريسو لا سيمبالي',
        highlight3Label: 'الموقع',
        highlight3Value: 'المسرح الروماني، الإسماعيلية'
      },
      about: {
        eyebrow: 'عن ليو',
        title: 'ملاذٌ ملكي في كل فنجان',
        lead: 'صُمّم ليو كافيه آند لاونج ليكون مساحةً حضرية راقية في قلب الإسماعيلية، يجمع بين الهدوء المعماري وحسن الضيافة وإتقان تحضير القهوة.',
        paragraph1: 'تجاوز الواجهة الزجاجية المضيئة نحو لاونج متوازن التفاصيل — حيث الجلسات المنحنية بدرجات الحجر الهادئة، والنباتات الطبيعية، والأرائك الجلدية الداكنة، وبار القهوة الرخامي الذي يرحب بلحظات التركيز أو اللقاءات الهادئة.',
        paragraph2: 'سواء اخترت الجلوس أمام جدارنا المميز «Awaken the king in you»، أو الاستمتاع بأجواء التراس الخارجي تحت المظلات الدافئة، أو التوقف لاحتساء فنجان قهوة مع قطعة كيك طازجة، فإن كل تفصيل مُعدّ لراحتك.',
        quoteText: '«ملاذٌ ملكي في كل فنجان — حيث تلتقي الأجواء الراقية بفن القهوة والضيافة.»',
        photoAlt: 'جدار داخلي في ليو كافيه آند لاونج يحمل عبارة Awaken the king in you فوق طاولات خشبية ونباتات خضراء',
        pillar1Title: 'هدوء معماري',
        pillar1Body: 'جلسات منحنية بتصميم عصري، لمسات خشبية دافئة، وإضاءة نهارية متوازنة مع إضاءة مسائية هادئة.',
        pillar2Title: 'بار قهوة متكامل',
        pillar2Body: 'تحضير دقيق للإسبريسو على ماكينة La Cimbali إلى جانب المشروبات الباردة والحلويات الطازجة.',
        pillar3Title: 'جلسات داخلية وخارجية',
        pillar3Body: 'اختر بين ركن اللاونج الداخلي المريح، الجلسات المركزية، أو التراس المفتوح في الهواء الطلق.'
      },
      experience: {
        eyebrow: 'تجربة ليو',
        title: 'مساحات مُصمّمة لكل لحظة',
        subtitle: 'من قهوة الصباح الهادئة عند البار الرخامي إلى أمسيات الأصدقاء في التراس، استكشف الأجواء التي تميز ليو كافيه آند لاونج.',
        cardAction: 'احجز هذه الأجواء'
      },
      menu: {
        eyebrow: 'اختياراتنا',
        title: 'قائمة ليو',
        subtitle: 'استعرض تشكيلة القهوة المختصة، المشروبات الباردة، العصائر الطازجة، المشروبات الساخنة، الحلويات، والوجبات الخفيفة. يمكنك طلب أي صنف مباشرة عبر واتساب.',
        demoNoticeTitle: 'قائمة وأسعار استعراضية للتوضيح',
        demoNoticeBody: 'الأصناف والأسعار المعروضة بالجنيه المصري أدناه هي أمثلة استعراضية لتجربة الموقع، ويتم تأكيد التوافر الفعلي والأسعار الحالية مباشرة عبر واتساب أو داخل الكافيه.',
        allCategories: 'كل الأصناف',
        itemCountSuffix: 'أصناف',
        addToTray: 'أضف للطلب',
        addedToTray: 'تمت الإضافة',
        trayTitle: 'ملخص طلبك عبر واتساب',
        trayEmpty: 'اختر الأصناف أو اضغط «اطلب عبر واتساب» على أي منتج.',
        trayClear: 'مسح',
        traySendAll: 'إرسال الطلب الكامل عبر واتساب',
        trayTotalLabel: 'الإجمالي التقديري (استعراضي)',
        whatsappSingleGreeting: 'مرحباً ليو كافيه آند لاونج، أود الاستفسار / طلب:',
        whatsappMultiGreeting: 'مرحباً ليو كافيه آند لاونج، أود طلب الأصناف التالية:',
        whatsappItemLine: 'الصنف',
        whatsappPriceNote: '(سعر استعراضي معروض)',
        whatsappClosing: 'برجاء تأكيد التوافر والسعر الحالي. شكراً لكم.'
      },
      gallery: {
        eyebrow: 'جولة مصوّرة',
        title: 'داخل ليو كافيه آند لاونج',
        subtitle: 'صور حقيقية لمكاننا في الإسماعيلية — من الواجهة المضيئة ليلاً وبار الإسبريسو الرخامي إلى جلسات التراس المشمسة.',
        filterAll: 'كل الصور',
        filterInterior: 'اللاونج الداخلي',
        filterOutdoor: 'التراس الخارجي',
        filterBarPastry: 'البار والحلويات',
        filterExterior: 'الواجهة والتفاصيل',
        viewPhoto: 'فتح الصورة في العارض',
        lightboxCounter: 'من'
      },
      reservation: {
        eyebrow: 'طلبات الحجز',
        title: 'اطلب حجز طاولتك',
        subtitle: 'أرسل طلب حجز مباشرة إلى فريق الضيافة عبر واتساب مع تحديد التاريخ والوقت وعدد الضيوف.',
        requestNoticeTitle: 'الحجز بنظام الطلب والتأكيد',
        requestNoticeBody: 'إرسال هذا النموذج يفتح محادثة واتساب برسالة تحتوي على بيانات طلبك الجاهزة. يتم تأكيد الحجز فقط بعد رد فريق ليو كافيه آند لاونج.',
        imageCaption: 'ضيافة متقنة · المسرح الروماني، الإسماعيلية',
        imageAlt: 'لقطة عبر القوس الداخلي الأبيض تُظهر شعار الأسد الخاص بليو كافيه والإضاءة الحديثة',
        form: {
          nameLabel: 'الاسم الكامل',
          namePlaceholder: 'مثال: كريم محمود',
          phoneLabel: 'رقم الموبايل المصري',
          phonePlaceholder: '010XXXXXXXX أو +2010XXXXXXXX',
          guestsLabel: 'عدد الضيوف',
          guestsSuffix: 'ضيوف',
          guestSingle: 'ضيف',
          dateLabel: 'التاريخ المفضل',
          timeLabel: 'الوقت المفضل',
          notesLabel: 'ملاحظات أو تفضيلات الجلوس (اختياري)',
          notesPlaceholder: 'لاونج داخلي، تراس خارجي، ركن هادئ، مناسبة خاصة...',
          submitBtn: 'إرسال الطلب عبر واتساب',
          copyFallbackBtn: 'نسخ نص الطلب',
          previewTitle: 'معاينة رسالة واتساب الجاهزة',
          validation: {
            nameRequired: 'يرجى إدخال الاسم الكامل (حرفان على الأقل).',
            phoneRequired: 'يرجى إدخال رقم موبايل مصري صحيح (مثل 01012345678 أو +201012345678).',
            guestsInvalid: 'يرجى اختيار عدد ضيوف بين 1 و 20.',
            dateRequired: 'يرجى تحديد تاريخ الحجز.',
            datePast: 'يرجى اختيار تاريخ اليوم أو تاريخ قادم.',
            timeRequired: 'يرجى تحديد وقت الوصول المفضل.'
          },
          successFeedback: 'تم تجهيز طلب الحجز وفتح واتساب. يرجى الضغط على زر الإرسال داخل واتساب لإيصال الطلب — وسيرد عليكم فريقنا لتأكيد التوافر.',
          popupBlockedFeedback: 'قام المتصفح بمنع فتح واتساب تلقائياً. يمكنك استخدام الزر المباشر أدناه أو نسخ نص الطلب الجاهز.',
          openPreparedLink: 'افتح واتساب الآن',
          whatsappTemplateTitle: 'طلب حجز طاولة — ليو كافيه آند لاونج',
          whatsappFieldName: 'الاسم',
          whatsappFieldPhone: 'رقم الهاتف',
          whatsappFieldGuests: 'عدد الضيوف',
          whatsappFieldDate: 'التاريخ',
          whatsappFieldTime: 'الوقت',
          whatsappFieldNotes: 'ملاحظات',
          whatsappNoNotes: 'لا توجد',
          whatsappFooterNote: 'أرجو إبلاغي عند تأكيد طلب الحجز.'
        }
      },
      reviews: {
        eyebrow: 'انطباعات المكان',
        title: 'آراء وانطباعات استعراضية',
        subtitle: 'انطباعات تجريبية تعكس تجربة الضيافة والأجواء وبار القهوة داخل ليو كافيه آند لاونج.',
        disclaimerBadge: 'محتوى تجريبي استعراضي',
        disclaimerText: 'العبارات المعروضة أدناه نصوص استعراضية توضيحية لتصميم الصفحة ولا تمثل تقييمات حقيقية موثقة لعملاء.'
      },
      contact: {
        eyebrow: 'تفضل بزيارتنا',
        title: 'موقع ليو كافيه آند لاونج',
        subtitle: 'نرحب بكم في المسرح الروماني على الطريق الدائري، أسفل جيم CYBEX بالإسماعيلية. تواصلوا معنا مباشرة عبر واتساب للطلبات أو الاستفسارات أو الحجز.',
        addressLabel: 'العنوان',
        whatsappLabel: 'واتساب المباشر',
        hoursLabel: 'الاستفسارات والتوافر',
        hoursNote: 'راسلنا مباشرة عبر واتساب لمعرفة مواعيد العمل اليومية وتوافر الطاولات.',
        directionsCta: 'فتح الموقع على خرائط جوجل',
        whatsappCta: 'تحدث معنا على واتساب',
        copyAddress: 'نسخ العنوان',
        copyPhone: 'نسخ الرقم',
        mapCardTitle: 'الاتجاهات عبر خرائط جوجل',
        mapCardDesc: 'لا يمكن تضمين روابط خرائط جوجل المختصرة كخريطة تفاعلية مباشرة دون مفاتيح API خارجية؛ افتح موقع الكافيه الموثّق مباشرة على خرائط جوجل للحصول على مسار GPS دقيق.',
        entranceAlt: 'الواجهة النهارية لمدخل ليو كافيه آند لاونج مع الشعار المضيء والكرسي المعلق وجلسات التراس'
      },
      footer: {
        navigationHeading: 'روابط سريعة',
        contactHeading: 'الموقع والتواصل',
        whatsappDirect: 'واتساب المباشر',
        mapsLink: 'عرض الموقع على خرائط جوجل',
        backToTop: 'العودة للأعلى',
        copyright: 'ليو كافيه آند لاونج. جميع الحقوق محفوظة.',
        craftedNote: 'الإسماعيلية، مصر · تجربة ضيافة رقمية ثنائية اللغة'
      },
      floatingWhatsApp: {
        ariaLabel: 'تواصل مع ليو كافيه آند لاونج عبر واتساب',
        tooltip: 'اطلب أو احجز عبر واتساب'
      }
    }
  };

  global.LEO_I18N = LEO_I18N;
})(window);
