'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { getStrapiMediaUrl } from '@/lib/api';
import type { UniversityGridSection as UniversityGridSectionType } from '@/lib/api';

interface Props {
  section: UniversityGridSectionType & { __component: string };
}

export default function UniversityGridSection({ section }: Props) {
  const dataList = section.universities_to_display?.data ?? [];
  const limit = section.display_limit;
  const displayList = limit ? dataList.slice(0, limit) : dataList;
  const hoverEffect = section.card_hover_effect || 'none';

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {displayList.map(({ id, attributes: uni }) => {
        const logoUrl = uni.logo?.data?.attributes?.url ? getStrapiMediaUrl(uni.logo.data.attributes.url) : null;
        const card = (
          <Link href={`/universities/${uni.slug}`} className="group block overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            {logoUrl && (
              <div className="relative h-16 w-full">
                <Image src={logoUrl} alt={uni.name} fill className="object-contain object-left" unoptimized={logoUrl.startsWith('http://localhost')} />
              </div>
            )}
            <h3 className="mt-4 text-lg font-semibold text-gray-900 group-hover:text-blue-600">{uni.name}</h3>
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{uni.description_short}</p>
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
  );
}
