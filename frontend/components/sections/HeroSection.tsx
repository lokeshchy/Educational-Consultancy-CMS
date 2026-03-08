'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import MediaRenderer from '@/components/ui/MediaRenderer';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import type { HeroSection as HeroSectionType } from '@/lib/api';

interface Props {
  section: HeroSectionType & { __component: string };
}

export default function HeroSection({ section }: Props) {
  const fullscreen = section.fullscreen_background_enabled !== false;
  const mediaUrl = section.media_file?.data?.attributes?.url;
  const overlayClass = section.overlay_style === 'glassmorphism_blur' ? 'backdrop-blur-sm bg-white/10' : section.overlay_style === 'dark_transparent_gradient' ? 'bg-gradient-to-b from-black/50 to-transparent' : '';

  return (
    <div className={`relative overflow-hidden ${fullscreen ? 'min-h-[80vh] flex items-center' : ''}`}>
      {mediaUrl && (
        <div className="absolute inset-0">
          <MediaRenderer
            mediaType={section.media_type}
            mediaFile={section.media_file}
            alt="Hero"
            fill
            className="object-cover w-full h-full"
            videoOptions={{ autoPlay: true, muted: true, loop: true, playsInline: true, controls: false }}
          />
        </div>
      )}
      {section.overlay_style && section.overlay_style !== 'none' && (
        <div className={`absolute inset-0 ${overlayClass}`} aria-hidden />
      )}
      <div className="relative z-10 mx-auto max-w-4xl px-4 py-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="prose prose-lg prose-invert max-w-none">
            <RichTextDisplay content={typeof section.main_heading === 'string' ? section.main_heading : ''} />
          </div>
          {section.tagline && (
            <div className="mt-4 text-lg opacity-90">
              <RichTextDisplay content={typeof section.tagline === 'string' ? section.tagline : ''} />
            </div>
          )}
          {section.call_to_action_text && section.call_to_action_url && (
            <div className="mt-8">
              <Link
                href={section.call_to_action_url}
                className="inline-flex rounded-lg bg-blue-600 px-6 py-3 text-white shadow-lg transition hover:bg-blue-700"
              >
                {section.call_to_action_text}
              </Link>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
