import Head from 'next/head';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { getLayoutData } from '@/lib/getLayoutData';
import { fetchApi, getStrapiMediaUrl } from '@/lib/api';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';
import type { University, Location, Program } from '@/lib/api';

interface UniversitiesPageProps {
  layoutData: LayoutData;
  universities: Array<{ id: number; attributes: University }>;
  locations: Array<{ id: number; attributes: Location }>;
}

export default function UniversitiesPage({ layoutData, universities, locations }: UniversitiesPageProps) {
  const [countryFilter, setCountryFilter] = useState<string>('');
  const [programFilter, setProgramFilter] = useState<string>('');

  const programsList = useMemo(() => {
    const set = new Set<string>();
    universities.forEach((u) => {
      u.attributes.key_programs_offered?.data?.forEach((p) => set.add(p.attributes.name));
    });
    return Array.from(set);
  }, [universities]);

  const filtered = useMemo(() => {
    return universities.filter((u) => {
      const loc = u.attributes.location?.data?.attributes;
      const country = loc?.country ?? '';
      const programs = u.attributes.key_programs_offered?.data?.map((p) => p.attributes.name) ?? [];
      if (countryFilter && country !== countryFilter) return false;
      if (programFilter && !programs.includes(programFilter)) return false;
      return true;
    });
  }, [universities, countryFilter, programFilter]);

  return (
    <>
      <Head>
        <title>Universities | Achievement Education and Visa Services</title>
        <meta name="description" content="Browse universities and institutions we partner with." />
      </Head>
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Universities</h1>
          <p className="mt-2 text-gray-600">Filter by location and program.</p>

          <div className="mt-8 flex flex-wrap gap-4">
            <select
              value={countryFilter}
              onChange={(e) => setCountryFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">All countries</option>
              {locations.map((l) => (
                <option key={l.id} value={l.attributes.country}>{l.attributes.country}</option>
              ))}
            </select>
            <select
              value={programFilter}
              onChange={(e) => setProgramFilter(e.target.value)}
              className="rounded-lg border border-gray-300 px-3 py-2 text-sm"
            >
              <option value="">All programs</option>
              {programsList.map((name) => (
                <option key={name} value={name}>{name}</option>
              ))}
            </select>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map(({ id, attributes: uni }) => {
              const logoUrl = uni.logo?.data?.attributes?.url ? getStrapiMediaUrl(uni.logo.data.attributes.url) : null;
              return (
                <Link key={id} href={`/universities/${uni.slug}`} className="group block overflow-hidden rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition hover:shadow-md">
                  {logoUrl && (
                    <div className="relative h-16 w-full">
                      <Image src={logoUrl} alt={uni.name} fill className="object-contain object-left" unoptimized={logoUrl.startsWith('http://localhost')} />
                    </div>
                  )}
                  <h2 className="mt-4 text-lg font-semibold text-gray-900 group-hover:text-blue-600">{uni.name}</h2>
                  <p className="mt-2 text-sm text-gray-600 line-clamp-2">{uni.description_short}</p>
                  {uni.location?.data?.attributes && (
                    <p className="mt-2 text-xs text-gray-500">{uni.location.data.attributes.country}{uni.location.data.attributes.city ? `, ${uni.location.data.attributes.city}` : ''}</p>
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<UniversitiesPageProps>> {
  const layoutData = await getLayoutData();
  let universities: UniversitiesPageProps['universities'] = [];
  let locations: UniversitiesPageProps['locations'] = [];
  try {
    const [uRes, lRes] = await Promise.all([
      fetchApi<{ data: UniversitiesPageProps['universities'] }>('/universities?populate=*'),
      fetchApi<{ data: UniversitiesPageProps['locations'] }>('/locations'),
    ]);
    universities = uRes.data ?? [];
    locations = lRes.data ?? [];
  } catch {
    //
  }
  return { props: { layoutData, universities, locations }, revalidate: 60 };
}
