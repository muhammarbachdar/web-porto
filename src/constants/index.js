export const PROJECTS = [
  {
    title: "E-Commerce REST API",
    description: "Backend skala produksi dengan arsitektur RESTful, fitur autentikasi JWT, manajemen state keranjang belanja, dan sistem role Admin. Terintegrasi dengan Cloudinary API untuk manajemen aset gambar secara cloud.",
    tech: ["FastAPI", "PostgreSQL", "Docker", "Cloudinary"],
    github: "https://github.com/muhammarbachdar/my-ecommerce-api", 
  },
  {
    title: "PingFlow Notification Engine",
    description: "Engine notifikasi multi-channel (Email & Webhook) yang menggunakan Celery dan Redis sebagai message broker untuk memproses ribuan tugas secara asinkron guna meminimalisir latensi API.",
    tech: ["FastAPI", "Redis", "Celery", "Docker Compose"],
    github: "https://github.com/muhammarbachdar/pingflow",
  },
  {
    title: "E-Commerce Mobile App",
    description: "Aplikasi mobile lintas platform (Android/iOS) yang mengonsumsi REST API secara dinamis. Mengimplementasikan state management yang efisien untuk fitur belanja dan antarmuka pengguna yang responsif.",
    tech: ["Flutter", "Dart", "REST API"],
    github: "https://github.com/muhammarbachdar/ecommerce_mobile",
  },
  {
    title: "Smart Pet Feeder (IoT)",
    description: "Sistem IoT cerdas berbasis ESP32 dengan sinkronisasi data real-time via Firebase. Dilengkapi dashboard monitoring berbasis React untuk visualisasi data sensor dan kontrol perangkat jarak jauh.",
    tech: ["ESP32", "Firebase", "React", "Tailwind CSS"],
    github: "https://github.com/muhammarbachdar/SmartPetFeeder_Project",
  },
  {
    title: "FinTrack API",
    description: "RESTful API untuk manajemen keuangan pribadi dengan fitur pelacakan transaksi, budgeting, dan monthly reporting. Menggunakan SQLAlchemy asinkron untuk performa database yang lebih stabil.",
    tech: ["Python", "FastAPI", "PostgreSQL", "Alembic"],
    github: "https://github.com/muhammarbachdar/fintrack-api",
  }
];

export const SKILLS = [
  "Python", "FastAPI", "PostgreSQL", "Redis", "Celery", "Docker", "Flutter", "React", "Tailwind CSS", "IoT (ESP32)"
];

export const EXPERIENCE = [
  {
    role: "IT Support Intern",
    company: "STPMD APMD",
    period: "2022",
    description: "Menangani troubleshooting hardware/software untuk 100+ pengguna, konfigurasi jaringan LAN, dan pemeliharaan sistem operasional kampus."
  }
];