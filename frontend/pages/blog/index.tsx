import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';

interface BlogPageProps {
  layoutData: LayoutData;
  posts: Array<{ id: number; attributes: { title: string; slug: string; publish_date: string; featured_image?: { data: { attributes: { url: string } } }; author?: { data: { attributes: { name: string } } } } }>;
}

export default function BlogPage({ layoutData, posts }: BlogPageProps) {
  return (
    <>
      <Head>
        <title>Blog | Achievement Education and Visa Services</title>
        <meta name="description" content="Insights and updates on education and visa services." />
      </Head>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Blog</h1>
          <p className="mt-2 text-gray-600">Latest articles and guides.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map(({ id, attributes: post }) => {
              const imgUrl = post.featured_image?.data?.attributes?.url ? getStrapiMediaUrl(post.featured_image.data.attributes.url) : null;
              return (
                <Link key={id} href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
                  {imgUrl && (
                    <div className="relative aspect-video">
                      <Image src={imgUrl} alt="" fill className="object-cover" unoptimized={imgUrl.startsWith('http://localhost')} />
                    </div>
                  )}
                  <div className="p-4">
                    <h2 className="font-semibold text-gray-900 group-hover:text-blue-600">{post.title}</h2>
                    <p className="mt-1 text-sm text-gray-500">{post.publish_date && format(new Date(post.publish_date), 'MMM d, yyyy')}</p>
                    {post.author?.data?.attributes?.name && <p className="text-sm text-gray-600">{post.author.data.attributes.name}</p>}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<BlogPageProps>> {
  const layoutData = await getLayoutData();
  let posts: BlogPageProps['posts'] = [];
  try {
    const res = await fetchApi<{ data: BlogPageProps['posts'] }>('/blog-posts?populate=*&sort=publish_date:desc');
    posts = res.data ?? [];
  } catch {
    //
  }
  return { props: { layoutData, posts }, revalidate: 60 };
}
