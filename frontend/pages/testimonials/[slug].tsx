import Head from 'next/head';
import { useRouter } from 'next/router';
import Image from 'next/image';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import MediaRenderer from '@/components/ui/MediaRenderer';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult, GetStaticPathsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { Testimonial } from '@/lib/api';

interface TestimonialPageProps {
  layoutData: LayoutData;
  testimonial: Testimonial | null;
}

export default function TestimonialDetailPage({ layoutData, testimonial }: TestimonialPageProps) {
  const router = useRouter();
  if (router.isFallback) return <div className="py-24 text-center">Loading...</div>;
  if (!testimonial) return <div className="py-24 text-center"><h1>Testimonial not found</h1></div>;

  const title = testimonial.seo_meta_title || `${testimonial.author_name} - Success Story`;
  const description = testimonial.seo_meta_description || testimonial.quote_content?.slice(0, 160);
  const photoUrl = testimonial.author_photo?.data?.attributes?.url ? getStrapiMediaUrl(testimonial.author_photo.data.attributes.url) : null;

  return (
    <>
      <Head>
        <title>{title} | Achievement Education</title>
        <meta name="description" content={description} />
      </Head>
      <article className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            {photoUrl && <Image src={photoUrl} alt={testimonial.author_name} width={80} height={80} className="rounded-full" unoptimized={photoUrl.startsWith('http://localhost')} />}
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{testimonial.author_name}</h1>
              <p className="text-gray-600">{testimonial.program_accepted_into}</p>
            </div>
          </div>
          <blockquote className="mt-8 text-lg text-gray-700">
            <RichTextDisplay content={testimonial.quote_content} />
          </blockquote>
          {testimonial.success_story_full_text && (
            <div className="mt-8">
              <RichTextDisplay content={testimonial.success_story_full_text} />
            </div>
          )}
          {testimonial.success_story_media_gallery && testimonial.success_story_media_gallery.length > 0 && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {testimonial.success_story_media_gallery.map((item, i) => (
                <div key={i} className="overflow-hidden rounded-lg">
                  <MediaRenderer mediaType={item.media_type as 'image' | 'video'} mediaFile={item.media_file} alt={item.caption} className="w-full rounded-lg" />
                  {item.caption && <p className="mt-2 text-sm text-gray-600">{item.caption}</p>}
                </div>
              ))}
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
    const res = await fetchApi<{ data: Array<{ id: number; attributes: { slug?: string } }> }>('/testimonials?fields[0]=slug');
    slugs = (res.data ?? []).map((d) => d.attributes.slug).filter(Boolean) as string[];
  } catch {
    //
  }
  const paths = slugs.map((slug) => ({ params: { slug } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }: { params: { slug: string } }): Promise<GetStaticPropsResult<TestimonialPageProps>> {
  const layoutData = await getLayoutData();
  let testimonial: Testimonial | null = null;
  try {
    const res = await fetchApi<{ data: Array<{ id: number; attributes: Testimonial }> }>(`/testimonials?filters[slug][$eq]=${params.slug}&populate=*`);
    const list = res.data ?? [];
    if (list.length) testimonial = list[0].attributes;
  } catch {
    //
  }
  return { props: { layoutData, testimonial }, revalidate: 60 };
}
