import type { APIRoute, GetStaticPaths } from 'astro';
import { LP_CATALOG, type LpProductEntry } from '@/data/lp-catalog';
import { renderNusaCoreOgPng } from '@/lib/lp-og';

export const getStaticPaths: GetStaticPaths = () => {
  return LP_CATALOG.filter((entry) => entry.slug !== 'erp-bengkel-persewaan-alat-berat').map(
    (entry) => ({
      params: { slug: entry.slug },
      props: { entry },
    })
  );
};

export const GET: APIRoute = async ({ props }) => {
  const { entry } = props as { entry: LpProductEntry };
  const png = await renderNusaCoreOgPng({
    kicker: entry.kicker,
    title: entry.ogTitle,
    hook: entry.ogHook,
    badge: entry.ogBadge,
    slugLabel: `/lp/${entry.slug}`,
    imagePublicPath: entry.image,
  });

  return new Response(new Uint8Array(png), {
    headers: {
      'Content-Type': 'image/png',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
};
