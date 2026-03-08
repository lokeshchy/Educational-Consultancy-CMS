import Head from 'next/head';
import DynamicSectionRenderer from '@/components/DynamicSectionRenderer';
import { getLayoutData, getPageBySlug } from '@/lib/getLayoutData';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { Page } from '@/lib/api';

interface HomeProps {
  page: Page | null;
  layoutData: LayoutData;
}

export default function Home({ page, layoutData }: HomeProps) {
  const title = page?.seo_meta_title || page?.title || 'Achievement Education and Visa Services';
  const description = page?.seo_meta_description || 'Expert education consultancy and visa services for students and professionals.';

  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
      </Head>
      {page?.page_sections && page.page_sections.length > 0 ? (
        <DynamicSectionRenderer sections={page.page_sections} />
      ) : (
        <section className="py-24 text-center">
          <h1 className="text-4xl font-bold text-gray-900">Achievement Education and Visa Services</h1>
          <p className="mt-4 text-lg text-gray-600">Welcome. Configure your homepage sections in Strapi (Page with slug: home).</p>
        </section>
      )}
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<HomeProps>> {
  const [layoutData, page] = await Promise.all([getLayoutData(), getPageBySlug('home')]);
  return {
    props: { page, layoutData },
    revalidate: 60,
  };
}
