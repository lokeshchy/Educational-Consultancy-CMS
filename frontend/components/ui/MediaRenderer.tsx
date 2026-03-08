import React from 'react';
import Image from 'next/image';
import { getStrapiMediaUrl } from '@/lib/api';
import type { StrapiMedia } from '@/lib/api';

interface MediaRendererProps {
  mediaType: 'image' | 'video';
  mediaFile: { data: { attributes: StrapiMedia } };
  alt?: string;
  className?: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  /** For video: show controls, autoplay, etc. */
  videoOptions?: { autoPlay?: boolean; muted?: boolean; loop?: boolean; playsInline?: boolean; controls?: boolean };
}

/**
 * Renders either an image (next/image) or video based on media_type from Strapi.
 */
export default function MediaRenderer({
  mediaType,
  mediaFile,
  alt = '',
  className = '',
  fill,
  width,
  height,
  priority,
  videoOptions = { autoPlay: true, muted: true, loop: true, playsInline: true, controls: false },
}: MediaRendererProps) {
  const url = mediaFile?.data?.attributes?.url ? getStrapiMediaUrl(mediaFile.data.attributes.url) : null;
  if (!url) return null;

  if (mediaType === 'video') {
    return (
      <video
        className={className}
        autoPlay={videoOptions.autoPlay}
        muted={videoOptions.muted}
        loop={videoOptions.loop}
        playsInline={videoOptions.playsInline}
        controls={videoOptions.controls}
        preload="metadata"
      >
        <source src={url} type="video/mp4" />
      </video>
    );
  }

  return (
    <Image
      src={url}
      alt={alt || mediaFile?.data?.attributes?.alternativeText || ''}
      className={className}
      fill={fill}
      width={!fill ? width ?? 800 : undefined}
      height={!fill ? height ?? 600 : undefined}
      priority={priority}
      unoptimized={url.startsWith('http://localhost')}
      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
    />
  );
}
