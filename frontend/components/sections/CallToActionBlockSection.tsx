'use client';

import React from 'react';
import Link from 'next/link';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import type { CallToActionBlockSection as CallToActionBlockSectionType } from '@/lib/api';

interface Props {
  section: CallToActionBlockSectionType & { __component: string };
}

export default function CallToActionBlockSection({ section }: Props) {
  const buttonStyle = section.button_style || 'standard';
  const baseClass = 'inline-flex rounded-lg px-6 py-3 font-medium transition';
  const styleClass = buttonStyle === 'glassmorphism' ? 'bg-white/30 backdrop-blur border border-white/50 hover:bg-white/50' : buttonStyle === 'neumorphism' ? 'bg-gray-100 shadow-neu hover:shadow-neu-inset' : 'bg-blue-600 text-white hover:bg-blue-700';

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 text-center">
      {section.description && <RichTextDisplay content={section.description} className="mb-6" />}
      <Link href={section.call_to_action_url} className={`${baseClass} ${styleClass}`}>
        {section.call_to_action_text}
      </Link>
    </div>
  );
}
