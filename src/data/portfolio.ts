import type {
  ExperienceItem,
  IdeFile,
  Locale,
  ProjectItem,
  SkillGroup,
} from "@/types/ide";

export const PROFILE = {
  name: "Devi Akbar",
  handle: "akbarxleqi",
  role: {
    id: "Full-Stack & Mobile Developer • Android, Web & Automation",
    en: "Full-Stack & Mobile Developer • Android, Web & Automation",
  },
  location: "Jepara / Karawang, Indonesia",
  email: "akbarxtech@gmail.com",
  github: "https://github.com/akbarxleqi",
  cvPath: `${process.env.NEXT_PUBLIC_BASE_PATH || ""}/CV-Devi-Akbar.pdf`,
  education: {
    institution: "Universitas Siber Muhammadiyah (SiberMu)",
    status: {
      id: "Mahasiswa Aktif (Semester 2) — Program Perkuliahan Daring",
      en: "Active Undergraduate Student (Semester 2) — Online Program",
    },
  },
  summary: {
    id: "Full-Stack dan Mobile Developer dengan pengalaman kerja sebagai Staff IT serta rekam jejak membangun, merilis, dan memelihara aplikasi web maupun Android di lingkungan produksi (termasuk 3 aplikasi aktif di Google Play Store). Terbiasa menangani pengembangan end-to-end mulai dari perancangan database, REST API, integrasi LLM/AI API dan bot otomasi, hingga administrasi server Linux VPS dan deployment produksi.",
    en: "Full-Stack and Mobile Developer with hands-on IT Staff experience and a proven track record of building, shipping, and maintaining production web and Android applications (including 3 live apps on Google Play Store). Experienced in end-to-end delivery across database design, REST APIs, LLM/AI API & bot automation, and Linux VPS production operations.",
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "independent",
    commitHash: "a9f4c12",
    branch: "HEAD -> main",
    role: "Independent Software & Product Developer",
    company: "Pengembangan Produk Digital & Aplikasi Mandiri",
    period: { id: "Sekarang", en: "Present" },
    points: {
      id: [
        "Merancang, membangun, dan memelihara aplikasi Android (Flutter, Kotlin, Java) serta platform web secara end-to-end, dari skema basis data dan REST API hingga publikasi resmi di Google Play Store.",
        "Mengelola infrastruktur produksi secara mandiri: server Linux VPS, web server, domain, SSL/TLS, dan alur deployment berkelanjutan.",
        "Membangun bot otomasi dan integrasi API (termasuk Binance API & LLM API) untuk mempercepat alur kerja operasional dan eksekusi sistem secara otomatis.",
      ],
      en: [
        "Architect, build, and maintain production Android apps (Flutter, Kotlin, Java) and full-stack web platforms end-to-end, from database schema and REST APIs to Google Play Store releases.",
        "Operate self-managed production infrastructure including Linux VPS servers, web servers, domains, SSL/TLS, and deployment workflows.",
        "Build custom automation bots and API integrations (including Binance API and LLM APIs) to streamline operational workflows and automated execution.",
      ],
    },
  },
  {
    id: "garuda",
    commitHash: "7e2b8d9",
    branch: "career/staff-it",
    role: "Staff IT",
    company: "PT Garuda Transportasi Nusantara",
    period: { id: "2024 – 2026", en: "2024 – 2026" },
    points: {
      id: [
        "Mengelola operasional infrastruktur IT harian, pemeliharaan sistem internal, serta dukungan teknis perangkat lunak dan jaringan perusahaan.",
        "Menangani administrasi server, konfigurasi lingkungan produksi, serta menjaga ketersediaan dan stabilitas layanan digital operasional.",
        "Mengembangkan utilitas perangkat lunak internal dan skrip otomasi untuk meningkatkan efisiensi pekerjaan administratif tim.",
      ],
      en: [
        "Managed daily IT infrastructure operations, internal system maintenance, and software/network technical support.",
        "Handled server administration, production environment configuration, and reliability of operational digital services.",
        "Built internal software utilities and automation scripts to improve team administrative efficiency.",
      ],
    },
  },
  {
    id: "hitachi",
    commitHash: "3c10f5a",
    branch: "career/engineering",
    role: "Engineering",
    company: "PT Hitachi Chemical",
    period: { id: "Pengalaman Sebelumnya", en: "Previous Experience" },
    points: {
      id: [
        "Mempersiapkan kebutuhan teknis dan kesiapan alur proses produksi agar operasional berjalan sesuai standar kualitas manufaktur.",
        "Melakukan verifikasi parameter, dukungan teknis lini produksi, serta koordinasi lintas tim untuk memastikan target produksi tercapai.",
      ],
      en: [
        "Prepared technical requirements and production process readiness in accordance with manufacturing quality standards.",
        "Conducted parameter checks, production-line technical support, and cross-team coordination to meet production targets.",
      ],
    },
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "posneta",
    name: "Posneta",
    badge: "Web & Android POS",
    url: "https://posneta.com",
    secondaryUrl:
      "https://play.google.com/store/apps/details?id=com.app.posneta",
    secondaryLabel: "Google Play Store",
    stack: ["Flutter", "Kotlin", "REST API", "Relational DB", "Linux VPS"],
    description: {
      id: "Aplikasi kasir dan manajemen bisnis (POS) berbasis web dan Android yang dirancang, dibangun, dan dirilis secara mandiri ke Google Play Store serta server VPS produksi.",
      en: "A web and Android Point-of-Sale (POS) and business management application designed, built, and independently shipped to Google Play Store and production VPS infrastructure.",
    },
    highlights: {
      id: [
        "Sinkronisasi transaksi web & aplikasi Android (com.app.posneta)",
        "Rilis aktif di Google Play Store & posneta.com",
        "Deployment & SSL dikelola mandiri di Linux VPS",
      ],
      en: [
        "Unified web and Android POS transactions (com.app.posneta)",
        "Live on Google Play Store & posneta.com",
        "Self-managed Linux VPS production deployment & SSL",
      ],
    },
  },
  {
    id: "goleqi",
    name: "Goleqi",
    badge: "On-Demand Service",
    url: "https://goleqi.com",
    secondaryUrl:
      "https://play.google.com/store/apps/details?id=com.goleqi.customer",
    secondaryLabel: "Google Play Store",
    stack: ["Flutter", "Kotlin", "Full-Stack Web", "REST API", "Linux VPS"],
    description: {
      id: "Platform layanan on-demand berbasis web dan Android yang menghubungkan pelanggan dengan penyedia jasa secara praktis, dengan aplikasi pelanggan aktif di Google Play Store.",
      en: "An on-demand service platform across web and Android connecting customers with service providers, featuring a live customer app on Google Play Store.",
    },
    highlights: {
      id: [
        "Aplikasi Android pelanggan (com.goleqi.customer) di Google Play Store",
        "Platform web terintegrasi di goleqi.com",
        "Arsitektur full-stack & server produksi VPS mandiri",
      ],
      en: [
        "Customer Android app (com.goleqi.customer) on Google Play Store",
        "Integrated web platform at goleqi.com",
        "End-to-end full-stack & self-managed VPS infrastructure",
      ],
    },
  },
  {
    id: "straibt",
    name: "Straibt",
    badge: "Binance API Bot",
    url: "https://straibt.com/",
    stack: ["Python", "Binance API", "Bot Automation", "Web Dashboard", "Linux VPS"],
    description: {
      id: "Sistem bot otomasi dan pemantauan pasar berbasis integrasi Binance API untuk eksekusi strategi terprogram, logging real-time, dan pengelolaan melalui dashboard web.",
      en: "An automated trading and market-monitoring bot system integrated with the Binance API for programmatic strategy execution, real-time logging, and web dashboard control.",
    },
    highlights: {
      id: [
        "Integrasi Binance API dengan penanganan error & eksekusi otomatis",
        "Dashboard web monitoring di straibt.com",
        "Berjalan persisten di atas server Linux VPS produksi",
      ],
      en: [
        "Binance API integration with error handling & automated execution",
        "Web monitoring dashboard at straibt.com",
        "Persistent operation on production Linux VPS infrastructure",
      ],
    },
  },
  {
    id: "tts-remake",
    name: "TTS Remake (Android)",
    badge: "Android Game",
    url: "https://play.google.com/store/apps/details?id=com.app.ttsremake",
    stack: ["Kotlin", "Java", "Android Native", "Play Console"],
    description: {
      id: "Aplikasi permainan teka-teki silang Android yang dirancang, dibangun, dan dipublikasikan secara mandiri ke Google Play Store.",
      en: "An Android crossword puzzle game designed, built, and independently published to Google Play Store.",
    },
    highlights: {
      id: [
        "Paket aktif: com.app.ttsremake di Google Play Store",
        "Antarmuka ringan dan responsif untuk perangkat Android",
        "Manajemen rilis & pemeliharaan mandiri di Play Console",
      ],
      en: [
        "Live package: com.app.ttsremake on Google Play Store",
        "Lightweight, responsive puzzle UI for Android devices",
        "End-to-end release management on Play Console",
      ],
    },
  },
  {
    id: "taarufnesia",
    name: "Taarufnesia",
    badge: "Full-Stack Web",
    url: "https://taarufnesia.com",
    stack: ["Full-Stack Web", "REST API", "Relational DB", "Linux VPS", "SSL"],
    description: {
      id: "Platform web full-stack yang dibangun dan dioperasikan secara menyeluruh, mencakup arsitektur aplikasi, manajemen basis data, konfigurasi server VPS, dan deployment produksi.",
      en: "A full-stack web platform built and operated end-to-end, covering application architecture, database management, VPS configuration, and production deployment.",
    },
    highlights: {
      id: [
        "Pengembangan frontend & backend terstruktur",
        "Konfigurasi server produksi, domain, dan SSL",
        "Aktif di taarufnesia.com",
      ],
      en: [
        "Structured frontend & backend implementation",
        "Production server, domain, and SSL management",
        "Live at taarufnesia.com",
      ],
    },
  },
  {
    id: "citynetwar",
    name: "CityNetWar",
    badge: "Interactive Web",
    url: "https://citynetwar.site",
    stack: ["TypeScript", "Interactive Web", "REST API", "Linux VPS"],
    description: {
      id: "Aplikasi web interaktif yang dibangun dengan alur pengembangan terstruktur dan di-host di atas infrastruktur server VPS yang dikelola mandiri.",
      en: "An interactive web application built with structured engineering workflows and hosted on self-managed VPS infrastructure.",
    },
    highlights: {
      id: [
        "Antarmuka web interaktif dan responsif",
        "Di-host di atas infrastruktur VPS mandiri",
        "Aktif di citynetwar.site",
      ],
      en: [
        "Responsive interactive web experience",
        "Hosted on self-managed VPS infrastructure",
        "Live at citynetwar.site",
      ],
    },
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: "fullstack",
    category: {
      id: "Pengembangan Web Full-Stack",
      en: "Full-Stack Web Development",
    },
    extensionId: "stack.web-fullstack",
    version: "Web",
    downloads: "Production",
    tags: [
      "Next.js",
      "TypeScript",
      "React",
      "HTML / CSS",
      "REST API",
      "Relational DB",
    ],
    summary: {
      id: "Pengembangan aplikasi web frontend & backend, perancangan REST API, manajemen basis data relasional, dan struktur kode yang terawat.",
      en: "Frontend & backend web development, REST API design, relational database management, and maintainable code architecture.",
    },
  },
  {
    id: "mobile",
    category: {
      id: "Pengembangan Mobile (Android)",
      en: "Mobile Development (Android)",
    },
    extensionId: "stack.mobile-android",
    version: "Mobile",
    downloads: "3 Play Store Apps",
    tags: [
      "Flutter",
      "Dart",
      "Kotlin",
      "Java",
      "Android Native",
      "Google Play Console",
    ],
    summary: {
      id: "Pengembangan aplikasi Android native maupun cross-platform dengan Flutter, Kotlin, dan Java, hingga manajemen rilis di Google Play Store.",
      en: "Native and cross-platform Android development using Flutter, Kotlin, and Java, including Google Play Store release management.",
    },
  },
  {
    id: "devops",
    category: {
      id: "DevOps & Infrastruktur Server",
      en: "DevOps & Server Infrastructure",
    },
    extensionId: "stack.linux-vps",
    version: "Infra",
    downloads: "Linux VPS",
    tags: [
      "Linux Server",
      "VPS Administration",
      "Nginx / Web Server",
      "Domain & SSL/TLS",
      "Production Deployment",
    ],
    summary: {
      id: "Administrasi server Linux, manajemen VPS, konfigurasi web server & SSL, alur deployment produksi, serta pemeliharaan layanan.",
      en: "Linux server administration, VPS management, web server & SSL configuration, production deployment pipelines, and service maintenance.",
    },
  },
  {
    id: "ai-automation",
    category: {
      id: "Otomasi Bot & Integrasi AI API",
      en: "Bot Automation & AI API Integration",
    },
    extensionId: "stack.automation-ai",
    version: "Automation",
    downloads: "Bots & APIs",
    tags: [
      "Python",
      "LLM / AI API",
      "Binance API",
      "Custom Bots",
      "Workflow Automation",
    ],
    summary: {
      id: "Pembuatan bot otomasi kustom, integrasi REST/Webhook & LLM API, serta penerapan alur kerja engineering modern berbantuan AI.",
      en: "Custom automation bots, REST/Webhook & LLM API integrations, and modern AI-assisted software engineering workflows.",
    },
  },
];

