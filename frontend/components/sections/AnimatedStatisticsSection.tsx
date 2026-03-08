'use client';

import React from 'react';
import AnimatedCounter from '@/components/ui/AnimatedCounter';
import type { AnimatedStatisticsSection as AnimatedStatisticsSectionType } from '@/lib/api';

interface Props {
  section: AnimatedStatisticsSectionType & { __component: string };
}

export default function AnimatedStatisticsSection({ section }: Props) {
  const list = section.statistics_list ?? [];
  const animationType = section.animation_type || 'count_up_on_scroll';

  return (
    <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
      {list.map((stat, i) => (
        <div key={i} className="rounded-xl border border-gray-200 bg-white p-6 text-center shadow-sm">
          {animationType === 'count_up_on_scroll' ? (
            <div className="text-3xl font-bold text-gray-900">
              <AnimatedCounter value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
            </div>
          ) : (
            <div className="text-3xl font-bold text-gray-900">{stat.prefix}{stat.value}{stat.suffix}</div>
          )}
          <p className="mt-2 text-sm text-gray-600">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
