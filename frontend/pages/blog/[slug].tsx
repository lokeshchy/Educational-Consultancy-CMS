import Head from 'next/head';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { format } from 'date-fns';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult, GetStaticPathsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { BlogPost } from '@/lib/api';

interface BlogPostPageProps {
  layoutData: LayoutData;
  post: BlogPost | null;
}

export default function BlogPostPage({ layoutData, post }: BlogPostPageProps) {
  const router = useRouter();
  if (router.isFallback) return <div className="py-24 text-center">Loading...</div>;
  if (!post) return <div className="py-24 text-center"><h1>Post not found</h1></div>;

  const title = post.seo_meta_title || post.title;
  const description = post.seo_meta_description || '';
  const imgUrl = post.featured_image?.data?.attributes?.url ? getStrapiMediaUrl(post.featured_image.data.attributes.url) : null;

  return (
    <>
      <Head>
        <title>{title} | Achievement Education</title>
        <meta name="description" content={description} />
        {imgUrl && <meta property="og:image" content={imgUrl} />}
      </Head>
      <article className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">{post.title}</h1>
          <p className="mt-2 text-gray-500">{post.publish_date && format(new Date(post.publish_date), 'MMMM d, yyyy')}</p>
          {post.author?.data?.attributes && <p className="text-sm text-gray-600">{post.author.data.attributes.name}</p>}
          {imgUrl && (
            <div className="relative mt-6 aspect-video overflow-hidden rounded-xl">
              <Image src={imgUrl} alt="" fill className="object-cover" unoptimized={imgUrl.startsWith('http://localhost')} />
            </div>
          )}
          <div className="mt-8">
            <RichTextDisplay content={post.content} />
          </div>
        </div>
      </article>
    </>
  );
}

export async function getStaticPaths(): Promise<GetStaticPathsResult> {
  let slugs: string[] = [];
  try {
    const res = await fetchApi<{ data: Array<{ attributes: { slug: string } }> }>('/blog-posts?fields[0]=slug');
    slugs = (res.data ?? []).map((d) => d.attributes.slug);
  } catch {
    //
  }
  const paths = slugs.map((slug) => ({ params: { slug } }));
  return { paths, fallback: 'blocking' };
}

export async function getStaticProps({ params }: { params: { slug: string } }): Promise<GetStaticPropsResult<BlogPostPageProps>> {
  const layoutData = await getLayoutData();
  let post: BlogPost | null = null;
  try {
    const res = await fetchApi<{ data: Array<{ id: number; attributes: BlogPost }> }>(`/blog-posts?filters[slug][$eq]=${params.slug}&populate=*`);
    const list = res.data ?? [];
    if (list.length) post = list[0].attributes;
  } catch {
    //
  }
  return { props: { layoutData, post }, revalidate: 60 };
}
