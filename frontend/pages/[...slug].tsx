import Head from 'next/head';
import { useRouter } from 'next/router';
import DynamicSectionRenderer from '@/components/DynamicSectionRenderer';
import { getLayoutData, getPageBySlug } from '@/lib/getLayoutData';
import type { GetStaticPropsResult, GetStaticPathsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { Page } from '@/lib/api';

interface SlugPageProps {
  page: Page | null;
  layoutData: LayoutData;
  slug: string[];
}

export default function SlugPage({ page, layoutData, slug }: SlugPageProps) {
  const router = useRouter();
  if (router.isFallback) return <div className="py-24 text-center">Loading...</div>;
  if (!page) {
    return (
      <>
        <Head><title>Page not found</title></Head>
        <div className="py-24 text-center">
          <h1 className="text-2xl font-bold text-gray-900">Page not found</h1>
          <p className="mt-2 text-gray-600">The page you are looking for does not exist.</p>
        </div>
      </>
    );
  }

  const title = page.seo_meta_title || page.title;
  const description = page.seo_meta_description || '';

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
      </Head>
      {page.page_sections && page.page_sections.length > 0 ? (
        <DynamicSectionRenderer sections={page.page_sections} />
      ) : (
        <section className="py-16">
          <div className="mx-auto max-w-3xl px-4">
            <h1 className="text-3xl font-bold text-gray-900">{page.title}</h1>
            <p className="mt-4 text-gray-600">Add sections to this page in Strapi.</p>
          </div>
        </section>
      )}
    </>
  );
}

export async function getStaticPaths(): Promise<GetStaticPathsResult> {
  const base = process.env.NEXT_PUBLIC_STRAPI_API_URL || 'http://localhost:1337';
  let slugs: string[] = [];
  try {
    const res = await fetch(`${base}/api/pages?fields[0]=slug`);
    const json = await res.json();
    slugs = (json.data ?? []).map((p: { attributes: { slug: string } }) => p.attributes.slug).filter(Boolean);
  } catch {
    slugs = ['about-us', 'contact', 'privacy-policy', 'terms-of-service'];
  }
  const paths = slugs.filter((s) => s !== 'home').map((s) => ({ params: { slug: [s] } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }: { params: { slug: string[] } }): Promise<GetStaticPropsResult<SlugPageProps>> {
  const slug = Array.isArray(params.slug) ? params.slug.join('/') : params.slug || 'home';
  const layoutData = await getLayoutData();
  const page = await getPageBySlug(slug);
  return {
    props: { page, layoutData, slug: params.slug || [] },
    revalidate: 60,
  };
}
