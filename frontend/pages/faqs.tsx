import Head from 'next/head';
import { useState } from 'react';
import RichTextDisplay from '@/components/ui/RichTextDisplay';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi } from '@/lib/api';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { FAQ } from '@/lib/api';

interface FAQsPageProps {
  layoutData: LayoutData;
  faqs: FAQ[];
}

export default function FAQsPage({ layoutData, faqs }: FAQsPageProps) {
  const [openId, setOpenId] = useState<number | null>(faqs[0]?.id ?? null);
  const byCategory = faqs.reduce((acc, faq) => {
    const cat = faq.category || 'General';
    if (!acc[cat]) acc[cat] = []; acc[cat].push(faq); return acc;
  }, {} as Record<string, FAQ[]>);

  return (
    <>
      <Head>
        <title>FAQs | Achievement Education and Visa Services</title>
        <meta name="description" content="Frequently asked questions about our services." />
      </Head>
      <section className="py-16">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Frequently Asked Questions</h1>
          <p className="mt-2 text-gray-600">Find answers to common questions.</p>
          <div className="mt-12 space-y-8">
            {Object.entries(byCategory).map(([category, list]) => (
              <div key={category}>
                <h2 className="text-xl font-semibold text-gray-900">{category}</h2>
                <div className="mt-4 space-y-2">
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
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<FAQsPageProps>> {
  const layoutData = await getLayoutData();
  let faqs: FAQ[] = [];
  try {
    const res = await fetchApi<{ data: Array<{ id: number; attributes: FAQ }> }>('/faqs');
    faqs = (res.data ?? []).map((d) => ({ id: d.id, ...d.attributes }));
  } catch {
    //
  }
  return { props: { layoutData, faqs }, revalidate: 60 };
}
