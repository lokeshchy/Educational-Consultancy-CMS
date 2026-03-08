'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getStrapiMediaUrl } from '@/lib/api';
import type { TeamMembersSection as TeamMembersSectionType } from '@/lib/api';

interface Props {
  section: TeamMembersSectionType & { __component: string };
}

export default function TeamMembersSection({ section }: Props) {
  const dataList = section.team_members_to_display?.data ?? [];
  const limit = section.display_limit;
  const displayList = limit ? dataList.slice(0, limit) : dataList;
  const hoverEffect = section.card_hover_effect || 'none';

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
      {displayList.map(({ id, attributes: member }) => {
        const photoUrl = member.photo?.data?.attributes?.url ? getStrapiMediaUrl(member.photo.data.attributes.url) : null;
        const card = (
          <div className="overflow-hidden rounded-xl border border-gray-200 bg-white text-center shadow-sm">
            {photoUrl && (
              <div className="relative aspect-square">
                <Image src={photoUrl} alt={member.name} fill className="object-cover" unoptimized={photoUrl.startsWith('http://localhost')} />
              </div>
            )}
            <div className="p-4">
              <h3 className="text-lg font-semibold text-gray-900">{member.name}</h3>
              <p className="text-sm text-blue-600">{member.title}</p>
              <div className="mt-2 text-sm text-gray-600">
                <RichTextDisplay content={member.bio} />
              </div>
              {member.linkedin_url && (
                <a href={member.linkedin_url} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-sm text-blue-600 hover:underline">LinkedIn</a>
              )}
            </div>
          </div>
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