export const IDE_FILES: IdeFile[] = [
  {
    id: "readme",
    name: "README.md",
    path: "README.md",
    language: "markdown",
    badge: "MD",
    badgeColor: "#519aba",
    sceneMode: "orbit",
    summary: {
      id: "Ringkasan profesional & navigasi cepat portofolio Devi Akbar.",
      en: "Professional summary & quick navigation of Devi Akbar's portfolio.",
    },
    code: {
      id: `# 👋 Halo, saya Devi Akbar

> **Full-Stack & Mobile Developer • Android, Web & Automation**
> 📍 Jepara / Karawang, Indonesia • ✉️ akbarxtech@gmail.com

## Ringkasan Profesional
Full-Stack dan Mobile Developer dengan pengalaman sebagai **Staff IT**
serta rekam jejak membangun, merilis, dan memelihara aplikasi web maupun
Android di lingkungan produksi (**3 aplikasi aktif di Google Play Store**).

Berpengalaman menangani siklus pengembangan end-to-end: perancangan
database, REST API, integrasi LLM/AI API & bot otomasi, hingga
administrasi server Linux VPS dan deployment produksi.

## Jelajahi Workspace Ini
- \`src/about.ts\`       — Profil, lokasi, & pendidikan (SiberMu)
- \`src/skills.dart\`    — Stack Mobile (Flutter/Kotlin/Java) & Full-Stack Web
- \`src/career.java\`    — Pengalaman kerja (Independent, Garuda, Hitachi)
- \`src/ai_bot.py\`      — Bot otomasi (Straibt Binance Bot) & integrasi AI API
- \`src/posneta.kt\`     — 3 Aplikasi Android: Posneta, Goleqi, & TTS Remake
- \`src/projects.html\`  — 6 Portofolio live (Web, Android, & Bot)
- \`infra/server.sh\`    — Administrasi Linux VPS, SSL, & deployment

## Quick Terminal Commands
\`\`\`bash
$ whoami
$ projects
$ skills
$ contact
$ download cv
\`\`\``,
      en: `# 👋 Hi, I'm Devi Akbar

> **Full-Stack & Mobile Developer • Android, Web & Automation**
> 📍 Jepara / Karawang, Indonesia • ✉️ akbarxtech@gmail.com

## Professional Summary
Full-Stack and Mobile Developer with hands-on **IT Staff** experience and a
proven track record of shipping and maintaining production web and Android
applications (**3 live apps on Google Play Store**).

Experienced in end-to-end software delivery: database design, REST APIs,
LLM/AI API & bot automation, and Linux VPS production deployment.

## Explore This Workspace
- \`src/about.ts\`       — Profile, location, & education (SiberMu)
- \`src/skills.dart\`    — Mobile (Flutter/Kotlin/Java) & Full-Stack Web stack
- \`src/career.java\`    — Work history (Independent, Garuda, Hitachi)
- \`src/ai_bot.py\`      — Automation bots (Straibt Binance Bot) & AI APIs
- \`src/posneta.kt\`     — 3 Android Apps: Posneta, Goleqi, & TTS Remake
- \`src/projects.html\`  — 6 Live production projects (Web, Android, & Bot)
- \`infra/server.sh\`    — Linux VPS administration, SSL, & deployment

## Quick Terminal Commands
\`\`\`bash
$ whoami
$ projects
$ skills
$ contact
$ download cv
\`\`\``,
    },
  },
  {
    id: "about",
    name: "about.ts",
    path: "src/about.ts",
    folder: "src",
    language: "typescript",
    badge: "TS",
    badgeColor: "#3178c6",
    sceneMode: "profile",
    summary: {
      id: "Biodata, pendidikan di Universitas Siber Muhammadiyah, dan fokus engineering.",
      en: "Developer profile, SiberMu education, and core engineering focus.",
    },
    code: {
      id: `export interface DeveloperProfile {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  education: {
    university: string;
    status: string;
    mode: string;
  };
  coreFocus: string[];
}

export const deviAkbar: DeveloperProfile = {
  name: "Devi Akbar",
  role: "Full-Stack & Mobile Developer • Android, Web & Automation",
  location: "Jepara / Karawang, Indonesia",
  email: "akbarxtech@gmail.com",
  github: "https://github.com/akbarxleqi",
  education: {
    university: "Universitas Siber Muhammadiyah (SiberMu)",
    status: "Mahasiswa Aktif (Semester 2)",
    mode: "Program Perkuliahan Daring (Online)",
  },
  coreFocus: [
    "End-to-End Web & Android Delivery",
    "REST API & Relational Database Design",
    "Linux VPS & Production Reliability",
    "Custom Bot & AI API Automation",
  ],
};`,
      en: `export interface DeveloperProfile {
  name: string;
  role: string;
  location: string;
  email: string;
  github: string;
  education: {
    university: string;
    status: string;
    mode: string;
  };
  coreFocus: string[];
}

export const deviAkbar: DeveloperProfile = {
  name: "Devi Akbar",
  role: "Full-Stack & Mobile Developer • Android, Web & Automation",
  location: "Jepara / Karawang, Indonesia",
  email: "akbarxtech@gmail.com",
  github: "https://github.com/akbarxleqi",
  education: {
    university: "Universitas Siber Muhammadiyah (SiberMu)",
    status: "Active Undergraduate Student (Semester 2)",
    mode: "Online Degree Program",
  },
  coreFocus: [
    "End-to-End Web & Android Delivery",
    "REST API & Relational Database Design",
    "Linux VPS & Production Reliability",
    "Custom Bot & AI API Automation",
  ],
};`,
    },
  },
  {
    id: "skills",
    name: "skills.dart",
    path: "src/skills.dart",
    folder: "src",
    language: "dart",
    badge: "DART",
    badgeColor: "#00b4ab",
    sceneMode: "flutter",
    summary: {
      id: "Matriks keahlian teknis Flutter, Kotlin, Java, Full-Stack Web, DevOps, & Automation.",
      en: "Technical skill matrix across Flutter, Kotlin, Java, Full-Stack Web, DevOps & Automation.",
    },
    code: {
      id: `// Keahlian Teknis — Devi Akbar
class SkillMatrix {
  static const webFullStack = [
    'Next.js & TypeScript',
    'Frontend & Backend Architecture',
    'REST API Design',
    'Relational Database Management',
  ];

  static const mobileDevelopment = [
    'Flutter & Dart (Cross-Platform)',
    'Kotlin & Java (Android Native)',
    'Google Play Store Release & Maintenance',
  ];

  static const devOpsInfra = [
    'Linux Server & VPS Administration',
    'Nginx / Web Server & SSL Configuration',
    'Production Deployment Pipelines',
  ];

  static const automationAndAi = [
    'Python & Custom Automation Bots',
    'LLM / AI API & Binance API Integration',
    'Internal Operational Utilities',
  ];
}

void main() {
  print('Building reliable Web, Android, & Automation systems.');
}`,
      en: `// Technical Skills — Devi Akbar
class SkillMatrix {
  static const webFullStack = [
    'Next.js & TypeScript',
    'Frontend & Backend Architecture',
    'REST API Design',
    'Relational Database Management',
  ];

  static const mobileDevelopment = [
    'Flutter & Dart (Cross-Platform)',
    'Kotlin & Java (Android Native)',
    'Google Play Store Release & Maintenance',
  ];

  static const devOpsInfra = [
    'Linux Server & VPS Administration',
    'Nginx / Web Server & SSL Configuration',
    'Production Deployment Pipelines',
  ];

  static const automationAndAi = [
    'Python & Custom Automation Bots',
    'LLM / AI API & Binance API Integration',
    'Internal Operational Utilities',
  ];
}

void main() {
  print('Building reliable Web, Android, & Automation systems.');
}`,
    },
  },
  {
    id: "career",
    name: "career.java",
    path: "src/career.java",
    folder: "src",
    language: "java",
    badge: "JAVA",
    badgeColor: "#e76f00",
    sceneMode: "career",
    summary: {
      id: "Riwayat pengalaman kerja di Independent Product Dev, PT Garuda Transportasi Nusantara, & PT Hitachi Chemical.",
      en: "Career timeline across Independent Product Dev, PT Garuda Transportasi Nusantara & PT Hitachi Chemical.",
    },
    code: {
      id: `import java.util.List;

public class CareerHistory {
    record Role(String title, String company, String period, List<String> impact) {}

    public static List<Role> timeline() {
        return List.of(
            new Role(
                "Independent Software & Product Developer",
                "Pengembangan Produk Digital & Aplikasi Mandiri",
                "Sekarang",
                List.of(
                    "Rilis end-to-end 3 aplikasi Android ke Google Play Store & platform web",
                    "Administrasi Linux VPS, domain, SSL & deployment produksi",
                    "Pengembangan bot otomasi & integrasi API (Binance API, LLM API)"
                )
            ),
            new Role(
                "Staff IT",
                "PT Garuda Transportasi Nusantara",
                "2024 – 2026",
                List.of(
                    "Operasional infrastruktur IT, jaringan, & pemeliharaan sistem internal",
                    "Administrasi server & stabilitas layanan digital operasional",
                    "Utilitas perangkat lunak internal & skrip otomasi tim"
                )
            ),
            new Role(
                "Engineering",
                "PT Hitachi Chemical",
                "Pengalaman Sebelumnya",
                List.of(
                    "Kesiapan teknis & alur proses sesuai standar kualitas manufaktur",
                    "Verifikasi parameter & dukungan teknis lini produksi"
                )
            )
        );
    }
}`,
      en: `import java.util.List;

public class CareerHistory {
    record Role(String title, String company, String period, List<String> impact) {}

    public static List<Role> timeline() {
        return List.of(
            new Role(
                "Independent Software & Product Developer",
                "Independent Digital Products & Apps",
                "Present",
                List.of(
                    "End-to-end delivery of 3 live Android apps on Google Play Store & web platforms",
                    "Linux VPS, domain, SSL & production deployment pipelines",
                    "Custom automation bots & API integrations (Binance API, LLM API)"
                )
            ),
            new Role(
                "IT Staff",
                "PT Garuda Transportasi Nusantara",
                "2024 – 2026",
                List.of(
                    "Daily IT infrastructure, networking, & internal systems maintenance",
                    "Server administration & reliability of operational digital services",
                    "Internal software utilities & team administrative automation"
                )
            ),
            new Role(
                "Engineering",
                "PT Hitachi Chemical",
                "Previous Experience",
                List.of(
                    "Technical readiness aligned with manufacturing quality standards",
                    "Parameter verification & production-line technical support"
                )
            )
        );
    }
}`,
    },
  },
  {
    id: "ai_bot",
    name: "ai_bot.py",
    path: "src/ai_bot.py",
    folder: "src",
    language: "python",
    badge: "PY",
    badgeColor: "#3776ab",
    sceneMode: "neural",
    summary: {
      id: "Bot otomasi (Straibt Binance Bot), integrasi LLM/AI API, dan skrip operasional.",
      en: "Automation bots (Straibt Binance Bot), LLM/AI API integrations, and operational scripts.",
    },
    code: {
      id: `"""Bot Automation & AI API Integration — Devi Akbar"""
from dataclasses import dataclass

@dataclass
class AutomationStack:
    engineer: str = "Devi Akbar"
    focus: str = "Bot Automation & API Engineering"

    def capabilities(self) -> dict[str, list[str]]:
        return {
            "production_bots": [
                "Straibt (straibt.com) — Automated Binance API Trading Bot",
                "24/7 monitoring, logging, & alert automation scripts",
                "Internal administrative workflow utilities",
            ],
            "ai_api_integration": [
                "LLM & AI API integration via REST / Webhooks",
                "Structured prompt pipelines & automated data processing",
            ],
            "engineering_practices": [
                "Maintainable architecture with clear error handling",
                "AI-assisted development for faster, verified iteration",
            ],
        }

if __name__ == "__main__":
    stack = AutomationStack()
    print(f"[{stack.engineer}] Ready: {stack.focus}")`,
      en: `"""Bot Automation & AI API Integration — Devi Akbar"""
from dataclasses import dataclass

@dataclass
class AutomationStack:
    engineer: str = "Devi Akbar"
    focus: str = "Bot Automation & API Engineering"

    def capabilities(self) -> dict[str, list[str]]:
        return {
            "production_bots": [
                "Straibt (straibt.com) — Automated Binance API Trading Bot",
                "24/7 monitoring, logging, & alert automation scripts",
                "Internal administrative workflow utilities",
            ],
            "ai_api_integration": [
                "LLM & AI API integration via REST / Webhooks",
                "Structured prompt pipelines & automated data processing",
            ],
            "engineering_practices": [
                "Maintainable architecture with clear error handling",
                "AI-assisted development for faster, verified iteration",
            ],
        }

if __name__ == "__main__":
    stack = AutomationStack()
    print(f"[{stack.engineer}] Ready: {stack.focus}")`,
    },
  },
  {
    id: "posneta",
    name: "posneta.kt",
    path: "src/posneta.kt",
    folder: "src",
    language: "kotlin",
    badge: "KT",
    badgeColor: "#a97bff",
    sceneMode: "mobile",
    summary: {
      id: "3 Aplikasi Android aktif di Google Play Store: Posneta, Goleqi, & TTS Remake.",
      en: "3 live Android applications on Google Play Store: Posneta, Goleqi, & TTS Remake.",
    },
    code: {
      id: `package com.akbarxleqi.mobile

data class AndroidRelease(
    val appName: String,
    val packageId: String,
    val webUrl: String?,
    val playStore: String,
    val stack: List<String>
)

object MobileShowcase {
    val posneta = AndroidRelease(
        appName = "Posneta — POS & Business Management",
        packageId = "com.app.posneta",
        webUrl = "https://posneta.com",
        playStore = "https://play.google.com/store/apps/details?id=com.app.posneta",
        stack = listOf("Flutter", "Kotlin", "REST API", "Linux VPS")
    )

    val goleqi = AndroidRelease(
        appName = "Goleqi — On-Demand Service",
        packageId = "com.goleqi.customer",
        webUrl = "https://goleqi.com",
        playStore = "https://play.google.com/store/apps/details?id=com.goleqi.customer",
        stack = listOf("Flutter", "Kotlin", "REST API", "Linux VPS")
    )

    val ttsRemake = AndroidRelease(
        appName = "TTS Remake (Crossword Puzzle)",
        packageId = "com.app.ttsremake",
        webUrl = null,
        playStore = "https://play.google.com/store/apps/details?id=com.app.ttsremake",
        stack = listOf("Kotlin", "Java", "Android Native")
    )
}`,
      en: `package com.akbarxleqi.mobile

data class AndroidRelease(
    val appName: String,
    val packageId: String,
    val webUrl: String?,
    val playStore: String,
    val stack: List<String>
)

object MobileShowcase {
    val posneta = AndroidRelease(
        appName = "Posneta — POS & Business Management",
        packageId = "com.app.posneta",
        webUrl = "https://posneta.com",
        playStore = "https://play.google.com/store/apps/details?id=com.app.posneta",
        stack = listOf("Flutter", "Kotlin", "REST API", "Linux VPS")
    )

    val goleqi = AndroidRelease(
        appName = "Goleqi — On-Demand Service",
        packageId = "com.goleqi.customer",
        webUrl = "https://goleqi.com",
        playStore = "https://play.google.com/store/apps/details?id=com.goleqi.customer",
        stack = listOf("Flutter", "Kotlin", "REST API", "Linux VPS")
    )

    val ttsRemake = AndroidRelease(
        appName = "TTS Remake (Crossword Puzzle)",
        packageId = "com.app.ttsremake",
        webUrl = null,
        playStore = "https://play.google.com/store/apps/details?id=com.app.ttsremake",
        stack = listOf("Kotlin", "Java", "Android Native")
    )
}`,
    },
  },
  {
    id: "projects",
    name: "projects.html",
    path: "src/projects.html",
    folder: "src",
    language: "html",
    badge: "HTML",
    badgeColor: "#e34c26",
    sceneMode: "web",
    summary: {
      id: "6 Portofolio produksi aktif: Posneta, Goleqi, Straibt, TTS Remake, Taarufnesia, CityNetWar.",
      en: "6 live production projects: Posneta, Goleqi, Straibt, TTS Remake, Taarufnesia, CityNetWar.",
    },
    code: {
      id: `<!-- Portofolio Web, Bot & Mobile Pilihan — Devi Akbar -->
<section id="portfolio-showcase" data-owner="akbarxleqi">
  <article class="project" data-type="web-and-android">
    <h2>Posneta</h2>
    <p>Aplikasi kasir & manajemen bisnis (POS) Web & Android.</p>
    <a href="https://posneta.com" target="_blank" rel="noopener noreferrer">posneta.com</a>
    <a href="https://play.google.com/store/apps/details?id=com.app.posneta" target="_blank" rel="noopener noreferrer">Play Store</a>
  </article>

  <article class="project" data-type="on-demand-service">
    <h2>Goleqi</h2>
    <p>Platform layanan on-demand Web & aplikasi Android.</p>
    <a href="https://goleqi.com" target="_blank" rel="noopener noreferrer">goleqi.com</a>
    <a href="https://play.google.com/store/apps/details?id=com.goleqi.customer" target="_blank" rel="noopener noreferrer">Play Store</a>
  </article>

  <article class="project" data-type="binance-api-bot">
    <h2>Straibt</h2>
    <p>Bot otomasi & pemantauan pasar terintegrasi Binance API.</p>
    <a href="https://straibt.com/" target="_blank" rel="noopener noreferrer">straibt.com</a>
  </article>

  <article class="project" data-type="android-game">
    <h2>TTS Remake</h2>
    <p>Permainan teka-teki silang Android di Google Play Store.</p>
    <a href="https://play.google.com/store/apps/details?id=com.app.ttsremake" target="_blank" rel="noopener noreferrer">Play Store</a>
  </article>

  <article class="project" data-type="fullstack-web">
    <h2>Taarufnesia</h2>
    <p>Platform web full-stack dengan arsitektur & VPS produksi mandiri.</p>
    <a href="https://taarufnesia.com" target="_blank" rel="noopener noreferrer">taarufnesia.com</a>
  </article>

  <article class="project" data-type="interactive-web">
    <h2>CityNetWar</h2>
    <p>Aplikasi web interaktif yang berjalan di atas server VPS mandiri.</p>
    <a href="https://citynetwar.site" target="_blank" rel="noopener noreferrer">citynetwar.site</a>
  </article>
</section>`,
      en: `<!-- Featured Web, Bot & Mobile Portfolio — Devi Akbar -->
<section id="portfolio-showcase" data-owner="akbarxleqi">
  <article class="project" data-type="web-and-android">
    <h2>Posneta</h2>
    <p>Web & Android Point-of-Sale (POS) and business management app.</p>
    <a href="https://posneta.com" target="_blank" rel="noopener noreferrer">posneta.com</a>
    <a href="https://play.google.com/store/apps/details?id=com.app.posneta" target="_blank" rel="noopener noreferrer">Play Store</a>
  </article>

  <article class="project" data-type="on-demand-service">
    <h2>Goleqi</h2>
    <p>On-demand service platform across Web and Android.</p>
    <a href="https://goleqi.com" target="_blank" rel="noopener noreferrer">goleqi.com</a>
    <a href="https://play.google.com/store/apps/details?id=com.goleqi.customer" target="_blank" rel="noopener noreferrer">Play Store</a>
  </article>

  <article class="project" data-type="binance-api-bot">
    <h2>Straibt</h2>
    <p>Automated trading & market-monitoring bot powered by Binance API.</p>
    <a href="https://straibt.com/" target="_blank" rel="noopener noreferrer">straibt.com</a>
  </article>

  <article class="project" data-type="android-game">
    <h2>TTS Remake</h2>
    <p>Android crossword puzzle game published on Google Play Store.</p>
    <a href="https://play.google.com/store/apps/details?id=com.app.ttsremake" target="_blank" rel="noopener noreferrer">Play Store</a>
  </article>

  <article class="project" data-type="fullstack-web">
    <h2>Taarufnesia</h2>
    <p>Full-stack web platform with self-managed production VPS.</p>
    <a href="https://taarufnesia.com" target="_blank" rel="noopener noreferrer">taarufnesia.com</a>
  </article>

  <article class="project" data-type="interactive-web">
    <h2>CityNetWar</h2>
    <p>Interactive web application running on self-managed VPS infra.</p>
    <a href="https://citynetwar.site" target="_blank" rel="noopener noreferrer">citynetwar.site</a>
  </article>
</section>`,
    },
  },
  {
    id: "theme",
    name: "theme.css",
    path: "src/theme.css",
    folder: "src",
    language: "css",
    badge: "CSS",
    badgeColor: "#38bdf8",
    sceneMode: "theme",
    summary: {
      id: "Ubah tema tampilan VS Code IDE secara langsung (Dark+, Tokyo Night, Catppuccin, Monokai).",
      en: "Live-switch the VS Code IDE color theme (Dark+, Tokyo Night, Catppuccin, Monokai).",
    },
    code: {
      id: `/* Klik preset tema di panel kanan untuk mengganti warna IDE */
:root {
  color-scheme: dark;
  --ide-theme: "VS Code Dark+";
  --ide-bg: #1e1e1e;
  --ide-sidebar: #252526;
  --ide-accent: #007acc;
  --syn-keyword: #569cd6;
  --syn-type: #4ec9b0;
  --syn-string: #ce9178;
}

.ide-workspace {
  display: grid;
  grid-template-columns: 48px 240px 1fr;
  background-color: var(--ide-bg);
  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
  scrollbar-width: thin;
}`,
      en: `/* Click any theme preset on the right panel to live-switch colors */
:root {
  color-scheme: dark;
  --ide-theme: "VS Code Dark+";
  --ide-bg: #1e1e1e;
  --ide-sidebar: #252526;
  --ide-accent: #007acc;
  --syn-keyword: #569cd6;
  --syn-type: #4ec9b0;
  --syn-string: #ce9178;
}

.ide-workspace {
  display: grid;
  grid-template-columns: 48px 240px 1fr;
  background-color: var(--ide-bg);
  scrollbar-color: var(--scrollbar-thumb) var(--scrollbar-track);
  scrollbar-width: thin;
}`,
    },
  },
  {
    id: "demo3d",
    name: "pixel_room.js",
    path: "src/pixel_room.js",
    folder: "src",
    language: "javascript",
    badge: "JS",
    badgeColor: "#f7df1e",
    sceneMode: "playground",
    summary: {
      id: "Kontrol animasi pixel kamar ngoding — atur hujan di jendela & kecepatan mengetik.",
      en: "Pixel coding room animation controls — toggle window rain & typing speed.",
    },
    code: {
      id: `// Cozy Bedroom Pixel Coder Renderer — Devi Akbar
export const pixelSceneConfig = {
  resolution: { width: 160, height: 80 },
  character: {
    outfit: "black-tshirt",
    eyewear: "glasses-with-screen-glint",
    activity: "coding-at-desk",
  },
  room: {
    lighting: "cozy-night-lamp + theme-led-strip",
    window: "moon-stars-and-optional-rain",
    deskItems: ["laptop", "side-code-monitor", "steaming-coffee"],
  },
};

// Tip: Klik tombol "Hujan" di pojok kanan bawah gambar pixel
// atau ubah kontrol kecepatan mengetik di bawah preview!`,
      en: `// Cozy Bedroom Pixel Coder Renderer — Devi Akbar
export const pixelSceneConfig = {
  resolution: { width: 160, height: 80 },
  character: {
    outfit: "black-tshirt",
    eyewear: "glasses-with-screen-glint",
    activity: "coding-at-desk",
  },
  room: {
    lighting: "cozy-night-lamp + theme-led-strip",
    window: "moon-stars-and-optional-rain",
    deskItems: ["laptop", "side-code-monitor", "steaming-coffee"],
  },
};

// Tip: Click the "Rain" pill on the pixel canvas
// or adjust the typing speed controls below the preview!`,
    },
  },
  {
    id: "server",
    name: "server.sh",
    path: "infra/server.sh",
    folder: "infra",
    language: "bash",
    badge: "SH",
    badgeColor: "#4eaa25",
    sceneMode: "server",
    summary: {
      id: "Konfigurasi DevOps: Linux VPS, Nginx, SSL, & pipeline deployment produksi.",
      en: "DevOps setup: Linux VPS, Nginx, SSL, & production deployment pipelines.",
    },
    code: {
      id: `#!/usr/bin/env bash
# Production Deployment & Linux VPS Ops — Devi Akbar
set -euo pipefail

DOMAINS=("posneta.com" "goleqi.com" "straibt.com" "taarufnesia.com" "citynetwar.site")

echo "Checking Linux VPS health & SSL certificates..."
for domain in "\${DOMAINS[@]}"; do
  echo "  [OK] https://\${domain} — Nginx + TLS active"
done

echo "Static Export compatible with:"
echo "  • Vercel        -> vercel --prod"
echo "  • GitHub Pages  -> out/ via GitHub Actions"
echo "  • Firebase      -> firebase deploy --only hosting"
echo "  • Linux VPS     -> rsync -av out/ /var/www/portfolio/"`,
      en: `#!/usr/bin/env bash
# Production Deployment & Linux VPS Ops — Devi Akbar
set -euo pipefail

DOMAINS=("posneta.com" "goleqi.com" "straibt.com" "taarufnesia.com" "citynetwar.site")

echo "Checking Linux VPS health & SSL certificates..."
for domain in "\${DOMAINS[@]}"; do
  echo "  [OK] https://\${domain} — Nginx + TLS active"
done

echo "Static Export compatible with:"
echo "  • Vercel        -> vercel --prod"
echo "  • GitHub Pages  -> out/ via GitHub Actions"
echo "  • Firebase      -> firebase deploy --only hosting"
echo "  • Linux VPS     -> rsync -av out/ /var/www/portfolio/"`,
    },
  },
  {
    id: "package",
    name: "package.json",
    path: "package.json",
    language: "json",
    badge: "JSON",
    badgeColor: "#facc15",
    sceneMode: "contact",
    summary: {
      id: "Kontak langsung, tautan GitHub, portofolio web, & unduh CV PDF resmi.",
      en: "Direct contact links, GitHub profile, live websites, & official CV PDF download.",
    },
    code: {
      id: `{
  "name": "devi-akbar-portfolio",
  "version": "1.0.0",
  "author": {
    "name": "Devi Akbar",
    "email": "akbarxtech@gmail.com",
    "location": "Jepara / Karawang, Indonesia",
    "github": "https://github.com/akbarxleqi"
  },
  "liveSites": {
    "posneta": "https://posneta.com",
    "posnetaPlayStore": "https://play.google.com/store/apps/details?id=com.app.posneta",
    "goleqi": "https://goleqi.com",
    "goleqiPlayStore": "https://play.google.com/store/apps/details?id=com.goleqi.customer",
    "straibt": "https://straibt.com/",
    "taarufnesia": "https://taarufnesia.com",
    "citynetwar": "https://citynetwar.site",
    "ttsRemake": "https://play.google.com/store/apps/details?id=com.app.ttsremake"
  },
  "deployTargets": ["Vercel", "GitHub Pages", "Firebase Hosting", "Linux VPS"],
  "cvPdf": "/CV-Devi-Akbar.pdf",
  "status": "open-for-opportunities"
}`,
      en: `{
  "name": "devi-akbar-portfolio",
  "version": "1.0.0",
  "author": {
    "name": "Devi Akbar",
    "email": "akbarxtech@gmail.com",
    "location": "Jepara / Karawang, Indonesia",
    "github": "https://github.com/akbarxleqi"
  },
  "liveSites": {
    "posneta": "https://posneta.com",
    "posnetaPlayStore": "https://play.google.com/store/apps/details?id=com.app.posneta",
    "goleqi": "https://goleqi.com",
    "goleqiPlayStore": "https://play.google.com/store/apps/details?id=com.goleqi.customer",
    "straibt": "https://straibt.com/",
    "taarufnesia": "https://taarufnesia.com",
    "citynetwar": "https://citynetwar.site",
    "ttsRemake": "https://play.google.com/store/apps/details?id=com.app.ttsremake"
  },
  "deployTargets": ["Vercel", "GitHub Pages", "Firebase Hosting", "Linux VPS"],
  "cvPdf": "/CV-Devi-Akbar.pdf",
  "status": "open-for-opportunities"
}`,
    },
  },
];

