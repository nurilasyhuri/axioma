export interface LpMockupRow {
  title: string;
  detail: string;
  status: string;
}

export interface LpFeatureItem {
  icon: string;
  title: string;
  desc: string;
}

export interface LpWorkflowStep {
  code: string;
  title: string;
  detail: string;
}

export interface LpConnectedModule {
  icon: string;
  name: string;
  desc: string;
}

export interface LpFaqItem {
  q: string;
  a: string;
}

export interface LpProductEntry {
  slug: string;
  group: 'modul' | 'industri';
  kicker: string;
  title: string;
  h1: string;
  heroSummary: string;
  description: string;
  image: string;
  imageAlt: string;
  ogTitle: string;
  ogHook: string;
  ogBadge: string;
  waMessage: string;
  painHeading: string;
  painPoints: string[];
  featuresHeading: string;
  featuresIntro: string;
  coreFeatures: LpFeatureItem[];
  workflowHeading: string;
  workflowIntro: string;
  workflowSteps: LpWorkflowStep[];
  mockup: {
    barTitle: string;
    barCode: string;
    entityTitle: string;
    entitySubtitle: string;
    badgeText: string;
    rows: LpMockupRow[];
    disclaimer: string;
  };
  connectedModules: LpConnectedModule[];
  faqs: LpFaqItem[];
  ctaHeading: string;
  ctaSummary: string;
}

export const WHY_NUSA_CORE_POINTS: string[] = [
  '100% data dan source code terpasang di server perusahaan Anda — tanpa biaya langganan bulanan per user.',
  'Implementasi dimulai dari pemetaan proses aktual di kantor, gudang, pabrik, atau lokasi proyek.',
  'Semua transaksi operasional, pembelian, stok, dan billing langsung terjurnal otomatis ke laporan keuangan.',
  'Didukung langsung tim teknis Nusa IT Solutions berbasis Surabaya & Jakarta.',
];

export const CORE_CONNECTED_MODULES: LpConnectedModule[] = [
  { icon: 'building-warehouse', name: 'Gudang & WMS Barcode', desc: 'Multi-gudang, lokasi rak, barcode & stok minimum.' },
  { icon: 'shopping-cart', name: 'Pembelian & Supplier', desc: 'PR ke PO vendor terhubung hutang & penerimaan.' },
  { icon: 'truck', name: 'Penjualan B2B & Pengiriman', desc: 'SO, surat jalan, kontrol plafon piutang & retur.' },
  { icon: 'building-factory-2', name: 'Produksi & HPP (BOM)', desc: 'Formula racikan, WIP, dan kalkulasi HPP per batch.' },
  { icon: 'calculator', name: 'Akuntansi & Coretax', desc: 'Jurnal otomatis PSAK, arus kas, e-Faktur & PPh 21.' },
  { icon: 'users', name: 'HR & Payroll Absensi', desc: 'Tarik mesin fingerprint/GPS, lembur & slip gaji PDF.' },
  { icon: 'chart-bar', name: 'Dashboard Direksi', desc: 'Omzet, margin laba, stok kritis & piutang live.' },
];

