import { fetchApi, getStrapiMediaUrl } from './api';
import type { GlobalSettings, Page } from './api';

export interface LayoutData {
  globalSettings: GlobalSettings | null;
  pages: { slug: string; title: string }[];
}

interface StrapiSingle<T> {
  data: { id: number; attributes: T } | null;
}

interface StrapiCollection<T> {
  data: Array<{ id: number; attributes: T }>;
}

export async function getLayoutData(): Promise<LayoutData> {
  try {
    const [settingsRes, pagesRes] = await Promise.all([
      fetchApi<StrapiSingle<GlobalSettings>>('/globalsettings'),
      fetchApi<StrapiCollection<{ slug: string; title: string }>>('/pages'),
    ]);
    const globalSettings = settingsRes?.data?.attributes ?? null;
    const pages = (pagesRes?.data ?? []).map((p) => ({ slug: p.attributes.slug, title: p.attributes.title }));
    return { globalSettings, pages };
  } catch {
    return { globalSettings: null, pages: [] };
  }
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  try {
    const res = await fetchApi<StrapiCollection<Page>>('/pages', {
      'filters[slug][$eq]': slug,
      'populate': 'deep',
    });
    const list = res?.data ?? [];
    if (!list.length) return null;
    const { id, attributes } = list[0];
    return { id, ...attributes } as Page;
  } catch {
    return null;
  }
}

export { getStrapiMediaUrl };