export const UI_COPY: Record<
  Locale,
  {
    explorer: string;
    search: string;
    sourceControl: string;
    extensions: string;
    openEditors: string;
    searchPlaceholder: string;
    quickOpenHint: string;
    codeView: string;
    previewView: string;
    splitView: string;
    downloadCv: string;
    terminalTitle: string;
    problemsTitle: string;
    outputTitle: string;
    availableForHire: string;
    noOpenFiles: string;
    openReadme: string;
    liveDemo: string;
    close: string;
  }
> = {
  id: {
    explorer: "EXPLORER",
    search: "PENCARIAN",
    sourceControl: "RIWAYAT KARIER (GIT)",
    extensions: "TECH STACK",
    openEditors: "TAB TERBUKA",
    searchPlaceholder: "Cari file, skill, atau proyek...",
    quickOpenHint: "Cari file atau perintah (Cmd/Ctrl + P)",
    codeView: "Kode",
    previewView: "Preview",
    splitView: "Split",
    downloadCv: "Unduh CV PDF",
    terminalTitle: "TERMINAL",
    problemsTitle: "PROBLEMS",
    outputTitle: "OUTPUT",
    availableForHire: "Open to Work",
    noOpenFiles: "Tidak ada tab terbuka. Pilih file di sidebar untuk mulai.",
    openReadme: "Buka README.md",
    liveDemo: "Buka Live",
    close: "Tutup",
  },
  en: {
    explorer: "EXPLORER",
    search: "SEARCH",
    sourceControl: "CAREER GRAPH (GIT)",
    extensions: "TECH STACK",
    openEditors: "OPEN EDITORS",
    searchPlaceholder: "Search files, skills, or projects...",
    quickOpenHint: "Search files or commands (Cmd/Ctrl + P)",
    codeView: "Code",
    previewView: "Preview",
    splitView: "Split",
    downloadCv: "Download CV PDF",
    terminalTitle: "TERMINAL",
    problemsTitle: "PROBLEMS",
    outputTitle: "OUTPUT",
    availableForHire: "Open to Work",
    noOpenFiles: "No open editors. Select a file from the sidebar to begin.",
    openReadme: "Open README.md",
    liveDemo: "Open Live",
    close: "Close",
  },
};
