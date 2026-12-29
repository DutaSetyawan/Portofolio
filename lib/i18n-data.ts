export type Lang = "id" | "en";

export const PROJECT_SLUGS = [
  "ceklabel",
  "portfolio",
  "cashflow",
  "mepay",
] as const;
export type ProjectId = (typeof PROJECT_SLUGS)[number];

export type ProjectCaseStudy = {
  problem: string;
  planning: string;
  architecture: string;
  result: string;
};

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
  caseStudy: ProjectCaseStudy;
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
      "Mahasiswa Ilmu Komputer di FMIPA UNJ. Merancang antarmuka di Figma dan membangun aplikasi web (React, Next.js) serta mobile (Flutter).",
    actions: {
      projects: "Lihat proyek",
      contact: "Kontak",
      cv: "Unduh CV",
    },
    portraitAlt: "Foto Duta Setyawan",
    caption: "Terbuka untuk peluang kerja",
  },
  education: {
    label: "01",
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
      { value: "4", label: "Proyek Pilihan" },
    ],
  },
  skills: {
    label: "02",
    title: "Keahlian & Tools",
    items: [
      {
        title: "Front End Developer",
        description:
          "Membangun antarmuka web yang responsif dan aksesibel dengan struktur bersih dan tata letak modern, fokus mengubah desain menjadi kode yang cepat dan mudah dirawat.",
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
    label: "03",
    title: "Proyek",
    moreCta: "Lihat semua proyek",
    viewDetail: "Lihat detail",
    backToHome: "Kembali ke beranda",
    pageTitle: "Semua Proyek",
    pageSubtitle:
      "Kumpulan karya pilihan dan eksplorasi. Proyek lain akan ditambahkan seiring dokumentasi selesai.",
    statusSummary: "4 karya pilihan · Lainnya segera hadir",
    comingSoonTitle: "Proyek berikutnya",
    comingSoonDesc:
      "Slot ini disiapkan untuk proyek web, mobile, dan UI/UX yang sedang didokumentasikan.",
    liveLabel: "Lihat langsung",
    repoLabel: "Kode sumber",
    detail: {
      overviewTitle: "Ringkasan",
      techTitle: "Teknologi",
      closeLabel: "Tutup detail proyek",
      sections: {
        problem: "Masalah",
        planning: "Perencanaan",
        architecture: "Arsitektur",
        result: "Hasil",
      },
    },
    items: [
      {
        id: "ceklabel",
        kicker: "Aplikasi Mobile · Flutter & AI",
        status: "Proyek Tim",
        title: "CekLabel",
        description:
          "Aplikasi mobile Flutter untuk memindai dan menganalisis label komposisi makanan, skincare, dan obat ringan dengan Hybrid AI Pipeline (ML Kit OCR + Groq/Gemini AI).",
        tags: ["Flutter", "Dart", "Riverpod", "Gemini API", "ML Kit OCR"],
        year: "2026",
        role: "UI/UX & Front-End Flutter (23 dari 31 commit)",
        repoUrl: "https://github.com/Naufal-A/ceklabel",
        overview:
          "Proyek tim yang dibangun dengan arsitektur berlapis Flutter, Dart, dan Riverpod tanpa backend terpisah. Kontribusi saya mencakup sebagian besar antarmuka aplikasi, alur navigasi, mode gelap, layar Tanya AI/Bandingkan, serta dokumentasi README dan dukungan runner Windows.",
        caseStudy: {
          problem:
            "Daftar komposisi kemasan sering kecil dan teknis, sementara bahan berisiko berbeda bagi tiap orang (alergen, pemicu lambung, tipe kulit, atau zat aktif obat).",
          planning:
            "Memecah pengalaman menjadi 3 mode fokus (Makanan & Minuman, Skincare, Obat Ringan), profil pantangan personal per domain, serta skema hasil seragam (AMAN, WASPADA, HINDARI).",
          architecture:
            "Arsitektur berlapis Flutter + Riverpod tanpa backend tersendiri: Google ML Kit OCR offline dan pre-filter blacklist lokal masuk ke router AI (Groq/Gemini Text AI & Vision AI fallback) dengan cache hash di SharedPreferences.",
          result:
            "Pemindaian ulang produk yang sama berjalan instan tanpa token API, mendukung bookmark Aman/Hindari serta riwayat hingga 100 item, dan dilengkapi unit/widget test dasar.",
        },
      },
      {
        id: "portfolio",
        kicker: "Situs Web · Next.js",
        status: "Situs Web",
        title: "Portofolio pribadi",
        description:
          "Situs portofolio satu halaman dua bahasa (ID/EN) yang dibangun dengan Next.js 16, TypeScript, dan Tailwind CSS v4 untuk menampilkan latar pendidikan, keahlian, dan proyek.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "UI/UX"],
        year: "2026",
        role: "Desain & Front-End",
        overview:
          "Dibangun agar perekrut maupun klien dapat memahami latar pendidikan, keahlian inti, dan karya pilihan dalam satu alur ringkas dengan dukungan bahasa Indonesia dan Inggris.",
        caseStudy: {
          problem:
            "Perekrut dan klien butuh memahami latar pendidikan, keahlian utama, serta bukti proyek dengan cepat tanpa harus mencari-cari di banyak menu.",
          planning:
            "Merancang alur satu halaman dua bahasa (ID/EN) dari Hero sampai Kontak, ditambah popup studi kasus ringkas dan halaman arsip `/projects` yang mudah diperluas.",
          architecture:
            "Next.js 16 (App Router dengan static prerender & Cache Components), React 19, TypeScript, dan Tailwind CSS v4 dengan token palet gelap tunggal dan data terpusat di `lib/i18n-data.ts`.",
          result:
            "Tampilan responsif dari mobile hingga desktop, lolos ESLint dan TypeScript tanpa error, serta menerapkan skip link, fokus keyboard, focus trap dialog, validasi form inline, dan `prefers-reduced-motion`.",
        },
      },
      {
        id: "cashflow",
        kicker: "Aplikasi Mobile · Flutter",
        status: "Proyek Pribadi",
        title: "Cash Flow",
        description:
          "Aplikasi Flutter offline-first untuk mencatat kas, riwayat transaksi, alokasi budget, dan tabungan dengan perhitungan jatah harian otomatis.",
        tags: ["Flutter", "Dart", "Hive", "Material 3"],
        year: "2026",
        role: "Solo Developer",
        repoUrl: "https://github.com/DutaSetyawan/cashflow",
        overview:
          "Dibangun dengan Flutter, Dart, dan penyimpanan lokal Hive tanpa backend. Seluruh ringkasan bulanan (saldo kas aktif, tabungan, hingga jatah aman harian) dihitung langsung dari transaksi agar angka selalu konsisten.",
        caseStudy: {
          problem:
            "Catatan pemasukan dan pengeluaran harian sering tercecer dan sulit diterjemahkan menjadi batas aman belanja harian.",
          planning:
            "Merancang alur 4 tab (Kas, Riwayat, Budget, Profil) dengan fitur catat cepat, pos budget per kategori, dan pemisahan saldo tabungan.",
          architecture:
            "Aplikasi Flutter & Dart (Material 3) offline-first dengan Hive (`hive_ce`) sebagai penyimpanan lokal, layer domain (`summary.dart`) untuk ringkasan bulanan turunan, serta tipografi Red Hat Display/Mono dan Instrument Sans.",
          result:
            "Berjalan di Android maupun Flutter Web tanpa server eksternal, dilengkapi unit test untuk ringkasan bulanan dan penyimpanan transaksi; kode sumber tersedia publik di GitHub.",
        },
      },
      {
        id: "mepay",
        kicker: "Aplikasi Web · Next.js & Firebase",
        status: "Proyek Tim",
        title: "ME-Pay",
        description:
          "Aplikasi web self-service pemesanan & pembayaran kantin (Kantinita & KantiniaOps) dengan antrean real-time, proteksi peran staf/manajer, dan dasbor analitik.",
        tags: ["Next.js", "TypeScript", "Firebase", "Zustand", "Recharts"],
        year: "2026",
        role: "Kontributor Front-End & Firebase Setup (5 commit + PR #5)",
        repoUrl: "https://github.com/Naufal-A/me-pay",
        overview:
          "Proyek tim Rekayasa Perangkat Lunak berbasis Next.js 16 (App Router) dan Firebase (Auth & Cloud Firestore). Kontribusi saya mencakup alur menu dan keranjang pelanggan (`Kantinita`), flow login emulator Firebase, serta panduan setup proyek.",
        caseStudy: {
          problem:
            "Pemesanan manual di kantin sering menimbulkan antrean panjang, rawan salah catat pesanan, dan menyulitkan pemantauan pembayaran maupun laporan penjualan.",
          planning:
            "Memecah arsitektur ke route group `(customer)` untuk pembeli dan `(worker)` untuk staf/manajer dengan pemisahan status `orderStatus` dan `paymentStatus` yang jelas.",
          architecture:
            "Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 dengan Zustand untuk state keranjang, Firebase Auth & Cloud Firestore (lengkap dengan konfigurasi Emulator Suite lokal), proxy proteksi role (`src/proxy.ts`), serta Recharts untuk statistik.",
          result:
            "Menghubungkan alur pemesanan pelanggan, verifikasi kasir real-time, dapur, hingga analitik manajer dalam satu aplikasi web; kode sumber tersedia publik di GitHub.",
        },
      },
    ] as ProjectEntry[],
    ceklabel: {
      imageAlt: "CekLabel: Pemeriksa Komposisi Makanan, Skincare & Obat Ringan",
    },
    portfolio: {
      panelKicker: "01 / Portofolio",
    },
    cashflow: {
      imageAlt:
        "Cash Flow: Tangkapan layar aplikasi dalam frame perangkat",
    },
    mepay: {
      imageAlt:
        "ME-Pay: Ilustrasi antarmuka pemesanan Kantinita memakai data contoh repo",
    },
  },
  contact: {
    label: "04",
    titleLines: ["Mari", "berdiskusi"],
    tagline: "Terbuka untuk peluang freelance dan magang.",
    emailLabel: "Email Langsung",
    copyEmail: "Salin email",
    emailCopied: "Email tersalin",
    copyright: "© 2026 Duta Setyawan · Ilmu Komputer UNJ.",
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
      "Computer Science student at FMIPA UNJ. I design interfaces in Figma and build web apps (React, Next.js) and mobile apps (Flutter).",
    actions: {
      projects: "View projects",
      contact: "Contact",
      cv: "Download CV",
    },
    portraitAlt: "Portrait of Duta Setyawan",
    caption: "Open for work",
  },
  education: {
    label: "01",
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
      { value: "4", label: "Selected Projects" },
    ],
  },
  skills: {
    label: "02",
    title: "Skills & Tools",
    items: [
      {
        title: "Front End Developer",
        description:
          "Building responsive, accessible web interfaces with clean structure and modern layouts, focused on turning designs into fast, maintainable code.",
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
    label: "03",
    title: "Projects",
    moreCta: "View all projects",
    viewDetail: "View details",
    backToHome: "Back to home",
    pageTitle: "All Projects",
    pageSubtitle:
      "A collection of selected works and explorations. More projects will be added as case studies are documented.",
    statusSummary: "4 selected works · More coming soon",
    comingSoonTitle: "Next project",
    comingSoonDesc:
      "Reserved for web, mobile, and UI/UX case studies currently being documented.",
    liveLabel: "Live demo",
    repoLabel: "Source code",
    detail: {
      overviewTitle: "Overview",
      techTitle: "Technologies",
      closeLabel: "Close project details",
      sections: {
        problem: "Problem",
        planning: "Planning",
        architecture: "Architecture",
        result: "Result",
      },
    },
    items: [
      {
        id: "ceklabel",
        kicker: "Mobile App · Flutter & AI",
        status: "Team Project",
        title: "CekLabel",
        description:
          "A Flutter mobile app that scans and analyzes food, skincare, and OTC medicine labels using a Hybrid AI Pipeline (ML Kit OCR + Groq/Gemini AI).",
        tags: ["Flutter", "Dart", "Riverpod", "Gemini API", "ML Kit OCR"],
        year: "2026",
        role: "UI/UX & Flutter Front-End (23 of 31 commits)",
        repoUrl: "https://github.com/Naufal-A/ceklabel",
        overview:
          "A team project built on a layered Flutter, Dart, and Riverpod architecture without a separate backend. My contributions cover most of the app UI, navigation flow, dark mode, Ask AI and Compare screens, README documentation, and Windows runner support.",
        caseStudy: {
          problem:
            "Ingredient labels are often tiny and technical, while risky ingredients differ per person (allergens, acid reflux triggers, skin type, or active drug ingredients).",
          planning:
            "Split the flow into 3 focused modes (Food & Drinks, Skincare, OTC Medicine), per-domain restriction profiles, and a unified verdict schema (SAFE, CAUTION, AVOID).",
          architecture:
            "Layered Flutter + Riverpod app with no separate backend: offline Google ML Kit OCR and local blacklist pre-filter feed an AI router (Groq/Gemini Text AI with Vision AI fallback) plus hash-based SharedPreferences caching.",
          result:
            "Repeated scans resolve instantly with zero API tokens, saving Safe/Avoid bookmarks and up to 100 history items alongside foundational unit and widget tests.",
        },
      },
      {
        id: "portfolio",
        kicker: "Web App · Next.js",
        status: "Web App",
        title: "Personal portfolio",
        description:
          "A bilingual (ID/EN) one-page portfolio built with Next.js 16, TypeScript, and Tailwind CSS v4 to present academic background, skills, and selected projects.",
        tags: ["Next.js", "TypeScript", "Tailwind CSS", "UI/UX"],
        year: "2026",
        role: "Design & Front-End",
        overview:
          "Built so recruiters and clients can quickly scan my academic background, core skills, and selected work in one clear flow with Indonesian and English language switching.",
        caseStudy: {
          problem:
            "Recruiters and clients need to scan academic background, core skills, and project proof quickly without digging through complex menus.",
          planning:
            "Designed a bilingual (ID/EN) one-page flow from Hero to Contact, paired with quick case-study popups and an expandable `/projects` archive.",
          architecture:
            "Next.js 16 (App Router with static prerendering & Cache Components), React 19, TypeScript, and Tailwind CSS v4 using unified dark tokens and centralized copy in `lib/i18n-data.ts`.",
          result:
            "Responsive from mobile to desktop with clean lint and typecheck, plus skip links, keyboard focus rings, dialog focus trapping, inline validation, and `prefers-reduced-motion` support.",
        },
      },
      {
        id: "cashflow",
        kicker: "Mobile App · Flutter",
        status: "Solo Project",
        title: "Cash Flow",
        description:
          "An offline-first Flutter app to track cash flow, transaction history, category budgets, and savings with automatic daily spending allowance.",
        tags: ["Flutter", "Dart", "Hive", "Material 3"],
        year: "2026",
        role: "Solo Developer",
        repoUrl: "https://github.com/DutaSetyawan/cashflow",
        overview:
          "Built with Flutter, Dart, and local Hive storage with no separate backend. Monthly summaries (active cash balance, savings, and safe daily allowance) are derived straight from transactions so numbers never go stale.",
        caseStudy: {
          problem:
            "Daily income and expenses are easy to scatter and rarely translate directly into a realistic daily spending limit.",
          planning:
            "Structured a 4-tab flow (Cash, History, Budget, Profile) featuring quick entry, category budget caps, and a dedicated savings ledger.",
          architecture:
            "Offline-first Flutter & Dart (Material 3) app powered by Hive (`hive_ce`), a derived domain summary layer (`summary.dart`), and Red Hat Display/Mono paired with Instrument Sans.",
          result:
            "Runs on Android and Flutter Web without an external server, includes unit tests for monthly summaries and local storage, and is published publicly on GitHub.",
        },
      },
      {
        id: "mepay",
        kicker: "Web App · Next.js & Firebase",
        status: "Team Project",
        title: "ME-Pay",
        description:
          "A self-service canteen ordering & payment web app (Kantinita & KantiniaOps) featuring real-time queues, role-protected staff/manager dashboards, and analytics.",
        tags: ["Next.js", "TypeScript", "Firebase", "Zustand", "Recharts"],
        year: "2026",
        role: "Front-End & Firebase Setup Contributor (5 commits + PR #5)",
        repoUrl: "https://github.com/Naufal-A/me-pay",
        overview:
          "A Software Engineering team project built on Next.js 16 (App Router) and Firebase (Auth & Cloud Firestore). My contributions cover the customer menu and cart flow (`Kantinita`), Firebase emulator login flow, and project setup guides.",
        caseStudy: {
          problem:
            "Manual canteen ordering creates long queues, order mix-ups, and makes payment verification and sales reporting difficult to track.",
          planning:
            "Split the architecture into `(customer)` and `(worker)` route groups with decoupled `orderStatus` and `paymentStatus` lifecycles.",
          architecture:
            "Next.js 16 + React 19 + TypeScript + Tailwind CSS v4 with Zustand cart state, Firebase Auth & Cloud Firestore (plus local Emulator Suite config), role guard proxy (`src/proxy.ts`), and Recharts analytics.",
          result:
            "Connects customer self-ordering, real-time cashier confirmation, kitchen processing, and manager analytics in one web app; source code is public on GitHub.",
        },
      },
    ] as ProjectEntry[],
    ceklabel: {
      imageAlt: "CekLabel: Food, Skincare & OTC Medicine Label Checker",
    },
    portfolio: {
      panelKicker: "01 / Portfolio",
    },
    cashflow: {
      imageAlt: "Cash Flow: App screenshot inside a device frame",
    },
    mepay: {
      imageAlt:
        "ME-Pay: Interface illustration of Kantinita ordering using repository sample data",
    },
  },
  contact: {
    label: "04",
    titleLines: ["Get in", "touch"],
    tagline: "Open for freelance and internship opportunities.",
    emailLabel: "Direct Email",
    copyEmail: "Copy email",
    emailCopied: "Email copied",
    copyright: "© 2026 Duta Setyawan · Computer Science UNJ.",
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
