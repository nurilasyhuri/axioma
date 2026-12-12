import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// --- Buying Keyword Enrichment (auto-injected) ---
const __BUYING_KW_RULES = [
  {
    "pattern": "rumah-sakit|farmasi|klinik|medis|gmp|apotek",
    "section": {
      "heading": "Jasa Pembuatan Software ERP Rumah Sakit, Farmasi & Harga Implementasi",
      "paragraphs": [
        "Membutuhkan jasa pembuatan software ERP rumah sakit, vendor SIMRS & ERP farmasi, atau sistem integrasi stok FEFO, jasa medis, dan akuntansi? Kami menyediakan pengembangan software ERP custom yang patuh regulasi, aman (on-premise/private cloud), dan siap terintegrasi lintas unit."
      ],
      "bullets": [
        "Jasa Pembuatan & Kustomisasi ERP Rumah Sakit, Klinik & Industri Farmasi (GMP/FEFO).",
        "Integrasi Modul Farmasi, Billing, Jasa Medis, Pengadaan & Laporan Keuangan Real-Time.",
        "Demo Sistem, Konsultasi Arsitektur & Estimasi Harga Implementasi ERP Transparan."
      ]
    },
    "faqs": [
      {
        "q": "Berapa biaya jasa pembuatan dan implementasi software ERP rumah sakit atau farmasi?",
        "a": "Biaya implementasi ditentukan oleh jumlah modul aktif, jumlah cabang/unit, kebutuhan integrasi (BPJS/LIS/alat), dan skema deployment on-premise atau private cloud. Hubungi tim kami untuk sesi demo dan estimasi RAB."
      },
      {
        "q": "Apakah tersedia layanan pendampingan migrasi data dan pelatihan staf saat go-live?",
        "a": "Ya, setiap paket implementasi mencakup migrasi data master, pelatihan pengguna per departemen, serta dukungan teknis SLA purnajual."
      }
    ]
  },
  {
    "pattern": "restoran|fnb|f&b|kuliner|cafe|kitchen",
    "section": {
      "heading": "Jasa Pembuatan Software ERP Restoran, Central Kitchen & Multi-Outlet",
      "paragraphs": [
        "Sedang mencari vendor software ERP restoran dan F&B untuk mengontrol food cost, central kitchen, resep (BOM), hingga laporan laba rugi multi-cabang? Tim kami melayani jasa pembuatan dan implementasi ERP F&B custom yang terhubung langsung dengan POS dan gudang."
      ],
      "bullets": [
        "Jasa Pembuatan Software ERP F&B, Central Kitchen & Manajemen Stok Bahan Baku.",
        "Otomasi Perhitungan Food Cost, Variance Bahan, Purchasing & Konsolidasi Multi-Outlet.",
        "Penawaran Harga Implementasi Fleksibel sesuai skala bisnis kuliner dan jumlah cabang."
      ]
    },
    "faqs": [
      {
        "q": "Berapa harga jasa pembuatan atau langganan software ERP restoran multi-cabang?",
        "a": "Harga disesuaikan dengan jumlah outlet, kebutuhan modul central kitchen, integrasi POS, dan kustomisasi laporan manajemen. Jadwalkan demo untuk mendapatkan penawaran resmi."
      },
      {
        "q": "Apakah sistem ERP F&B dapat diintegrasikan dengan mesin kasir POS yang sudah berjalan?",
        "a": "Ya, arsitektur ERP kami mendukung integrasi API dengan berbagai sistem POS, e-commerce, maupun layanan akuntansi dan perbankan."
      }
    ]
  },
  {
    "pattern": "bengkel|alat-berat|workshop|armada|fleet",
    "section": {
      "heading": "Jasa Pembuatan Software ERP Bengkel, Manajemen Armada & Alat Berat",
      "paragraphs": [
        "Butuh jasa pembuatan software ERP bengkel dan alat berat untuk melacak Work Order, pemakaian spare part, preventive maintenance (HM/KM), hingga penagihan sewa unit? Kami menghadirkan solusi ERP operasional custom untuk perusahaan kontraktor dan rental alat berat."
      ],
      "bullets": [
        "Jasa Pengembangan ERP Workshop, Tracking Work Order & Kontrol Stok Spare Part.",
        "Monitoring Biaya Perawatan per Unit, Jadwal Servis Berkala & Profitabilitas Proyek.",
        "Konsultasi Kebutuhan, Demo Live & Estimasi Biaya Implementasi Software ERP."
      ]
    },
    "faqs": [
      {
        "q": "Berapa lama proses implementasi dan biaya jasa pembuatan ERP bengkel/alat berat?",
        "a": "Durasi implementasi berkisar antara beberapa minggu hingga beberapa bulan tergantung jumlah modul dan kompleksitas alur kerja. Kami menyusun timeline serta rincian biaya sebelum proyek dimulai."
      },
      {
        "q": "Apakah tim teknisi lapangan bisa mengakses Work Order dari perangkat mobile?",
        "a": "Ya, sistem mendukung akses berbasis web responsif maupun aplikasi lapangan untuk pencatatan progres pekerjaan dan pemakaian suku cadang secara real-time."
      }
    ]
  },
  {
    "pattern": ".*",
    "section": {
      "heading": "Jasa Pembuatan Software ERP Custom, Vendor Implementasi & Harga Sistem",
      "paragraphs": [
        "Mencari jasa pembuatan software ERP custom atau vendor implementasi ERP manufaktur, distribusi, dan keuangan di Indonesia? Kami membangun sistem ERP terintegrasi (MRP, HPP aktual, inventori, purchasing, finance) tanpa biaya lisensi per-user yang membengkak."
      ],
      "bullets": [
        "Jasa Pembuatan Software ERP Custom Sesuai SOP Perusahaan (Manufaktur, Trading & Jasa).",
        "Integrasi Modul Produksi/MRP, Gudang Multi-Lokasi, Penjualan, Pembelian & Akuntansi.",
        "Opsi Deployment On-Premise / Private Cloud dengan Transparansi Harga & Dukungan SLA."
      ]
    },
    "faqs": [
      {
        "q": "Berapa estimasi harga jasa pembuatan software ERP custom untuk perusahaan?",
        "a": "Investasi pembuatan ERP bergantung pada ruang lingkup modul, kompleksitas integrasi, dan jumlah departemen. Hubungi tim konsultan kami untuk sesi analisis kebutuhan dan penawaran harga resmi."
      },
      {
        "q": "Mengapa memilih jasa pembuatan ERP custom dibanding software ERP paket kaku?",
        "a": "ERP custom menyesuaikan alur persetujuan, perhitungan HPP, dan struktur laporan unik perusahaan Anda sehingga adopsi tim lebih cepat dan terbebas dari biaya add-on berulang."
      }
    ]
  }
];
function __enrichBuyingKeywordsTs(art) {
  const combined = `${art.slug || ''} ${art.category || ''} ${art.title || ''} ${(art.tags || []).join(' ')}`;
  const rule = __BUYING_KW_RULES.find((r) => new RegExp(r.pattern, 'i').test(combined)) || __BUYING_KW_RULES[__BUYING_KW_RULES.length - 1];
  const sections = Array.isArray(art.sections) ? [...art.sections] : [];
  if (!sections.some((s) => s.heading === rule.section.heading)) {
    sections.push(rule.section);
  }
  const faqs = Array.isArray(art.faqs) ? [...art.faqs] : [];
  const existingQs = new Set(faqs.map((f) => (f.q || '').toLowerCase()));
  for (const faq of rule.faqs) {
    if (!existingQs.has((faq.q || '').toLowerCase())) {
      faqs.push(faq);
    }
  }
  return { ...art, sections, faqs };
}


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const articlesPath = path.join(projectRoot, 'src', 'data', 'articles.ts');

