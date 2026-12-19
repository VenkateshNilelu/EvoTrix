import { createServerSupabaseClient } from '@/lib/supabase/server';
import type { OfferRow, ProductFormatRow, ProductRow } from '@/types/database';

export interface ProductWithFormats extends ProductRow {
  formats: Pick<ProductFormatRow, 'id' | 'format' | 'price_inr' | 'file_name'>[];
}

export const SAMPLE_PRODUCTS: ProductWithFormats[] = [
  {
    id: '00000000-0000-4000-8000-000000000101',
    slug: 'vijayarts-geometric-crest-logo',
    title: 'VijayArts Geometric Crest Logo (Sample)',
    category: 'Logos',
    description:
      'Sample client showcase design: clean geometric emblem suited for studios, agencies, and print signage. Available in raster and editable vector source formats.',
    preview_urls: ['/brand/evotrix-icon.svg'],
    is_sample: true,
    published: true,
    created_at: '2026-12-19T00:00:00Z',
    updated_at: '2026-12-19T00:00:00Z',
    formats: [
      { id: 'f1', format: 'PNG', price_inr: 0.5, file_name: 'vijayarts-crest.png' },
      { id: 'f2', format: 'JPG', price_inr: 0.5, file_name: 'vijayarts-crest.jpg' },
      { id: 'f3', format: 'SVG', price_inr: 0.5, file_name: 'vijayarts-crest.svg' },
      { id: 'f4', format: 'CDR', price_inr: 0.5, file_name: 'vijayarts-crest.cdr' },
      { id: 'f5', format: 'AI', price_inr: 0.5, file_name: 'vijayarts-crest.ai' },
      { id: 'f6', format: 'EPS', price_inr: 0.5, file_name: 'vijayarts-crest.eps' },
      { id: 'f6b', format: 'ZIP', price_inr: 0.5, file_name: 'vijayarts-crest-all.zip' },
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000102',
    slug: 'grand-opening-flex-banner-pack',
    title: 'Grand Opening Flex & Hoarding Template (Sample)',
    category: 'Flexes & Banners',
    description:
      'Sample print-ready CMYK flex banner layout (10x6 ft scalable) with clean typography and editable CorelDRAW / Illustrator layers.',
    preview_urls: ['/brand/evotrix-horizontal-dark.svg'],
    is_sample: true,
    published: true,
    created_at: '2026-12-19T00:00:00Z',
    updated_at: '2026-12-19T00:00:00Z',
    formats: [
      { id: 'f7', format: 'JPG', price_inr: 0.5, file_name: 'grand-opening-flex.jpg' },
      { id: 'f8', format: 'CDR', price_inr: 0.5, file_name: 'grand-opening-flex.cdr' },
      { id: 'f9', format: 'AI', price_inr: 0.5, file_name: 'grand-opening-flex.ai' },
      { id: 'f10', format: 'EPS', price_inr: 0.5, file_name: 'grand-opening-flex.eps' },
      { id: 'f10b', format: 'ZIP', price_inr: 0.5, file_name: 'grand-opening-flex-all.zip' },
    ],
  },
  {
    id: '00000000-0000-4000-8000-000000000103',
    slug: 'isometric-3d-tech-cube-pack',
    title: 'Isometric 3D Prism Brand Visual (Sample)',
    category: '3D Designs',
    description:
      'Sample 3D geometric brand visual pack for hero sections, app icons, and packaging mockups with transparent PNG and vector layers.',
    preview_urls: ['/brand/evotrix-icon.svg'],
    is_sample: true,
    published: true,
    created_at: '2026-12-19T00:00:00Z',
    updated_at: '2026-12-19T00:00:00Z',
    formats: [
      { id: 'f11', format: 'PNG', price_inr: 0.5, file_name: 'isometric-3d-cube.png' },
      { id: 'f12', format: 'SVG', price_inr: 0.5, file_name: 'isometric-3d-cube.svg' },
      { id: 'f13', format: 'AI', price_inr: 0.5, file_name: 'isometric-3d-cube.ai' },
      { id: 'f14', format: 'BUNDLE', price_inr: 0.5, file_name: 'isometric-3d-all-formats.zip' },
    ],
  },
];

export async function getStoreCatalog(): Promise<{
  products: ProductWithFormats[];
  offers: OfferRow[];
  isDemoFallback: boolean;
}> {
  const supabase = await createServerSupabaseClient();
  if (!supabase) {
    return { products: SAMPLE_PRODUCTS, offers: [], isDemoFallback: true };
  }

  const [{ data: products }, { data: formats }, { data: offers }] = await Promise.all([
    supabase
      .from('products')
      .select('*')
      .eq('published', true)
      .order('created_at', { ascending: false }),
    supabase
      .from('product_formats')
      .select('id, product_id, format, price_inr, file_name')
      .order('price_inr', { ascending: true }),
    supabase.from('offers').select('*').eq('active', true),
  ]);

  if (!products || products.length === 0) {
    return { products: SAMPLE_PRODUCTS, offers: (offers as OfferRow[]) ?? [], isDemoFallback: true };
  }

  const formatMap = new Map<string, ProductWithFormats['formats']>();
  for (const row of formats ?? []) {
    const list = formatMap.get(row.product_id) ?? [];
    list.push({
      id: row.id,
      format: row.format,
      price_inr: Number(row.price_inr),
      file_name: row.file_name,
    });
    formatMap.set(row.product_id, list);
  }

  return {
    products: (products as ProductRow[]).map((p) => ({
      ...p,
      formats: formatMap.get(p.id) ?? [],
    })),
    offers: (offers as OfferRow[]) ?? [],
    isDemoFallback: false,
  };
}

export async function getStoreProductBySlug(slug: string): Promise<ProductWithFormats | null> {
  const { products } = await getStoreCatalog();
  return products.find((p) => p.slug === slug) ?? null;
}
