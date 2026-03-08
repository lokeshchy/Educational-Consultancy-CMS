'use client';

import React, { useState } from 'react';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import type { FAQAccordionSection as FAQAccordionSectionType } from '@/lib/api';

interface Props {
  section: FAQAccordionSectionType & { __component: string };
}

export default function FAQAccordionSection({ section }: Props) {
  const dataList = section.faqs_to_display?.data ?? [];
  const category = section.filter_by_category;
  let list = dataList.map((d) => ({ id: d.id, ...d.attributes }));
  if (category) list = list.filter((faq) => faq.category === category);
  const [openId, setOpenId] = useState<number | null>(list[0]?.id ?? null);

  return (
    <div className="mx-auto max-w-3xl space-y-2">
      {list.map((faq) => (
        <div key={faq.id} className="overflow-hidden rounded-lg border border-gray-200 bg-white">
          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-3 text-left font-medium text-gray-900 hover:bg-gray-50"
            onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
            aria-expanded={openId === faq.id}
          >
            {faq.question}
            <span className="text-gray-500">{openId === faq.id ? '−' : '+'}</span>
          </button>
          {openId === faq.id && (
            <div className="border-t border-gray-200 px-4 py-3 text-gray-600">
              <RichTextDisplay content={faq.answer} />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
