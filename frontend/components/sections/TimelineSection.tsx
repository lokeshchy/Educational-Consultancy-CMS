'use client';

import React from 'react';
import MediaRenderer from '@/components/ui/MediaRenderer';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import type { TimelineSection as TimelineSectionType } from '@/lib/api';

interface Props {
  section: TimelineSectionType & { __component: string };
}

export default function TimelineSection({ section }: Props) {
  const items = section.timeline_items ?? [];
  const layout = section.layout || 'vertical';

  return (
    <div className={layout === 'horizontal' ? 'flex gap-4 overflow-x-auto pb-4' : 'space-y-8'}>
      {items.map((item, i) => (
        <div key={i} className="flex gap-6 rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
          {item.media?.data?.attributes && (
            <div className="relative h-32 w-48 flex-shrink-0 overflow-hidden rounded-lg">
              <MediaRenderer mediaType="image" mediaFile={{ data: { attributes: item.media.data.attributes } }} fill className="object-cover" />
            </div>
          )}
          <div className="min-w-0 flex-1">
            {item.date_label && <p className="text-sm font-medium text-blue-600">{item.date_label}</p>}
            <h3 className="text-lg font-semibold text-gray-900">{item.title}</h3>
            {item.subtitle && <p className="text-sm text-gray-600">{item.subtitle}</p>}
            {item.description && <RichTextDisplay content={item.description} className="mt-2" />}
          </div>
        </div>
      ))}
    </div>
  );
}
