export type Lang = "id" | "en";

export const PROJECT_SLUGS = ["portfolio", "cashflow"] as const;
export type ProjectId = (typeof PROJECT_SLUGS)[number];

export type ProjectEntry = {
  id: ProjectId;
  kicker: string;
  status: string;
  title: string;
  description: string;
  tags: string[];
  year: string;
  role: string;
  overview: string;
  highlights: string[];
  liveUrl?: string;
  repoUrl?: string;
};

const id = {
  header: {
    skipToContent: "Lewati ke konten utama",
    navAria: "Navigasi utama",
    menuOpen: "Buka menu navigasi",
    menuClose: "Tutup menu navigasi",
    langGroupAria: "Pilih bahasa",
    nav: [
      { label: "Tentang", href: "#tentang" },
      { label: "Pendidikan", href: "#pendidikan" },
      { label: "Keahlian", href: "#keahlian" },
      { label: "Proyek", href: "#proyek" },
      { label: "Kontak", href: "#kontak" },
    ],
  },
  hero: {
    tagline:
      "Mahasiswa Ilmu Komputer di FMIPA UNJ. Fokus pada desain UI/UX dan pengembangan front-end, dengan ruang untuk menangani tugas software lain sesuai kebutuhan.",
    actions: {
      projects: "Lihat proyek",
      skills: "Keahlian",
      contact: "Kontak",
    },
    portraitAlt: "Foto Duta Setyawan",
    caption: "Open for work",
  },
  education: {
    label: "01 / Pendidikan",
    title: "PENDIDIKAN",
    institusi: "Institusi",
    fields: [
      { label: "Terdaftar di", value: "Universitas Negeri Jakarta (UNJ)" },
      { label: "Fakultas", value: "Matematika dan Ilmu Pengetahuan Alam" },
      { label: "Program Studi", value: "Sarjana Ilmu Komputer (S.Kom)" },
      { label: "Masa Studi", value: "2024–Sekarang (Estimasi 2028)" },
    ],
    summaryTitle: "RINGKASAN AKADEMIK",
    summary: [
      "Saat ini saya berada di tahun ketiga Ilmu Komputer di Universitas Negeri Jakarta, dengan perkiraan lulus tahun 2028. Perkuliahan dimulai dari kalkulus, matematika diskrit, dan dasar pemrograman, lalu berlanjut ke pengembangan web, rekayasa perangkat lunak, jaringan komputer, dan keamanan TI.",
      "Latar teknis saya dimulai di SMK dengan jurusan Teknik Elektro. Masuk kuliah menggeser fokus saya dari dasar kelistrikan dan hardware ke pengembangan software dan desain antarmuka.",
    ],
    stats: [
      { value: "2+", label: "Tahun Pengalaman" },
      { value: "13+", label: "Proyek Selesai" },
      { value: "6+", label: "Sertifikat" },
    ],
  },
  skills: {
    label: "02 / Keahlian & Tools",
    title: "Keahlian & Tools",
    items: [
      {
        title: "Front End Developer",
        description:
          "Membangun antarmuka web yang responsif dan aksesibel dengan struktur bersih dan tata letak modern—fokus mengubah desain menjadi kode yang cepat dan mudah dirawat.",
      },
      {
        title: "UI/UX Design",
        description:
          "Merancang wireframe, prototipe interaktif, dan tata letak terstruktur di Figma, menjembatani kejelasan visual dengan kegunaan praktis di web dan mobile.",
      },
      {
        title: "Mobile Dev",
        description:
          "Mengembangkan aplikasi mobile lintas platform dengan Flutter dan Dart, memakai penyimpanan lokal dan setup serverless ringan untuk menyelesaikan proyek mahasiswa dan pribadi.",
      },
      {
        title: "AI Integration",
        description:
          "Menghubungkan API AI praktis (seperti Gemini API) ke aplikasi nyata, disertai PRD terstruktur dan dokumentasi teknis dari konsep sampai implementasi.",
      },
    ],
    // Kept in 1-to-1 order with `items`.
    stacks: [
      {
        title: "Front-End Web",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        title: "Desain & Prototyping",
        items: ["Figma"],
      },
      {
        title: "Pengembangan Mobile",
        items: ["Flutter", "Dart"],
      },
      {
        title: "AI & Backend",
        items: [
          "Gemini API",
          "MongoDB",
          "Penyimpanan lokal perangkat",
          "Arsitektur serverless",
        ],
      },
    ],
  },
  projects: {
    label: "03 / Proyek",
    title: "Proyek",
    moreCta: "Lihat semua proyek",
    viewDetail: "Lihat detail",
    backToHome: "Kembali ke beranda",
    backToProjects: "Semua proyek",
    pageTitle: "Semua Proyek",
    pageSubtitle:
      "Kumpulan karya pilihan dan eksplorasi. Proyek lain akan ditambahkan seiring dokumentasi selesai.",
    statusSummary: "2 karya pilihan · Lainnya segera hadir",
    wipNote:
      "Sebagian proyek kuliah dan eksplorasi lainnya sedang dalam tahap dokumentasi studi kasus.",
    comingSoonTitle: "Proyek berikutnya",
    comingSoonDesc:
      "Slot ini disiapkan untuk proyek web, mobile, dan UI/UX yang sedang didokumentasikan.",
    liveLabel: "Lihat langsung",
    repoLabel: "Kode sumber",
    detail: {
      overviewTitle: "Ringkasan",
      highlightsTitle: "Yang dikerjakan",
      yearLabel: "Tahun",
      roleLabel: "Peran",
      statusLabel: "Status",
      linksPending:
        "Tautan demo & repositori akan ditambahkan setelah dokumentasi selesai.",
      nextProject: "Proyek berikutnya",
    },
    statusLabels: {
      concept: "Konsep Desain",
      prototype: "Aplikasi Mobile",
      inProgress: "Dalam Pengembangan",
    },
    items: [
      {
        id: "portfolio",
        kicker: "Konsep Desain Web",
        status: "Konsep Desain",
        title: "Portofolio pribadi",
        description:
          "Desain situs satu halaman untuk memperkenalkan latar pendidikan, keahlian, dan karya dalam satu alur yang mudah dipindai.",
        tags: ["Figma", "UI/UX", "Desain web"],
        year: "2026",
        role: "UI/UX & Front-End",
        overview:
          "Dirancang agar perekrut maupun klien dapat memahami latar pendidikan, keahlian inti, dan karya pilihan dalam satu alur singkat dengan dukungan dua bahasa (Indonesia & Inggris).",
        highlights: [
          "Menyusun struktur informasi satu halaman dengan navigasi langsung ke tiap bagian.",
          "Membangun sistem tipografi Bodoni Moda, Raleway, dan IBM Plex Mono di atas palet gelap bernuansa hangat.",
          "Menerapkan prinsip aksesibilitas dasar: fokus keyboard jelas, skip link, validasi formulir inline, dan preferensi reduced-motion.",
        ],
      },
      {
        id: "cashflow",
        kicker: "Aplikasi Mobile",
        status: "Aplikasi Mobile",
        title: "Cashflow",
        description:
          "Aplikasi pencatatan arus kas pribadi yang dibuat dengan Flutter dan Dart untuk membantu melihat pemasukan dan pengeluaran dalam satu tempat.",
        tags: ["Flutter", "Dart"],
        year: "2025",
        role: "Mobile Developer",
        repoUrl: "https://github.com/DutaSetyawan/cashflow",
        overview:
          "Aplikasi pencatatan keuangan sederhana untuk memantau ringkasan arus kas bersih, total pemasukan, total pengeluaran, serta riwayat transaksi terbaru secara cepat.",
        highlights: [
          "Merancang tampilan ringkasan saldo bersih, pemasukan, dan pengeluaran dalam satu layar utama.",
          "Membangun komponen daftar transaksi terbaru yang ringkas dan mudah dibaca di layar mobile.",
          "Menggunakan Flutter dan Dart agar mudah dikembangkan lintas platform Android dan iOS.",
        ],
      },
    ] as ProjectEntry[],
    portfolio: {
      panelKicker: "01 / Studi Konsep",
      panelTitle: ["Portofolio", "pribadi"],
      panelFooter: "Duta Setyawan / Desain Web",
    },
    cashflow: {
      panelKicker: "Cashflow / Mobile",
      panelTitle: ["Arus kas", "dalam satu", "tampilan."],
      panelNote: "Ilustrasi antarmuka",
      mock: {
        app: "Cashflow",
        sample: "Contoh Data",
        netLabel: "Arus kas bersih",
        netValue: "Rp1.250.000",
        incomeLabel: "Pemasukan",
        incomeValue: "Rp2.000.000",
        expenseLabel: "Pengeluaran",
        expenseValue: "Rp750.000",
        recent: "Transaksi terbaru",
        recentItem: "Belanja harian",
        recentValue: "−Rp85.000",
      },
    },
  },
  contact: {
    label: "04 / Kontak",
    titleLines: ["Mari", "berdiskusi"],
    tagline: "Terbuka untuk peluang freelance dan magang.",
    emailLabel: "Email Langsung",
    copyEmail: "Salin email",
    emailCopied: "Email tersalin",
    copyright: "© 2026 Duta Setyawan — Ilmu Komputer UNJ.",
    form: {
      requiredHint: "Bidang bertanda * wajib diisi.",
      mailtoHint: "Mengirim akan membuka aplikasi email bawaan perangkatmu.",
      name: "Nama",
      namePlaceholder: "Nama kamu",
      email: "Email",
      emailPlaceholder: "nama@domain.com",
      brief: "Peran atau Ringkasan Proyek",
      briefPlaceholder: "Ceritakan tentang peran atau proyeknya...",
      submit: "Kirim Pesan",
      sent: "Email client terbuka. Kalau tidak terbuka, kirim langsung ke dutasetyawan1203@gmail.com.",
      subjectPrefix: "Pertanyaan proyek dari",
      visitor: "pengunjung portofolio",
      errors: {
        name: "Masukkan namamu.",
        emailRequired: "Masukkan alamat email.",
        emailInvalid: "Format email belum valid (contoh: nama@domain.com).",
        brief: "Ceritakan singkat proyek atau peran yang ditawarkan.",
      },
    },
  },
};

