import type profile from "./profileData.json";

export const skills: Record<keyof typeof profile.skills, string> = {
  Frontend: "واجهات المستخدم",
  Backend: "الأنظمة الخلفية",
  "AI/ML": "الذكاء الاصطناعي وتعلّم الآلة",
  DevOps: "التطوير والتشغيل",
  Tools: "الأدوات",
};

export const projects: Record<string, { name: string; description: string }> = {
  "Rwaq Meet": {
    name: "رواق ميت",
    description: "يستخدم الناس في مصر رواق ميت لاكتشاف الفعاليات المحلية وحجز التذاكر والانضمام إلى المجتمعات. ويستطيع المنظّمون تحديد الأسعار ومتابعة المبيعات ومسح رموز التذاكر عند الدخول.",
  },
  "Rwaq Falak": {
    name: "رواق فلك",
    description: "استوديو البرمجيات الذي طوّر رواق ميت وKDeck ويوتا. يعرض الموقع منتجات الاستوديو وأعماله للعملاء، ويتيح حجز مكالمة لمناقشة تطوير موقع أو تطبيق.",
  },
  KDeck: {
    name: "KDeck",
    description: "يحوّل هاتف أندرويد إلى لوحة لمس لاسلكية للتحكم في أجهزة ويندوز. ويتيح ترخيص سطح المكتب التحكم المباشر بالشاشة وتصميم لوحة تفتح تطبيقًا وتنفّذ اختصارًا بلمسة واحدة.",
  },
  Youta: {
    name: "يوتا",
    description: "استوديو رقمي لتنسيق باقات الزهور. يمكنك تدوير الباقة في عرض ثلاثي الأبعاد وضبط موضع كل زهرة، ثم معاينة الباقة وإرسالها هدية.",
  },
  "Exolex Firm SaaS Backend": {
    name: "النظام الخلفي لمنصة Exolex للمحاماة",
    description: "طوّرت نظامًا قابلًا للتوسّع لمكتب محاماة باستخدام NestJS وPostgreSQL. اتّبعت مبادئ التصميم الموجّه بالمجال لفصل منطق العمل عن التطبيق والبنية التحتية وواجهات البرمجة.",
  },
  "Real-Time Chat Application": {
    name: "تطبيق محادثة فورية",
    description: "بنيت نظام محادثة سريع الاستجابة باستخدام NestJS وWebSockets، يدعم غرف الدردشة وبثّ الأحداث لحظيًا، ويحفظ الرسائل باستخدام PostgreSQL وTypeORM.",
  },
  "Target for Engineering Web Application": {
    name: "تطبيق ويب لشركة تارجت للهندسة",
    description: "تطبيق من صفحة واحدة لشركة هندسة ومقاولات، يستخدم Auth0 لتسجيل الدخول وخدمات خلفية طوّرتها باستخدام Node.js وExpress وMongoDB.",
  },
};

export const highlights: Record<string, { title: string; description: string }> = {
  "Android app": {
    title: "تطبيق أندرويد",
    description: "استخدمت React Native وExpo لبناء لوحة لمس تدعم الإيماءات وأداة لضبط صوت كل تطبيق ولوحة اختصارات قابلة للتخصيص. يمكن لزر واحد فتح تطبيق والانتظار ثم تنفيذ اختصار بلوحة المفاتيح.",
  },
  "Windows agent and pairing": {
    title: "برنامج ويندوز وربط الأجهزة",
    description: "يربط تطبيق Electron الهاتف بالحاسوب عبر الشبكة اللاسلكية باستخدام رمز QR قصير الصلاحية. تستقبل بوابة NestJS الأوامر عبر اتصال WebSocket مشفّر وتمرّرها إلى أدوات التحكم بالإدخال والوسائط والتطبيقات.",
  },
  "Live video and remote access": {
    title: "البث المباشر والوصول عن بُعد",
    description: "تنقل تقنية WebRTC صورة سطح المكتب إلى الهاتف مع دعم اللمس المباشر والتبديل بين الشاشات. وعند تفعيل الوصول عن بُعد، تمرّ رسائل التحكم وإشارات الاتصال عبر Cloudflare Durable Objects.",
  },
  "Web platform and distribution": {
    title: "منصة الويب وتوزيع التطبيق",
    description: "يعمل تطبيق Next.js على Cloudflare Workers ويستخدم Neon Postgres لإدارة الحسابات وتفعيل تراخيص سطح المكتب. ويتوفر برنامج ويندوز عبر متجر مايكروسوفت.",
  },
};

export const jobs: Record<string, { role: string; period: string; location: string; description: string }> = {
  "Business Mind Consult (BMC)": {
    role: "مهندس برمجيات متكامل (MERN)",
    period: "يوليو 2025 – يونيو 2026",
    location: "المعادي، مصر",
    description: "صمّمت وطوّرت خدمات خلفية باستخدام NestJS وواجهات متجاوبة باستخدام React وTypeScript. ودمجت Supabase لإدارة تسجيل الدخول وقواعد البيانات وتشغيل الدوال السحابية.",
  },
  "Excellence Solutions (EXOLN)": {
    role: "مهندس أنظمة خلفية (NestJS)",
    period: "أغسطس 2025 – مايو 2026",
    location: "عن بُعد، الرياض، السعودية",
    description: "صمّمت خدمات خلفية لمنصة مؤسسية باستخدام NestJS، وبنيت واجهات REST للتحقق من الهوية وإدارة الصلاحيات والتحكم في الوصول بحسب الدور.",
  },
  "Target for Engineering": {
    role: "مطوّر ويب بتقنيات MERN بدوام جزئي",
    period: "يناير 2025 – أبريل 2025",
    location: "عن بُعد",
    description: "طوّرت نظامًا مخصّصًا لإدارة المحتوى ولوحات تحكم إدارية لشركة هندسة ومقاولات، وبنيت حلولًا متكاملة بتقنيات MERN لإدارة البيانات وإجراءات العمل.",
  },
  "Sahla Technologies": {
    role: "مطوّر React.js وLaravel",
    period: "ديسمبر 2023 – نوفمبر 2024",
    location: "القاهرة، مصر",
    description: "طوّرت واجهات قابلة للتوسّع باستخدام React.js وخدمات خلفية باستخدام Laravel وMySQL. حسّنت استعلامات قاعدة البيانات ومنطق التطبيق فارتفع الأداء بنسبة وصلت إلى 70٪.",
  },
};

export const education: Record<string, string> = {
  "Modern Sciences and Arts University (MSA)": "جامعة أكتوبر للعلوم الحديثة والآداب (MSA) · المعدل التراكمي 3.34",
  "University of Greenwich, United Kingdom": "جامعة غرينتش، المملكة المتحدة · المعدل التراكمي 3.6",
};
