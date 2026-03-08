'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { getStrapiMediaUrl, fetchApi } from '@/lib/api';
import type { BlogPostsGridSection as BlogPostsGridSectionType } from '@/lib/api';

interface BlogPostItem {
  id: number;
  attributes: {
    title: string;
    slug: string;
    publish_date: string;
    featured_image?: { data: { attributes: { url: string } } };
    author?: { data: { attributes: { name: string } } };
  };
}

interface Props {
  section: BlogPostsGridSectionType & { __component: string };
}

export default function BlogPostsGridSection({ section }: Props) {
  const [posts, setPosts] = useState<BlogPostItem[]>([]);
  const limit = section.display_limit ?? 6;
  const categoryIds = section.categories_to_filter?.data?.map((c: { id: number }) => c.id) ?? [];

  useEffect(() => {
    const params: Record<string, string> = { 'populate': '*', 'sort': 'publish_date:desc', 'pagination[pageSize]': String(limit) };
    if (categoryIds.length) params['filters[categories][id][$in]'] = categoryIds.join(',');
    fetchApi<{ data: BlogPostItem[] }>(`/blog-posts?${new URLSearchParams(params).toString()}`)
      .then((res) => setPosts(res.data ?? []))
      .catch(() => setPosts([]));
  }, [limit, categoryIds.join(',')]);

  const displayList = posts;
  const hoverEffect = section.card_hover_effect || 'none';

  if (!displayList.length) return null;

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {displayList.map(({ id, attributes: post }) => {
          const imgUrl = post.featured_image?.data?.attributes?.url ? getStrapiMediaUrl(post.featured_image.data.attributes.url) : null;
          const card = (
            <Link href={`/blog/${post.slug}`} className="group block overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md">
              {imgUrl && (
                <div className="relative aspect-video">
                  <Image src={imgUrl} alt="" fill className="object-cover" unoptimized={imgUrl.startsWith('http://localhost')} />
                </div>
              )}
              <div className="p-4">
                <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">{post.title}</h3>
                <p className="mt-1 text-sm text-gray-500">{post.publish_date && format(new Date(post.publish_date), 'MMM d, yyyy')}</p>
                {post.author?.data?.attributes?.name && <p className="text-sm text-gray-600">{post.author.data.attributes.name}</p>}
              </div>
            </Link>
          );
          if (hoverEffect === 'tilt_on_hover_3d') {
            return (
              <motion.div key={id} whileHover={{ scale: 1.02 }} transition={{ type: 'spring', stiffness: 300 }}>
                {card}
              </motion.div>
            );
          }
          return <React.Fragment key={id}>{card}</React.Fragment>;
        })}
      </div>
      {section.link_to_blog_page_text && section.link_to_blog_page_url && (
        <div className="mt-8 text-center">
          <Link href={section.link_to_blog_page_url} className="text-blue-600 hover:underline">{section.link_to_blog_page_text}</Link>
        </div>
      )}
    </>
  );
}
