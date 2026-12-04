export interface ERPModule {
  id: string;
  slug: string;
  title: string;
  code: string;
  category: 'Supply Chain' | 'Sales' | 'Finance' | 'Produksi' | 'HR' | 'Executive';
  tagline: string;
  description: string;
  highlightStats: string;
  image: string;
  features: string[];
}

export interface IndustryVertical {
  id: string;
  title: string;
  slug: string;
  badge: string;
  targetBusiness: string;
  systemOffered: string;
  image: string;
}

export const ERP_MODULES: ERPModule[] = [
  {
    id: 'mod-wms',
    slug: 'supply-chain-wms',
    code: 'MOD-01',
    title: 'Manajemen Gudang & WMS Barcode',
    category: 'Supply Chain',
    tagline: 'Cegah selisih fisik dan surat jalan fiktif',
    description: 'Catat mutasi barang antar cabang, nomor rak, stok masuk-keluar via scan barcode, serta rotasi FIFO dan kedaluwarsa.',
    highlightStats: 'Akurasi Stok > 99.9%',
    image: '/images/modules/warehouse-wms.webp',
    features: [
      'Multi-gudang dan penempatan rak barang',
      'Scan barcode handheld saat barang masuk/keluar',
      'Pelacakan lot produksi & rotasi FIFO/FEFO'
    ]
  },
  {
    id: 'mod-crm',
    slug: 'b2b-distribution',
    code: 'MOD-02',
    title: 'Penjualan B2B & Kontrol Piutang',
    category: 'Sales',
    tagline: 'Kunci order otomatis jika nota jatuh tempo',
    description: 'Portal order mandiri untuk toko atau agen. Sistem otomatis menahan pengiriman bila plafon kredit habis atau tagihan macet.',
    highlightStats: 'Cegah Piutang Macet',
    image: '/images/modules/logistics-distribution.webp',
    features: [
      'Portal pemesanan mandiri untuk toko & agen',
      'Kunci pengiriman otomatis jika kredit overdue',
      'Daftar harga bertingkat per tier pelanggan'
    ]
  },
  {
    id: 'mod-fin',
    slug: 'finance-controlling',
    code: 'MOD-03',
    title: 'Akuntansi & Pajak Indonesia',
    category: 'Finance',
    tagline: 'Laporan laba rugi real-time & jurnal otomatis PSAK',
    description: 'Semua transaksi penjualan, pembelian, dan stok langsung terjurnal otomatis ke buku besar tanpa rekap ulang di Excel.',
    highlightStats: 'Closing Buku Harian',
    image: '/images/hero/hero-industrial-bg.webp',
    features: [
      'Jurnal umum otomatis dari mutasi operasional',
      'Rekonsiliasi rekening koran bank otomatis',
      'Perhitungan PPN & PPh 21 TER otomatis siap rekap'
    ]
  },
  {
    id: 'mod-mrp',
    slug: 'manufacturing-mrp',
    code: 'MOD-04',
    title: 'Produksi Pabrik & Hitung HPP (BOM)',
    category: 'Produksi',
    tagline: 'Hitung kebutuhan bahan baku dan HPP aktual',
    description: 'Pantau formula racikan (BOM), jadwal mesin, sisa bahan baku, barang setengah jadi (WIP), dan biaya produksi per batch.',
    highlightStats: 'HPP Akurat per Batch',
    image: '/images/modules/manufacturing.webp',
    features: [
      'Formula Bill of Materials (BOM) bertingkat',
      'Pencatatan barang setengah jadi (WIP)',
      'Perhitungan otomatis HPP bahan & tenaga kerja'
    ]
  },
  {
    id: 'mod-hrm',
    slug: 'hrms-payroll',
    code: 'MOD-05',
    title: 'HR & Payroll Mesin Absensi',
    category: 'HR',
    tagline: 'Hitung gaji, lembur, dan potongan otomatis',
    description: 'Tarik data absensi fingerprint/wajah langsung dari mesin kantor dan lapangan. Hitung lembur, BPJS, dan kirim slip gaji.',
    highlightStats: 'Gaji Selesai Hitungan Menit',
    image: '/images/modules/hrms-payroll.webp',
    features: [
      'Tarik data mesin fingerprint & absensi GPS',
      'Hitung lembur dan tarif PPh 21 TER otomatis',
      'Kirim slip gaji PDF langsung ke nomor karyawan'
    ]
  },
  {
    id: 'mod-bi',
    slug: 'executive-bi-command-center',
    code: 'MOD-06',
    title: 'Dashboard Bisnis Direksi',
    category: 'Executive',
    tagline: 'Pantau kinerja seluruh cabang dari satu layar',
    description: 'Lihat omzet harian, sisa stok gudang, tagihan jatuh tempo, dan perputaran kas perusahaan langsung dari handphone atau laptop.',
    highlightStats: 'Update Data Real-Time',
    image: '/images/modules/executive-bi.webp',
    features: [
      'Ringkasan omzet, laba kotor, dan arus kas',
      'Peringatan stok menipis dan nota jatuh tempo',
      'Bisa diakses aman dari HP pemilik bisnis'
    ]
  }
];

