import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';

interface TestimonialsPageProps {
  layoutData: LayoutData;
  testimonials: Array<{ id: number; attributes: { author_name: string; author_photo?: { data: { attributes: { url: string } } }; quote_content: string; program_accepted_into: string; slug?: string } }>;
}

export default function TestimonialsPage({ layoutData, testimonials }: TestimonialsPageProps) {
  return (
    <>
      <Head>
        <title>Testimonials | Achievement Education and Visa Services</title>
        <meta name="description" content="Success stories from our students and clients." />
      </Head>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Testimonials & Success Stories</h1>
          <p className="mt-2 text-gray-600">Hear from students we have helped.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2">
            {testimonials.map(({ id, attributes: t }) => {
              const photoUrl = t.author_photo?.data?.attributes?.url ? getStrapiMediaUrl(t.author_photo.data.attributes.url) : null;
              const link = (t as { slug?: string }).slug ? `/testimonials/${(t as { slug: string }).slug}` : null;
              const content = (
                <blockquote className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
                  <RichTextDisplay content={t.quote_content} />
                  <footer className="mt-4 flex items-center gap-3">
                    {photoUrl && <Image src={photoUrl} alt={t.author_name} width={48} height={48} className="rounded-full" unoptimized={photoUrl.startsWith('http://localhost')} />}
                    <div>
                      <cite className="font-semibold not-italic text-gray-900">{t.author_name}</cite>
                      <p className="text-sm text-gray-600">{t.program_accepted_into}</p>
                    </div>
                  </footer>
                </blockquote>
              );
              return link ? <Link key={id} href={link}>{content}</Link> : <div key={id}>{content}</div>;
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<TestimonialsPageProps>> {
  const layoutData = await getLayoutData();
  let testimonials: TestimonialsPageProps['testimonials'] = [];
  try {
    const res = await fetchApi<{ data: TestimonialsPageProps['testimonials'] }>('/testimonials?populate=*');
    testimonials = res.data ?? [];
  } catch {
    //
  }
  return { props: { layoutData, testimonials }, revalidate: 60 };
}
