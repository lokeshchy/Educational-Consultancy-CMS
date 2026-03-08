'use client';

import React, { useState } from 'react';
import MediaRenderer from '@/components/ui/MediaRenderer';
import type { MediaGallerySection as MediaGallerySectionType } from '@/lib/api';

interface Props {
  section: MediaGallerySectionType & { __component: string };
}

export default function MediaGallerySection({ section }: Props) {
  const items = section.media_items ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const displayStyle = section.display_style || 'standard_grid';

  if (displayStyle === 'carousel_modern' && items.length > 0) {
    const autoSlide = section.carousel_settings?.auto_slide_enabled !== false;
    React.useEffect(() => {
      if (!autoSlide) return;
      const t = setInterval(() => setActiveIndex((i) => (i + 1) % items.length), 5000);
      return () => clearInterval(t);
    }, [autoSlide, items.length]);

    return (
      <div className="relative overflow-hidden rounded-xl bg-gray-100">
        <div className="aspect-video w-full">
          <MediaRenderer
            mediaType={items[activeIndex].media_type}
            mediaFile={items[activeIndex].media_file}
            alt={items[activeIndex].caption || ''}
            fill
            className="object-cover"
          />
        </div>
        {items[activeIndex].caption && <p className="mt-2 text-center text-sm text-gray-600">{items[activeIndex].caption}</p>}
        {items.length > 1 && (
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 gap-2">
            {items.map((_, i) => (
              <button key={i} type="button" onClick={() => setActiveIndex(i)} className={`h-2 rounded-full ${i === activeIndex ? 'w-6 bg-white' : 'w-2 bg-white/60'}`} aria-label={`Slide ${i + 1}`} />
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`grid gap-4 ${items.length === 1 ? 'grid-cols-1' : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3'}`}>
      {items.map((item, i) => (
        <div key={i} className="overflow-hidden rounded-lg bg-gray-100">
          <div className="aspect-video relative">
            <MediaRenderer mediaType={item.media_type} mediaFile={item.media_file} alt={item.caption || ''} fill className="object-cover" />
          </div>
          {item.caption && <p className="p-2 text-sm text-gray-600">{item.caption}</p>}
        </div>
      ))}
    </div>
  );
}