export const INDUSTRY_VERTICALS: IndustryVertical[] = [
  {
    id: 'ind-farmasi',
    title: 'Industri Farmasi & Alat Kesehatan',
    slug: 'farmasi-alat-kesehatan',
    badge: 'Prioritas Tinggi',
    targetBusiness: 'Pabrik obat & suplemen, distributor farmasi (PBF), produsen alat kesehatan, laboratorium, dan produsen kosmetik.',
    systemOffered: 'ERP Manufacturing, Inventory, Batch Tracking, Quality Control (QC), Procurement, Accounting, dan Distribution.',
    image: '/images/industries/farmasi-alat-kesehatan.webp'
  },
  {
    id: 'ind-manufaktur',
    title: 'Industri Manufaktur & Pabrik',
    slug: 'manufaktur-pabrik',
    badge: 'Prioritas Tinggi',
    targetBusiness: 'Pabrik makanan & minuman, pabrik plastik & kemasan, pabrik tekstil, pabrik furnitur, dan pabrik komponen otomotif.',
    systemOffered: 'Production Planning (MRP II), Manufacturing ERP, Inventory, Warehouse, Quality Control, Maintenance, dan Finance.',
    image: '/images/industries/pabrik-manufaktur.webp'
  },
  {
    id: 'ind-distributor',
    title: 'Perusahaan Distributor & Perdagangan Besar',
    slug: 'distributor-perdagangan-besar',
    badge: 'Prioritas Tinggi',
    targetBusiness: 'Distributor FMCG, distributor bahan bangunan, distributor elektronik, distributor alat teknik, dan distributor makanan/minuman.',
    systemOffered: 'Sales Management, Inventory Multi-Gudang, Warehouse Barcode, Purchasing, CRM, Finance, dan Multi-Branch Management.',
    image: '/images/modules/warehouse-wms.webp'
  },
  {
    id: 'ind-konstruksi',
    title: 'Perusahaan Konstruksi & Engineering',
    slug: 'konstruksi-engineering',
    badge: 'Konstruksi & EPC',
    targetBusiness: 'Kontraktor gedung, kontraktor jalan & jembatan, mekanikal elektrikal, perusahaan EPC, dan engineering maintenance.',
    systemOffered: 'Project Management, Budget Control (RAB), Procurement Material, Equipment Management, Workforce, dan Financial Management.',
    image: '/images/industries/konstruksi-engineering.webp'
  },
  {
    id: 'ind-rental',
    title: 'Perusahaan Rental Alat Berat & Mesin',
    slug: 'rental-alat-berat-mesin',
    badge: 'Rental Alat Berat',
    targetBusiness: 'Rental excavator & bulldozer, rental crane, rental forklift, rental genset, dan persewaan mesin industri.',
    systemOffered: 'Asset Management, Rental Contract, Maintenance Alat, Scheduling Armada, Fuel Management, dan Billing Otomatis.',
    image: '/images/industries/rental-alat-berat.webp'
  },
  {
    id: 'ind-logistik',
    title: 'Perusahaan Transportasi & Logistik',
    slug: 'transportasi-logistik',
    badge: 'Logistik & Ekspedisi',
    targetBusiness: 'Ekspedisi kargo, freight forwarding, perusahaan trucking, pergudangan (warehouse leasing), dan cold chain logistics.',
    systemOffered: 'Fleet Management, Route Management, Warehouse Management (WMS), Delivery Tracking Surat Jalan, dan Finance.',
    image: '/images/modules/logistics-distribution.webp'
  },
  {
    id: 'ind-healthcare',
    title: 'Rumah Sakit & Healthcare',
    slug: 'rumah-sakit-healthcare',
    badge: 'Kesehatan & Medis',
    targetBusiness: 'Rumah sakit swasta, jaringan klinik kesehatan, laboratorium medis, klinik kecantikan, dan jaringan apotek.',
    systemOffered: 'Hospital Management, HR Karyawan Medis, Procurement Obat/Alkes, Inventory Medis, Finance, Billing, dan Rekam Medis (SIMRS).',
    image: '/images/industries/rumah-sakit-healthcare.webp'
  },
  {
    id: 'ind-agribisnis',
    title: 'Perkebunan & Agribisnis',
    slug: 'perkebunan-agribisnis',
    badge: 'Agribisnis & Perkebunan',
    targetBusiness: 'Perkebunan kelapa sawit, perkebunan tebu, perkebunan kopi, pabrik pengolahan hasil panen, dan peternakan skala besar.',
    systemOffered: 'Plantation Management, Harvest & Weighbridge Management, Produksi Pengolahan, Inventory Pupuk/Bahan, dan Finance.',
    image: '/images/industries/perkebunan-agribisnis.webp'
  },
  {
    id: 'ind-property',
    title: 'Property & Real Estate',
    slug: 'property-real-estate',
    badge: 'Properti & Gedung',
    targetBusiness: 'Developer perumahan, pengelola apartemen, pengelola kawasan industri, pengelola gedung perkantoran, dan property management.',
    systemOffered: 'Property Management, Project Cost Control, Tenant Management, Billing IPL & Sewa, Asset Management, dan Accounting.',
    image: '/images/industries/property-real-estate.webp'
  },
  {
    id: 'ind-hospitality',
    title: 'Hospitality & Pariwisata',
    slug: 'hospitality-pariwisata',
    badge: 'Hospitality & Pariwisata',
    targetBusiness: 'Hotel & resort, pengelola villa, perusahaan travel/tur wisata, dan pengelola venue/event space.',
    systemOffered: 'Hotel Management, Reservasi Kamar, Housekeeping & Banquet, HR Shift Kerja, Inventory Bahan Baku, dan Finance.',
    image: '/images/industries/hospitality-pariwisata.webp'
  },
  {
    id: 'ind-restaurant',
    title: 'Restoran, Kafe & Jaringan F&B',
    slug: 'restoran-kuliner',
    badge: 'Restoran & F&B',
    targetBusiness: 'Jaringan restoran multi-outlet, kafe, central kitchen, katering korporat, cloud kitchen, dan franchise kuliner.',
    systemOffered: 'POS Kasir & Kitchen Display (KDS), Kontrol Resep & Food Cost Otomatis, Central Kitchen Distribution, Stok Bahan Baku FEFO, dan Laporan Laba-Rugi per Outlet.',
    image: '/images/industries/hospitality-pariwisata.webp'
  },
  {
    id: 'ind-tambang',
    title: 'Pertambangan & Energi',
    slug: 'pertambangan-energi',
    badge: 'Tambang & Energi',
    targetBusiness: 'Perusahaan tambang mineral/batubara, kontraktor tambang, pabrik pengolahan mineral, perusahaan energi, dan pembangkit listrik.',
    systemOffered: 'Asset Management, Heavy Equipment Maintenance, Procurement Sparepart, Inventory, Project Management, dan Pelaporan Produksi.',
    image: '/images/industries/pertambangan-energi.webp'
  }
];
