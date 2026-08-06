export const DISTRICTS = [
  { id: 'all', nameAr: 'جميع الأحياء', nameTr: 'Tüm İlçeler', icon: '📍' },
  { id: 'fatih', nameAr: 'الفتح (Fatih)', nameTr: 'Fatih', icon: '🕌' },
  { id: 'basaksehir', nameAr: 'باشاك شهير (Başakşehir)', nameTr: 'Başakşehir', icon: '🏙️' },
  { id: 'beyoglu', nameAr: 'تقسيم / بيوغلو (Taksim & Beyoğlu)', nameTr: 'Beyoğlu', icon: '🎨' },
  { id: 'kadikoy', nameAr: 'كاديكوي (Kadıköy - الجانب الآسيوي)', nameTr: 'Kadıköy', icon: '🌊' },
  { id: 'uskudar', nameAr: 'أسكودار (Üsküdar)', nameTr: 'Üsküdar', icon: '⛵' },
  { id: 'besiktas', nameAr: 'بشكتاش (Beşiktaş)', nameTr: 'Beşiktaş', icon: '🦅' },
  { id: 'esenyurt', nameAr: 'إسنيورت (Esenyurt)', nameTr: 'Esenyurt', icon: '🏬' },
  { id: 'sisli', nameAr: 'شيشلي (Şişli)', nameTr: 'Şişli', icon: '🏢' },
  { id: 'sariyer', nameAr: 'ساريير (Sarıyer)', nameTr: 'Sarıyer', icon: '🌲' }
];

export const CATEGORIES = [
  { id: 'all', nameAr: 'الكل', nameTr: 'Tümü', icon: '✨' },
  { id: 'cafes', nameAr: 'مقاهي ومساحات عمل', nameTr: 'Kafeler & Çalışma', icon: '☕' },
  { id: 'gems', nameAr: 'أماكن تاريخية وإطلالات', nameTr: 'Tarihi & Manzara', icon: '🕌' },
  { id: 'food', nameAr: 'مطاعم وحلويات', nameTr: 'Yemek & Tatlı', icon: '🍲' },
  { id: 'expat_tips', nameAr: 'نصائح المعيشة والإقامة', nameTr: 'İkamet & Yaşam', icon: '📄' },
  { id: 'transport', nameAr: 'المواصلات وكارت إسطنبول', nameTr: 'Ulaşım & İpuçları', icon: '🚇' },
  { id: 'markets', nameAr: 'أسواق وتخفيضات', nameTr: 'Pazar & Alışveriş', icon: '🛍️' }
];

