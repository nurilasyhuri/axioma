export interface SiteConfig {
  brandName: string;
  brandShort: string;
  legalEntity: string;
  tagline: string;
  headline: string;
  subHeadline: string;
  domain: string;
  contact: {
    whatsapp: string;
    whatsappFormatted: string;
    email: string;
    location: string;
    operationalHours: string;
  };
  metrics: Array<{
    value: string;
    label: string;
    description: string;
  }>;
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'NUSA CORE GLOBAL SOLUTIONS',
  brandShort: 'NUSA CORE',
  legalEntity: 'PT NUSA CORE GLOBAL SOLUTIONS',
  tagline: 'Your Strategic Partner in Enterprise Digital Transformation.',
  headline: 'Sistem ERP Kustom untuk Segala Sektor Bisnis',
  subHeadline: 'Sistem ERP kustom terintegrasi untuk distribusi, manufaktur, ritel, kontraktor, dan akuntansi. 100% data milik perusahaan tanpa biaya lisensi bulanan per user.',
  domain: 'https://axioma-sistem.vercel.app',
  
  contact: {
    whatsapp: '6285183003060',
    whatsappFormatted: '0851-8300-3060',
    email: 'architect@nusacore.id',
    location: 'Surabaya & Jakarta, Indonesia',
    operationalHours: 'Senin - Jumat: 08:30 - 17:30 WIB',
  },

  metrics: [
    {
      value: '100%',
      label: 'Data & Server Milik Anda',
      description: 'Database dan source code terpasang di server Anda sendiri tanpa risiko vendor lock-in.'
    },
    {
      value: '< 0.1%',
      label: 'Akurasi Stok Gudang',
      description: 'Validasi mutasi keluar-masuk barang dengan scan barcode di setiap pintu gudang.'
    },
    {
      value: 'Real-Time',
      label: 'Hitung HPP Otomatis',
      description: 'Kalkulasi biaya bahan baku, jam kerja, dan margin per transaksi secara seketika.'
    },
    {
      value: '99.9%',
      label: 'Jaminan SLA Server',
      description: 'Sistem stabil berkinerja tinggi dengan pendampingan langsung tim teknis.'
    },
  ]
};
