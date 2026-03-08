'use client';

import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import type { PageSection, SectionCommon } from '@/lib/api';
import HeroSection from './sections/HeroSection';
import RichTextContentSection from './sections/RichTextContentSection';
import MediaGallerySection from './sections/MediaGallerySection';
import ServiceGridSection from './sections/ServiceGridSection';
import TestimonialCarouselSection from './sections/TestimonialCarouselSection';
import UniversityGridSection from './sections/UniversityGridSection';
import TeamMembersSection from './sections/TeamMembersSection';
import FAQAccordionSection from './sections/FAQAccordionSection';
import CallToActionBlockSection from './sections/CallToActionBlockSection';
import BlogPostsGridSection from './sections/BlogPostsGridSection';
import AnimatedStatisticsSection from './sections/AnimatedStatisticsSection';
import CustomCodeSection from './sections/CustomCodeSection';
import TimelineSection from './sections/TimelineSection';
import ComparisonTableSection from './sections/ComparisonTableSection';
import RichTextWithImageSection from './sections/RichTextWithImageSection';

const SECTION_MAP: Record<string, React.ComponentType<{ section: PageSection }>> = {
  'section.hero': HeroSection as React.ComponentType<{ section: PageSection }>,
  'section.rich-text-content': RichTextContentSection as React.ComponentType<{ section: PageSection }>,
  'section.media-gallery': MediaGallerySection as React.ComponentType<{ section: PageSection }>,
  'section.service-grid': ServiceGridSection as React.ComponentType<{ section: PageSection }>,
  'section.testimonial-carousel': TestimonialCarouselSection as React.ComponentType<{ section: PageSection }>,
  'section.university-grid': UniversityGridSection as React.ComponentType<{ section: PageSection }>,
  'section.team-members': TeamMembersSection as React.ComponentType<{ section: PageSection }>,
  'section.faq-accordion': FAQAccordionSection as React.ComponentType<{ section: PageSection }>,
  'section.call-to-action-block': CallToActionBlockSection as React.ComponentType<{ section: PageSection }>,
  'section.blog-posts-grid': BlogPostsGridSection as React.ComponentType<{ section: PageSection }>,
  'section.animated-statistics': AnimatedStatisticsSection as React.ComponentType<{ section: PageSection }>,
  'section.custom-code': CustomCodeSection as React.ComponentType<{ section: PageSection }>,
  'section.timeline': TimelineSection as React.ComponentType<{ section: PageSection }>,
  'section.comparison-table': ComparisonTableSection as React.ComponentType<{ section: PageSection }>,
  'section.rich-text-with-image': RichTextWithImageSection as React.ComponentType<{ section: PageSection }>,
};

function getPaddingClass(padding?: string) {
  const map: Record<string, string> = {
    none: 'py-0',
    sm: 'py-8',
    md: 'py-12',
    lg: 'py-16',
    xl: 'py-20',
    '2xl': 'py-24',
    '3xl': 'py-28',
  };
  return map[padding || ''] ?? 'py-12';
}

function getBackgroundStyle(common: SectionCommon) {
  const bg = common.background_style;
  if (!bg || bg.type === 'none') return {};
  if (bg.type === 'plain_color' && bg.color_start) {
    return { backgroundColor: bg.color_start };
  }
  if (bg.type === 'soft_gradient_mesh' && bg.color_start && bg.color_end) {
    return { background: `linear-gradient(135deg, ${bg.color_start}, ${bg.color_end})` };
  }
  return {};
}

function getAnimationVariants(anim?: SectionCommon['animation_on_scroll']) {
  if (!anim || anim.type === 'none') return undefined;
  const duration = (anim.duration ?? 600) / 1000;
  const delay = (anim.delay ?? 0) / 1000;
  const base = { transition: { duration, delay } };
  switch (anim.type) {
    case 'fade_in':
      return { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: anim.play_once ?? true }, ...base };
    case 'slide_left':
      return { initial: { opacity: 0, x: -40 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: anim.play_once ?? true }, ...base };
    case 'slide_right':
      return { initial: { opacity: 0, x: 40 }, whileInView: { opacity: 1, x: 0 }, viewport: { once: anim.play_once ?? true }, ...base };
    case 'scale_up':
      return { initial: { opacity: 0, scale: 0.95 }, whileInView: { opacity: 1, scale: 1 }, viewport: { once: anim.play_once ?? true }, ...base };
    default:
      return { initial: { opacity: 0 }, whileInView: { opacity: 1 }, viewport: { once: true }, ...base };
  }
}

interface DynamicSectionRendererProps {
  sections: PageSection[] | undefined;
}

/**
 * Iterates over page_sections, skips hidden ones, applies common styling and scroll animation, and renders the correct section component.
 */
export default function DynamicSectionRenderer({ sections }: DynamicSectionRendererProps) {
  if (!sections || !sections.length) return null;

  return (
    <>
      {sections.map((section, index) => {
        if (section.hidden) return null;
        const Component = SECTION_MAP[section.__component];
        if (!Component) return null;

        const common = section as SectionCommon;
        const paddingClass = getPaddingClass(common.padding_top) + ' ' + getPaddingClass(common.padding_bottom);
        const backgroundStyle = getBackgroundStyle(common);
        const textColorPrimary = common.text_color_primary ? { color: common.text_color_primary } : {};
        const accentColor = common.accent_color ? { ['--color-accent' as string]: common.accent_color } : {};
        const animationVariants = getAnimationVariants(common.animation_on_scroll);
        const sectionId = common.section_id ? { id: common.section_id } : {};
        const glassClass = common.enable_glassmorphism ? 'backdrop-blur-md bg-white/30' : '';
        const sectionClassName = `relative ${paddingClass} ${glassClass} px-4 sm:px-6 lg:px-8`.trim();

        const content = <Component section={section} />;

        if (animationVariants && (animationVariants.initial || animationVariants.whileInView)) {
          return (
            <motion.section
              key={index}
              {...sectionId}
              className={sectionClassName}
              style={{ ...backgroundStyle, ...textColorPrimary, ...accentColor }}
              initial={animationVariants.initial}
              whileInView={animationVariants.whileInView}
              viewport={animationVariants.viewport}
              transition={animationVariants.transition}
            >
              <div className="mx-auto max-w-7xl">
                {common.section_heading && <h2 className="mb-2 text-2xl font-bold">{common.section_heading}</h2>}
                {common.section_subheading && <p className="mb-6 text-gray-600">{common.section_subheading}</p>}
                {content}
              </div>
            </motion.section>
          );
        }

        return (
          <section key={index} {...sectionId} className={sectionClassName} style={{ ...backgroundStyle, ...textColorPrimary, ...accentColor }}>
            <div className="mx-auto max-w-7xl">
              {common.section_heading && <h2 className="mb-2 text-2xl font-bold">{common.section_heading}</h2>}
              {common.section_subheading && <p className="mb-6 text-gray-600">{common.section_subheading}</p>}
              {content}
            </div>
          </section>
        );
      })}
    </>
  );
}