export const INITIAL_POSTS = [
  {
    id: 'post-1',
    titleAr: 'مقهى سري بإطلالة ساحرة على البوسفور في أسكودار بعيداً عن صخب السياح',
    titleTr: 'Üsküdar\'da Boğaz Manzaralı Gizli Çay Bahçesi',
    category: 'cafes',
    district: 'uskudar',
    type: 'place', // 'place' or 'tip'
    imageUrl: 'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1541432901042-2d8bd64b4a9b?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1527838832700-54595d2c9431?auto=format&fit=crop&w=1200&q=80'
    ],
    descriptionAr: 'من أهدأ المقاهي الشعبية بقرب برج الفتاة، الشاي بـ 15 ليرة فقط والمنظر يطل مباشرة على أمينونو والقرن الذهبي عند الغروب. ممتاز للعمل باللابتوب في الصباح.',
    descriptionTr: 'Kız Kulesi yakınlarında harika bir çay bahçesi. Gün batımında manzara harika, sessiz ve çalışmak için ideal.',
    addressAr: 'بالقرب من محطة مرمرة أسكودار - مشياً 7 دقائق',
    rating: 4.9,
    upvotes: 84,
    downvotes: 2,
    hasVoted: false,
    author: {
      name: 'أحمد الفاروقي',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      xp: 1250, // Usta Gezgin
      id: 'user-1'
    },
    createdAt: 'قبل 2 ساعة',
    commentsCount: 14,
    tagsAr: ['هدوء', 'إطلالة', 'شاي_تركي', 'مساحة_عمل'],
    comments: [
      {
        id: 'c1',
        author: 'سامي الخالد',
        authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
        authorXp: 450,
        textAr: 'زرته الأسبوع الماضي بناءً على توصيتك! مكان رائع جداً والشاي ممتاز شكراً عميدنا!',
        createdAt: 'قبل ساعة'
      },
      {
        id: 'c2',
        author: 'مريم التميمي',
        authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=100&q=80',
        authorXp: 120,
        textAr: 'هل يتوفر فيش كهرباء لشحن اللابتوب في الطاولات الخارجية؟',
        createdAt: 'قبل 45 دقيقة'
      }
    ]
  },
  {
    id: 'post-2',
    titleAr: 'دليل تجديد النفوس (Adres Kaydı) في الفتح بدون سماسرة وخداع',
    titleTr: 'Fatih\'te Adres Kaydı İpuçları',
    category: 'expat_tips',
    district: 'fatih',
    type: 'tip',
    imageUrl: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?auto=format&fit=crop&w=1200&q=80'
    ],
    descriptionAr: 'خطوات موثوقة: 1- احضر عقد الإيجار المصدق من النوتر. 2- فاتورة كهرباء أو ماء باسمك. 3- الذهاب لشعبة النفوس في الساعة 8:30 صباحاً بدون موعد مسبق للمغتربين الجدد. لا تدفع لأي سمسار!',
    descriptionTr: 'Adres kaydı yaparken dikkat edilmesi gerekenler ve gerekli evraklar listesi.',
    addressAr: 'مديرية نفوس الفتح - بالقرب من أمنيات الفتح',
    rating: 5.0,
    upvotes: 142,
    downvotes: 1,
    hasVoted: false,
    author: {
      name: 'مهندس ياسين العلي',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
      xp: 780, // Istanbul Eksperi
      id: 'user-2'
    },
    createdAt: 'قبل 5 ساعات',
    commentsCount: 29,
    tagsAr: ['إقامة', 'نفوس', 'الفاتح', 'نصائح_قانونية'],
    comments: [
      {
        id: 'c3',
        author: 'عمر الدمشقي',
        authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=100&q=80',
        authorXp: 80,
        textAr: 'معلومة ذهبية ينصر دينك! وفرت علي 1500 ليرة كان يطلبها أحد السماسرة.',
        createdAt: 'قبل 3 ساعات'
      }
    ]
  },
  {
    id: 'post-3',
    titleAr: 'حديقة الشعب في باشاك شهير (Millet Bahçesi) - أفضل مكان للنزهات العائلية والمشي',
    titleTr: 'Başakşehir Millet Bahçesi Gezi Rehberi',
    category: 'gems',
    district: 'basaksehir',
    type: 'place',
    imageUrl: 'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1519331379826-f10be5486c6f?auto=format&fit=crop&w=1200&q=80'
    ],
    descriptionAr: 'حديقة ضخمة جداً تحتوي على بحيرة اصطناعية ومسارات للدراجات ومطاعم بلديات (Sosyal Tesisleri) أسعارها رمزية وجدة الأكل عالية جداً. مناسبة جداً لأيام العطل.',
    descriptionTr: 'Geniş yürüyüş yolları, gölet ve Sosyal Tesisler ile harika bir aile parkı.',
    addressAr: 'باشاك شهير - بجوار ميدان باشاك شهير الجديد',
    rating: 4.8,
    upvotes: 67,
    downvotes: 0,
    hasVoted: false,
    author: {
      name: 'نور الهدى',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      xp: 340, // Mahalle Rehberi
      id: 'user-3'
    },
    createdAt: 'قبل يوم واحد',
    commentsCount: 8,
    tagsAr: ['طبيعة', 'عوائل', 'باشاك_شهير', 'حدائق'],
    comments: []
  },
  {
    id: 'post-4',
    titleAr: 'مطعم كباب عريق ومستتر في أزقة تقسيم بأسعار شعبية حقيقية',
    titleTr: 'Taksim Ara Sokaklarında Efsane Kebapçı',
    category: 'food',
    district: 'beyoglu',
    type: 'place',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80'
    ],
    descriptionAr: 'بعيداً عن المطاعم السياحية المرتفعة السعر في شارع الاستقلال، هذا المطعم الصغير يدار من عائلة منذ 40 عاماً. أضلاع الغنم والكباب الأورفي عنده خيالية.',
    descriptionTr: 'İstiklal caddesine yakın ama turist tuzağı olmayan otantik kebap salonu.',
    addressAr: 'تقسيم - خلف فندق تايتانيك في الأزقة الجانبية',
    rating: 4.9,
    upvotes: 110,
    downvotes: 3,
    hasVoted: false,
    author: {
      name: 'طارق البغدادي',
      avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
      xp: 920, // Istanbul Eksperi
      id: 'user-4'
    },
    createdAt: 'قبل يومين',
    commentsCount: 19,
    tagsAr: ['كباب', 'تقسيم', 'مطاعم_شعبية', 'أكل_حلال'],
    comments: []
  },
  {
    id: 'post-5',
    titleAr: 'كيف تشتري وتعبئ Istanbulkart وتوفر 50% كطالب أو مقيم فوق 60 سنة',
    titleTr: 'İstanbulkart İndirim İpuçları',
    category: 'transport',
    district: 'all',
    type: 'tip',
    imageUrl: 'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80',
    images: [
      'https://images.unsplash.com/photo-1570125909232-eb263c188f7e?auto=format&fit=crop&w=1200&q=80'
    ],
    descriptionAr: 'تطبيق Istanbulkart الرسمي يتيح لك ربط الرقم الوطني (T.C / YKN) للحصول على التخفيضات والاسترداد النقدي عند استخدام المترو والمتروبوس. شرح بالخطوات داخل المنشور.',
    descriptionTr: 'İstanbulkart kişiselleştirme ve öğrenci/öğretmen indirim tanımlama rehberi.',
    addressAr: 'جميع مراكز IBB İletişim Merkezleri ومحطات المترو الرئيسية',
    rating: 4.7,
    upvotes: 95,
    downvotes: 0,
    hasVoted: false,
    author: {
      name: 'سارة المصري',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&q=80',
      xp: 220, // Şehir Keşfedici
      id: 'user-5'
    },
    createdAt: 'قبل 3 أيام',
    commentsCount: 11,
    tagsAr: ['مواصلات', 'مترو', 'توفير', 'كارت_إسطنبول'],
    comments: []
  }
];

