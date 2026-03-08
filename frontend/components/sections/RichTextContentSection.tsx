'use client';

import React from 'react';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import type { RichTextContentSection as RichTextContentSectionType } from '@/lib/api';

interface Props {
  section: RichTextContentSectionType & { __component: string };
}

export default function RichTextContentSection({ section }: Props) {
  const align = section.text_alignment === 'center' ? 'text-center' : section.text_alignment === 'right' ? 'text-right' : 'text-left';
  const typography = section.typography_style === 'large_bold_heading_thin_body' ? 'text-lg' : '';

  return (
    <div className={`${align} ${typography}`}>
      <RichTextDisplay content={section.content || ''} />
    </div>
  );
}