export const LP_CATALOG: LpProductEntry[] = [
  // ======================== 6 CORE MODULES ========================
  {
    slug: 'supply-chain-wms',
    group: 'modul',
    kicker: 'MOD-01 · WMS & Gudang',
    title: 'ERP Gudang & WMS Barcode Multi-Cabang - Nusa IT Solutions',
    h1: 'ERP Gudang & WMS Barcode: Stok Fisik & Sistem Selalu Cocok',
    heroSummary:
      'Validasi setiap barang masuk, mutasi antar cabang, lokasi rak, dan rotasi FIFO/FEFO lewat scan barcode handheld yang terhubung langsung ke akuntansi.',
    description:
      'Software WMS Barcode multi-gudang Nusa IT Solutions mengunci selisih stok fisik, melacak batch & kedaluwarsa, serta menghubungkan mutasi gudang ke buku besar.',
    image: '/images/modules/warehouse-wms.webp',
    imageAlt: 'Manajemen Gudang dan WMS Barcode Nusa IT Solutions multi-rak dan handheld scanner',
    ogTitle: 'ERP Gudang & WMS Barcode Multi-Cabang',
    ogHook: 'Validasi stok masuk-keluar, lokasi rak, mutasi cabang, dan rotasi FIFO/FEFO secara real-time.',
    ogBadge: 'Akurasi Stok > 99.9%',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo Modul MOD-01 Manajemen Gudang & WMS Barcode.',
    painHeading: 'Kenapa selisih stok gudang sering muncul saat stock opname',
    painPoints: [
      'Barang keluar-masuk gudang masih dicatat di kertas atau Excel sore hari sehingga rawan salah hitung, salah SKU, dan nota fiktif.',
      'Mutasi stok antar gudang cabang tidak tercatat real-time, membuat tim sales menjual barang yang fisiknya sudah kosong.',
      'Barang bertanggal kedaluwarsa atau batch lama tertumpuk di belakang rak karena tidak ada panduan FIFO/FEFO.',
    ],
    featuresHeading: 'Fitur Inti Manajemen Gudang & WMS Barcode',
    featuresIntro:
      'Dirancang untuk gudang distribusi, pabrik, maupun toko multi-cabang yang membutuhkan kontrol mutasi barang secara presisi.',
    coreFeatures: [
      {
        icon: 'barcode',
        title: 'Scan Barcode Masuk & Keluar',
        desc: 'Setiap penerimaan PO supplier dan pengeluaran surat jalan divalidasi lewat scanner barcode handheld atau HP Android.',
      },
      {
        icon: 'building-warehouse',
        title: 'Pemetaan Rak & Multi-Gudang',
        desc: 'Pantau posisi barang hingga level zona dan nomor rak di seluruh gudang pusat maupun pool cabang.',
      },
      {
        icon: 'clock',
        title: 'Lot Tracking & Rotasi FIFO / FEFO',
        desc: 'Sistem mengarahkan pengambilan stok berdasarkan batch tertua atau tanggal expired terdekat.',
      },
      {
        icon: 'database',
        title: 'Terhubung Pembelian, Penjualan & Jurnal',
        desc: 'Nilai persediaan langsung terjurnal ke akuntansi setiap kali barang diterima atau dikirim tanpa input ulang.',
      },
    ],
    workflowHeading: 'Dari Penerimaan PO sampai Stock Opname Cepat',
    workflowIntro: 'Alur kerja gudang berjalan tertib dari pintu masuk hingga pengiriman ke pelanggan.',
    workflowSteps: [
      { code: '01', title: 'Terima Barang & Scan Barcode', detail: 'Petugas gudang mencocokkan fisik kiriman vendor terhadap PO langsung dari handheld.' },
      { code: '02', title: 'Putaway ke Nomor Rak', detail: 'Sistem mencatat lokasi rak penyimpanan beserta nomor batch dan tanggal kedaluwarsa.' },
      { code: '03', title: 'Picking Surat Jalan Tervalidasi', detail: 'Barang hanya bisa keluar bila sesuai item, qty, dan batch pada Sales Order resmi.' },
      { code: '04', title: 'Jurnal Persediaan Otomatis', detail: 'Saldo persediaan dan HPP langsung ter-update otomatis pada laporan keuangan.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · WMS Barcode',
      barCode: 'MOD-01',
      entityTitle: 'Gudang Utama — Zona Rak B',
      entitySubtitle: 'Mutasi barang & validasi scan',
      badgeText: 'Akurasi > 99.9%',
      rows: [
        { title: 'Inbound PO-2041 · Rak B-04', detail: '120 karton diverifikasi via handheld scanner', status: 'Cocok · Batch #88' },
        { title: 'Mutasi ke Cabang Semarang', detail: 'Surat Jalan SJ-9918 terkirim & diterima', status: 'Terkonfirmasi' },
        { title: 'Peringatan FEFO Mendekati Expired', detail: 'Lot #71 tersisa 14 unit di Rak A-02', status: 'Prioritas Keluar' },
      ],
      disclaimer: 'Ilustrasi tampilan modul WMS. Kode transaksi di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah harus membeli alat scanner barcode khusus?',
        a: 'Tidak wajib. Sistem mendukung handheld scanner Android industri, scanner USB/Bluetooth di meja admin, maupun kamera HP Android.',
      },
      {
        q: 'Bisakah memantau stok di banyak gudang dan cabang sekaligus?',
        a: 'Ya. Pemilik bisnis dan kepala gudang bisa melihat stok per gudang, stok dalam perjalanan (in-transit), hingga stok minimum secara real-time.',
      },
      {
        q: 'Apakah mendukung satuan bertingkat (dus, pack, pcs)?',
        a: 'Ya. Sistem mendukung konversi multi-satuan otomatis saat pembelian grosir dan penjualan eceran.',
      },
      {
        q: 'Bagaimana proses stock opname dengan modul ini?',
        a: 'Tim cukup scan barcode per rak, lalu sistem langsung menampilkan selisih terhadap saldo buku untuk persetujuan adjustment.',
      },
      {
        q: 'Apakah data dan server dikelola sendiri oleh perusahaan?',
        a: 'Ya. Seluruh source code dan database terpasang di server kantor atau cloud privat perusahaan Anda tanpa biaya per user.',
      },
    ],
    ctaHeading: 'Lihat Demo Modul WMS Barcode Nusa IT Solutions',
    ctaSummary:
      'Ceritakan jumlah gudang, cabang, dan ribuan SKU Anda. Lead Architect kami siap membantu memetakan arsitektur WMS yang pas.',
  },
  {
    slug: 'b2b-distribution',
    group: 'modul',
    kicker: 'MOD-02 · Sales & Piutang',
    title: 'ERP Penjualan B2B & Kontrol Plafon Piutang - Nusa IT Solutions',
    h1: 'Penjualan B2B & Kontrol Piutang: Kunci Order Jika Tagihan Macet',
    heroSummary:
      'Kelola order toko/agen, harga bertingkat per tier pelanggan, komisi sales, hingga blokir otomatis surat jalan saat plafon kredit terlewati.',
    description:
      'Modul Penjualan B2B Nusa IT Solutions membantu distributor mencegah piutang macet lewat kontrol limit kredit otomatis dan portal order pelanggan.',
    image: '/images/modules/logistics-distribution.webp',
    imageAlt: 'Penjualan B2B dan Kontrol Piutang Nusa IT Solutions untuk distributor cabang',
    ogTitle: 'ERP Penjualan B2B & Kontrol Piutang',
    ogHook: 'Kunci surat jalan otomatis jika nota jatuh tempo atau plafon kredit pelanggan terlampaui.',
    ogBadge: 'Cegah Piutang Macet',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo Modul MOD-02 Penjualan B2B & Kontrol Piutang.',
    painHeading: 'Kenapa omzet naik tapi kas tertahan di piutang macet',
    painPoints: [
      'Sales terus mengambil order ke pelanggan yang sebenarnya masih menunggak faktur jatuh tempo karena tidak ada pengecekan di sistem.',
      'Daftar harga grosir, diskon bertingkat, dan promo per area sering keliru saat diinput manual oleh admin faktur.',
      'Penagihan piutang oleh kolektor lapangan tidak terpantau rapi sehingga umur piutang (aging AR) membengkak.',
    ],
    featuresHeading: 'Fitur Inti Penjualan B2B & Kontrol Piutang',
    featuresIntro:
      'Memberi kendali penuh kepada manajemen penjualan dan keuangan atas limit kredit setiap toko, agen, atau proyek.',
    coreFeatures: [
      {
        icon: 'shield-check',
        title: 'Kunci Plafon & Umur Piutang Otomatis',
        desc: 'Sistem menahan penerbitan SO atau surat jalan bila kredit pelanggan melebihi plafon atau ada faktur overdue.',
      },
      {
        icon: 'tags',
        title: 'Harga Bertingkat & Promo per Tier',
        desc: 'Atur skema harga grosir, agen, distributor, serta potongan kuantitas otomatis tanpa salah ketik.',
      },
      {
        icon: 'device-mobile',
        title: 'Portal Order Sales & Toko Mandiri',
        desc: 'Sales lapangan dan pelanggan B2B dapat mengirim order langsung dari HP dengan melihat stok tersedia.',
      },
      {
        icon: 'receipt',
        title: 'Aging Piutang & Penagihan Kolektor',
        desc: 'Pantau jadwal jatuh tempo per pelanggan, bukti tanda terima faktur, dan realisasi penagihan harian.',
      },
    ],
    workflowHeading: 'Dari Sales Order sampai Pelunasan Tagihan',
    workflowIntro: 'Setiap transaksi penjualan melewati validasi kredit sebelum barang meninggalkan gudang.',
    workflowSteps: [
      { code: '01', title: 'Input Order & Cek Plafon Kredit', detail: 'Sistem memeriksa limit kredit dan status faktur jatuh tempo pelanggan secara otomatis.' },
      { code: '02', title: 'Approval Khusus Jika Overdue', detail: 'Order yang melampaui limit hanya bisa lolos bila mendapat otorisasi manajer/direksi.' },
      { code: '03', title: 'Terbit Surat Jalan & Faktur Pajak', detail: 'Gudang mengirim barang dan faktur langsung tercatat ke kartu piutang pelanggan.' },
      { code: '04', title: 'Pelunasan & Update Limit Kredit', detail: 'Saat pembayaran masuk ke bank/kas, limit kredit pelanggan otomatis terbuka kembali.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Kontrol Piutang B2B',
      barCode: 'MOD-02',
      entityTitle: 'PT Mitra Bangunan Jaya',
      entitySubtitle: 'Plafon Kredit Rp 250 Juta · TOP 30 Hari',
      badgeText: 'Hold Aktif',
      rows: [
        { title: 'Faktur INV-3102 (Jatuh Tempo +6 Hari)', detail: 'Sisa tagihan Rp 42.500.000 belum lunas', status: 'Overdue' },
        { title: 'Order Baru SO-8841 · Rp 38.000.000', detail: 'Ditahan sistem hingga pelunasan atau approval', status: 'Menunggu Otorisasi' },
        { title: 'Riwayat Pembayaran Terakhir', detail: 'Transfer BCA masuk Rp 65.000.000 terverifikasi', status: 'Terekonsiliasi' },
      ],
      disclaimer: 'Ilustrasi kontrol plafon piutang. Nama perusahaan dan nominal adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah direksi bisa tetap mengizinkan pengiriman jika pelanggan overdue?',
        a: 'Bisa. Sistem menyediakan alur approval bertingkat dengan jejak audit siapa yang memberikan izin khusus.',
      },
      {
        q: 'Apakah bisa menghitung insentif/komisi sales berdasarkan tagihan yang sudah lunas?',
        a: 'Ya. Komisi sales dapat dihitung berdasarkan omzet maupun berbasis realisasi pelunasan piutang.',
      },
      {
        q: 'Apakah terhubung langsung dengan modul gudang dan pajak?',
        a: 'Ya. Setiap surat jalan langsung memotong stok WMS dan faktur penjualan siap diekspor ke format e-Faktur/Coretax.',
      },
      {
        q: 'Bisakah mengatur harga berbeda untuk tiap cabang atau kota?',
        a: 'Bisa. Harga dapat diatur berdasarkan tier pelanggan, wilayah pengiriman, maupun periode promo.',
      },
      {
        q: 'Bagaimana keamanan data pelanggan kami?',
        a: 'Seluruh database tersimpan di server milik perusahaan Anda sendiri dengan kontrol hak akses per divisi.',
      },
    ],
    ctaHeading: 'Konsultasikan Kontrol Penjualan B2B Anda',
    ctaSummary:
      'Amankan perputaran kas perusahaan dengan kontrol plafon piutang otomatis. Jadwalkan demo bersama tim arsitek Nusa IT Solutions.',
  },
  {
    slug: 'finance-controlling',
    group: 'modul',
    kicker: 'MOD-03 · Akuntansi & Pajak',
    title: 'ERP Akuntansi PSAK & Pajak Indonesia (e-Faktur/Coretax) - Nusa IT Solutions',
    h1: 'Akuntansi & Pajak Indonesia: Laporan Laba-Rugi Siap Setiap Hari',
    heroSummary:
      'Semua transaksi pembelian, penjualan, mutasi stok, biaya proyek, dan penggajian langsung terjurnal otomatis ke buku besar sesuai standar akuntansi Indonesia.',
    description:
      'Modul Akuntansi & Pajak Nusa IT Solutions menyajikan neraca, laba rugi per cabang, rekonsiliasi bank, dan ekspor pajak Indonesia secara real-time.',
    image: '/images/hero/hero-industrial-bg.webp',
    imageAlt: 'Modul Akuntansi dan Pajak Indonesia Nusa IT Solutions laporan laba rugi real-time',
    ogTitle: 'ERP Akuntansi PSAK & Pajak Indonesia',
    ogHook: 'Jurnal otomatis dari operasional, rekonsiliasi rekening koran, dan format siap e-Faktur & PPh 21.',
    ogBadge: 'Closing Buku Harian',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo Modul MOD-03 Akuntansi & Pajak Indonesia.',
    painHeading: 'Kenapa laporan keuangan baru selesai minggu ketiga bulan berikutnya',
    painPoints: [
      'Tim finance harus menginput ulang ratusan faktur pembelian, penjualan, dan kas harian dari Excel divisi operasional.',
      'Rekonsiliasi mutasi rekening koran bank dan pelunasan piutang memakan waktu berhari-hari dan rawan selisih.',
      'Pemilik perusahaan kesulitan melihat laba-rugi aktual per cabang, proyek, atau lini produk secara cepat.',
    ],
    featuresHeading: 'Fitur Inti Akuntansi & Pajak Indonesia',
    featuresIntro:
      'Menghilangkan kerja input ulang di departemen keuangan karena seluruh jurnal terbentuk otomatis dari transaksi operasional.',
    coreFeatures: [
      {
        icon: 'book',
        title: 'Auto-Jurnal dari Seluruh Operasional',
        desc: 'Setiap penerimaan barang, invoice, retur, HPP produksi, hingga payroll otomatis memposting jurnal debit-kredit.',
      },
      {
        icon: 'building-bank',
        title: 'Rekonsiliasi Bank & Arus Kas',
        desc: 'Impor mutasi rekening bank dan cocokkan dengan pelunasan piutang maupun pembayaran hutang supplier.',
      },
      {
        icon: 'file-invoice',
        title: 'Siap e-Faktur, Coretax & PPh 21/23',
        desc: 'Mendukung manajemen faktur pajak keluaran-masukan, bukti potong PPh 23, dan ekspor data pelaporan.',
      },
      {
        icon: 'chart-pie',
        title: 'Laba-Rugi per Cabang, Proyek & Konsolidasi',
        desc: 'Tampilkan laporan neraca dan P&L per entitas PT, per cabang, atau konsolidasi grup dalam satu klik.',
      },
    ],
    workflowHeading: 'Dari Transaksi Harian ke Laporan Keuangan Terkonsolidasi',
    workflowIntro: 'Operasional berjalan di depan, pembukuan terbentuk akurat di belakang layar.',
    workflowSteps: [
      { code: '01', title: 'Mapping Chart of Accounts (COA)', detail: 'Struktur COA disesuaikan dengan kebutuhan pelaporan manajemen dan akuntan publik Anda.' },
      { code: '02', title: 'Jurnal Otomatis Real-Time', detail: 'Transaksi gudang, penjualan, dan kasir langsung menghasilkan jurnal berimbang.' },
      { code: '03', title: 'Kontrol Bank, Hutang & Piutang', detail: 'Proses giro mundur, uang muka, dan rekonsiliasi mutasi bank tercatat rapi.' },
      { code: '04', title: 'Closing Cepat & Ekspor Pajak', detail: 'Neraca, arus kas, dan lampiran pajak siap ditinjau direksi kapan pun dibutuhkan.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Buku Besar & Pajak',
      barCode: 'MOD-03',
      entityTitle: 'Konsolidasi Keuangan Bulanan',
      entitySubtitle: 'Auto-Jurnal Operasional · PSAK',
      badgeText: 'Balanced',
      rows: [
        { title: 'Posting Otomatis Penjualan & HPP', detail: '1.420 dokumen faktur terjurnal ke Buku Besar', status: 'Real-Time' },
        { title: 'Rekonsiliasi Rekening BCA & Mandiri', detail: 'Mutasi kas masuk-keluar cocok dengan AP/AR', status: 'Terverifikasi' },
        { title: 'Daftar Faktur Pajak Keluaran PPN', detail: 'Siap ekspor ke format pelaporan pajak', status: 'Siap Lapor' },
      ],
      disclaimer: 'Ilustrasi modul akuntansi. Angka dan jumlah dokumen adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah Chart of Accounts (COA) bisa mengikuti format akuntan kami sekarang?',
        a: 'Bisa. Tim kami mengimpor dan memetakan COA existing perusahaan Anda saat tahap setup awal.',
      },
      {
        q: 'Apakah mendukung transaksi multi-mata uang (IDR, USD, SGD)?',
        a: 'Ya. Sistem mendukung transaksi valas lengkap dengan pencatatan selisih kurs otomatis.',
      },
      {
        q: 'Apakah ada fitur kunci periode (closing lock)?',
        a: 'Ya. Periode akuntansi yang sudah ditutup dapat dikunci agar tidak ada perubahan mundur tanpa otorisasi kepala finance.',
      },
      {
        q: 'Bagaimana dukungan terhadap pajak di Indonesia?',
        a: 'Sistem mendukung perhitungan PPN, PPh 21 TER, PPh 23, PPh Final, serta format ekspor e-Faktur/Coretax.',
      },
      {
        q: 'Apakah bisa memisahkan pembukuan antar PT dalam satu grup?',
        a: 'Bisa. Satu platform mendukung multi-company dan laporan konsolidasi grup.',
      },
    ],
    ctaHeading: 'Percepat Closing Keuangan Perusahaan Anda',
    ctaSummary:
      'Hentikan input ulang Excel di tim finance. Diskusikan kebutuhan akuntansi dan pajak bersama Lead Architect Nusa IT Solutions.',
  },
  {
    slug: 'manufacturing-mrp',
    group: 'modul',
    kicker: 'MOD-04 · Produksi & HPP',
    title: 'ERP Produksi Pabrik, BOM & Hitung HPP Aktual - Nusa IT Solutions',
    h1: 'Produksi Pabrik & BOM: Hitung HPP Aktual per Batch Tanpa Meleset',
    heroSummary:
      'Kontrol formula racikan (Bill of Materials), kebutuhan bahan baku, barang setengah jadi (WIP), waste produksi, dan kalkulasi HPP aktual tiap batch.',
    description:
      'Modul Produksi Pabrik Nusa IT Solutions menghitung HPP bahan baku, tenaga kerja, dan overhead secara otomatis pada setiap perintah kerja produksi.',
    image: '/images/modules/manufacturing.webp',
    imageAlt: 'Modul Produksi Pabrik BOM dan Hitung HPP Aktual Nusa IT Solutions',
    ogTitle: 'ERP Produksi Pabrik, BOM & HPP Aktual',
    ogHook: 'Pantau formula BOM bertingkat, stok bahan baku, WIP, waste, dan HPP aktual per batch produksi.',
    ogBadge: 'HPP Akurat per Batch',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo Modul MOD-04 Produksi Pabrik & Hitung HPP (BOM).',
    painHeading: 'Kenapa harga pokok produksi (HPP) pabrik sering tidak sesuai hitungan awal',
    painPoints: [
      'Pemakaian bahan baku di lantai produksi sering melebihi takaran resep (BOM) tanpa tercatat rapi sebagai waste/reject.',
      'Stok bahan baku penolong mendadak habis di tengah jadwal mesin karena tidak ada perhitungan kebutuhan material (MRP).',
      'Nilai barang setengah jadi (WIP) dan biaya overhead listrik/tenaga kerja sulit dihitung ke HPP tiap batch produk jadi.',
    ],
    featuresHeading: 'Fitur Inti Produksi Pabrik & Hitung HPP',
    featuresIntro:
      'Memberikan visibilitas penuh mulai dari perencanaan bahan baku, eksekusi lantai produksi, hingga HPP barang jadi.',
    coreFeatures: [
      {
        icon: 'list-details',
        title: 'Bill of Materials (BOM) Bertingkat',
        desc: 'Kelola komposisi resep multi-level lengkap dengan toleransi susut, alternatif bahan, dan by-product.',
      },
      {
        icon: 'clipboard-check',
        title: 'Work Order & Kontrol WIP Lantai Pabrik',
        desc: 'Pantau status perintah kerja per mesin/line produksi, barang setengah jadi, serta hasil QC lulus/reject.',
      },
      {
        icon: 'calculator',
        title: 'Kalkulasi HPP Bahan, Tenaga Kerja & Overhead',
        desc: 'Sistem menghitung biaya aktual per batch sehingga margin jual setiap SKU diketahui dengan pasti.',
      },
      {
        icon: 'packages',
        title: 'MRP & Perencanaan Belanja Bahan Baku',
        desc: 'Hitung kekurangan bahan baku otomatis dari rencana produksi untuk diterbitkan menjadi Purchase Request.',
      },
    ],
    workflowHeading: 'Dari Rencana Produksi hingga Barang Jadi Masuk Gudang',
    workflowIntro: 'Setiap gram atau liter bahan baku yang terpakai tercatat langsung ke biaya produksi.',
    workflowSteps: [
      { code: '01', title: 'Buat Production Order dari BOM', detail: 'Sistem membaca formula BOM dan mengecek ketersediaan stok bahan baku di gudang.' },
      { code: '02', title: 'Pengeluaran Material ke Lantai Pabrik', detail: 'Bahan baku ditransfer ke area produksi (WIP) via scan barcode gudang.' },
      { code: '03', title: 'Catat Output, Reject & Jam Mesin', detail: 'Admin produksi menginput hasil jadi per shift, barang reject, serta tambahan pemakaian bahan.' },
      { code: '04', title: 'HPP Aktual & Barang Jadi Siap Jual', detail: 'Barang jadi masuk ke stok gudang dengan nilai HPP aktual dan langsung terjurnal.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Production & BOM',
      barCode: 'MOD-04',
      entityTitle: 'Work Order WO-519 · Line 02',
      entitySubtitle: 'Target 2.500 Unit · Formula BOM v2',
      badgeText: 'On Schedule',
      rows: [
        { title: 'Pengambilan Bahan Baku & Kemasan', detail: '100% material pokok keluar dari Gudang Bahan', status: 'Tervalidasi' },
        { title: 'Hasil Produksi Shift 1 & QC Check', detail: '2.480 unit lulus QC · 20 unit reject tercatat', status: '99.2% Yield' },
        { title: 'Kalkulasi HPP Aktual per Unit', detail: 'Bahan baku + tenaga kerja + overhead terhitung', status: 'Terposting' },
      ],
      disclaimer: 'Ilustrasi tampilan modul produksi. Kode WO dan angka yield adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah mendukung produksi bertahap (barang setengah jadi lalu diproses lagi)?',
        a: 'Ya. Sistem mendukung BOM multi-level dan pelacakan barang setengah jadi (WIP) antar proses.',
      },
      {
        q: 'Bagaimana jika ada produk sampingan (by-product) atau sisa potongan (scrap)?',
        a: 'Sisa material atau by-product dapat dicatat kembali sebagai stok atau pengurang beban HPP sesuai kebijakan akuntansi pabrik.',
      },
      {
        q: 'Apakah cocok untuk sistem make-to-order (custom) maupun mass production?',
        a: 'Keduanya didukung penuh, termasuk penyesuaian spesifikasi BOM khusus untuk pesanan custom pelanggan.',
      },
      {
        q: 'Apakah biaya listrik, sewa pabrik, dan gaji operator bisa masuk ke HPP?',
        a: 'Bisa. Anda dapat menentukan alokasi biaya tenaga kerja langsung dan overhead ke setiap batch produksi.',
      },
      {
        q: 'Berapa lama implementasi modul manufaktur?',
        a: 'Tahapan setup dan uji coba disesuaikan dengan kompleksitas line produksi setelah audit alur kerja awal.',
      },
    ],
    ctaHeading: 'Jadwalkan Demo Modul Produksi & HPP',
    ctaSummary:
      'Sampaikan jenis industri manufaktur dan alur line produksi Anda. Tim arsitek Nusa IT Solutions siap memetakan solusi yang paling tepat.',
  },
  {
    slug: 'hrms-payroll',
    group: 'modul',
    kicker: 'MOD-05 · HR & Payroll',
    title: 'ERP HR, Absensi Fingerprint & Payroll PPh 21 TER - Nusa IT Solutions',
    h1: 'HR & Payroll Terintegrasi: Tarik Absensi & Hitung Gaji Hitungan Menit',
    heroSummary:
      'Tarik data absensi fingerprint/wajah atau GPS lapangan secara otomatis, hitung lembur, BPJS, potongan kasbon, PPh 21 TER, hingga kirim slip gaji PDF.',
    description:
      'Modul HR & Payroll Nusa IT Solutions mengotomatiskan rekap absensi mesin, perhitungan lembur, BPJS, PPh 21 TER, dan distribusi slip gaji karyawan.',
    image: '/images/modules/hrms-payroll.webp',
    imageAlt: 'Modul HR dan Payroll Mesin Absensi Nusa IT Solutions hitung gaji dan PPh 21 TER',
    ogTitle: 'ERP HR, Absensi & Payroll PPh 21 TER',
    ogHook: 'Tarik absensi fingerprint & GPS otomatis, hitung lembur, BPJS, PPh 21 TER, dan kirim slip gaji PDF.',
    ogBadge: 'Payroll Hitungan Menit',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo Modul MOD-05 HR & Payroll Mesin Absensi.',
    painHeading: 'Kenapa tim HR selalu lembur tiap akhir bulan saat hitung gaji',
    painPoints: [
      'Rekap jam masuk, keterlambatan, izin, dan shift dari beberapa mesin fingerprint cabang masih digabung manual di spreadsheet.',
      'Salah hitung tarif lembur, BPJS Kesehatan/Ketenagakerjaan, cicilan kasbon, atau PPh 21 TER memicu komplain karyawan.',
      'Pencetakan dan pengiriman slip gaji untuk ratusan karyawan antar cabang memakan waktu dan kurang menjaga privasi.',
    ],
    featuresHeading: 'Fitur Inti HR & Payroll Terintegrasi',
    featuresIntro:
      'Mengubah proses penggajian yang memakan waktu berhari-hari menjadi alur otomatis yang akurat dan terhubung langsung ke akuntansi.',
    coreFeatures: [
      {
        icon: 'fingerprint',
        title: 'Integrasi Mesin Absensi & GPS Lapangan',
        desc: 'Tarik log kehadiran langsung dari mesin fingerprint/face recognition kantor maupun absensi foto ber-GPS.',
      },
      {
        icon: 'clock',
        title: 'Shift Kerja, Cuti & Perhitungan Lembur',
        desc: 'Atur pola shift pabrik/gudang/toko, persetujuan cuti, dan rumus lembur otomatis sesuai aturan perusahaan.',
      },
      {
        icon: 'calculator',
        title: 'BPJS, Kasbon & PPh 21 TER Otomatis',
        desc: 'Komponen tunjangan, iuran BPJS, potongan pinjaman, dan pajak penghasilan PPh 21 TER dihitung otomatis.',
      },
      {
        icon: 'file-text',
        title: 'Slip Gaji PDF & Auto-Jurnal Beban Gaji',
        desc: 'Generate slip gaji PDF terenkripsi per karyawan sekaligus memposting jurnal beban gaji ke buku besar.',
      },
    ],
    workflowHeading: 'Dari Log Mesin Absensi sampai Slip Gaji & Jurnal Keuangan',
    workflowIntro: 'Proses penggajian bulanan atau mingguan berjalan rapi dalam 4 langkah.',
    workflowSteps: [
      { code: '01', title: 'Sinkronisasi Log Kehadiran', detail: 'Data check-in/out dari mesin absensi seluruh cabang ditarik ke server terpusat.' },
      { code: '02', title: 'Validasi Izin, Shift & Lembur', detail: 'Kepala divisi menyetujui pengajuan lembur, tukar shift, dan cuti secara digital.' },
      { code: '03', title: 'Proses Hitung Gaji & Pajak', detail: 'Sistem menghitung gaji pokok, tunjangan, lembur, BPJS, kasbon, dan PPh 21 TER.' },
      { code: '04', title: 'Distribusi Slip & Posting Akuntansi', detail: 'Slip gaji dikirim ke karyawan dan jurnal gaji per departemen langsung terbentuk.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · HR & Payroll Engine',
      barCode: 'MOD-05',
      entityTitle: 'Periode Penggajian · Multi-Cabang',
      entitySubtitle: 'Fingerprint Sync + PPh 21 TER + BPJS',
      badgeText: 'Siap Bayar',
      rows: [
        { title: 'Sinkronisasi 4 Mesin Absensi Cabang', detail: 'Log hadir, terlambat & jam lembur ter-import penuh', status: 'Tersinkron' },
        { title: 'Kalkulasi BPJS & PPh 21 TER', detail: 'Seluruh komponen tunjangan & potongan dihitung otomatis', status: 'Terverifikasi' },
        { title: 'Generate File Transfer Bank & Slip PDF', detail: 'Siap ekspor ke payroll bank & jurnal beban divisi', status: 'Siap Kirim' },
      ],
      disclaimer: 'Ilustrasi proses payroll bulanan. Data periode di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah bisa terhubung ke mesin absensi yang sudah kami miliki?',
        a: 'Ya. Sistem kompatibel dengan mayoritas mesin fingerprint/wajah (seperti ZKTeco/Solution dan sejenisnya) maupun file ekspor mesin.',
      },
      {
        q: 'Apakah mendukung skema gaji mingguan untuk buruh pabrik atau harian proyek?',
        a: 'Bisa. Anda dapat menjalankan siklus payroll bulanan untuk staf dan mingguan/harian untuk pekerja lapangan.',
      },
      {
        q: 'Apakah perhitungan pajak sudah mengikuti aturan PPh 21 TER terbaru?',
        a: 'Ya, kalkulasi tarif efektif rata-rata (TER) PPh 21 dan penyesuaian masa pajak Desember sudah tersedia.',
      },
      {
        q: 'Bisakah beban gaji langsung dipisah ke biaya produksi atau proyek?',
        a: 'Bisa. Setiap karyawan terpetakan ke departemen atau proyek sehingga beban gajinya langsung masuk ke laporan divisi tersebut.',
      },
      {
        q: 'Apakah data karyawan tetap aman di server kami sendiri?',
        a: 'Sepenuhnya aman. Database HR dan payroll berada di server kantor atau cloud privat perusahaan Anda dengan enkripsi akses.',
      },
    ],
    ctaHeading: 'Otomatiskan HR & Payroll Perusahaan Anda',
    ctaSummary:
      'Sampaikan jumlah karyawan, cabang, dan skema shift Anda. Tim Nusa IT Solutions siap menunjukkan demo perhitungan payroll otomatis.',
  },
  {
    slug: 'executive-bi-command-center',
    group: 'modul',
    kicker: 'MOD-06 · Dashboard Direksi',
    title: 'Dashboard Bisnis Direksi & Executive BI Real-Time - Nusa IT Solutions',
    h1: 'Dashboard Bisnis Direksi: Pantau Omzet, Stok & Kas dari Satu Layar',
    heroSummary:
      'Lihat kinerja penjualan seluruh cabang, nilai persediaan gudang, piutang jatuh tempo, dan perputaran kas langsung dari HP atau laptop direksi secara real-time.',
    description:
      'Executive BI Command Center Nusa IT Solutions menyajikan ringkasan omzet, laba kotor, arus kas, dan peringatan operasional real-time untuk pemilik bisnis.',
    image: '/images/modules/executive-bi.webp',
    imageAlt: 'Dashboard Bisnis Direksi Executive BI Command Center Nusa IT Solutions',
    ogTitle: 'Dashboard Bisnis Direksi Real-Time',
    ogHook: 'Pantau omzet harian, margin laba, stok menipis, dan piutang jatuh tempo dari seluruh cabang.',
    ogBadge: 'Update Data Real-Time',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo Modul MOD-06 Dashboard Bisnis Direksi.',
    painHeading: 'Kenapa direksi sering terlambat tahu masalah di lapangan',
    painPoints: [
      'Pemilik bisnis harus menunggu laporan mingguan atau menelepon manajer cabang satu per satu hanya untuk tahu angka omzet dan kas hari ini.',
      'Stok barang fast-moving habis atau piutang menumpuk baru ketahuan setelah kerugian terjadi beberapa minggu kemudian.',
      'Laporan antar cabang memakai format berbeda-beda sehingga sulit membandingkan performa cabang secara objektif.',
    ],
    featuresHeading: 'Fitur Inti Dashboard Bisnis Direksi',
    featuresIntro:
      'Menyajikan angka operasional terpenting dalam satu layar ringkas yang aman diakses dari mana saja.',
    coreFeatures: [
      {
        icon: 'chart-bar',
        title: 'Omzet, Margin & Arus Kas Harian',
        desc: 'Pantau tren penjualan harian hingga tahunan, kontribusi cabang, dan posisi saldo kas/bank secara live.',
      },
      {
        icon: 'bell',
        title: 'Peringatan Dini Anomali & Stok Kritis',
        desc: 'Dapatkan notifikasi langsung saat stok di bawah minimum, margin turun, atau ada faktur besar jatuh tempo.',
      },
      {
        icon: 'device-mobile',
        title: 'Akses Aman dari HP & Laptop Direksi',
        desc: 'Tampilan responsif ringan yang bisa dibuka cepat oleh pemilik perusahaan dengan hak akses terkontrol.',
      },
      {
        icon: 'building-community',
        title: 'Perbandingan Performa Antar Cabang / PT',
        desc: 'Bandingkan efisiensi gudang, piutang, dan profitabilitas seluruh unit usaha dalam satu konsolidasi.',
      },
    ],
    workflowHeading: 'Data Operasional Mengalir Langsung ke Layar Pengambil Keputusan',
    workflowIntro: 'Tanpa perlu staf menyusun slide presentasi manual setiap akhir pekan.',
    workflowSteps: [
      { code: '01', title: 'Tentukan KPI Utama Direksi', detail: 'Metrik prioritas perusahaan dipetakan agar layar dashboard hanya menampilkan angka penting.' },
      { code: '02', title: 'Aliran Data Live dari Semua Modul', detail: 'Setiap transaksi POS, sales B2B, gudang, dan finance langsung memperbarui angka dashboard.' },
      { code: '03', title: 'Drill-Down ke Detail Dokumen', detail: 'Klik angka ringkasan untuk menelusuri hingga ke nomor faktur, cabang, atau produk terkait.' },
      { code: '04', title: 'Keputusan Cepat Berbasis Fakta', detail: 'Direksi bisa bertindak segera untuk restock, kontrol kredit, maupun efisiensi biaya.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Executive BI',
      barCode: 'MOD-06',
      entityTitle: 'Ringkasan Kinerja Grup Usaha',
      entitySubtitle: 'Konsolidasi Multi-Cabang Real-Time',
      badgeText: 'Live Sync',
      rows: [
        { title: 'Penjualan & Gross Margin Hari Ini', detail: 'Seluruh cabang terupdate otomatis per transaksi', status: 'Live' },
        { title: 'Alert Stok Fast-Moving Menipis', detail: '12 SKU utama mendekati batas stok aman', status: 'Perlu PO' },
        { title: 'Kontrol Umur Piutang > 30 Hari', detail: 'Daftar pelanggan prioritas penagihan minggu ini', status: 'Terpantau' },
      ],
      disclaimer: 'Ilustrasi dashboard eksekutif. Data di atas adalah contoh tampilan.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah dashboard ini bisa diakses lewat handphone saat saya di luar kota?',
        a: 'Ya. Dashboard berbasis web responsif yang aman diakses melalui browser HP maupun laptop dengan enkripsi HTTPS/VPN.',
      },
      {
        q: 'Bisakah saya melihat detail hingga nomor faktur jika ada angka yang mencurigakan?',
        a: 'Bisa. Tersedia fitur drill-down dari grafik ringkasan langsung menuju daftar transaksi terkait.',
      },
      {
        q: 'Apakah metrik di dashboard bisa disesuaikan dengan kebutuhan perusahaan saya?',
        a: 'Sangat bisa. KPI dan grafik disusun mengikuti indikator bisnis yang paling penting bagi direksi.',
      },
      {
        q: 'Apakah data cabang langsung tergabung otomatis?',
        a: 'Ya. Seluruh cabang dan unit bisnis tersimpan di satu arsitektur database terpusat sehingga konsolidasi berjalan seketika.',
      },
      {
        q: 'Apakah ada biaya tambahan per user untuk akun direksi?',
        a: 'Tidak ada. Lisensi sistem Nusa IT Solutions tidak memungut biaya bulanan per user.',
      },
    ],
    ctaHeading: 'Pantau Bisnis Anda Tanpa Menunggu Rekap Manual',
    ctaSummary:
      'Diskusikan KPI terpenting perusahaan Anda bersama Lead Architect Nusa IT Solutions dan lihat demo live dashboard direksi.',
  },

  // ======================== 11 INDUSTRY VERTICALS ========================
  {
    slug: 'farmasi-alat-kesehatan',
    group: 'industri',
    kicker: 'Industri · Farmasi & Alkes',
    title: 'ERP Industri Farmasi, PBF & Alat Kesehatan (Batch & QC) - Nusa IT Solutions',
    h1: 'Kunci Batch, Karantina QC & Stok FEFO Farmasi Tanpa Risiko Selisih',
    heroSummary:
      'Jangan biarkan stok mendekati expired menumpuk di gudang atau pelacakan batch terhambat saat audit. Satukan karantina Quality Control, aturan keluar FEFO, produksi BOM, hingga distribusi PBF dan akuntansi dalam satu sistem milik Anda.',
    description:
      'Software ERP Farmasi & Alat Kesehatan Nusa IT Solutions mencakup pelacakan batch hulu ke hilir, FEFO, karantina Quality Control, procurement, distribusi PBF, dan akuntansi.',
    image: '/images/industries/farmasi-alat-kesehatan.webp',
    imageAlt: 'ERP Industri Farmasi PBF dan Alat Kesehatan Nusa IT Solutions',
    ogTitle: 'ERP Industri Farmasi & Alat Kesehatan',
    ogHook: 'Kunci batch & expired date (FEFO), karantina QC, produksi obat/alkes, hingga distribusi PBF.',
    ogBadge: 'Batch & FEFO Traceable',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Industri Farmasi & Alat Kesehatan.',
    painHeading: 'Satu kesalahan batch atau stok expired bisa berdampak fatal bagi bisnis farmasi',
    painPoints: [
      'Saat ada audit atau kebutuhan recall, menelusuri bahan baku mana yang masuk ke batch produk jadi tertentu memakan waktu berjam-jam karena data masih terpisah.',
      'Obat atau alkes yang mendekati expired date sering terlewat dijual karena pengambilan barang di gudang belum dikunci otomatis oleh sistem FEFO.',
      'Status karantina hasil uji lab Quality Control (QC) tidak terhubung ke sistem gudang, sehingga berisiko barang belum lolos uji ikut terpakai atau terkirim.',
    ],
    featuresHeading: 'Dirancang untuk Standar Ketat Farmasi, PBF & Alkes',
    featuresIntro:
      'Dari pabrik obat dan suplemen, distributor farmasi (PBF), hingga produsen alat kesehatan — setiap lot terlacak rapi dan siap audit.',
    coreFeatures: [
      {
        icon: 'flask',
        title: 'Pelacakan Batch Hulu ke Hilir dalam Hitungan Detik',
        desc: 'Telusuri asal-usul lot bahan baku hingga nomor surat jalan dan faktur pelanggan tujuan pengiriman dengan cepat dan akurat.',
      },
      {
        icon: 'shield-check',
        title: 'Karantina & Rilis Quality Control (QC) Terkunci',
        desc: 'Material baru masuk maupun hasil produksi otomatis berstatus karantina dan tidak bisa dipakai atau dijual sebelum dinyatakan lulus oleh tim QC.',
      },
      {
        icon: 'clock',
        title: 'Penguncian Expired Date & Aturan FEFO Otomatis',
        desc: 'Dapatkan peringatan dini stok mendekati kedaluwarsa serta penguncian sistem agar batch dengan ED terdekat selalu keluar lebih dulu.',
      },
      {
        icon: 'building-warehouse',
        title: 'Formula BOM, Distribusi PBF & Akuntansi Menyatu',
        desc: 'Terhubung penuh dari pembelian bahan aktif, produksi batch, surat pesanan pelanggan, hingga faktur pajak dan laporan keuangan.',
      },
    ],
    workflowHeading: 'Alur Terkendali dari Bahan Karantina hingga Distribusi PBF',
    workflowIntro: 'Setiap perpindahan lot dan persetujuan QC tercatat rapi lengkap dengan jejak audit pengguna.',
    workflowSteps: [
      { code: '01', title: 'Terima Bahan & Kunci Karantina', detail: 'Material masuk gudang dengan nomor lot supplier dan otomatis tertahan di status karantina sampai diperiksa tim QC.' },
      { code: '02', title: 'Uji Lab QC & Rilis ke Produksi', detail: 'Setelah lulus uji QC, stok dilepas untuk masuk ke batch produksi sesuai takaran formula BOM.' },
      { code: '03', title: 'Gudang Jadi & Penguncian FEFO', detail: 'Produk jadi tercatat lengkap dengan nomor batch dan tanggal ED untuk distribusi keluar berdasarkan aturan FEFO.' },
      { code: '04', title: 'Audit Trail & Pembukuan Otomatis', detail: 'Seluruh mutasi batch, HPP produksi, hingga jurnal penjualan PBF tersaji rapi dan siap diaudit kapan saja.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Pharma & Alkes Trace',
      barCode: 'BATCH-QC',
      entityTitle: 'Lot Produksi FG-2409 · Batch #A12',
      entitySubtitle: 'Status QC Lulus · ED 18 Bulan',
      badgeText: 'Released',
      rows: [
        { title: 'Inspeksi Quality Control Lab', detail: 'Parameter uji terpenuhi · Status pindah ke Ready', status: 'Passed QC' },
        { title: 'Aturan Pengambilan Gudang FEFO', detail: 'Prioritas kirim sebelum Batch #A15 (ED lebih panjang)', status: 'FEFO Aktif' },
        { title: 'Jejak Distribusi PBF / Apotek', detail: 'Tercatat ke nomor surat jalan & faktur pelanggan', status: 'Traceable' },
      ],
      disclaimer: 'Ilustrasi pelacakan batch & QC. Kode batch di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah bisa melacak bahan baku mana yang dipakai di batch produk tertentu?',
        a: 'Ya. Tersedia penelusuran dua arah dari lot bahan baku ke produk jadi dan sebaliknya.',
      },
      {
        q: 'Bisakah memblokir penjualan produk yang sudah lewat batas expired minimal pelanggan?',
        a: 'Bisa. Anda dapat mengatur aturan minimal sisa umur simpan (shelf life) per pelanggan atau kategori.',
      },
      {
        q: 'Apakah mendukung pengelolaan suhu/zona gudang khusus?',
        a: 'Ya. Lokasi penyimpanan dapat dipetakan per gudang dingin, ruang sejuk, dan gudang reguler.',
      },
      {
        q: 'Apakah cocok untuk distributor PBF sekaligus pabrik?',
        a: 'Ya. Modul dapat diaktifkan khusus untuk distribusi PBF saja maupun penuh dengan produksi.',
      },
      {
        q: 'Apakah data tersimpan di server perusahaan kami?',
        a: 'Ya, 100% terpasang di server atau private cloud perusahaan Anda tanpa biaya bulanan per user.',
      },
    ],
    ctaHeading: 'Siap Amankan Traceability Batch & Stok FEFO Perusahaan Anda?',
    ctaSummary:
      'Ceritakan alur produksi, karantina QC, dan distribusi PBF Anda. Tim Nusa IT Solutions siap mendemokan solusi yang sesuai untuk bisnis farmasi & alkes Anda.',
  },
  {
    slug: 'manufaktur-pabrik',
    group: 'industri',
    kicker: 'Industri · Manufaktur & Pabrik',
    title: 'ERP Industri Manufaktur & Pabrik (MRP II, QC & HPP) - Nusa IT Solutions',
    h1: 'ERP Manufaktur & Pabrik: Jadwal Produksi, Gudang & HPP Terkendali',
    heroSummary:
      'Integrasikan perencanaan produksi (MRP II), formula BOM, work-in-process (WIP), quality control, maintenance mesin, hingga laporan HPP aktual pabrik.',
    description:
      'Software ERP Manufaktur & Pabrik Nusa IT Solutions mengelola MRP II, BOM, gudang bahan, QC, maintenance mesin, dan akuntansi HPP pabrik.',
    image: '/images/industries/pabrik-manufaktur.webp',
    imageAlt: 'ERP Industri Manufaktur dan Pabrik Nusa IT Solutions MRP II dan kontrol produksi',
    ogTitle: 'ERP Industri Manufaktur & Pabrik',
    ogHook: 'Production planning (MRP II), BOM, kontrol gudang, Quality Control, maintenance mesin & HPP aktual.',
    ogBadge: 'Kontrol Line & HPP',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Industri Manufaktur & Pabrik.',
    painHeading: 'Kenapa produktivitas pabrik dan margin sering tergerus tanpa terlihat',
    painPoints: [
      'Jadwal produksi mendadak berhenti karena bahan baku atau kemasan ternyata habis akibat tidak sinkron dengan bagian pembelian.',
      'Tingkat scrap/reject antar shift sulit dilacak penyebabnya karena pencatatan masih terpisah di kertas laporan operator.',
      'Mesin produksi sering mengalami breakdown mendadak karena jadwal preventive maintenance tidak tercatat terpusat.',
    ],
    featuresHeading: 'Fitur Khusus ERP Manufaktur & Pabrik',
    featuresIntro:
      'Cocok untuk pabrik makanan & minuman, plastik & kemasan, tekstil, furnitur, hingga komponen otomotif.',
    coreFeatures: [
      {
        icon: 'calendar-stats',
        title: 'Production Planning (MRP II) & Jadwal Line',
        desc: 'Ubah permintaan sales menjadi jadwal kerja mesin dan daftar kebutuhan pembelian bahan baku otomatis.',
      },
      {
        icon: 'building-factory-2',
        title: 'Formula BOM, WIP & Kontrol Waste',
        desc: 'Pantau realisasi pemakaian bahan terhadap standar BOM serta pencatatan barang setengah jadi per stasiun kerja.',
      },
      {
        icon: 'tool',
        title: 'Maintenance Mesin & Quality Control',
        desc: 'Jadwalkan perawatan rutin mesin pabrik dan catat inspeksi QC bahan baku hingga produk jadi.',
      },
      {
        icon: 'calculator',
        title: 'HPP Aktual per Batch & Akuntansi Pabrik',
        desc: 'Hitung biaya material, upah operator, dan overhead pabrik secara otomatis ke harga pokok penjualan.',
      },
    ],
    workflowHeading: 'Dari Order Penjualan ke Perencanaan Pabrik hingga Kirim',
    workflowIntro: 'Menyatukan departemen PPIC, gudang, produksi, QC, maintenance, dan keuangan.',
    workflowSteps: [
      { code: '01', title: 'Sales Forecast & MRP Bahan Baku', detail: 'PPIC menyusun rencana produksi dan sistem menghitung bahan yang perlu dibeli.' },
      { code: '02', title: 'Rilis Work Order ke Line Pabrik', detail: 'Gudang mengeluarkan material sesuai takaran BOM ke masing-masing line produksi.' },
      { code: '03', title: 'Inspeksi QC & Catat Output Shift', detail: 'Hasil barang jadi, barang setengah jadi, dan reject dicatat per shift operator.' },
      { code: '04', title: 'Kalkulasi HPP & Masuk Gudang Jadi', detail: 'HPP aktual otomatis terbentuk dan produk siap dikirim ke pelanggan.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Manufacturing ERP',
      barCode: 'MRP-II',
      entityTitle: 'Jadwal Produksi Mingguan · Pabrik A',
      entitySubtitle: '3 Line Aktif · Integrasi Gudang & QC',
      badgeText: 'Sinkron',
      rows: [
        { title: 'MRP Bahan Baku & Kemasan', detail: 'Purchase Request otomatis terbit untuk item di bawah batas', status: 'Terjadwal' },
        { title: 'Realisasi Output Line 01 - 03', detail: 'Perbandingan pemakaian bahan aktual vs standar BOM', status: 'Variance +0.4%' },
        { title: 'Preventive Maintenance Mesin', detail: 'Jadwal servis rutin mesin extruder akhir pekan ini', status: 'Terdaftar' },
      ],
      disclaimer: 'Ilustrasi dashboard manufaktur. Data line dan variance adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah sistem bisa menangani proses produksi yang panjang dengan banyak stasiun kerja?',
        a: 'Ya. Routing produksi dapat dipecah per stasiun kerja/mesin dengan pencatatan WIP di tiap tahap.',
      },
      {
        q: 'Bagaimana sistem membantu mencegah kehabisan bahan baku?',
        a: 'Fitur MRP membandingkan kebutuhan Work Order dengan stok tersedia dan PO berjalan, lalu memberi rekomendasi belanja.',
      },
      {
        q: 'Apakah mendukung barcode untuk barang jadi di akhir line produksi?',
        a: 'Ya. Sistem dapat mencetak label barcode per box/palet langsung saat barang jadi selesai di-QC.',
      },
      {
        q: 'Apakah bisa menghitung gaji borongan atau premi shift operator?',
        a: 'Bisa. Output produksi per shift dapat dihubungkan ke modul HR & Payroll untuk perhitungan insentif.',
      },
      {
        q: 'Apakah database terpasang di server pabrik kami?',
        a: 'Ya, seluruh sistem terpasang di server lokal pabrik atau cloud privat perusahaan Anda.',
      },
    ],
    ctaHeading: 'Konsultasikan Kebutuhan ERP Pabrik Anda',
    ctaSummary:
      'Ceritakan alur produksi dan jenis produk pabrik Anda. Tim arsitek Nusa IT Solutions siap memetakan konfigurasi ERP yang paling pas.',
  },
  {
    slug: 'distributor-perdagangan-besar',
    group: 'industri',
    kicker: 'Industri · Distributor & Grosir',
    title: 'ERP Distributor & Perdagangan Besar Multi-Cabang - Nusa IT Solutions',
    h1: 'ERP Distributor & Perdagangan Besar: Multi-Gudang & Piutang Rapi',
    heroSummary:
      'Kelola penjualan sales kanvas/taking order, stok multi-gudang barcode, harga bertingkat, kontrol plafon kredit toko, hingga konsolidasi keuangan antar cabang.',
    description:
      'Software ERP Distributor & Perdagangan Besar Nusa IT Solutions mengintegrasikan sales, WMS barcode, purchasing, piutang, dan multi-cabang.',
    image: '/images/modules/warehouse-wms.webp',
    imageAlt: 'ERP Perusahaan Distributor dan Perdagangan Besar Nusa IT Solutions multi-cabang',
    ogTitle: 'ERP Distributor & Perdagangan Besar',
    ogHook: 'Integrasikan sales order, WMS barcode multi-gudang, kontrol plafon piutang, dan laporan antar cabang.',
    ogBadge: 'Multi-Branch Ready',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Perusahaan Distributor & Perdagangan Besar.',
    painHeading: 'Kenapa bisnis distribusi sering bocor di stok, diskon, dan tagihan',
    painPoints: [
      'Sales lapangan menjanjikan pengiriman ke toko padahal stok di gudang cabang sudah habis atau tertahan di pesanan lain.',
      'Skema diskon bertingkat, bonus barang, dan batas kredit pelanggan sulit dikontrol jika faktur masih dibuat terpisah.',
      'Pimpinan kesulitan memantau kinerja cabang, kecepatan putar barang (dead stock), dan piutang macet secara serentak.',
    ],
    featuresHeading: 'Fitur Khusus ERP Distributor & Perdagangan Besar',
    featuresIntro:
      'Dirancang untuk distributor FMCG, bahan bangunan, elektronik, alat teknik, dan perdagangan grosir multi-cabang.',
    coreFeatures: [
      {
        icon: 'building-warehouse',
        title: 'Stok Multi-Gudang & Barcode Handheld',
        desc: 'Cegah salah kirim barang dan selisih fisik antar gudang pusat maupun depo cabang dengan validasi scan.',
      },
      {
        icon: 'shield-check',
        title: 'Kontrol Plafon Kredit & Nota Jatuh Tempo',
        desc: 'Tahan surat jalan secara otomatis bila toko pelanggan melewati limit kredit atau menunggak tagihan.',
      },
      {
        icon: 'tags',
        title: 'Multi-Satuan, Harga Tier & Promo Grosir',
        desc: 'Atur satuan karton/lusin/pcs, harga khusus pelanggan VIP, serta program bonus kuantitas.',
      },
      {
        icon: 'building-community',
        title: 'Konsolidasi Penjualan & Laba Antar Cabang',
        desc: 'Bandingkan omzet, margin, dan perputaran stok di seluruh cabang dalam satu layar direksi.',
      },
    ],
    workflowHeading: 'Dari Order Sales Lapangan hingga Barang Terkirim & Terbayar',
    workflowIntro: 'Mempercepat proses faktur dan pengiriman tanpa mengorbankan kontrol stok dan piutang.',
    workflowSteps: [
      { code: '01', title: 'Sales Order & Validasi Stok / Kredit', detail: 'Admin atau sales input order dengan pengecekan stok tersedia dan limit piutang toko.' },
      { code: '02', title: 'Picking Gudang & Scan Surat Jalan', detail: 'Tim gudang menyiapkan barang sesuai daftar muat dan scan barcode sebelum truk berangkat.' },
      { code: '03', title: 'Faktur Pajak & Jadwal Tagih Kolektor', detail: 'Faktur penjualan otomatis masuk daftar tagihan kolektor sesuai jatuh tempo.' },
      { code: '04', title: 'Rekonsiliasi Setoran & Laba Cabang', detail: 'Pelunasan kas/transfer masuk ke bank dan laporan laba per cabang langsung ter-update.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Distribution Hub',
      barCode: 'DIST-B2B',
      entityTitle: 'Distribusi Cabang Surabaya & Malang',
      entitySubtitle: 'Multi-Gudang · Kontrol Piutang & Armada',
      badgeText: 'Terintegrasi',
      rows: [
        { title: 'Validasi Muat Armada Pagi', detail: '28 Surat Jalan terverifikasi barcode sebelum kirim', status: 'Siap Berangkat' },
        { title: 'Blokir Otomatis Plafon Kredit', detail: '2 order toko ditahan menunggu pelunasan faktur lama', status: 'Terkunci' },
        { title: 'Monitoring Dead Stock > 90 Hari', detail: 'Daftar SKU lambat putar untuk program cuci gudang', status: 'Terpantau' },
      ],
      disclaimer: 'Ilustrasi dashboard distributor. Jumlah surat jalan dan SKU adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah mendukung pengaturan rute kirim per armada atau area?',
        a: 'Ya. Anda bisa mengelompokkan surat jalan per area pengiriman atau kendaraan untuk daftar muat (packing list).',
      },
      {
        q: 'Apakah bisa menangani barang retur atau tukar guling dari toko?',
        a: 'Bisa. Retur barang baik maupun rusak dicatat ke gudang masing-masing sekaligus memotong nilai piutang pelanggan.',
      },
      {
        q: 'Bagaimana jika tiap cabang punya daftar harga jual yang berbeda?',
        a: 'Sistem mendukung skema harga berbeda per cabang, wilayah, maupun segmen pelanggan.',
      },
      {
        q: 'Apakah faktur pajak dan PPN bisa dibuat langsung?',
        a: 'Ya. Data faktur penjualan siap diekspor ke format pelaporan e-Faktur/Coretax.',
      },
      {
        q: 'Apakah ada batasan jumlah user admin dan sales?',
        a: 'Tidak ada biaya lisensi bulanan per user karena sistem terpasang di server perusahaan Anda sendiri.',
      },
    ],
    ctaHeading: 'Konsultasikan ERP Distribusi Multi-Cabang Anda',
    ctaSummary:
      'Sampaikan jumlah cabang, gudang, dan tim sales Anda. Tim arsitek Nusa IT Solutions siap memetakan sistem distribusi yang solid.',
  },
  {
    slug: 'konstruksi-engineering',
    group: 'industri',
    kicker: 'Industri · Konstruksi & EPC',
    title: 'ERP Perusahaan Konstruksi, Kontraktor & EPC (RAB & Proyek) - Nusa IT Solutions',
    h1: 'ERP Konstruksi & EPC: Kontrol RAB, Material Proyek & Termin',
    heroSummary:
      'Pantau realisasi biaya terhadap RAB per proyek, pengadaan material langsung ke site, sewa alat, opname mandor, hingga penagihan termin dan retensi.',
    description:
      'Software ERP Konstruksi & Engineering Nusa IT Solutions mengontrol RAB proyek, procurement material, subkon, alat, hingga laporan laba-rugi per proyek.',
    image: '/images/industries/konstruksi-engineering.webp',
    imageAlt: 'ERP Perusahaan Konstruksi Kontraktor dan Engineering EPC Nusa IT Solutions',
    ogTitle: 'ERP Konstruksi, Kontraktor & EPC',
    ogHook: 'Kontrol anggaran RAB vs realisasi, pengadaan material site, opname progres, dan penagihan termin.',
    ogBadge: 'Budget Control (RAB)',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Perusahaan Konstruksi & Engineering.',
    painHeading: 'Kenapa proyek konstruksi sering over-budget sebelum serah terima',
    painPoints: [
      'Pembelian material ke lokasi proyek sering melebihi volume RAB karena tidak ada kontrol sisa kuota anggaran per item pekerjaan.',
      'Pengeluaran kas proyek, opname upah subkon/mandor, dan biaya alat berat tercampur antar proyek sehingga margin riil sulit dihitung.',
      'Penagihan termin kemajuan pekerjaan dan masa retensi 5% sering terlewat jadwalnya.',
    ],
    featuresHeading: 'Fitur Khusus ERP Konstruksi & Engineering',
    featuresIntro:
      'Dirancang untuk kontraktor gedung, jalan & jembatan, mekanikal elektrikal, perusahaan EPC, dan jasa engineering.',
    coreFeatures: [
      {
        icon: 'clipboard-list',
        title: 'Kontrol Anggaran RAB vs Realisasi',
        desc: 'Setiap Purchase Request material dan pengajuan biaya otomatis dicek terhadap sisa pagu RAB proyek terkait.',
      },
      {
        icon: 'truck-delivery',
        title: 'Pengadaan Material Langsung ke Site',
        desc: 'Catat penerimaan barang langsung di proyek beserta perpindahan sisa material antar proyek atau ke gudang pusat.',
      },
      {
        icon: 'file-invoice',
        title: 'Opname Subkon, Termin & Retensi',
        desc: 'Kelola berita acara progres fisik, potongan uang muka & retensi, hingga penerbitan invoice termin pemilik proyek.',
      },
      {
        icon: 'chart-bar',
        title: 'Laba-Rugi Aktual per Proyek',
        desc: 'Direksi dapat memantau arus kas masuk-keluar dan profitabilitas masing-masing proyek secara real-time.',
      },
    ],
    workflowHeading: 'Dari Pembuatan RAB hingga Penagihan Termin & Retensi',
    workflowIntro: 'Setiap rupiah biaya material, upah, dan alat tertaut langsung ke nomor proyek.',
    workflowSteps: [
      { code: '01', title: 'Impor Struktur RAB Proyek', detail: 'Anggaran volume dan biaya per pos pekerjaan dimasukkan sebagai batas kontrol proyek.' },
      { code: '02', title: 'Approval Material & Subkon Berbasis RAB', detail: 'Sistem memberi peringatan bila pengajuan belanja melebihi sisa anggaran RAB.' },
      { code: '03', title: 'Catat Progres Fisik & BAST', detail: 'Progres lapangan divalidasi untuk pembayaran mandor/subkon dan pengajuan termin ke owner.' },
      { code: '04', title: 'Laporan Laba-Rugi & Arus Kas Proyek', detail: 'Pendapatan termin, biaya aktual, dan PPh Final jasa konstruksi tercatat rapi.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Project & RAB Control',
      barCode: 'EPC-PRJ',
      entityTitle: 'Proyek Gedung Gudang Tahap II',
      entitySubtitle: 'Kontrol RAB · Progres 68% · Termin 3',
      badgeText: 'Dalam Anggaran',
      rows: [
        { title: 'Realisasi Material Struktur & MEP', detail: 'Terserap 64% dari pagu RAB · Sisa kuota aman', status: 'Terkontrol' },
        { title: 'Opname Progres Subkon #04', detail: 'Berita acara tervalidasi · Retensi 5% ditahan', status: 'Siap Bayar' },
        { title: 'Jadwal Penagihan Termin 3', detail: 'Menunggu terbit invoice ke pemilik proyek', status: 'Jatuh Tempo' },
      ],
      disclaimer: 'Ilustrasi kontrol proyek konstruksi. Data proyek dan persentase adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah struktur RAB dari Excel bisa diimpor langsung ke sistem?',
        a: 'Bisa. Daftar item pekerjaan (WBS) dan anggaran RAB dapat diimpor langsung agar tidak perlu mengetik ulang.',
      },
      {
        q: 'Bagaimana jika ada pekerjaan tambah-kurang (Variation Order / Addendum)?',
        a: 'Sistem mendukung revisi atau addendum RAB dengan riwayat versi anggaran awal vs perubahan.',
      },
      {
        q: 'Apakah mendukung perhitungan PPh Final Jasa Konstruksi dan PPN?',
        a: 'Ya. Potongan pajak konstruksi pada termin tagihan dan pembayaran subkon tercatat otomatis di akuntansi.',
      },
      {
        q: 'Bisakah melacak alat proyek yang berpindah dari satu site ke site lain?',
        a: 'Bisa. Mutasi aset dan peralatan proyek antar lokasi tercatat lengkap dengan penanggung jawabnya.',
      },
      {
        q: 'Apakah kepala proyek di lapangan bisa mengajukan PR lewat HP?',
        a: 'Ya. Pengajuan permintaan material dan approval manajer proyek bisa dilakukan langsung lewat browser HP.',
      },
    ],
    ctaHeading: 'Amankan Margin Proyek Konstruksi Anda',
    ctaSummary:
      'Sampaikan jumlah proyek aktif dan alur pengadaan Anda. Tim arsitek Nusa IT Solutions siap mempresentasikan demo kontrol RAB.',
  },
  {
    slug: 'erp-bengkel-persewaan-alat-berat',
    group: 'industri',
    kicker: 'ERP Bengkel & Alat Berat',
    title: 'ERP Bengkel dan Persewaan Alat Berat Terintegrasi - Nusa IT Solutions',
    h1: 'Setiap Perbaikan & Sparepart Alat Berat Tercatat Rapi Tanpa Bocor',
    heroSummary:
      'Jangan biarkan biaya bengkel membengkak diam-diam dan stok sparepart hilang tanpa Work Order. Satukan riwayat servis per unit, gudang sparepart, HM/KM, BBM, hingga laba-rugi tiap alat sewa dalam satu sistem milik Anda.',
    description:
      'Software ERP bengkel dan persewaan alat berat Nusa IT Solutions mencatat riwayat servis per nomor unit, sparepart gudang, kontrak sewa, BBM, hingga laba-rugi per alat.',
    image: '/images/industries/rental-alat-berat.webp',
    imageAlt: 'ERP Bengkel dan Persewaan Alat Berat Nusa IT Solutions pengelolaan armada excavator dan servis unit',
    ogTitle: 'ERP Bengkel & Persewaan Alat Berat',
    ogHook: 'Kunci kebocoran sparepart, pantau riwayat servis per nomor lambung, HM/KM, dan laba per alat.',
    ogBadge: '100% Data Milik Perusahaan',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo Modul ERP Bengkel dan Persewaan Alat Berat.',
    painHeading: 'Armada terus disewa, tapi kenapa margin laba alat terasa bocor?',
    painPoints: [
      'Riwayat servis dan penggantian part masih tersebar di buku mekanik atau grup WhatsApp — pemilik tidak pernah tahu unit mana yang paling boros biaya perbaikannya.',
      'Sparepart keluar dari gudang bengkel tanpa Work Order resmi, lalu stok kritis mendadak kosong saat unit mogok di lokasi proyek.',
      'Kontrak sewa, jam kerja (HM/KM), konsumsi BBM, dan biaya bengkel dicatat terpisah sehingga profit bersih per unit baru ketahuan terlambat.',
    ],
    featuresHeading: 'Kontrol Penuh Bengkel, Gudang Sparepart & Armada Sewa',
    featuresIntro:
      'Dirancang untuk bisnis rental excavator, bulldozer, crane, forklift, genset, dan armada proyek yang menuntut akurasi biaya per unit.',
    coreFeatures: [
      {
        icon: 'tool',
        title: 'Riwayat Perbaikan per Nomor Lambung Unit',
        desc: 'Setiap Work Order perbaikan excavator, bulldozer, crane, hingga genset tersimpan rapi per nomor unit lengkap dengan mekanik dan HM.',
      },
      {
        icon: 'package',
        title: 'Sparepart Keluar Otomatis Potong Gudang',
        desc: 'Seal kit, filter, oli, hingga part undercarriage yang dipakai servis langsung memotong stok gudang barcode dan masuk ke kartu biaya unit.',
      },
      {
        icon: 'file-invoice',
        title: 'Kontrak Sewa, HM/KM, BBM & Billing Otomatis',
        desc: 'Pantau jadwal unit di proyek, realisasi hour-meter, konsumsi solar, hingga penerbitan invoice sewa berkala tanpa terlewat.',
      },
      {
        icon: 'database',
        title: 'Laba-Rugi per Alat & Server Milik Sendiri',
        desc: 'Terhubung langsung ke pembelian sparepart dan akuntansi PSAK/Coretax untuk melihat profit tiap unit — tanpa biaya langganan per user.',
      },
    ],
    workflowHeading: 'Dari Unit Masuk Bengkel hingga Laba-Rugi per Alat',
    workflowIntro: 'Tidak ada lagi part keluar tanpa jejak — setiap servis langsung terhubung ke stok dan pembukuan.',
    workflowSteps: [
      { code: '01', title: 'Unit Masuk Bengkel & Buka Work Order', detail: 'Admin atau mekanik mencatat keluhan kerusakan, angka hour-meter (HM/KM), dan teknisi penanggung jawab unit.' },
      { code: '02', title: 'Sparepart Diambil, Stok Gudang Terpotong', detail: 'Setiap komponen yang keluar otomatis mengurangi saldo gudang dan tercatat langsung sebagai beban perbaikan unit tersebut.' },
      { code: '03', title: 'Riwayat & Jadwal Servis Berkala Terjaga', detail: 'Rekam jejak perbaikan, penggantian komponen, dan pengingat preventive maintenance tiap alat bisa dicek dalam hitungan detik.' },
      { code: '04', title: 'Profit Bersih per Unit Tersaji Otomatis', detail: 'Pendapatan sewa dikurangi biaya bengkel, sparepart, dan BBM langsung membentuk laporan laba-rugi aktual tiap alat.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Riwayat Unit Bengkel',
      barCode: 'EX-07',
      entityTitle: 'Excavator — Unit EX-07',
      entitySubtitle: 'Riwayat perbaikan & sparepart',
      badgeText: 'HM 4.820',
      rows: [
        { title: 'Perbaikan sistem hidrolik', detail: 'Sparepart diganti: Seal kit boom, Oli hidrolik 20L', status: 'Selesai · HM 4.820' },
        { title: 'Servis berkala 500 HM', detail: 'Sparepart diganti: Filter oli, Filter solar, Filter udara', status: 'Selesai · HM 4.500' },
        { title: 'Perbaikan undercarriage', detail: 'Sparepart diganti: Track shoe, Baut & mur roller', status: 'Selesai · HM 4.180' },
      ],
      disclaimer: 'Ilustrasi tampilan modul bengkel. Kode unit dan data di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apa saja yang dicatat di modul bengkel alat berat Nusa IT Solutions?',
        a: 'Work order perbaikan, detail kerusakan, mekanik pelaksana, sparepart yang diganti, pembacaan hour-meter (HM/KM), biaya jasa luar, hingga jadwal preventive maintenance per nomor unit.',
      },
      {
        q: 'Apakah modul bengkel langsung terhubung ke gudang sparepart dan keuangan?',
        a: 'Ya. Saat sparepart dikeluarkan untuk perbaikan satu unit, stok gudang otomatis berkurang dan nilainya langsung tercatat sebagai beban perbaikan unit tersebut di akuntansi.',
      },
      {
        q: 'Jenis alat berat apa saja yang bisa dikelola?',
        a: 'Excavator, bulldozer, crane, wheel loader, forklift, dump truck, genset, hingga mesin industri dan armada proyek lainnya.',
      },
      {
        q: 'Apakah mendukung banyak pool bengkel, lokasi proyek, atau cabang?',
        a: 'Ya. Sistem mendukung pengelolaan multi-gudang, mutasi alat antar proyek, serta laporan biaya dan pendapatan per cabang atau per PT.',
      },
      {
        q: 'Apakah sistem bisa menyesuaikan SOP dan form bengkel yang sudah berjalan?',
        a: 'Bisa. Nusa IT Solutions membangun dan mengkustomisasi alur persetujuan, format surat jalan, hingga format berita acara sewa mengikuti proses bisnis perusahaan Anda.',
      },
    ],
    ctaHeading: 'Siap Kunci Kebocoran Bengkel & Pantau Profit Setiap Unit?',
    ctaSummary:
      'Ceritakan jumlah unit armada, alur bengkel, dan kendala gudang sparepart Anda. Tim Nusa IT Solutions siap mendemokan solusi yang pas untuk bisnis rental Anda.',
  },
  {
    slug: 'transportasi-logistik',
    group: 'industri',
    kicker: 'Industri · Transportasi & Logistik',
    title: 'ERP Transportasi, Trucking & Logistik (Fleet & Surat Jalan) - Nusa IT Solutions',
    h1: 'ERP Transportasi & Logistik: Armada, Surat Jalan & Biaya Trip Rapi',
    heroSummary:
      'Kelola penugasan armada, uang jalan sopir, konsumsi BBM, status surat jalan balik (POD), pemeliharaan truk, hingga penagihan ongkos angkut otomatis.',
    description:
      'Software ERP Transportasi & Logistik Nusa IT Solutions mengatur fleet management, rute, WMS, tracking surat jalan, uang jalan sopir, dan akuntansi.',
    image: '/images/modules/logistics-distribution.webp',
    imageAlt: 'ERP Perusahaan Transportasi Trucking dan Logistik Nusa IT Solutions',
    ogTitle: 'ERP Transportasi, Trucking & Logistik',
    ogHook: 'Pantau jadwal armada, uang jalan sopir, BBM, surat jalan balik (POD), servis truk, dan billing.',
    ogBadge: 'Kontrol Trip & POD',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Perusahaan Transportasi & Logistik.',
    painHeading: 'Kenapa margin perusahaan trucking & ekspedisi sering tergerus di jalan',
    painPoints: [
      'Surat jalan fisik (POD) sering terlambat kembali dari sopir sehingga penagihan invoice ke pelanggan ikut tertunda berminggu-minggu.',
      'Uang jalan, biaya tol/bongkar muat, dan jatah BBM antar rute sulit dicocokkan terhadap pendapatan per nomor polisi truk.',
      'Jadwal kir, STNK, servis rutin, dan penggantian ban per unit truk tidak terpantau terpusat.',
    ],
    featuresHeading: 'Fitur Khusus ERP Transportasi & Logistik',
    featuresIntro:
      'Dirancang untuk ekspedisi kargo, perusahaan trucking, freight forwarding, dan pergudangan.',
    coreFeatures: [
      {
        icon: 'truck',
        title: 'Manajemen Armada, Sopir & Rute Trip',
        desc: 'Jadwalkan penugasan truk/kontainer, catat uang jalan, dan pantau status pengiriman tiap order angkut.',
      },
      {
        icon: 'file-check',
        title: 'Tracking Surat Jalan Balik (POD) & Billing',
        desc: 'Invoice tagihan ke shipper otomatis dibuat begitu dokumen POD diterima dan diverifikasi admin.',
      },
      {
        icon: 'gas-station',
        title: 'Kontrol BBM, Ban & Servis per Truk',
        desc: 'Catat biaya solar, pergantian ban, dan bengkel per nomor polisi untuk menghitung profit bersih tiap unit.',
      },
      {
        icon: 'building-warehouse',
        title: 'Integrasi Gudang Sewa (WMS) & Keuangan',
        desc: 'Mendukung bisnis warehouse leasing sekaligus pendapatan jasa angkut dalam satu laporan keuangan.',
      },
    ],
    workflowHeading: 'Dari Order Muat hingga Surat Jalan Kembali & Terbayar',
    workflowIntro: 'Setiap trip armada terekam lengkap pendapatan dan biayanya.',
    workflowSteps: [
      { code: '01', title: 'Terima Order Muat & Pilih Armada', detail: 'Dispatch menetapkan truk, sopir, rute, dan plafon uang jalan standar rute tersebut.' },
      { code: '02', title: 'Monitoring Keberangkatan & BBM', detail: 'Pencatatan realisasi pengiriman, biaya tambahan di jalan, dan bukti foto kirim.' },
      { code: '03', title: 'Verifikasi POD & Terbit Invoice', detail: 'Admin memverifikasi surat jalan bertanda tangan penerima untuk langsung menerbitkan tagihan.' },
      { code: '04', title: 'Laba-Rugi per Armada & Per Rute', detail: 'Direksi melihat truk mana yang paling produktif dan rute mana yang marginnya tipis.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Fleet & Logistics',
      barCode: 'TRP-90',
      entityTitle: 'Trip Manifest · Surabaya - Jakarta',
      entitySubtitle: 'Kontrol Uang Jalan, POD & Biaya Unit',
      badgeText: 'POD Diterima',
      rows: [
        { title: 'Unit Wingbox L-9482-XX', detail: 'Uang jalan & BBM terverifikasi sesuai pagu rute', status: 'Dalam Anggaran' },
        { title: 'Dokumen POD Pelanggan', detail: 'Foto & fisik surat jalan diterima admin penagihan', status: 'Siap Invoice' },
        { title: 'Pengingat Kir & Servis Berkala', detail: 'Masa berlaku kir unit L-9104 habis 14 hari lagi', status: 'Perlu Perhatian' },
      ],
      disclaimer: 'Ilustrasi modul logistik. Nomor polisi dan rute di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah bisa menghitung komisi sopir berdasarkan ritase atau tonase?',
        a: 'Ya. Skema insentif sopir dan kernet dapat dihitung otomatis per trip, rute, maupun berat muatan.',
      },
      {
        q: 'Apakah mendukung transaksi sewa gudang atau cold chain?',
        a: 'Bisa. Anda dapat menggabungkan billing sewa ruang/palet gudang dengan jasa pengiriman.',
      },
      {
        q: 'Apakah pelanggan bisa mengecek status pengiriman?',
        a: 'Sistem menyediakan pembaruan status pengiriman dari muat, dalam perjalanan, hingga tiba (POD).',
      },
      {
        q: 'Bagaimana pencatatan PPN jasa ekspedisi dan PPh 23?',
        a: 'Tarif pajak jasa pengangkutan dan pemotongan PPh 23 otomatis terhitung pada invoice dan bukti potong.',
      },
      {
        q: 'Apakah mendukung banyak pool atau kantor cabang?',
        a: 'Ya, satu database terpusat mendukung operasional multi-pool dan multi-cabang.',
      },
    ],
    ctaHeading: 'Konsultasikan ERP Transportasi & Logistik Anda',
    ctaSummary:
      'Sampaikan jumlah armada dan pola pengiriman perusahaan Anda. Tim Nusa IT Solutions siap menyiapkan demo alur dispatch hingga billing POD.',
  },
  {
    slug: 'rumah-sakit-healthcare',
    group: 'industri',
    kicker: 'Industri · Rumah Sakit & Klinik',
    title: 'ERP Rumah Sakit, Jaringan Klinik & Farmasi Medis - Nusa IT Solutions',
    h1: 'Kendalikan Stok Farmasi, Billing & Jasa Medis Tanpa Selisih',
    heroSummary:
      'Jangan biarkan obat kedaluwarsa, selisih depo, dan rekap jasa dokter yang lambat menggerus margin rumah sakit Anda. Satukan farmasi, alkes, billing pasien, hingga akuntansi dalam satu sistem milik Anda sendiri.',
    description:
      'Software ERP Rumah Sakit & Healthcare Nusa IT Solutions menyatukan manajemen farmasi FEFO, procurement PBF, HR medis, billing pasien, SIMRS, dan akuntansi secara real-time.',
    image: '/images/industries/rumah-sakit-healthcare.webp',
    imageAlt: 'ERP Rumah Sakit Jaringan Klinik dan Healthcare Nusa IT Solutions',
    ogTitle: 'ERP Rumah Sakit & Healthcare',
    ogHook: 'Kendalikan stok obat FEFO, billing pasien, jasa medis dokter, dan keuangan RS secara real-time.',
    ogBadge: 'Multi-Klinik & RS',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Rumah Sakit & Healthcare.',
    painHeading: 'Setiap selisih obat dan telat klaim adalah kebocoran margin',
    painPoints: [
      'Obat di gudang pusat dan depo rawat jalan sering selisih atau keburu kedaluwarsa karena pencatatan antar unit masih terpisah.',
      'Tagihan PBF menumpuk tanpa kontrol batas harga beli, diskon faktur, dan jadwal jatuh tempo pembayaran yang jelas.',
      'Tim keuangan lembur berhari-hari setiap tutup bulan hanya untuk mencocokkan jasa medis dokter, shift perawat, dan piutang BPJS/asuransi.',
    ],
    featuresHeading: 'Dirancang untuk Operasional Medis yang Cepat & Akurat',
    featuresIntro:
      'Dari rumah sakit swasta hingga jaringan klinik dan apotek — setiap unit bergerak sinkron dalam satu data terpusat.',
    coreFeatures: [
      {
        icon: 'pill',
        title: 'Kontrol Stok FEFO & Batch Real-Time',
        desc: 'Pantau pergerakan obat dari gudang pusat ke tiap depo dan cabang. Sistem otomatis memprioritaskan batch yang lebih cepat kedaluwarsa.',
      },
      {
        icon: 'receipt',
        title: 'Billing Pasien, BPJS & Asuransi Menyatu',
        desc: 'Resep obat, tindakan medis, dan cek lab langsung menjadi tagihan kasir tanpa input ulang — piutang rekanan pun terkawal rapi.',
      },
      {
        icon: 'users',
        title: 'Hitung Otomatis Jasa Medis & Shift',
        desc: 'Jadwal jaga perawat dan pembagian fee tindakan dokter langsung terhitung sesuai skema klinik Anda, siap masuk payroll.',
      },
      {
        icon: 'building-bank',
        title: 'Procurement PBF & Laba-Rugi per Unit',
        desc: 'Bandingkan harga PBF, kunci approval PO, dan lihat laporan keuangan per poli atau cabang kapan saja tanpa menunggu tutup bulan.',
      },
    ],
    workflowHeading: 'Alur Kerja Rapi dari Gudang Farmasi hingga Laporan Direksi',
    workflowIntro: 'Tidak ada lagi data terputus antara apoteker, kasir, perawat, dan tim keuangan.',
    workflowSteps: [
      { code: '01', title: 'PO Cerdas ke PBF', detail: 'Stok menipis otomatis memicu draf PO lengkap dengan pencatatan nomor batch dan tanggal kedaluwarsa saat diterima.' },
      { code: '02', title: 'Distribusi Depo Anti-Selisih', detail: 'Mutasi obat ke rawat jalan, rawat inap, atau klinik cabang tercatat rapi mengikuti aturan keluar FEFO.' },
      { code: '03', title: 'Resep & Tindakan Jadi Tagihan', detail: 'Saat obat diserahkan atau tindakan selesai, stok depo langsung berkurang dan billing pasien terbentuk seketika.' },
      { code: '04', title: 'Jasa Medis & Laba-Rugi Live', detail: 'Fee dokter, gaji shift, hingga profitabilitas per cabang tersaji otomatis untuk keputusan manajemen yang cepat.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Healthcare ERP',
      barCode: 'RS-MED',
      entityTitle: 'Ringkasan Operasional Farmasi & Poli',
      entitySubtitle: 'Kontrol FEFO · Billing · Jasa Medis',
      badgeText: 'Live Terkendali',
      rows: [
        { title: 'Gudang Farmasi → Depo Rawat Jalan', detail: 'Mutasi 45 item obat & alkes tervalidasi batch', status: 'Selesai' },
        { title: 'Peringatan Stok Minimum & ED', detail: '8 item obat kritis masuk daftar pengadaan PO', status: 'Siap PO' },
        { title: 'Rekap Jasa Medis & Billing Asuransi', detail: 'Klaim piutang rekanan & fee tindakan tercatat', status: 'Terverifikasi' },
      ],
      disclaimer: 'Ilustrasi modul healthcare. Data item dan depo di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah bisa dipakai untuk jaringan klinik atau apotek dengan banyak cabang?',
        a: 'Sangat bisa. Anda dapat memantau stok, penjualan kasir, dan laporan keuangan seluruh cabang dari pusat secara real-time.',
      },
      {
        q: 'Apakah mendukung rekam medis atau bridging sistem existing?',
        a: 'Ya. Nusa IT Solutions mendukung modul rekam medis maupun integrasi API ke perangkat dan sistem yang sudah berjalan di rumah sakit Anda.',
      },
      {
        q: 'Bagaimana perhitungan jasa medis dokter dan perawat?',
        a: 'Skema persentase atau nominal tetap per jenis tindakan dapat diatur fleksibel sehingga rekap jasa medis terhitung otomatis tanpa hitung manual.',
      },
      {
        q: 'Apakah obat racikan dan resep satuan kecil didukung?',
        a: 'Ya. Sistem mendukung konversi satuan box, strip, hingga tablet serta pencatatan komposisi obat racikan.',
      },
      {
        q: 'Di mana data pasien dan keuangan kami disimpan?',
        a: '100% tersimpan di server lokal rumah sakit atau private cloud milik perusahaan Anda untuk menjaga kerahasiaan data medis.',
      },
    ],
    ctaHeading: 'Siap Rapikan Operasional RS & Klinik Anda?',
    ctaSummary:
      'Ceritakan jumlah cabang, depo farmasi, dan kendala yang paling sering terjadi. Tim Nusa IT Solutions siap mendemokan alur yang pas untuk tim Anda.',
  },
  {
    slug: 'perkebunan-agribisnis',
    group: 'industri',
    kicker: 'Industri · Perkebunan & Agribisnis',
    title: 'ERP Perkebunan, Jembatan Timbang & Pabrik Pengolahan - Nusa IT Solutions',
    h1: 'ERP Perkebunan & Agribisnis: Panen, Timbangan & HPP Terkontrol',
    heroSummary:
      'Catat hasil panen per blok/afdeling, integrasi jembatan timbang pabrik pengolahan, kontrol stok pupuk/pestisida, upah BHL/borongan, hingga laporan keuangan kebun.',
    description:
      'Software ERP Perkebunan & Agribisnis Nusa IT Solutions mencakup plantation management, weighbridge timbangan, pengolahan, stok pupuk, dan keuangan.',
    image: '/images/industries/perkebunan-agribisnis.webp',
    imageAlt: 'ERP Perkebunan Kelapa Sawit dan Agribisnis Nusa IT Solutions jembatan timbang',
    ogTitle: 'ERP Perkebunan & Agribisnis',
    ogHook: 'Kontrol hasil panen per blok, jembatan timbang (weighbridge), stok pupuk, upah panen & pengolahan.',
    ogBadge: 'Blok Kebun & Timbangan',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Perkebunan & Agribisnis.',
    painHeading: 'Kenapa biaya pemeliharaan kebun dan rendemen sulit dipantau akurat',
    painPoints: [
      'Data tonase panen per blok kebun, surat pengantar buah (SPB), dan hasil jembatan timbang pabrik sering berbeda tanpa jejak jelas.',
      'Pemakaian pupuk, herbisida, dan BBM traktor di lapangan sulit dikontrol terhadap rencana anggaran per blok/tahun tanam.',
      'Perhitungan premi panen, upah borongan perawatan, dan biaya pengolahan hasil panen masih direkap manual.',
    ],
    featuresHeading: 'Fitur Khusus ERP Perkebunan & Agribisnis',
    featuresIntro:
      'Dirancang untuk perkebunan kelapa sawit, tebu, kopi, kakao, pabrik pengolahan hasil panen, dan peternakan skala besar.',
    coreFeatures: [
      {
        icon: 'plant',
        title: 'Manajemen Blok, Afdeling & Hasil Panen',
        desc: 'Pantau produktivitas ton/hektare per blok dan tahun tanam serta surat pengantar angkutan panen.',
      },
      {
        icon: 'scale',
        title: 'Integrasi Jembatan Timbang (Weighbridge)',
        desc: 'Tarik bobot bruto-tara-netto dari indikator timbangan truk langsung ke sistem untuk mencegah selisih muatan.',
      },
      {
        icon: 'packages',
        title: 'Kontrol Stok Pupuk, Kimia & Suku Cadang',
        desc: 'Pengeluaran pupuk dan alat kebun dari gudang afdeling langsung tercatat sebagai biaya pemeliharaan blok.',
      },
      {
        icon: 'users',
        title: 'Upah Panen, BHL & Pengolahan Pabrik',
        desc: 'Hitung premi panen/brondolan, upah borongan, proses pengolahan pabrik (CPO/kernel), hingga laporan keuangan.',
      },
    ],
    workflowHeading: 'Dari Catatan Panen Blok Kebun hingga Timbangan & Keuangan',
    workflowIntro: 'Menghubungkan aktivitas di kebun, timbangan pabrik, gudang material, dan kantor pusat.',
    workflowSteps: [
      { code: '01', title: 'Pencatatan Panen & SPB di Kebun', detail: 'Mandor mencatat jumlah janjang/hasil panen per blok beserta pemanennya.' },
      { code: '02', title: 'Penimbangan Masuk di Weighbridge', detail: 'Truk masuk jembatan timbang dan bobot netto otomatis tercatat ke tiket timbangan.' },
      { code: '03', title: 'Pemakaian Pupuk & Pengolahan', detail: 'Stok pupuk terpotong sesuai realisasi blok dan hasil pengolahan pabrik dihitung HPP-nya.' },
      { code: '04', title: 'Payroll Kebun & Laporan Biaya per Blok', detail: 'Upah pemanen dan biaya pemeliharaan per hektare langsung tersaji untuk direksi.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Plantation & Weighbridge',
      barCode: 'AGR-WB',
      entityTitle: 'Afdeling II — Blok B-14',
      entitySubtitle: 'Tiket Timbangan & Realisasi Pemupukan',
      badgeText: 'Tersinkron',
      rows: [
        { title: 'Tiket Timbangan WB-4410', detail: 'Netto 8.420 kg · Asal Blok B-14 terverifikasi SPB', status: 'Tercatat' },
        { title: 'Pengeluaran Pupuk NPK Gudang Kebun', detail: 'Realisasi dosis sesuai Rencana Kerja Anggaran', status: 'Sesuai Pagu' },
        { title: 'Rekap Premi & Upah Pemanen', detail: 'Otomatis terhubung ke perhitungan payroll afdeling', status: 'Siap Bayar' },
      ],
      disclaimer: 'Ilustrasi modul perkebunan. Kode tiket dan bobot di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah sistem bisa bekerja di area kebun yang sinyal internetnya terbatas?',
        a: 'Bisa. Pencatatan di timbangan atau pos kebun dapat menggunakan server lokal lalu tersinkronisasi saat koneksi tersedia.',
      },
      {
        q: 'Apakah bisa terhubung langsung ke kabel serial indikator jembatan timbang?',
        a: 'Ya. Sistem mendukung pembacaan otomatis angka indikator timbangan agar operator tidak mengetik manual.',
      },
      {
        q: 'Apakah bisa mencatat pembibitan dan tanaman belum menghasilkan (TBM)?',
        a: 'Bisa. Biaya pembibitan dan perawatan TBM dikapitalisasi terpisah dari biaya produksi tanaman menghasilkan (TM).',
      },
      {
        q: 'Apakah mendukung pembelian TBS atau hasil panen dari petani plasma/pihak ketiga?',
        a: 'Ya. Tersedia perhitungan potongan sortasi, harga harian, hingga pembayaran langsung ke pemasok.',
      },
      {
        q: 'Apakah sistem mendukung multi-PT dalam satu grup perkebunan?',
        a: 'Ya, laporan per kebun, per PT, dan konsolidasi grup tersedia lengkap.',
      },
    ],
    ctaHeading: 'Konsultasikan ERP Perkebunan & Agribisnis Anda',
    ctaSummary:
      'Sampaikan luas lahan, jumlah afdeling/pabrik, dan alur timbangan Anda. Tim arsitek Nusa IT Solutions siap membantu merancang sistemnya.',
  },
  {
    slug: 'property-real-estate',
    group: 'industri',
    kicker: 'Industri · Property & Real Estate',
    title: 'ERP Property, Developer Perumahan & Manajemen Gedung - Nusa IT Solutions',
    h1: 'ERP Property & Real Estate: Unit, Budget Bangun & Billing IPL Rapi',
    heroSummary:
      'Kelola ketersediaan kavling/unit, pemesanan & cicilan KPR/in-house, kontrol RAB pembangunan proyek, hingga tagihan sewa & IPL tenant secara otomatis.',
    description:
      'Software ERP Property & Real Estate Nusa IT Solutions mengintegrasikan penjualan unit, project cost control, tenant management, billing IPL & sewa, dan akuntansi.',
    image: '/images/industries/property-real-estate.webp',
    imageAlt: 'ERP Property Developer Perumahan dan Manajemen Gedung Nusa IT Solutions',
    ogTitle: 'ERP Property & Real Estate',
    ogHook: 'Kelola stok kavling/unit, angsuran DP/KPR, RAB pembangunan, tenant sewa & billing IPL otomatis.',
    ogBadge: 'Developer & Building',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Property & Real Estate.',
    painHeading: 'Kenapa administrasi developer & pengelola gedung sering kewalahan',
    painPoints: [
      'Status kavling (available, booking, akad, serah terima) dan jadwal cicilan DP in-house pembeli masih dilacak manual di spreadsheet.',
      'Biaya pembangunan rumah/ruko sulit dibandingkan dengan anggaran RAB per tipe unit atau per klaster.',
      'Penagihan sewa ruang, listrik/air (utility meter), dan IPL bulanan ratusan tenant rawan tertukar atau terlewat.',
    ],
    featuresHeading: 'Fitur Khusus ERP Property & Real Estate',
    featuresIntro:
      'Dirancang untuk developer perumahan, pengelola apartemen, kawasan industri, dan gedung perkantoran/komersial.',
    coreFeatures: [
      {
        icon: 'home-check',
        title: 'Siteplan Stok Unit, Booking & Jadwal Angsuran',
        desc: 'Pantau status setiap kavling/unit, surat pemesanan (SPR), jadwal cicilan DP/in-house, dan pencairan KPR bank.',
      },
      {
        icon: 'clipboard-check',
        title: 'Kontrol RAB Pembangunan Klaster & Unit',
        desc: 'Kendalikan pengadaan material, progres kontraktor/mandor, dan realisasi biaya konstruksi per klaster.',
      },
      {
        icon: 'file-invoice',
        title: 'Manajemen Tenant, Kontrak Sewa & Billing IPL',
        desc: 'Terbitkan tagihan sewa berkala, iuran pengelolaan lingkungan (IPL), serta pemakaian air/listrik tenant secara otomatis.',
      },
      {
        icon: 'calculator',
        title: 'Akuntansi Properti, PPN & PPh Final',
        desc: 'Pencatatan uang muka penjualan, pengakuan pendapatan serah terima, dan pajak final properti sesuai PSAK.',
      },
    ],
    workflowHeading: 'Dari Booking Unit Pembeli hingga Serah Terima & Pengelolaan',
    workflowIntro: 'Seluruh alur marketing, teknik proyek, dan estate management terhubung ke keuangan.',
    workflowSteps: [
      { code: '01', title: 'Booking Unit & Rencana Angsuran', detail: 'Marketing memilih unit tersedia dan sistem langsung membuat jadwal pembayaran pembeli.' },
      { code: '02', title: 'Kontrol Biaya Bangun per Unit/Klaster', detail: 'Tim teknik memantau pembelian material dan termin tukang terhadap pagu RAB.' },
      { code: '03', title: 'Serah Terima & Pengelolaan Estate', detail: 'Unit beralih ke modul tenant/warga untuk penagihan IPL dan keluhan maintenance.' },
      { code: '04', title: 'Laporan Keuangan & Arus Kas Proyek', detail: 'Direksi memantau realisasi kas masuk penjualan/sewa dan beban proyek per kawasan.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Property & Estate',
      barCode: 'PROP-ID',
      entityTitle: 'Klaster Harmoni & Menara Bisnis',
      entitySubtitle: 'Monitoring Unit, RAB & Billing IPL',
      badgeText: 'Terpadu',
      rows: [
        { title: 'Unit Blok C-12 · Akad & Cicilan DP', detail: 'Angsuran ke-4 terverifikasi · Siap progres bangun', status: 'Lancar' },
        { title: 'Realisasi RAB Klaster Harmoni', detail: 'Biaya material & subkon sesuai pagu anggaran tipe 72', status: 'On Budget' },
        { title: 'Generate Tagihan IPL & Utility Bulanan', detail: '180 invoice tenant otomatis terbit awal bulan', status: 'Terkirim' },
      ],
      disclaimer: 'Ilustrasi modul properti. Blok dan jumlah tenant di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah mendukung penjualan cash keras, cash bertahap, maupun KPR bank?',
        a: 'Ya. Sistem mendukung ketiga skema bayar tersebut lengkap dengan denda keterlambatan dan riwayat pembayaran.',
      },
      {
        q: 'Bagaimana pencatatan tagihan listrik/air tenant di gedung atau apartemen?',
        a: 'Admin cukup menginput angka meteran akhir atau impor file bacaan meter, lalu sistem otomatis menghitung tagihan di invoice IPL.',
      },
      {
        q: 'Apakah mendukung komisi sales marketing dan agen properti eksternal?',
        a: 'Bisa. Perhitungan komisi agen dapat dikaitkan dengan persentase pembayaran DP yang sudah masuk.',
      },
      {
        q: 'Apakah pengakuan pendapatan properti bisa mengikuti serah terima (BAST)?',
        a: 'Ya. Pembayaran sebelum serah terima dicatat sebagai uang muka dan diakui sebagai pendapatan saat BAST.',
      },
      {
        q: 'Apakah database terpasang di server perusahaan kami?',
        a: 'Ya, 100% data pembeli, kontrak, dan keuangan berada di server atau cloud privat Anda.',
      },
    ],
    ctaHeading: 'Konsultasikan ERP Property & Real Estate Anda',
    ctaSummary:
      'Sampaikan proyek properti atau gedung yang sedang Anda kelola. Tim Nusa IT Solutions siap membantu memetakan sistem yang paling sesuai.',
  },
  {
    slug: 'hospitality-pariwisata',
    group: 'industri',
    kicker: 'Industri · Hospitality & F&B',
    title: 'ERP Hotel, Jaringan Restoran Multi-Outlet & Pariwisata - Nusa IT Solutions',
    h1: 'ERP Hospitality & Resto: POS Outlet, Resep Bahan & Finance Menyatu',
    heroSummary:
      'Hubungkan kasir POS resto/hotel, reservasi kamar, kontrol resep (food cost) dapur pusat, stok bahan baku antar outlet, shift karyawan, hingga laporan laba rugi harian.',
    description:
      'Software ERP Hospitality & Pariwisata Nusa IT Solutions menyatukan reservasi hotel, POS kasir resto, food cost bahan baku, HR shift, dan akuntansi multi-outlet.',
    image: '/images/industries/hospitality-pariwisata.webp',
    imageAlt: 'ERP Hospitality Hotel Jaringan Restoran dan Pariwisata Nusa IT Solutions',
    ogTitle: 'ERP Hotel & Jaringan Restoran',
    ogHook: 'Satukan reservasi kamar, POS resto, kontrol food cost & resep dapur, shift karyawan, dan keuangan.',
    ogBadge: 'Multi-Outlet Control',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Hospitality & Pariwisata.',
    painHeading: 'Kenapa omzet outlet ramai tapi food cost dapur terus membengkak',
    painPoints: [
      'Pemakaian bahan baku dapur dan bar tidak terpotong otomatis dari resep menu saat terjual di POS, sehingga kebocoran stok sulit dideteksi.',
      'Setoran kasir tunai, QRIS, EDC, dan aplikasi pesan-antar antar outlet sering berbeda dan lambat direkonsiliasi bagian finance.',
      'Pengaturan jadwal shift kerja staf layanan, lembur, dan pembagian service charge memakan banyak waktu HR.',
    ],
    featuresHeading: 'Fitur Khusus ERP Hospitality & Jaringan Resto',
    featuresIntro:
      'Dirancang untuk hotel & resort, jaringan restoran multi-outlet, katering, dan perusahaan perjalanan wisata.',
    coreFeatures: [
      {
        icon: 'tools-kitchen-2',
        title: 'POS Kasir & Potong Stok Resep Otomatis',
        desc: 'Setiap menu yang terjual di kasir langsung mengurangi saldo bahan baku dapur sesuai takaran resep standar.',
      },
      {
        icon: 'bed',
        title: 'Reservasi Kamar, Paket & Layanan Tamu',
        desc: 'Kelola kalender okupansi kamar hotel/villa, paket wisata, deposit tamu, hingga folio tagihan check-out.',
      },
      {
        icon: 'building-warehouse',
        title: 'Central Kitchen & Distribusi ke Outlet',
        desc: 'Atur permintaan bahan dari tiap cabang ke dapur pusat (commissary) dengan penghitungan HPP transfer.',
      },
      {
        icon: 'chart-pie',
        title: 'Rekonsiliasi Settlement & Laba per Outlet',
        desc: 'Cocokkan mutasi QRIS/EDC/platform delivery dan pantau rasio food cost serta profitabilitas tiap cabang.',
      },
    ],
    workflowHeading: 'Dari Transaksi Kasir & Resepsionis ke Kontrol Dapur & Finance',
    workflowIntro: 'Membuat manajemen punya kontrol penuh atas biaya bahan baku dan kas seluruh outlet.',
    workflowSteps: [
      { code: '01', title: 'Belanja Bahan & Produksi Central Kitchen', detail: 'Bahan segar dan bumbu diolah di dapur pusat lalu didistribusikan ke gudang tiap outlet.' },
      { code: '02', title: 'Penjualan POS & Check-In Tamu', detail: 'Transaksi resto dan hotel tercatat langsung beserta metode bayar tunai, EDC, atau QRIS.' },
      { code: '03', title: 'Stok Dapur Terpotong & Audit Selisih', detail: 'Pemakaian teoretis resep dibandingkan dengan stock opname dapur untuk menekan waste.' },
      { code: '04', title: 'Jurnal Harian & Laba-Rugi per Cabang', detail: 'Omzet, PB1/pajak daerah, service charge, dan biaya bahan masuk ke laporan keuangan.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Hospitality & F&B',
      barCode: 'HSP-POS',
      entityTitle: 'Monitoring 6 Outlet Resto & Hotel',
      entitySubtitle: 'POS Live · Kontrol Food Cost · Shift Staf',
      badgeText: 'Food Cost 31%',
      rows: [
        { title: 'Rekonsiliasi Settlement POS Harian', detail: 'Tunai, QRIS & EDC seluruh outlet cocok dengan bank', status: 'Balanced' },
        { title: 'Audit Pemakaian Bahan Dapur (BOM)', detail: 'Variance daging & kopi antar cabang di bawah batas', status: 'Terkontrol' },
        { title: 'Permintaan Kirim dari Central Kitchen', detail: 'Order bahan setengah jadi untuk besok pagi disiapkan', status: 'Terjadwal' },
      ],
      disclaimer: 'Ilustrasi modul hospitality & resto. Persentase food cost adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah kasir POS tetap bisa transaksi jika internet di outlet putus sementara?',
        a: 'Ya. Sistem mendukung mode offline lokal sementara pada POS yang otomatis tersinkronisasi saat internet kembali normal.',
      },
      {
        q: 'Apakah bisa memantau rasio food cost per menu dan per cabang?',
        a: 'Bisa. Anda dapat melihat harga modal resep setiap menu dibanding harga jualnya termasuk setelah promo.',
      },
      {
        q: 'Apakah mendukung pajak restoran (PB1) dan service charge?',
        a: 'Ya. Perhitungan PB1, PPN, maupun service charge otomatis terpisah di struk dan akun akuntansi.',
      },
      {
        q: 'Bisakah mengatur jadwal shift staf hotel/resto sekaligus menghitung lembur?',
        a: 'Bisa. Modul HR terhubung langsung untuk pengaturan jadwal shift dan perhitungan payroll.',
      },
      {
        q: 'Apakah ada biaya langganan per outlet atau per kasir?',
        a: 'Tidak ada biaya lisensi bulanan per user/kasir karena sistem terpasang di server perusahaan Anda.',
      },
    ],
    ctaHeading: 'Konsultasikan ERP Hotel & Restoran Anda',
    ctaSummary:
      'Sampaikan jumlah outlet, konsep dapur pusat, atau kamar hotel Anda. Tim Nusa IT Solutions siap menyiapkan demo khusus.',
  },
  {
    slug: 'restoran-kuliner',
    group: 'industri',
    kicker: 'Industri · Restoran & F&B',
    title: 'ERP Restoran, Kafe & Jaringan F&B Multi-Outlet - Nusa IT Solutions',
    h1: 'Kendalikan Food Cost, Dapur Pusat & Profit Setiap Outlet Restoran',
    heroSummary:
      'Jangan biarkan outlet ramai tapi profit tergerus selisih bahan baku, waste dapur, dan rekonsiliasi kasir yang lambat. Satukan POS, resep BOM, central kitchen, hingga laporan laba-rugi per cabang secara real-time.',
    description:
      'Software ERP Restoran & Jaringan F&B Nusa IT Solutions menyatukan POS kasir, Kitchen Display (KDS), kontrol resep & food cost, central kitchen, stok FEFO, hingga akuntansi multi-outlet.',
    image: '/images/industries/hospitality-pariwisata.webp',
    imageAlt: 'ERP Restoran, Kafe, Central Kitchen dan Jaringan F&B Nusa IT Solutions',
    ogTitle: 'ERP Restoran & Jaringan F&B',
    ogHook: 'Jaga rasio food cost, potong stok resep otomatis dari POS, dan pantau laba-rugi tiap outlet.',
    ogBadge: 'Multi-Outlet F&B',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Restoran & Jaringan F&B.',
    painHeading: 'Outlet selalu ramai, tapi kenapa margin restoran terasa tipis?',
    painPoints: [
      'Pemakaian bahan baku di dapur dan bar tidak terpotong otomatis sesuai resep (BOM) saat kasir mencetak struk, sehingga selisih stok baru ketahuan di akhir bulan.',
      'Setoran tunai, QRIS, EDC, dan order aplikasi pesan-antar di banyak cabang sering selisih dan menguras waktu tim finance untuk rekonsiliasi.',
      'Permintaan bahan dari outlet ke central kitchen masih lewat chat manual — rawan salah kirim, overstock, atau bahan segar keburu rusak.',
    ],
    featuresHeading: 'Dirancang Khusus untuk Ritme Cepat Dapur & Kasir F&B',
    featuresIntro:
      'Dari restoran keluarga, kafe multi-cabang, hingga central kitchen dan cloud kitchen — semua terpantau dalam satu sistem.',
    coreFeatures: [
      {
        icon: 'tools-kitchen-2',
        title: 'POS Kasir, KDS & Potong Stok Resep Otomatis',
        desc: 'Setiap porsi yang terjual di kasir langsung diteruskan ke layar dapur (KDS) dan memotong saldo bahan baku sesuai gramasi resep standar.',
      },
      {
        icon: 'building-warehouse',
        title: 'Central Kitchen & Distribusi Antar Outlet',
        desc: 'Kelola PO supplier, produksi bahan setengah jadi di dapur pusat, hingga pengiriman ke tiap cabang dengan HPP transfer yang akurat.',
      },
      {
        icon: 'chart-pie',
        title: 'Kontrol Food Cost, Waste & Variance Dapur',
        desc: 'Bandingkan pemakaian bahan teoretis dari resep terhadap hasil stock opname fisik untuk mendeteksi kebocoran dan waste lebih cepat.',
      },
      {
        icon: 'calculator',
        title: 'Rekonsiliasi Settlement & Laba-Rugi per Cabang',
        desc: 'Cocokkan mutasi tunai, QRIS, EDC, pajak PB1, dan service charge otomatis — pantau performa tiap outlet kapan saja tanpa menunggu tutup buku.',
      },
    ],
    workflowHeading: 'Alur Kerja Terpadu dari Belanja Bahan hingga Laporan Owner',
    workflowIntro: 'Membuat tim dapur, kasir, gudang pusat, dan keuangan bergerak rapi tanpa input ganda.',
    workflowSteps: [
      { code: '01', title: 'Belanja Bahan & Produksi Central Kitchen', detail: 'Bahan baku masuk gudang pusat dengan kontrol harga supplier, batch, dan tanggal kedaluwarsa (FEFO).' },
      { code: '02', title: 'Distribusi Rapi ke Tiap Outlet', detail: 'Cabang mengajukan permintaan stok lewat sistem dan menerima pengiriman sesuai kuota yang disetujui.' },
      { code: '03', title: 'Transaksi POS & Potong Gramasi Resep', detail: 'Order dine-in, takeaway, maupun delivery langsung memotong stok bahan outlet secara real-time.' },
      { code: '04', title: 'Audit Food Cost & Laba per Cabang', detail: 'Selisih bahan, biaya promo, PB1, hingga profit bersih tiap outlet tersaji otomatis di dashboard.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Restaurant & F&B ERP',
      barCode: 'FNB-POS',
      entityTitle: 'Ringkasan Outlet & Central Kitchen',
      entitySubtitle: 'POS Live · Food Cost · Audit Stok',
      badgeText: 'Food Cost 29.4%',
      rows: [
        { title: 'Rekonsiliasi Settlement 8 Outlet', detail: 'Tunai, QRIS, EDC & Delivery cocok dengan mutasi bank', status: 'Balanced' },
        { title: 'Audit Pemakaian Dapur (BOM)', detail: 'Variance protein & kopi antar cabang dalam batas aman', status: 'Terkendali' },
        { title: 'Kirim Bahan dari Central Kitchen', detail: '14 item saus & adonan siap kirim ke cabang pagi ini', status: 'Siap Kirim' },
      ],
      disclaimer: 'Ilustrasi modul restoran & F&B. Angka food cost dan outlet di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah kasir POS tetap bisa berjalan jika internet di outlet putus sementara?',
        a: 'Ya. POS mendukung mode offline lokal sementara dan otomatis melakukan sinkronisasi begitu koneksi internet kembali stabil.',
      },
      {
        q: 'Apakah bisa menghitung food cost per menu dan memantau selisih resep?',
        a: 'Bisa. Anda dapat memantau HPP resep tiap menu, dampak promo/diskon terhadap margin, serta selisih pemakaian teoretis vs fisik.',
      },
      {
        q: 'Apakah mendukung pajak restoran (PB1), service charge, dan split bill?',
        a: 'Ya. PB1, PPN, service charge, split bill, hingga pemisahan metode bayar otomatis tercatat di struk dan jurnal akuntansi.',
      },
      {
        q: 'Apakah ada biaya langganan bulanan per outlet atau per kasir?',
        a: 'Tidak ada. Sistem terpasang di server perusahaan Anda sendiri tanpa biaya lisensi per user maupun per cabang.',
      },
    ],
    ctaHeading: 'Siap Jaga Margin & Kendalikan Semua Outlet Restoran Anda?',
    ctaSummary:
      'Ceritakan jumlah outlet, konsep menu, dan alur dapur pusat Anda. Tim Nusa IT Solutions siap mendemokan sistem yang paling pas untuk bisnis F&B Anda.',
  },
  {
    slug: 'pertambangan-energi',
    group: 'industri',
    kicker: 'Industri · Pertambangan & Energi',
    title: 'ERP Pertambangan, Kontraktor Tambang & Energi - Nusa IT Solutions',
    h1: 'ERP Pertambangan & Energi: Armada, Sparepart Site & Produksi Rapi',
    heroSummary:
      'Kelola perawatan armada tambang (DT, excavator, dozer), pengadaan & gudang sparepart di site, konsumsi solar/BBM, produksi hauling/barging, hingga keuangan.',
    description:
      'Software ERP Pertambangan & Energi Nusa IT Solutions mencakup asset management, heavy equipment maintenance, sparepart site, BBM, project, dan pelaporan produksi.',
    image: '/images/industries/pertambangan-energi.webp',
    imageAlt: 'ERP Pertambangan Kontraktor Tambang dan Energi Nusa IT Solutions',
    ogTitle: 'ERP Pertambangan & Energi',
    ogHook: 'Maintenance alat berat site, kontrol sparepart & solar/BBM, ritase hauling, dan pelaporan produksi.',
    ogBadge: 'Kontrol Site & Fleet',
    waMessage: 'Halo Lead Architect Nusa IT Solutions, kami ingin konsultasi & demo ERP Pertambangan & Energi.',
    painHeading: 'Kenapa biaya operasional di site tambang sering membengkak sulit dilacak',
    painPoints: [
      'Konsumsi solar/BBM dan pengeluaran sparepart ban/filter di site terpencil rawan selisih tanpa kontrol Work Order dan pencatatan HM.',
      'Ketersediaan unit alat berat (Physical Availability) turun karena jadwal servis 250/500/1000 HM terlambat ditangani.',
      'Data produksi OB removal, hauling batubara/mineral, dan biaya kontraktor site lambat digabungkan ke laporan keuangan kantor pusat.',
    ],
    featuresHeading: 'Fitur Khusus ERP Pertambangan & Energi',
    featuresIntro:
      'Dirancang untuk perusahaan tambang mineral/batubara, kontraktor tambang, pengolahan mineral, dan pembangkit energi.',
    coreFeatures: [
      {
        icon: 'bulldozer',
        title: 'Maintenance Armada Tambang & Tracking HM',
        desc: 'Jadwalkan servis berkala dan catat setiap downtime serta riwayat penggantian komponen per unit alat berat.',
      },
      {
        icon: 'gas-station',
        title: 'Kontrol Solar/BBM & Gudang Sparepart Site',
        desc: 'Catat pengisian BBM per unit (fuel ratio per HM) serta mutasi sparepart antar gudang pusat dan gudang site.',
      },
      {
        icon: 'truck',
        title: 'Catatan Produksi, Ritase Hauling & Barging',
        desc: 'Rekam tonase harian, ritase dump truck, stockpile, hingga berita acara penagihan progres pekerjaan.',
      },
      {
        icon: 'building-bank',
        title: 'Cost Control per Site & Akuntansi Korporat',
        desc: 'Konsolidasikan biaya operasional tiap pit/site langsung ke laporan laba-rugi kantor pusat.',
      },
    ],
    workflowHeading: 'Dari Aktivitas Harian di Site hingga Laporan Keuangan Pusat',
    workflowIntro: 'Menjembatani pengawasan lapangan di site tambang dengan kontrol finansial kantor pusat.',
    workflowSteps: [
      { code: '01', title: 'Catat HM, BBM & Ritase Harian', detail: 'Admin site menginput jam operasi unit, pengisian solar, dan tonase produksi shift.' },
      { code: '02', title: 'Work Order & Sparepart Bengkel Site', detail: 'Kerusakan alat langsung memicu WO perbaikan dan pemotongan stok sparepart site.' },
      { code: '03', title: 'Pengadaan & Pengiriman dari Pusat', detail: 'Gudang site mengirim PR suku cadang kritis ke tim purchasing pusat untuk dikirim segera.' },
      { code: '04', title: 'Evaluasi Biaya per Ton & Laba Site', detail: 'Direksi memantau rasio biaya BBM, sparepart, dan hasil produksi tiap site.' },
    ],
    mockup: {
      barTitle: 'NUSA IT · Mining & Energy Ops',
      barCode: 'MNG-SITE',
      entityTitle: 'Site Kalimantan · Pit Utara',
      entitySubtitle: 'Fleet Availability · BBM Ratio · Produksi',
      badgeText: 'PA 92.4%',
      rows: [
        { title: 'Monitoring Fuel Ratio Armada', detail: 'Pengisian solar per nomor unit & HM tercatat rapi', status: 'Dalam Batas' },
        { title: 'Gudang Sparepart Site & Work Order', detail: 'Filter, hose & ban keluar terhubung ke biaya unit', status: 'Tervalidasi' },
        { title: 'Rekap Hauling & Stockpile Harian', detail: 'Laporan tonase shift tersinkron ke keuangan pusat', status: 'Tersinkron' },
      ],
      disclaimer: 'Ilustrasi modul pertambangan. Angka PA dan site di atas adalah contoh.',
    },
    connectedModules: CORE_CONNECTED_MODULES,
    faqs: [
      {
        q: 'Apakah sistem bisa berjalan di site tambang dengan jaringan internet kurang stabil?',
        a: 'Bisa. Sistem mendukung deployment server lokal di site dengan sinkronisasi berkala ke server kantor pusat.',
      },
      {
        q: 'Apakah bisa menghitung rasio konsumsi BBM per jam kerja (liter/HM) tiap alat?',
        a: 'Ya. Setiap pengisian BBM dicatat bersama angka hour-meter terakhir sehingga anomali pemakaian langsung terlihat.',
      },
      {
        q: 'Apakah mendukung pengelolaan banyak vendor kontraktor/subkontraktor di satu site?',
        a: 'Bisa. Progres ritase atau BCM tiap subkon dan penagihannya tercatat terpisah dalam proyek yang sama.',
      },
      {
        q: 'Apakah bisa terintegrasi dengan sistem timbangan stockpile?',
        a: 'Ya, bobot angkutan dari jembatan timbang dapat ditarik langsung untuk pencatatan tonase produksi.',
      },
      {
        q: 'Apakah seluruh data produksi dan keuangan aman di server internal perusahaan?',
        a: '100% aman. Server dan database sepenuhnya dimiliki serta dikendalikan oleh perusahaan Anda.',
      },
    ],
    ctaHeading: 'Konsultasikan ERP Pertambangan & Energi Anda',
    ctaSummary:
      'Sampaikan jumlah armada, lokasi site, dan alur pelaporan produksi Anda. Lead Architect Nusa IT Solutions siap memetakan arsitekturnya.',
  },
];

export const LP_BY_SLUG = new Map<string, LpProductEntry>(
  LP_CATALOG.map((entry) => [entry.slug, entry])
);