export const LEADERBOARD_USERS = [
  {
    rank: 1,
    name: 'أحمد الفاروقي',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    xp: 1250,
    spotsCount: 38,
    upvotesCount: 640,
    levelTitleAr: 'عميد المغامرين',
    badgeIcon: '🏆'
  },
  {
    rank: 2,
    name: 'طارق البغدادي',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=200&q=80',
    xp: 920,
    spotsCount: 24,
    upvotesCount: 480,
    levelTitleAr: 'خبير إسطنبول',
    badgeIcon: '🎓'
  },
  {
    rank: 3,
    name: 'مهندس ياسين العلي',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80',
    xp: 780,
    spotsCount: 19,
    upvotesCount: 390,
    levelTitleAr: 'خبير إسطنبول',
    badgeIcon: '🎓'
  },
  {
    rank: 4,
    name: 'سامي الخالد',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80',
    xp: 450,
    spotsCount: 11,
    upvotesCount: 210,
    levelTitleAr: 'مرشد الأحياء',
    badgeIcon: '🗺️'
  },
  {
    rank: 5,
    name: 'نور الهدى',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
    xp: 340,
    spotsCount: 9,
    upvotesCount: 175,
    levelTitleAr: 'مرشد الأحياء',
    badgeIcon: '🗺️'
  }
];
