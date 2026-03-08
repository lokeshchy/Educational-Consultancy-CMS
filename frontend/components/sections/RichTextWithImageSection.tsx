'use client';

import React from 'react';
import MediaRenderer from '@/components/ui/MediaRenderer';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import type { RichTextWithImageSection as RichTextWithImageSectionType } from '@/lib/api';

interface Props {
  section: RichTextWithImageSectionType & { __component: string };
}

export default function RichTextWithImageSection({ section }: Props) {
  const position = section.media_position || 'right';
  const hasMedia = section.media_file?.data?.attributes;
  const align = section.text_alignment === 'center' ? 'text-center' : section.text_alignment === 'right' ? 'text-right' : 'text-left';

  const contentBlock = (
    <div className={align}>
      <RichTextDisplay content={section.content || ''} />
    </div>
  );
  const mediaBlock = hasMedia && (
    <div className="relative aspect-video overflow-hidden rounded-xl bg-gray-100">
      <MediaRenderer mediaType={(section.media_type as 'image' | 'video') || 'image'} mediaFile={section.media_file!} fill className="object-cover" />
    </div>
  );

  if (position === 'above') {
    return (
      <div className="space-y-6">
        {mediaBlock}
        {contentBlock}
      </div>
    );
  }
  if (position === 'below') {
    return (
      <div className="space-y-6">
        {contentBlock}
        {mediaBlock}
      </div>
    );
  }
  return (
    <div className={`grid gap-8 lg:grid-cols-2 lg:items-center ${position === 'left' ? 'lg:flex-row-reverse' : ''}`}>
      {position === 'left' ? <>{mediaBlock}{contentBlock}</> : <>{contentBlock}{mediaBlock}</>}
    </div>
  );
}
