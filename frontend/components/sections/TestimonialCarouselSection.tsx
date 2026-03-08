'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getStrapiMediaUrl } from '@/lib/api';
import type { TestimonialCarouselSection as TestimonialCarouselSectionType } from '@/lib/api';

interface Props {
  section: TestimonialCarouselSectionType & { __component: string };
}

export default function TestimonialCarouselSection({ section }: Props) {
  const dataList = section.testimonials_to_display?.data ?? [];
  const limit = section.display_limit;
  const list = limit ? dataList.slice(0, limit) : dataList;
  const [activeIndex, setActiveIndex] = useState(0);
  const autoSlide = section.carousel_settings?.auto_slide_enabled !== false;

  React.useEffect(() => {
    if (!autoSlide || list.length <= 1) return;
    const t = setInterval(() => setActiveIndex((i) => (i + 1) % list.length), 6000);
    return () => clearInterval(t);
  }, [autoSlide, list.length]);

  if (!list.length) return null;

  const current = list[activeIndex].attributes;
  const photoUrl = current.author_photo?.data?.attributes?.url ? getStrapiMediaUrl(current.author_photo.data.attributes.url) : null;

  return (
    <div className="mx-auto max-w-3xl">
      <blockquote className="rounded-xl border border-gray-200 bg-white p-8 shadow-sm">
        <RichTextDisplay content={current.quote_content} />
        <footer className="mt-6 flex items-center gap-4">
          {photoUrl && <Image src={photoUrl} alt={current.author_name} width={56} height={56} className="rounded-full" unoptimized={photoUrl.startsWith('http://localhost')} />}
          <div>
            <cite className="font-semibold not-italic text-gray-900">{current.author_name}</cite>
            <p className="text-sm text-gray-600">{current.program_accepted_into}</p>
          </div>
        </footer>
      </blockquote>
      {list.length > 1 && (
        <div className="mt-4 flex justify-center gap-2">
          {list.map((_, i) => (
            <button key={i} type="button" onClick={() => setActiveIndex(i)} className={`h-2 rounded-full ${i === activeIndex ? 'w-8 bg-blue-600' : 'w-2 bg-gray-300'}`} aria-label={`Testimonial ${i + 1}`} />
          ))}
        </div>
      )}
    </div>
  );
}
