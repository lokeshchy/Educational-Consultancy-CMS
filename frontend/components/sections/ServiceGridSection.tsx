'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { getStrapiMediaUrl } from '@/lib/api';
import type { ServiceGridSection as ServiceGridSectionType } from '@/lib/api';

interface Props {
  section: ServiceGridSectionType & { __component: string };
}

export default function ServiceGridSection({ section }: Props) {
  const dataList = section.services_to_display?.data ?? [];
  const limit = section.display_limit;
  const displayList = limit ? dataList.slice(0, limit) : dataList;
  const hoverEffect = section.card_hover_effect || 'none';

  return (
    <>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {displayList.map(({ id, attributes: service }) => {
        const iconUrl = service.icon?.data?.attributes?.url ? getStrapiMediaUrl(service.icon.data.attributes.url) : null;
        const card = (
          <Link href={`/services/${service.slug}`} className="group block overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
            {iconUrl && (
              <div className="mb-4 h-12 w-12">
                <Image src={iconUrl} alt="" width={48} height={48} unoptimized={iconUrl.startsWith('http://localhost')} />
              </div>
            )}
            <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">{service.name}</h3>
            <p className="mt-2 text-sm text-gray-600 line-clamp-2">{service.short_description}</p>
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
      {section.link_to_services_page_text && section.link_to_services_page_url && (
        <div className="mt-8 text-center">
          <Link href={section.link_to_services_page_url} className="text-blue-600 hover:underline">
            {section.link_to_services_page_text}
          </Link>
        </div>
      )}
    </>
  );
}
