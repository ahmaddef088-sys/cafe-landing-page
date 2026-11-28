/**
 * Leo Café & Lounge — Structured Content & Menu Datasets
 * All real photography is sourced from assets/images/cafe/.
 * All menu product visuals live in assets/images/menu/.
 * Menu prices and testimonial entries are clearly flagged as illustrative demonstration content.
 */
(function (global) {
  'use strict';

  var MENU_CATEGORIES = [
    {
      id: 'specialty-coffee',
      label: { en: 'Specialty Coffee', ar: 'القهوة المختصة' }
    },
    {
      id: 'cold-drinks',
      label: { en: 'Cold Drinks', ar: 'المشروبات الباردة' }
    },
    {
      id: 'fresh-juices',
      label: { en: 'Fresh Juices', ar: 'العصائر الطازجة' }
    },
    {
      id: 'hot-beverages',
      label: { en: 'Hot Beverages', ar: 'المشروبات الساخنة' }
    },
    {
      id: 'desserts-bakery',
      label: { en: 'Desserts & Bakery', ar: 'الحلويات والمخبوزات' }
    },
    {
      id: 'food-bites',
      label: { en: 'Food & Light Bites', ar: 'المأكولات والوجبات الخفيفة' }
    }
  ];

  var MENU_ITEMS = [
    // 1. Specialty Coffee
    {
      id: 'cappuccino',
      category: 'specialty-coffee',
      name: { en: 'Signature Cappuccino', ar: 'كابتشينو سيجنتشر' },
      description: {
        en: 'Rich double espresso extracted on our La Cimbali bar, crowned with velvety steamed milk micro-foam.',
        ar: 'إسبريسو مزدوج غني مُستخلص على بار لا سيمبالي ومُغطى برغوة حليب مخملية ناعمة.'
      },
      price: 95,
      isDemoPrice: true,
      badge: { en: 'Bar Favorite', ar: 'مفضل البار' },
      image: 'assets/images/menu/cappuccino.jpg'
    },
    {
      id: 'spanish-latte',
      category: 'specialty-coffee',
      name: { en: 'Leo Spanish Latte', ar: 'ليو سبانيش لاتيه' },
      description: {
        en: 'Balanced espresso poured over chilled milk and lightly caramelized cream for a smooth, layered sweetness.',
        ar: 'إسبريسو متوازن يُسكب فوق حليب بارد وكريمة محلاة بخفة لمذاق ناعم ومتناغم.'
      },
      price: 120,
      isDemoPrice: true,
      badge: { en: 'Signature', ar: 'مميز' },
      image: 'assets/images/menu/spanish-latte.jpg'
    },
    {
      id: 'v60-pourover',
      category: 'specialty-coffee',
      name: { en: 'V60 Filter Pour-Over', ar: 'قهوة V60 المقطرة' },
      description: {
        en: 'Hand-brewed single-origin filter coffee highlighting clean floral aromatics and crisp roasted notes.',
        ar: 'قهوة مقطرة يدوياً تُبرز النكهات العطرية الصافية واللمسات المحمصة المتوازنة.'
      },
      price: 115,
      isDemoPrice: true,
      badge: { en: 'Single Origin', ar: 'أحادي المنشأ' },
      image: 'assets/images/menu/v60-pourover.jpg'
    },

    // 2. Cold Drinks
    {
      id: 'iced-americano',
      category: 'cold-drinks',
      name: { en: 'Iced Americano', ar: 'آيس أمريكانو' },
      description: {
        en: 'Crisp double-shot espresso poured slowly over clear ice cubes and chilled filtered water.',
        ar: 'شوت مزدوج من الإسبريسو المنعش يُسكب ببطء فوق مكعبات الثلج والماء المبرد.'
      },
      price: 85,
      isDemoPrice: true,
      badge: null,
      image: 'assets/images/menu/iced-americano.jpg'
    },
    {
      id: 'coffee-frappe',
      category: 'cold-drinks',
      name: { en: 'Classic Coffee Frappé', ar: 'كوفي فرابيه كلاسيك' },
      description: {
        en: 'Velvety blended espresso frappe finished with airy cream and subtle dark cocoa dusting.',
        ar: 'فرابيه إسبريسو مخفوق بقوام كريمي مع لمسة كاكاو داكن خفيفة على الوجه.'
      },
      price: 125,
      isDemoPrice: true,
      badge: { en: 'House Chill', ar: 'الأكثر طلباً' },
      image: 'assets/images/menu/coffee-frappe.jpg'
    },
    {
      id: 'iced-mocha',
      category: 'cold-drinks',
      name: { en: 'Iced Chocolate Mocha', ar: 'آيس شوكليت موكا' },
      description: {
        en: 'Chilled espresso folded with rich dark chocolate syrup and cold milk over ice.',
        ar: 'إسبريسو مثلج ممزوج بصوص الشوكولاتة الداكنة الغنية والحليب البارد.'
      },
      price: 120,
      isDemoPrice: true,
      badge: null,
      image: 'assets/images/menu/iced-mocha.jpg'
    },

    // 3. Fresh Juices
    {
      id: 'fresh-strawberry',
      category: 'fresh-juices',
      name: { en: 'Fresh Strawberry Blend', ar: 'عصير فراولة طازج' },
      description: {
        en: 'Cold-blended seasonal strawberries served chilled with bright natural berry richness.',
        ar: 'فراولة موسمية طازجة مخفوقة باردة بنكهة طبيعية غنية ومنعشة.'
      },
      price: 95,
      isDemoPrice: true,
      badge: { en: 'Seasonal Fresh', ar: 'طازج موسمي' },
      image: 'assets/images/menu/fresh-strawberry.jpg'
    },
    {
      id: 'mango-cooler',
      category: 'fresh-juices',
      name: { en: 'Ismailia Mango Cooler', ar: 'مانجو الإسماعيلية الطازج' },
      description: {
        en: 'Lush golden mango blended to order for a smooth, sunlit Egyptian classic.',
        ar: 'مانجو ذهبية غنية تُحضر طازجة عند الطلب بنكهة كلاسيكية أصيلة.'
      },
      price: 105,
      isDemoPrice: true,
      badge: { en: 'Local Favorite', ar: 'مفضل محلي' },
      image: 'assets/images/menu/mango-cooler.jpg'
    },
    {
      id: 'mint-lemonade',
      category: 'fresh-juices',
      name: { en: 'Crushed Mint Lemonade', ar: 'ليمون بالنعناع الطازج' },
      description: {
        en: 'Freshly pressed lemon balanced with fragrant garden mint leaves and crushed ice.',
        ar: 'عصير ليمون طازج ممزوج بأوراق النعناع العطرية والثلج المجروش.'
      },
      price: 80,
      isDemoPrice: true,
      badge: null,
      image: 'assets/images/menu/mint-lemonade.jpg'
    },

    // 4. Hot Beverages
    {
      id: 'hot-chocolate',
      category: 'hot-beverages',
      name: { en: 'Belgian Hot Chocolate', ar: 'هوت شوكليت بلجيكي' },
      description: {
        en: 'Deep dark cocoa melted into steamed milk and crowned with silky chocolate curls.',
        ar: 'كاكاو داكن غني ممزوج بالحليب الساخن ومزين برقائق الشوكولاتة الناعمة.'
      },
      price: 110,
      isDemoPrice: true,
      badge: { en: 'Evening Classic', ar: 'كلاسيكي دافئ' },
      image: 'assets/images/menu/hot-chocolate.jpg'
    },
    {
      id: 'vanilla-steam',
      category: 'hot-beverages',
      name: { en: 'Warm Vanilla Steam', ar: 'فانيليا ستيم دافئة' },
      description: {
        en: 'Comforting steamed milk infused with aromatic vanilla bean notes and gentle foam.',
        ar: 'حليب مبخر دافئ منكّه بعطر الفانيليا الفاخرة مع رغوة ناعمة خفيفة.'
      },
      price: 85,
      isDemoPrice: true,
      badge: null,
      image: 'assets/images/menu/vanilla-steam.jpg'
    },
    {
      id: 'spiced-chai',
      category: 'hot-beverages',
      name: { en: 'Spiced Cardamom Chai Latte', ar: 'شاي لاتيه بالهيل والتوابل' },
      description: {
        en: 'Slow-steeped black tea with warm cardamom and cinnamon folded under creamy milk foam.',
        ar: 'شاي أسود مخمّر ببطء مع الهيل والقرفة الدافئة ورغوة الحليب الكريمية.'
      },
      price: 95,
      isDemoPrice: true,
      badge: null,
      image: 'assets/images/menu/spiced-chai.jpg'
    },

    // 5. Desserts & Bakery
    {
      id: 'cheesecake',
      category: 'desserts-bakery',
      name: { en: 'Classic Baked Cheesecake', ar: 'تشيز كيك كلاسيك مخبوزة' },
      description: {
        en: 'Silky baked cream cheese slice on a crisp golden biscuit base — a signature showcase favorite.',
        ar: 'شريحة تشيز كيك مخبوزة بقوام حريري فوق قاعدة بسكويت ذهبية مقرمشة.'
      },
      price: 135,
      isDemoPrice: true,
      badge: { en: 'Pastry Showcase', ar: 'من ركن الحلويات' },
      image: 'assets/images/menu/cheesecake.jpg'
    },
    {
      id: 'chocolate-fudge',
      category: 'desserts-bakery',
      name: { en: 'Dark Chocolate Fudge Cake', ar: 'كيك فادج الشوكولاتة الداكنة' },
      description: {
        en: 'Moist dark sponge layered with glossy cocoa ganache and roasted hazelnut texture.',
        ar: 'طبقات كيك الشوكولاتة الرطبة المغطاة بجاناش الكاكاو اللامع ولمسة البندق المحمص.'
      },
      price: 145,
      isDemoPrice: true,
      badge: { en: 'Chef Pairing', ar: 'مثالي مع القهوة' },
      image: 'assets/images/menu/chocolate-fudge.jpg'
    },
    {
      id: 'red-velvet',
      category: 'desserts-bakery',
      name: { en: 'Red Velvet Cream Cake', ar: 'كيك ريد فيلفيت بالكريمة' },
      description: {
        en: 'Tender crimson cocoa sponge finished with balanced cream cheese frosting.',
        ar: 'كيك ريد فيلفيت ناعم بطبقات من كريمة الجبن المخفوقة المتوازنة.'
      },
      price: 140,
      isDemoPrice: true,
      badge: null,
      image: 'assets/images/menu/red-velvet.jpg'
    },

    // 6. Food & Light Bites
    {
      id: 'chicken-panini',
      category: 'food-bites',
      name: { en: 'Grilled Chicken Ciabatta', ar: 'تشياباتا الدجاج المشوي' },
      description: {
        en: 'Artisan ciabatta pressed warm with herb-marinated chicken, fresh greens, tomato, and melted cheese.',
        ar: 'خبز تشياباتا محمص محشو بدجاج متبل بالأعشاب مع خضروات طازجة وجبن ذائب.'
      },
      price: 165,
      isDemoPrice: true,
      badge: { en: 'Freshly Pressed', ar: 'يُحضر طازجاً' },
      image: 'assets/images/menu/chicken-panini.jpg'
    },
    {
      id: 'artisan-ciabatta',
      category: 'food-bites',
      name: { en: 'Smoked Salmon & Avocado Ciabatta', ar: 'تشياباتا السلمون والأفوكادو' },
      description: {
        en: 'Crusty artisan ciabatta layered with smoked salmon, smooth cream cheese, mashed avocado, and crisp greens.',
        ar: 'خبز تشياباتا مقرمش محشو بالسلمون المدخن وجبن الكريمة والأفوكادو المهروس مع سلطة خضراء.'
      },
      price: 175,
      isDemoPrice: true,
      badge: null,
      image: 'assets/images/menu/artisan-ciabatta.jpg'
    },
    {
      id: 'butter-croissant',
      category: 'food-bites',
      name: { en: 'Artisanal Butter Croissant', ar: 'كرواسون الزبدة الفرنسي' },
      description: {
        en: 'Flaky, golden laminated pastry baked crisp outside and tender inside for morning coffee pairings.',
        ar: 'مخبوزات مورّقة ذهبية ومقرمشة من الخارج وهشة من الداخل تلائم قهوة الصباح.'
      },
      price: 75,
      isDemoPrice: true,
      badge: { en: 'Morning Bakery', ar: 'مخبوزات الصباح' },
      image: 'assets/images/menu/butter-croissant.jpg'
    }
  ];

  var EXPERIENCE_PILLARS = [
    {
      id: 'lounge-sanctuary',
      tag: { en: '01 · Sculpted Lounge', ar: '٠١ · اللاونج الداخلي' },
      title: { en: 'Curved Calm & Daylight', ar: 'تصميم منحني وإضاءة طبيعية' },
      description: {
        en: 'Sweeping stone-toned banquettes, indoor trees, and warm linear ceiling light create an unhurried sanctuary for conversation or solo clarity.',
        ar: 'جلسات منحنية بدرجات هادئة مع نباتات داخلية وإضاءة معمارية دافئة تمنحك مساحة مثالية للحديث أو التركيز.'
      },
      image: 'assets/images/cafe/experience-lounge-overview.jpg',
      alt: {
        en: 'Wide view of Leo Café & Lounge interior featuring curved seating, indoor trees, linear lighting, and marble bar',
        ar: 'إطلالة شاملة للصالات الداخلية في ليو كافيه آند لاونج مع الجلسات المنحنية والنباتات والإضاءة الخطية'
      },
      featured: true
    },
    {
      id: 'royal-corner',
      tag: { en: '02 · Royal Corner', ar: '٠٢ · الركن الملكي' },
      title: { en: 'A Royal Escape In Every Cup', ar: 'ملاذٌ ملكي في كل فنجان' },
      description: {
        en: 'Plush oxblood leather modular seating paired with warm walnut armchairs and textured concrete walls.',
        ar: 'أريكة جلدية فاخرة بلون عنابي عميق مع كراسي خشبية دافئة وجدار حجري بتفاصيل راقية.'
      },
      image: 'assets/images/cafe/experience-royal-corner.jpg',
      alt: {
        en: 'Burgundy tufted sofa and walnut armchairs beneath A royal escape in every cup wall signage',
        ar: 'أريكة عنابية فاخرة وكراسي خشبية أسفل جدار يحمل عبارة A royal escape in every cup'
      },
      featured: false
    },
    {
      id: 'coffee-craft',
      tag: { en: '03 · Espresso & Pastry Bar', ar: '٠٣ · بار القهوة والحلويات' },
      title: { en: 'La Cimbali Craftsmanship', ar: 'إتقان لا سيمبالي والحلويات' },
      description: {
        en: 'A sculptural marble-topped coffee bar housing our espresso station, curated syrups, and chilled pastry showcase.',
        ar: 'بار رخامي بتصميم منحوت يضم ماكينة الإسبريسو الاحترافية وركن النكهات وخزانة الحلويات الطازجة.'
      },
      image: 'assets/images/cafe/experience-coffee-bar.jpg',
      alt: {
        en: 'Sculpted white coffee bar counter with La Cimbali espresso machine and backlit wall shelves',
        ar: 'بار القهوة الأبيض المنحوت مع ماكينة لا سيمبالي وأرفف مضيئة في الخلفية'
      },
      featured: false
    },
    {
      id: 'outdoor-terrace',
      tag: { en: '04 · Open-Air Terrace', ar: '٠٤ · التراس الخارجي' },
      title: { en: 'Sunlit Patio Gatherings', ar: 'لقاءات في الهواء الطلق' },
      description: {
        en: 'Cushioned terracotta seating beneath signature Leo umbrellas — welcoming afternoon breezes and lively company.',
        ar: 'جلسات خارجية مريحة بوسائد برتقالية دافئة تحت مظلات ليو المميزة لأجواء اجتماعية مشرقة.'
      },
      image: 'assets/images/cafe/experience-outdoor-terrace.jpg',
      alt: {
        en: 'Outdoor terrace patio of Leo Café & Lounge with orange cushioned armchairs and branded umbrellas',
        ar: 'التراس الخارجي في ليو كافيه آند لاونج بكراسي مريحة ومظلات تحمل شعار الكافيه'
      },
      featured: false
    }
  ];

  // All 12 real café photos curated for the interactive Gallery & Lightbox
  var GALLERY_ITEMS = [
    {
      id: 'gal-night-facade',
      category: 'exterior',
      image: 'assets/images/cafe/hero-night-facade.jpg',
      title: { en: 'Evening Storefront & Glow', ar: 'الواجهة المسائية المضيئة' },
      caption: { en: 'Illuminated Leo Café & Lounge exterior signage welcoming evening guests in Ismailia.', ar: 'اللافتة المضيئة لمدخل ليو كافيه آند لاونج ليلاً في الإسماعيلية.' }
    },
    {
      id: 'gal-lounge-overview',
      category: 'interior',
      image: 'assets/images/cafe/experience-lounge-overview.jpg',
      title: { en: 'Main Lounge Sanctuary', ar: 'القاعة الرئيسية للاونج' },
      caption: { en: 'Expansive architectural seating framed by sunlit windows and indoor greenery.', ar: 'مساحة جلوس رحبة تجمع بين التصميم المنحني والإضاءة الطبيعية.' }
    },
    {
      id: 'gal-slogan-wall',
      category: 'interior',
      image: 'assets/images/cafe/about-slogan-wall.jpg',
      title: { en: 'Awaken The King In You', ar: 'جدار أيقظ الملك بداخلك' },
      caption: { en: 'Warm timber round tables nestled beneath our signature accent wall.', ar: 'طاولات خشبية دائرية أسفل الجدار المميز بشعار الكافيه.' }
    },
    {
      id: 'gal-coffee-bar',
      category: 'bar-pastry',
      image: 'assets/images/cafe/experience-coffee-bar.jpg',
      title: { en: 'The Sculpted Espresso Bar', ar: 'بار الإسبريسو المنحوت' },
      caption: { en: 'White La Cimbali espresso machine atop our marble-veined counter.', ar: 'ماكينة لا سيمبالي البيضاء فوق البار الرخامي ذي الملمس المنحوت.' }
    },
    {
      id: 'gal-outdoor-terrace',
      category: 'outdoor',
      image: 'assets/images/cafe/experience-outdoor-terrace.jpg',
      title: { en: 'Terrace & Leo Umbrellas', ar: 'التراس ومظلات ليو' },
      caption: { en: 'Spacious open-air patio designed for relaxed gatherings in the Ismailia breeze.', ar: 'جلسات مفتوحة في الهواء الطلق مهيأة للتجمعات المريحة.' }
    },
    {
      id: 'gal-pastry-showcase',
      category: 'bar-pastry',
      image: 'assets/images/cafe/gallery-pastry-showcase.jpg',
      title: { en: 'Chilled Patisserie Display', ar: 'ركن الحلويات والسندويتشات' },
      caption: { en: 'Freshly sliced cheesecake, dark chocolate fudge, red velvet, tiramisu, and pressed ciabatta.', ar: 'تشكيلة طازجة من التشيز كيك، فادج الشوكولاتة، ريد فيلفيت، تيراميسو والسندويتشات.' }
    },
    {
      id: 'gal-royal-corner',
      category: 'interior',
      image: 'assets/images/cafe/experience-royal-corner.jpg',
      title: { en: 'Burgundy Lounge Corner', ar: 'ركن الأريكة العنابية' },
      caption: { en: 'A Royal Escape In Every Cup — plush leather sofa paired with ivory-and-walnut chairs.', ar: 'ملاذٌ ملكي في كل فنجان — أريكة جلدية مريحة وكراسي خشبية أنيقة.' }
    },
    {
      id: 'gal-barware-craft',
      category: 'bar-pastry',
      image: 'assets/images/cafe/gallery-barware-craft.jpg',
      title: { en: 'Barista Tools & Glassware', ar: 'أدوات الباريستا والتقديم' },
      caption: { en: 'Precision wooden-handle pouring glasses and matte black bar tools on white marble.', ar: 'أكواب زجاجية بمقابض خشبية وأدوات تحضير داكنة فوق رخام البار.' }
    },
    {
      id: 'gal-archway-emblem',
      category: 'exterior',
      image: 'assets/images/cafe/gallery-archway-emblem.jpg',
      title: { en: 'The Lion Emblem Through The Arch', ar: 'شعار الأسد عبر القوس المعماري' },
      caption: { en: 'Sculpted white archway framing the backlit Leo emblem and industrial ceiling halo.', ar: 'إطار معماري أبيض يكشف شعار الأسد المميز والإضاءة العلوية الحديثة.' }
    },
    {
      id: 'gal-planter-seating',
      category: 'interior',
      image: 'assets/images/cafe/gallery-planter-seating.jpg',
      title: { en: 'Illuminated Indoor Planter', ar: 'الجزيرة المضيئة والنباتات' },
      caption: { en: 'Warm recessed light illuminating white stone pebbles inside the central curved banquette.', ar: 'إضاءة دافئة مخفية بين الأحجار البيضاء وسط الجلسة المنحنية.' }
    },
    {
      id: 'gal-lounge-bear',
      category: 'interior',
      image: 'assets/images/cafe/gallery-lounge-bear.jpg',
      title: { en: 'Sunlit Central Island', ar: 'الجزيرة الوسطية المشرقة' },
      caption: { en: 'Signature lounge mascot seated on the sunlit curved island surrounded by daylight windows.', ar: 'الدمية المحبوبة للضيوف على الجزيرة الوسطية المحاطة بنوافذ الإضاءة الطبيعية.' }
    },
    {
      id: 'gal-day-entrance',
      category: 'outdoor',
      image: 'assets/images/cafe/gallery-day-entrance.jpg',
      title: { en: 'Daytime Entrance & Swing Chair', ar: 'المدخل النهاري والكرسي المعلق' },
      caption: { en: 'Woven hanging swing chair and sunny patio tables at our main Ring Road entrance.', ar: 'كرسي الأرجوحة المنسوج وطاولات الفناء أمام المدخل الرئيسي على الطريق الدائري.' }
    }
  ];

  // Explicitly labeled as illustrative demonstration content (NOT real customer reviews)
  var DEMO_REVIEWS = [
    {
      id: 'demo-1',
      isDemo: true,
      author: { en: 'Sample Visitor Profile · Morning Coffee', ar: 'نموذج انطباع · قهوة الصباح' },
      role: { en: 'Demonstration Entry', ar: 'محتوى توضيحي' },
      quote: {
        en: 'Calm daylight across the curved seating, crisp espresso from the white La Cimbali bar, and a refined quiet spot before starting the day in Ismailia.',
        ar: 'إضاءة نهارية هادئة عبر الجلسات المنحنية، وإسبريسو متوازن من بار لا سيمبالي الأبيض في أجواء مريحة ببداية اليوم.'
      },
      highlight: { en: 'Coffee Bar & Ambience', ar: 'بار القهوة والأجواء' }
    },
    {
      id: 'demo-2',
      isDemo: true,
      author: { en: 'Sample Visitor Profile · Evening Lounge', ar: 'نموذج انطباع · جلسة مسائية' },
      role: { en: 'Demonstration Entry', ar: 'محتوى توضيحي' },
      quote: {
        en: 'The burgundy leather corner and warm wall lighting give the evening lounge an inviting, understated luxury that stands out along Ring Road.',
        ar: 'ركن الجلد العنابي والإضاءة الجدارية الدافئة يمنحان الجلسات المسائية طابعاً راقياً وهادئاً على الطريق الدائري.'
      },
      highlight: { en: 'Evening Lounge Setting', ar: 'أجواء اللاونج المسائية' }
    },
    {
      id: 'demo-3',
      isDemo: true,
      author: { en: 'Sample Visitor Profile · Patio & Desserts', ar: 'نموذج انطباع · التراس والحلويات' },
      role: { en: 'Demonstration Entry', ar: 'محتوى توضيحي' },
      quote: {
        en: 'Comfortable terrace seating beneath the shaded umbrellas paired with chilled drinks and classic baked cheesecake makes group catch-ups effortless.',
        ar: 'جلسات التراس المريحة تحت المظلات مع المشروبات الباردة والتشيز كيك الكلاسيكية تجعل لقاء الأصدقاء تجربة ممتعة.'
      },
      highlight: { en: 'Outdoor Terrace & Patisserie', ar: 'التراس الخارجي والحلويات' }
    }
  ];

  global.LEO_DATA = {
    MENU_CATEGORIES: MENU_CATEGORIES,
    MENU_ITEMS: MENU_ITEMS,
    EXPERIENCE_PILLARS: EXPERIENCE_PILLARS,
    GALLERY_ITEMS: GALLERY_ITEMS,
    DEMO_REVIEWS: DEMO_REVIEWS
  };
})(window);
