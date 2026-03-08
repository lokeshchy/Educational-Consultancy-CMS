import Head from 'next/head';
import { useRouter } from 'next/router';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult, GetStaticPathsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { Service } from '@/lib/api';

interface ServicePageProps {
  layoutData: LayoutData;
  service: Service | null;
}

export default function ServiceDetailPage({ layoutData, service }: ServicePageProps) {
  const router = useRouter();
  if (router.isFallback) return <div className="py-24 text-center">Loading...</div>;
  if (!service) return <div className="py-24 text-center"><h1>Service not found</h1></div>;

  const title = service.seo_meta_title || service.name;
  const description = service.seo_meta_description || service.short_description;

  return (
    <>
      <Head>
        <title>{title} | Achievement Education</title>
        <meta name="description" content={description} />
      </Head>
      <article className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">{service.name}</h1>
          <RichTextDisplay content={service.full_description} className="mt-6" />
          {service.benefits_list && service.benefits_list.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900">Benefits</h2>
              <ul className="mt-2 list-disc space-y-1 pl-6">
                {service.benefits_list.map((b, i) => (
                  <li key={i}>{b.benefit_text}</li>
                ))}
              </ul>
            </div>
          )}
          {service.call_to_action_text && service.call_to_action_url && (
            <a href={service.call_to_action_url} className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700">{service.call_to_action_text}</a>
          )}
        </div>
      </article>
    </>
  );
}

export async function getStaticPaths(): Promise<GetStaticPathsResult> {
  let slugs: string[] = [];
  try {
    const res = await fetchApi<{ data: Array<{ id: number; attributes: { slug: string } }> }>('/services?fields[0]=slug');
    slugs = (res.data ?? []).map((d) => d.attributes.slug);
  } catch {
    //
  }
  const paths = slugs.map((slug) => ({ params: { slug } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }: { params: { slug: string } }): Promise<GetStaticPropsResult<ServicePageProps>> {
  const layoutData = await getLayoutData();
  let service: Service | null = null;
  try {
    const res = await fetchApi<{ data: Array<{ id: number; attributes: Service }> }>(`/services?filters[slug][$eq]=${params.slug}`);
    const list = res.data ?? [];
    if (list.length) service = list[0].attributes;
  } catch {
    //
  }
  return { props: { layoutData, service }, revalidate: 60 };
}
