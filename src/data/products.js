export const PROMOTION_CONFIG = {
  enabled: true,
  startDate: '2026-08-14T00:00:00+07:00',
  endDate: '2026-08-14T23:59:59.999+07:00',
  badgeText: 'TODAY ONLY',
};

export const isPromotionActive = () => {
  if (!PROMOTION_CONFIG.enabled) return false;
  const now = Date.now();
  const start = new Date(PROMOTION_CONFIG.startDate).getTime();
  const end = new Date(PROMOTION_CONFIG.endDate).getTime();
  return now >= start && now <= end;
};

export const calculateSavings = (price, promoPrice) => {
  if (!price || !promoPrice) return null;
  const normal = parseInt(price.replace(/\D/g, ''), 10);
  const promo = parseInt(promoPrice.replace(/\D/g, ''), 10);
  if (isNaN(normal) || isNaN(promo) || normal <= promo) return null;
  const diff = normal - promo;
  return `Hemat Rp${diff.toLocaleString('id-ID')}`;
};

export const NEXUS_INFO = {
  name: 'Nexus Injector v2.0',
  version: 'v2.0',
  platform: 'Android',
  price: 'Rp120.000',
  license: 'Permanen',
  compatibility: 'Android 11 - 17+ (NEW VERSION)',
  tagline: 'Android System Injection & Performance Optimizer',
  durations: [
    { id: '5-days', label: '5 Hari', price: 'Rp25.000' },
    { id: '18-days', label: '18 Hari', price: 'Rp40.000' },
    { id: 'lifetime', label: 'Permanen', price: 'Rp120.000', isDefault: true },
  ],
  description: 'Nexus Injector adalah sistem optimasi Android yang menggunakan mekanisme system injection untuk menerapkan konfigurasi secara terstruktur ke lingkungan perangkat dan game. Setiap konfigurasi diproses melalui Nexus Engine sebelum di-inject, sehingga pengaturan dapat diterapkan secara terkontrol tanpa mengubah sistem secara permanen. Dirancang untuk memberikan pengalaman gaming yang lebih stabil, responsif, dan optimal sesuai konfigurasi pengguna.',
  features: [
    { name: 'Performance', category: 'Engine & System', tag: 'Core', desc: 'Optimasi performa CPU & alokasi resource game tanpa bottleneck.' },
    { name: 'Aim', category: 'Aim & Precision', tag: 'Aim', desc: 'Bidikan lebih konsisten dengan kalibrasi touch assist presisi.' },
    { name: 'Graphics', category: 'Display & Tuning', tag: 'Visual', desc: 'Peningkatan ketajaman visual dan stabilitas render game.' },
    { name: 'Boost', category: 'Engine & System', tag: 'Core', desc: 'Fast clock boost dan pembebasan RAM secara real-time.' },
    { name: 'Smart Tracking', category: 'Aim & Precision', tag: 'AI', desc: 'Tracking target adaptif mengikuti pergerakan sentuhan jari.' },
    { name: 'Tracking', category: 'Aim & Precision', tag: 'Aim', desc: 'Stabilisasi tracking saat aiming jarak dekat maupun jauh.' },
    { name: 'Sensi High', category: 'Aim & Precision', tag: 'Sensi', desc: 'Peningkatan rasio sensitivitas layar untuk respon kilat.' },
    { name: 'Anti Delay', category: 'Aim & Precision', tag: 'Speed', desc: 'Mengurangi touch sampling delay ke tingkat serendah mungkin.' },
    { name: 'Flicking Pro', category: 'Aim & Precision', tag: 'Pro', desc: 'Kemudahan kontrol snap flicking tanpa overshooting.' },
    { name: 'Drag Precision', category: 'Aim & Precision', tag: 'Pro', desc: 'Kontrol tarikan drag shot akurat dan stabil di segala situasi.' },
    { name: 'Preset Resolusi R-1 R-2 R-3', category: 'Display & Tuning', tag: 'Preset', desc: 'Pilihan profil resolusi terkalibrasi siap pakai (R-1, R-2, R-3).' },
    { name: 'Kustom Resolusi', category: 'Display & Tuning', tag: 'Custom', desc: 'Kustomisasi resolusi layar sesuai spesifikasi perangkat.' },
    { name: 'Kustom DPI', category: 'Display & Tuning', tag: 'Density', desc: 'Pengaturan densitas DPI layar terkontrol untuk kerapatan pixel ideal.' },
    { name: 'N-CORE AI', category: 'Engine & System', tag: 'AI Engine', desc: 'AI Nexus yang menyeimbangkan fitur sistem secara otomatis.' },
    { name: 'System Clean', category: 'Engine & System', tag: 'Utility', desc: 'Pembersihan cache, residu background & service tak penting otomatis.' },
    { name: 'Kernel Matrix', category: 'Engine & System', tag: 'Kernel', desc: 'Optimasi performa tinggi berbasis Linux Kernel System Calls (procfs/sysfs), Android ART DEX Compiler, dan Low-Level Process Memory Control untuk layar lebih licin, respons cepat, dan FPS stabil.'},
  ],
};

