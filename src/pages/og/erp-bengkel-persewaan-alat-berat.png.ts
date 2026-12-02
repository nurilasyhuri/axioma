import type { APIRoute } from 'astro';
import { renderNusaCoreOgPng } from '@/lib/lp-og';

export const GET: APIRoute = async () => {
  const png = await renderNusaCoreOgPng({
    kicker: 'ERP BENGKEL & ALAT BERAT',
    title: 'ERP Bengkel & Persewaan Alat Berat',
    hook: 'Catat riwayat servis per unit, sparepart gudang, kontrak sewa, BBM, dan akuntansi dalam satu ERP kustom.',
    badge: '100% Data Milik Perusahaan',
    slugLabel: '/lp/erp-bengkel-persewaan-alat-berat',
    imagePublicPath: '/images/industries/rental-alat-berat.webp',
  });

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=604800, immutable',
    },
  });
};
