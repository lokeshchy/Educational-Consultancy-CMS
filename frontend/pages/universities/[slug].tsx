import Head from 'next/head';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult, GetStaticPathsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { University } from '@/lib/api';

interface UniversityPageProps {
  layoutData: LayoutData;
  university: University | null;
}

export default function UniversityDetailPage({ layoutData, university }: UniversityPageProps) {
  const router = useRouter();
  if (router.isFallback) return <div className="py-24 text-center">Loading...</div>;
  if (!university) return <div className="py-24 text-center"><h1>University not found</h1></div>;

  const title = university.seo_meta_title || university.name;
  const description = university.seo_meta_description || university.description_short;

  return (
    <>
      <Head>
        <title>{title} | Achievement Education</title>
        <meta name="description" content={description} />
      </Head>
      <article className="py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-start">
            {university.logo?.data?.attributes?.url && (
              <div className="relative h-24 w-48 flex-shrink-0">
                <Image src={getStrapiMediaUrl(university.logo.data.attributes.url)} alt={university.name} fill className="object-contain object-left" unoptimized />
              </div>
            )}
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{university.name}</h1>
              {university.location?.data?.attributes && (
                <p className="mt-1 text-gray-600">{university.location.data.attributes.country}{university.location.data.attributes.city ? `, ${university.location.data.attributes.city}` : ''}</p>
              )}
              {university.website_url && (
                <a href={university.website_url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-blue-600 hover:underline">Visit website</a>
              )}
            </div>
          </div>
          <RichTextDisplay content={university.description_full} className="mt-8" />
          {university.admission_requirements && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900">Admission requirements</h2>
              <RichTextDisplay content={university.admission_requirements} className="mt-2" />
            </div>
          )}
          {university.fee_structures && university.fee_structures.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900">Fee structure</h2>
              <ul className="mt-2 space-y-1">
                {university.fee_structures.map((f, i) => (
                  <li key={i}>{f.term}: {f.currency} {f.amount}{f.notes ? ` (${f.notes})` : ''}</li>
                ))}
              </ul>
            </div>
          )}
          {university.key_programs_offered?.data && university.key_programs_offered.data.length > 0 && (
            <div className="mt-8">
              <h2 className="text-xl font-semibold text-gray-900">Key programs</h2>
              <ul className="mt-2 flex flex-wrap gap-2">
                {university.key_programs_offered.data.map((p) => (
                  <li key={p.id}><span className="rounded bg-gray-100 px-2 py-1 text-sm">{p.attributes.name}</span></li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </article>
    </>
  );
}

export async function getStaticPaths(): Promise<GetStaticPathsResult> {
  let slugs: string[] = [];
  try {
    const res = await fetchApi<{ data: Array<{ attributes: { slug: string } }> }>('/universities?fields[0]=slug');
    slugs = (res.data ?? []).map((d) => d.attributes.slug);
  } catch {
    //
  }
  const paths = slugs.map((slug) => ({ params: { slug } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }: { params: { slug: string } }): Promise<GetStaticPropsResult<UniversityPageProps>> {
  const layoutData = await getLayoutData();
  let university: University | null = null;
  try {
    const res = await fetchApi<{ data: Array<{ id: number; attributes: University }> }>(`/universities?filters[slug][$eq]=${params.slug}&populate=deep`);
    const list = res.data ?? [];
    if (list.length) university = list[0].attributes;
  } catch {
    //
  }
  return { props: { layoutData, university }, revalidate: 60 };
}