const en: typeof id = {
  header: {
    skipToContent: "Skip to main content",
    navAria: "Main navigation",
    menuOpen: "Open navigation menu",
    menuClose: "Close navigation menu",
    langGroupAria: "Select language",
    nav: [
      { label: "About", href: "#tentang" },
      { label: "Education", href: "#pendidikan" },
      { label: "Skills", href: "#keahlian" },
      { label: "Projects", href: "#proyek" },
      { label: "Contact", href: "#kontak" },
    ],
  },
  hero: {
    tagline:
      "Computer Science student at FMIPA UNJ. Focused on UI/UX design and front-end development, with room to handle other software tasks as needed.",
    actions: {
      projects: "View projects",
      skills: "Skills",
      contact: "Contact",
    },
    portraitAlt: "Portrait of Duta Setyawan",
    caption: "Open for work",
  },
  education: {
    label: "01 / Education",
    title: "EDUCATION",
    institusi: "Institution",
    fields: [
      { label: "Registered at", value: "Universitas Negeri Jakarta (UNJ)" },
      { label: "Faculty", value: "Mathematics and Natural Sciences" },
      { label: "Study Program", value: "Bachelor of Computer Science (S.Kom)" },
      { label: "Enrolled", value: "2024–Present (Expected 2028)" },
    ],
    summaryTitle: "ACADEMIC SUMMARY",
    summary: [
      "I am currently in my third year of Computer Science at Universitas Negeri Jakarta, expecting to graduate in 2028. My coursework started with calculus, discrete mathematics, and core programming before moving into web development, software engineering, computer networks, and IT security.",
      "My technical background began in vocational high school, where I majored in Electrical Engineering. Moving into university shifted my focus from electrical and hardware fundamentals toward software development and interface design.",
    ],
    stats: [
      { value: "2+", label: "Years of Experience" },
      { value: "13+", label: "Completed Projects" },
      { value: "6+", label: "Certificates" },
    ],
  },
  skills: {
    label: "02 / Skills & Tools",
    title: "Skills & Tools",
    items: [
      {
        title: "Front End Developer",
        description:
          "Building responsive, accessible web interfaces with clean structure and modern layouts—focused on turning designs into fast, maintainable code.",
      },
      {
        title: "UI/UX Design",
        description:
          "Designing wireframes, interactive prototypes, and structured layouts in Figma, bridging visual clarity with practical usability across web and mobile.",
      },
      {
        title: "Mobile Dev",
        description:
          "Developing cross-platform mobile apps with Flutter and Dart, using local storage and lightweight serverless setups to ship functional student and personal projects.",
      },
      {
        title: "AI Integration",
        description:
          "Connecting practical AI APIs (such as Gemini API) into real applications, paired with structured PRD and technical documentation from concept to implementation.",
      },
    ],
    stacks: [
      {
        title: "Front-End Web",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        title: "Design & Prototyping",
        items: ["Figma"],
      },
      {
        title: "Mobile Development",
        items: ["Flutter", "Dart"],
      },
      {
        title: "AI & Backend",
        items: [
          "Gemini API",
          "MongoDB",
          "Local device storage",
          "Serverless architecture",
        ],
      },
    ],
  },
  projects: {
    label: "03 / Projects",
    title: "Projects",
    moreCta: "View all projects",
    viewDetail: "View details",
    backToHome: "Back to home",
    backToProjects: "All projects",
    pageTitle: "All Projects",
    pageSubtitle:
      "A collection of selected works and explorations. More projects will be added as case studies are documented.",
    statusSummary: "2 selected works · More coming soon",
    wipNote:
      "Additional coursework and exploratory projects are currently being documented as case studies.",
    comingSoonTitle: "Next project",
    comingSoonDesc:
      "Reserved for web, mobile, and UI/UX case studies currently being documented.",
    liveLabel: "Live demo",
    repoLabel: "Source code",
    detail: {
      overviewTitle: "Overview",
      highlightsTitle: "What was built",
      yearLabel: "Year",
      roleLabel: "Role",
      statusLabel: "Status",
      linksPending:
        "Demo and repository links will be added once documentation is ready.",
      nextProject: "Next project",
    },
    statusLabels: {
      concept: "Design Concept",
      prototype: "Mobile App",
      inProgress: "In Development",
    },
    items: [
      {
        id: "portfolio",
        kicker: "Web Design Concept",
        status: "Design Concept",
        title: "Personal portfolio",
        description:
          "A one-page site design to introduce educational background, skills, and work in one easy-to-scan flow.",
        tags: ["Figma", "UI/UX", "Web design"],
        year: "2026",
        role: "UI/UX & Front-End",
        overview:
          "Designed so recruiters and clients can quickly understand my academic background, core skills, and selected work in one clear flow, with bilingual Indonesian and English support.",
        highlights: [
          "Structured a scannable one-page information hierarchy with direct section navigation.",
          "Paired Bodoni Moda, Raleway, and IBM Plex Mono on a warm editorial dark palette.",
          "Built in accessibility fundamentals: visible keyboard focus, skip link, inline form validation, and reduced-motion support.",
        ],
      },
      {
        id: "cashflow",
        kicker: "Mobile App",
        status: "Mobile App",
        title: "Cashflow",
        description:
          "A personal cash flow tracker built with Flutter and Dart to help see income and expenses in one place.",
        tags: ["Flutter", "Dart"],
        year: "2025",
        role: "Mobile Developer",
        repoUrl: "https://github.com/DutaSetyawan/cashflow",
        overview:
          "A lightweight personal finance tracker built to check net cash flow, total income, total expenses, and recent transactions at a glance.",
        highlights: [
          "Designed a summary dashboard showing net balance, income, and expenses on a single screen.",
          "Built a compact recent-transactions list tuned for fast mobile scanning.",
          "Implemented with Flutter and Dart for cross-platform Android and iOS reach.",
        ],
      },
    ] as ProjectEntry[],
    portfolio: {
      panelKicker: "01 / Concept Study",
      panelTitle: ["Personal", "portfolio"],
      panelFooter: "Duta Setyawan / Web Design",
    },
    cashflow: {
      panelKicker: "Cashflow / Mobile",
      panelTitle: ["Cash flow", "in one", "view."],
      panelNote: "Interface illustration",
      mock: {
        app: "Cashflow",
        sample: "Sample Data",
        netLabel: "Net cash flow",
        netValue: "Rp1.250.000",
        incomeLabel: "Income",
        incomeValue: "Rp2.000.000",
        expenseLabel: "Expenses",
        expenseValue: "Rp750.000",
        recent: "Recent transactions",
        recentItem: "Daily shopping",
        recentValue: "−Rp85.000",
      },
    },
  },
  contact: {
    label: "04 / Contact",
    titleLines: ["Get in", "touch"],
    tagline: "Open for freelance and internship opportunities.",
    emailLabel: "Direct Email",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    copyright: "© 2026 Duta Setyawan — Computer Science UNJ.",
    form: {
      requiredHint: "Fields marked with * are required.",
      mailtoHint: "Submitting opens your device's default email app.",
      name: "Name",
      namePlaceholder: "Your name",
      email: "Email",
      emailPlaceholder: "you@example.com",
      brief: "Role or Project Brief",
      briefPlaceholder: "Tell me about the role or project...",
      submit: "Send Message",
      sent: "Your email client opened. If it did not, send directly to dutasetyawan1203@gmail.com.",
      subjectPrefix: "Project inquiry from",
      visitor: "portfolio visitor",
      errors: {
        name: "Please enter your name.",
        emailRequired: "Please enter your email address.",
        emailInvalid: "Enter a valid email address (e.g., name@domain.com).",
        brief: "Please share a brief note about the role or project.",
      },
    },
  },
};

export const dictionary = { id, en };
export type DictionaryCopy = typeof id;
