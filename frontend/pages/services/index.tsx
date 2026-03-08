import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';

interface ServicesPageProps {
  layoutData: LayoutData;
  services: Array<{ id: number; attributes: { name: string; slug: string; short_description: string; icon?: { data: { attributes: { url: string } } } } }>;
}

export default function ServicesPage({ layoutData, services }: ServicesPageProps) {
  return (
    <>
      <Head>
        <title>Our Services | Achievement Education and Visa Services</title>
        <meta name="description" content="Explore our education consultancy and visa services for students and professionals." />
      </Head>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Our Services</h1>
          <p className="mt-2 text-gray-600">Comprehensive support for your education and visa journey.</p>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(({ id, attributes: s }) => {
              const iconUrl = s.icon?.data?.attributes?.url ? getStrapiMediaUrl(s.icon.data.attributes.url) : null;
              return (
                <Link key={id} href={`/services/${s.slug}`} className="group block overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                  {iconUrl && <div className="relative mb-4 h-12 w-12"><Image src={iconUrl} alt="" width={48} height={48} unoptimized={iconUrl.startsWith('http://localhost')} /></div>}
                  <h2 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600">{s.name}</h2>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">{s.short_description}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<ServicesPageProps>> {
  const layoutData = await getLayoutData();
  let services: ServicesPageProps['services'] = [];
  try {
    const res = await fetchApi<{ data: ServicesPageProps['services'] }>('/services');
    services = res.data ?? [];
  } catch {
    // no services yet
  }
  return { props: { layoutData, services }, revalidate: 60 };
}
