import Head from 'next/head';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getLayoutData, getPageBySlug } from '@/lib/getLayoutData';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { Page } from '@/lib/api';

interface TermsPageProps {
  layoutData: LayoutData;
  page: Page | null;
}

export default function TermsOfServicePage({ layoutData, page }: TermsPageProps) {
  const title = page?.seo_meta_title || page?.title || 'Terms of Service';

  return (
    <>
      <Head>
        <title>{title} | Achievement Education</title>
        <meta name="description" content={page?.seo_meta_description || 'Terms of service.'} />
      </Head>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">{page?.title || 'Terms of Service'}</h1>
          {page?.page_sections && page.page_sections.length > 0 ? (
            page.page_sections.map((s, i) => {
              if (s.hidden) return null;
              if (s.__component === 'section.rich-text-content' && 'content' in s) {
                return <RichTextDisplay key={i} content={s.content} className="mt-6" />;
              }
              return null;
            })
          ) : (
            <p className="mt-6 text-gray-600">Add content for this page in Strapi (Page with slug: terms-of-service).</p>
          )}
        </div>
      </section>
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<TermsPageProps>> {
  const [layoutData, page] = await Promise.all([getLayoutData(), getPageBySlug('terms-of-service')]);
  return { props: { layoutData, page }, revalidate: 60 };
}