function getWibDateString(date = new Date()) {
  const utc = date.getTime() + date.getTimezoneOffset() * 60000;
  const wib = new Date(utc + 3600000 * 7);
  const year = wib.getFullYear();
  const month = String(wib.getMonth() + 1).padStart(2, '0');
  const day = String(wib.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

const BUSINESS_HUBS = [
  { name: 'Jakarta & Jabodetabek', region: 'Koridor Industri Cikarang, Karawang & Tangerang', context: 'kantor pusat grup usaha, pabrik manufaktur, dan jaringan distribusi nasional' },
  { name: 'Surabaya & Gresik', region: 'Kawasan Industri SIER & JIIPE Jawa Timur', context: 'industri pengolahan, logistik pelabuhan, dan perdagangan antar-pulau' },
  { name: 'Bandung & Jawa Barat', region: 'Kawasan Tekstil, Garmen & Teknologi Bandung', context: 'pabrik garmen ekspor, distributor regional, dan perusahaan jasa teknik' },
  { name: 'Semarang & Kendal', region: 'Koridor Industri KIK & Tanjung Emas Jawa Tengah', context: 'pabrik padat karya, gudang ekspor-impor, dan jaringan ritel' },
  { name: 'Medan & Sumatera Utara', region: 'Koridor Industri KIM & Perkebunan Sumatera', context: 'perkebunan kelapa sawit, pabrik oleokimia, dan distributor barang konsumsi' },
  { name: 'Balikpapan & Kalimantan Timur', region: 'Koridor Tambang, Migas & Penyangga IKN', context: 'kontraktor alat berat, proyek konstruksi infrastruktur, dan logistik tambang' },
  { name: 'Makassar & Sulawesi Selatan', region: 'Kawasan Industri KIMA & Hub Indonesia Timur', context: 'distribusi logistik timur Indonesia, rumah sakit rujukan, dan manufaktur pangan' },
  { name: 'Palembang & Sumatera Selatan', region: 'Koridor Energi, Pupuk & Agribisnis', context: 'perusahaan kontraktor tambang, pabrik pengolahan, dan distributor regional' },
];

const ERP_TOPICS = [
  {
    slugBase: 'erp-manufaktur-mrp-hpp-produksi-real-time',
    category: 'Manufaktur & Pabrik',
    titlePrefix: 'ERP Manufaktur: Kontrol BOM, MRP & HPP Produksi',
    descTopic: 'mengelola Bill of Materials (BOM), jadwal produksi MRP, dan perhitungan HPP aktual per batch pabrik',
    image: '/images/industries/pabrik-manufaktur.webp',
    imageAlt: 'Sistem ERP manufaktur untuk kontrol BOM, MRP, dan HPP pabrik',
    relatedLpSlug: 'rumah-sakit-healthcare',
    relatedLpLabel: 'Konsultasi Arsitektur ERP Enterprise',
    quickAnswer: 'ERP manufaktur menyatukan Bill of Materials (BOM), perencanaan bahan baku (MRP), pemakaian jam mesin, dan akuntansi biaya dalam satu sistem. Perusahaan dapat memantau selisih biaya standar vs aktual per batch produksi secara real-time tanpa menunggu tutup buku akhir bulan.',
    takeaways: [
      'Gunakan BOM multi-level agar pemakaian bahan baku dan sub-assembly tercatat otomatis saat Work Order dirilis.',
      'Hubungkan hasil produksi (Finished Goods) langsung ke modul gudang WMS dan jurnal HPP akuntansi.',
      'Pantau scrap, rework, dan downtime mesin per lini produksi untuk menekan pemborosan biaya.',
    ],
    focusHeading: 'Menghitung HPP Aktual Produksi Tanpa Menunggu Akhir Bulan',
    focusBody: 'Tanpa integrasi antara lantai produksi dan keuangan, perhitungan Harga Pokok Produksi (HPP) sering baru selesai dua minggu setelah bulan berakhir. Dengan ERP terpadu, setiap pemakaian material dari gudang, alokasi tenaga kerja langsung, dan overhead mesin otomatis membentuk kartu biaya produksi per Work Order.',
    bullets: [
      'Pelacakan bahan baku per nomor batch/lot dari penerimaan supplier hingga barang jadi.',
      'Perhitungan otomatis Material Requirement Planning (MRP) berdasarkan sales order dan stok minimum.',
      'Rekonsiliasi selisih pemakaian material standar vs aktual langsung di dashboard manajemen.',
    ],
  },
  {
    slugBase: 'erp-konstruksi-kontraktor-rab-progress-proyek',
    category: 'Konstruksi & Engineering',
    titlePrefix: 'ERP Konstruksi & Kontraktor: Kontrol RAB vs Realisasi',
    descTopic: 'memantau anggaran RAB proyek, pengadaan material lapangan, subkontraktor, dan penagihan termin',
    image: '/images/industries/konstruksi-engineering.webp',
    imageAlt: 'Dashboard ERP konstruksi untuk pemantauan RAB, progres proyek, dan termin',
    relatedLpSlug: 'erp-bengkel-persewaan-alat-berat',
    relatedLpLabel: 'Lihat Solusi ERP Proyek & Alat Berat',
    quickAnswer: 'ERP konstruksi menghubungkan Rencana Anggaran Biaya (RAB), pengadaan material proyek, opname progres subkontraktor, dan penagihan termin klien. Manajemen bisa mendeteksi potensi pembengkakan biaya proyek sebelum kas perusahaan tergerus.',
    takeaways: [
      'Kunci pagu anggaran per item pekerjaan di RAB agar Purchase Request lapangan tidak melebihi bujet.',
      'Catat progres fisik proyek dan opname subkontraktor secara terstruktur untuk dasar pembayaran termin.',
      'Pisahkan laporan laba-rugi per proyek dan konsolidasi grup secara otomatis.',
    ],
    focusHeading: 'Mencegah Pembengkakan Biaya Material & Subkontraktor di Lapangan',
    focusBody: 'Tantangan terbesar perusahaan kontraktor adalah selisih antara RAB awal dan realisasi belanja di site proyek. ERP memastikan setiap permintaan material (MR), Purchase Order (PO), dan surat jalan proyek terikat langsung ke kode proyek dan pos biaya masing-masing.',
    bullets: [
      'Approval bertingkat untuk permintaan pembelian material dan sewa alat proyek.',
      'Pemantauan retensi, uang muka proyek, dan jadwal penagihan termin berbasis progres.',
      'Integrasi langsung biaya proyek ke buku besar akuntansi dan arus kas perusahaan.',
    ],
  },
  {
    slugBase: 'erp-wms-gudang-multi-cabang-stok-akurat',
    category: 'Logistik & Gudang WMS',
    titlePrefix: 'ERP & WMS Gudang Multi-Cabang: Stok Akurat & Audit Trail',
    descTopic: 'menyatukan stok gudang pusat dan cabang dengan barcode, mutasi antar gudang, dan FIFO/FEFO',
    image: '/images/modules/warehouse-wms.webp',
    imageAlt: 'Sistem manajemen gudang WMS terintegrasi ERP untuk stok multi-cabang',
    relatedLpSlug: 'farmasi-alat-kesehatan',
    relatedLpLabel: 'Lihat Solusi ERP Gudang & Distribusi',
    quickAnswer: 'Warehouse Management System (WMS) yang terhubung langsung ke ERP menghilangkan selisih stok antara catatan sistem dan fisik rak. Setiap penerimaan, putaway, mutasi antar cabang, hingga pengiriman tercatat dengan barcode dan audit trail lengkap.',
    takeaways: [
      'Terapkan konversi satuan otomatis (karton, box, pcs) agar stok cabang dan gudang pusat selalu sinkron.',
      'Gunakan aturan FIFO atau FEFO sesuai karakteristik produk untuk mengurangi barang mati dan kedaluwarsa.',
      'Percepat proses stock opname berkala dengan pencatatan per lokasi rak/bin.',
    ],
    focusHeading: 'Sinkronisasi Mutasi Stok Antar Gudang Pusat & Cabang',
    focusBody: 'Ketika pencatatan mutasi stok masih memakai file terpisah atau chat, barang yang sedang dalam perjalanan (in-transit) sering hilang dari pantauan. ERP mencatat status barang keluar gudang pusat, barang dalam pengiriman, hingga diterima di gudang cabang secara berurutan.',
    bullets: [
      'Pelacakan stok real-time per gudang, zona rak, dan nomor batch/serial.',
      'Peringatan otomatis stok menipis (reorder point) untuk mencegah kekosongan barang laris.',
      'Jurnal persediaan dan HPP terbentuk otomatis setiap terjadi pengiriman atau penyesuaian stok.',
    ],
  },
  {
    slugBase: 'erp-fmcg-distribusi-piutang-sales-kanvas',
    category: 'FMCG & Distribusi',
    titlePrefix: 'ERP Distribusi & FMCG: Kontrol Piutang, Kredit Limit & Sales',
    descTopic: 'mengelola order sales lapangan, batas kredit pelanggan, promo bertingkat, dan penagihan piutang',
    image: '/images/industries/fmcg-processing.webp',
    imageAlt: 'Sistem ERP distribusi FMCG untuk kontrol order sales dan piutang dagang',
    relatedLpSlug: 'restoran-kuliner',
    relatedLpLabel: 'Lihat Solusi ERP Distribusi & F&B',
    quickAnswer: 'ERP distribusi membantu perusahaan FMCG dan grosir mengendalikan order sales lapangan, skema diskon bertingkat, batas kredit toko (credit limit), serta umur piutang (aging AR). Order dari pelanggan yang melewati batas kredit otomatis tertahan untuk persetujuan manajemen.',
    takeaways: [
      'Terapkan blokir otomatis order baru jika faktur jatuh tempo pelanggan melewati batas toleransi.',
      'Kelola harga bertingkat berdasarkan segmen pelanggan, wilayah, maupun promo volume.',
      'Cocokkan setoran kolektor dengan faktur terbuka secara akurat agar tidak ada selisih kas.',
    ],
    focusHeading: 'Menjaga Arus Kas Tetap Sehat dengan Kontrol Credit Limit',
    focusBody: 'Pertumbuhan omzet distribusi sering tidak diiringi kesehatan kas jika piutang macet menumpuk di toko. ERP memberikan visibilitas harian atas umur piutang per sales, per area, dan per pelanggan sehingga tim keuangan dapat bertindak lebih cepat.',
    bullets: [
      'Monitoring target penjualan vs realisasi per sales dan per principal secara harian.',
      'Perhitungan komisi sales otomatis berdasarkan faktur yang sudah lunas tertagih.',
      'Rekonsiliasi retur barang rusak atau kedaluwarsa langsung ke nota kredit pelanggan.',
    ],
  },
  {
    slugBase: 'erp-rental-alat-berat-maintenance-utilisasi',
    category: 'Rental Alat Berat',
    titlePrefix: 'ERP Rental Alat Berat: Utilisasi Unit, Timesheet & Maintenance',
    descTopic: 'mencatat hour meter alat berat, penagihan sewa berbasis timesheet, dan jadwal preventive maintenance',
    image: '/images/industries/rental-alat-berat.webp',
    imageAlt: 'ERP rental alat berat untuk pelacakan utilisasi unit dan biaya maintenance',
    relatedLpSlug: 'erp-bengkel-persewaan-alat-berat',
    relatedLpLabel: 'Lihat Solusi ERP Bengkel & Alat Berat',
    quickAnswer: 'ERP rental alat berat menyatukan jadwal mobilisasi unit, timesheet operator (HM/KM), kontrol pemakaian solar & spare part bengkel, hingga penagihan sewa bulanan. Perusahaan dapat melihat profitabilitas bersih setiap unit alat berat secara akurat.',
    takeaways: [
      'Catat jam kerja (Hour Meter) dan status standby/breakdown harian per unit langsung dari lokasi proyek.',
      'Picu jadwal servis berkala otomatis berdasarkan jam operasi agar unit terhindar dari kerusakan fatal.',
      'Hitung biaya pemakaian spare part dan mekanik per unit untuk mengetahui unit mana yang paling menguntungkan.',
    ],
    focusHeading: 'Menghubungkan Bengkel Spare Part dengan Laba-Rugi Per Unit',
    focusBody: 'Banyak perusahaan rental hanya melihat omzet sewa tanpa menyadari biaya perbaikan dan downtime sebuah unit sudah melebihi pendapatannya. Dengan ERP terintegrasi, setiap Work Order bengkel dan pengeluaran suku cadang langsung dibebankan ke nomor lambung unit terkait.',
    bullets: [
      'Kalender ketersediaan armada real-time (Ready, On-Rent, Maintenance, Standby).',
      'Pembuatan tagihan sewa otomatis dari rekap timesheet yang disetujui klien.',
      'Peringatan masa berlaku SIO operator dan sertifikat kelayakan alat (SILO).',
    ],
  },
  {
    slugBase: 'erp-perkebunan-pertambangan-fleet-costing',
    category: 'Perkebunan & Pertambangan',
    titlePrefix: 'ERP Perkebunan & Tambang: Kontrol Operasional Site & Head Office',
    descTopic: 'menyatukan laporan produksi site, pemakaian BBM & logistik, serta akuntansi konsolidasi kantor pusat',
    image: '/images/industries/pertambangan-energi.webp',
    imageAlt: 'Sistem ERP operasional site perkebunan dan pertambangan terhubung ke kantor pusat',
    relatedLpSlug: 'erp-bengkel-persewaan-alat-berat',
    relatedLpLabel: 'Lihat Solusi ERP Site & Heavy Operations',
    quickAnswer: 'ERP untuk sektor perkebunan dan pertambangan menghubungkan operasional site terpencil dengan tim keuangan di kantor pusat. Pencatatan hasil produksi harian, konsumsi BBM, pengadaan spare part, dan payroll tenaga kerja site terkonsolidasi dalam satu sistem.',
    takeaways: [
      'Pantau rasio pemakaian BBM dan suku cadang terhadap output tonase produksi harian.',
      'Standarisasi proses pengadaan dan persetujuan dari site ke kantor pusat dengan jejak audit.',
      'Jalankan sistem di server privat/on-premise perusahaan untuk menjaga kerahasiaan data strategis.',
    ],
    focusHeading: 'Menjembatani Data Lapangan Site Terpencil dan Akuntansi Pusat',
    focusBody: 'Perbedaan format laporan antara site lapangan dan kantor pusat sering membuat konsolidasi keuangan bulanan terlambat. ERP menyediakan template pencatatan terstandar sehingga data produksi, stok gudang site, dan biaya operasional langsung terbaca di laporan eksekutif.',
    bullets: [
      'Kontrol pengeluaran BBM (fuel management) per alat dan per blok/pit kerja.',
      'Pengelolaan kontrak kontraktor hauling, borongan panen, atau jasa pendukung.',
      'Dashboard eksekutif untuk membandingkan efisiensi biaya antar site secara berdampingan.',
    ],
  },
];

function generateDailyArticles(count = 1) {
  const fileContent = fs.readFileSync(articlesPath, 'utf8');
  const existingSlugs = new Set([...fileContent.matchAll(/slug:\s*'([^']+)'/g)].map((m) => m[1]));

  const candidates = [];
  for (const hub of BUSINESS_HUBS) {
    const hubSlug = hub.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    for (const topic of ERP_TOPICS) {
      const slug = `${topic.slugBase}-${hubSlug}`;
      if (existingSlugs.has(slug)) continue;

      const title = `${topic.titlePrefix} Perusahaan di ${hub.name}`;
      const h1 = `${topic.titlePrefix} untuk Bisnis di ${hub.name}`;
      const description = `Panduan implementasi ${topic.descTopic} pada sistem ERP terintegrasi untuk perusahaan di ${hub.name} (${hub.region}).`;

      candidates.push({
        slug,
        category: topic.category,
        title,
        description,
        h1,
        image: topic.image,
        imageAlt: `${topic.imageAlt} untuk bisnis di ${hub.name}`,
        quickAnswer: `${topic.quickAnswer} Pendekatan ini sangat relevan bagi operasional ${hub.context} di kawasan ${hub.name}.`,
        keyTakeaways: topic.takeaways,
        sections: [
          {
            heading: `Tantangan Operasional Perusahaan di ${hub.name}`,
            paragraphs: [
              `Perusahaan yang berkembang di ${hub.name} (${hub.region}) umumnya mengoperasikan ${hub.context}. Ketika volume transaksi meningkat, pemisahan antara sistem gudang, penjualan, dan akuntansi sering menimbulkan keterlambatan laporan serta selisih data antar divisi.`,
              `Dengan arsitektur ERP terpadu yang dapat dipasang di server lokal maupun private cloud perusahaan, seluruh cabang dan unit usaha bekerja di atas satu sumber data yang konsisten.`,
            ],
          },
          {
            heading: topic.focusHeading,
            paragraphs: [topic.focusBody],
            bullets: topic.bullets,
          },
        ],
        faqs: [
          {
            q: `Apakah sistem ERP ini bisa disesuaikan dengan alur kerja perusahaan kami di ${hub.name}?`,
            a: `Ya. Arsitektur sistem dirancang modular dan dapat dikustomisasi mengikuti SOP persetujuan, struktur cabang, serta format laporan manajemen perusahaan Anda.`,
          },
          {
            q: 'Bagaimana keamanan data perusahaan jika menggunakan sistem ERP terintegrasi?',
            a: 'Sistem mendukung instalasi on-premise di server internal maupun private cloud milik perusahaan Anda sendiri dengan kontrol hak akses per peran dan audit log lengkap.',
          },
        ],
        relatedLpSlug: topic.relatedLpSlug,
        relatedLpLabel: topic.relatedLpLabel,
      });
    }
  }

  const toPublish = candidates.slice(0, count);
  if (toPublish.length === 0) {
    console.log('[ARTICLE-GENERATOR] All candidate combinations already exist.');
    return;
  }

  const today = getWibDateString();
  console.log(`[ARTICLE-GENERATOR] Adding ${toPublish.length} article(s) for ${today}:`);
  toPublish.forEach((a, i) => console.log(`  ${i + 1}. [${a.slug}] ${a.title}`));

  const newEntriesCode = toPublish
    .map(__enrichBuyingKeywordsTs)
    .map(
      (a) => `  {
    slug: ${JSON.stringify(a.slug)},
    category: ${JSON.stringify(a.category)},
    title: ${JSON.stringify(a.title)},
    description: ${JSON.stringify(a.description)},
    h1: ${JSON.stringify(a.h1)},
    publishedAt: '${today}',
    updatedAt: '${today}',
    readingTime: '5 menit baca',
    author: 'Tim Arsitek Sistem Nusa IT Solutions',
    image: ${JSON.stringify(a.image)},
    imageAlt: ${JSON.stringify(a.imageAlt)},
    quickAnswer: ${JSON.stringify(a.quickAnswer)},
    keyTakeaways: ${JSON.stringify(a.keyTakeaways, null, 6)},
    sections: ${JSON.stringify(a.sections, null, 6)},
    faqs: ${JSON.stringify(a.faqs, null, 6)},
    relatedLpSlug: ${JSON.stringify(a.relatedLpSlug)},
    relatedLpLabel: ${JSON.stringify(a.relatedLpLabel)},
  }`
    )
    .join(',\n');

  const marker = '];\n\nexport const ARTICLE_BY_SLUG';
  const idx = fileContent.indexOf(marker);
  if (idx === -1) {
    console.error('Could not find insertion marker in src/data/articles.ts');
    process.exit(1);
  }

  const prefix = fileContent.slice(0, idx).trimEnd();
  const sep = prefix.endsWith(',') ? '\n' : ',\n';
  const updated = `${prefix}${sep}${newEntriesCode},\n${fileContent.slice(idx)}`;
  fs.writeFileSync(articlesPath, updated, 'utf8');
  console.log(`[ARTICLE-GENERATOR] Updated ${articlesPath}`);
}

const args = process.argv.slice(2);
let count = 1;
const countIdx = args.indexOf('--count');
if (countIdx !== -1 && args[countIdx + 1]) {
  count = Math.max(1, parseInt(args[countIdx + 1], 10) || 1);
}

generateDailyArticles(count);