export const products = [
  {
    id: 'nexus-injector',
    videoPreviewId: 'JDNKyn_BLWQ',
    name: 'NEXUS INJECTOR',
    version: 'v2.0',
    platform: 'Android',
    price: 'Rp120.000',
    promoPrice: null,
    slots: 'Tersedia • Instant Delivery',
    badge: 'FLAGSHIP',
    license: 'PERMANEN / LIFETIME',
    compatibility: 'Android 11 - 17+ (NEW VERSION)',
    durations: [
      { id: '5-days', label: '5 Hari', price: 'Rp25.000' },
      { id: '18-days', label: '18 Hari', price: 'Rp40.000' },
      { id: 'lifetime', label: 'Permanen', price: 'Rp120.000', isDefault: true },
    ],
    description: 'Nexus Injector adalah sistem optimasi Android yang menggunakan mekanisme system injection untuk menerapkan konfigurasi secara terstruktur ke lingkungan perangkat dan game. Setiap konfigurasi diproses melalui Nexus Engine sebelum di-inject, sehingga pengaturan dapat diterapkan secara terkontrol tanpa mengubah sistem secara permanen. Dirancang untuk memberikan pengalaman gaming yang lebih stabil, responsif, dan optimal sesuai konfigurasi pengguna.',
    features: [
      { name: 'Texture Settings (Grafik Minecraft)', isNew: true },
      { name: 'Sensitivity X Y', isNew: true },
      { name: 'Crosshair Settings', isNew: true },
      { name: 'Texture Tuning (Smooth Grafik)', isNew: true },
      { name: 'Nexus Space', isNew: true },
      { name: 'Nexus XIT Panel', isNew: true },
      'Performance',
      'Aim',
      'Graphics',
      'Boost',
      'Smart Tracking',
      'Tracking',
      'Sensi High',
      'Anti Delay',
      'Flicking Pro',
      'Drag Precision',
      'Preset Resolusi R-1 R-2 R-3',
      'Kustom Resolusi',
      'Kustom DPI',
      'N-CORE AI',
      'System Clean',
      'Kernel Matrix',
    ]
  },
  {
    id: 'zx-vortex',
    videoPreviewId: 'j54yymyRbpQ',
    name: 'ZX VORTEX',
    version: 'v3.5',
    platform: 'Android',
    price: 'Rp149.000',
    promoPrice: null,
    slots: 'Tersedia • Instant Delivery',
    badge: 'VIP EDITION',
    license: 'PERMANEN / LIFETIME',
    compatibility: 'ANDROID 11 - 17+ (NEW VERSION)',
    durations: [
      { id: '10-days', label: '10 Hari', price: 'Rp59.000' },
      { id: '18-days', label: '18 Hari', price: 'Rp79.000' },
      { id: 'permanent', label: 'Permanen', price: 'Rp149.000', isDefault: true },
    ],
    description: 'VORTEX adalah tools kelas atas dengan Vortex Injector Panel yang dirancang untuk menerapkan konfigurasi gaming secara terstruktur dan terkontrol. Dilengkapi Thermal Stability untuk membantu menjaga kestabilan performa perangkat serta Aimlock Assist terintegrasi untuk mendukung kontrol permainan. Setiap konfigurasi diproses melalui Vortex Engine untuk menghadirkan pengalaman gaming yang lebih stabil, responsif, dan konsisten.',
    features: [
      'Panel Injector Vortex Setting',
      'Aimlock Assist 30%',
      'Touch Tracking Boost',
      'Input Latency Reducer',
      'Quantum Sync',
      'DragShot Config',
      'Vector Glide',
      'Pulse Trigger',
      'Apex Tuning',
      'Snap Surge',
      'FPS Boost',
      'Rendering Tuning',
      'Thermal Stability Mode',
      'Surface Optimizer',
      'Vortex Mode',
      'Flux Motion',
      'Render Pulse',
      'Core Shield',
      'Hyper Refresh',
      'Phantom View',
      'Smart Switch Resolution & DPI',
      'Crosshair Aim Helper',
      'FPS Monitoring',
      'Performa Monitoring',
    ]
  },
  {
    id: 'insanity-max',
    name: 'INSANITY MAX',
    version: 'v4.0',
    platform: 'iOS / iPhone',
    price: 'Rp250.000',
    promoPrice: null,
    slots: 'TERSEDIA • PEMESANAN DIBUKA',
    badge: 'AVAILABLE',
    license: 'PERMANEN / LIFETIME',
    compatibility: 'iOS 15 - iOS 27',
    durations: [
      { id: '5-days', label: '5 Hari', price: 'Rp40.000' },
      { id: '15-days', label: '15 Hari', price: 'Rp70.000' },
      { id: '20-days', label: '20 Hari', price: 'Rp150.000' },
      { id: 'permanent', label: 'Permanen', price: 'Rp250.000', isDefault: true },
    ],
    description: 'INSANITY MAX iOS v4.0 menghadirkan panel konfigurasi dengan pilihan pengaturan, informasi perangkat, dukungan multi-bahasa, serta sistem lisensi satu perangkat. Dirancang dengan antarmuka ringkas, navigasi praktis, dan pemantauan sesi lisensi oleh admin. Fitur panel tidak mengubah memori internal game maupun mekanisme anti-cheat iOS.',
    features: [
      'Tweaks',
      'Smooth Drag',
      'Stabilizer Aim 20%',
      'Bypass Protection',
      'FPS Booster',
      'Clear Cache System',
      'Boost Game',
      'Informasi Device',
      'Multi Bahasa (Indonesia, English, Spanyol, Portugis)',
    ],
    advantages: [
      '1 Key 1 Device',
      'Monitoring Lisensi oleh Admin',
      'Non Root / Jailbreak',
      'Tanpa Aplikasi Pihak Ketiga',
      'Size Ringan dan Stabil',
    ]
  }
];
