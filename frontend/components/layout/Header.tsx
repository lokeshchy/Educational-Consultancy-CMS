import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import type { LayoutData } from '@/lib/getLayoutData';
import { getStrapiMediaUrl } from '@/lib/api';

interface HeaderProps {
  layoutData?: LayoutData | null;
}

export default function Header({ layoutData }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const settings = layoutData?.globalSettings;
  const pages = layoutData?.pages ?? [];
  const logoUrl = settings?.logo_light_mode?.data?.attributes?.url
    ? getStrapiMediaUrl(settings.logo_light_mode.data.attributes.url)
    : null;
  const siteName = settings?.site_name ?? 'Achievement Education';

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2">
          {logoUrl ? (
            <Image
              src={logoUrl}
              alt={siteName}
              width={160}
              height={48}
              className="h-10 w-auto object-contain"
              unoptimized={logoUrl.startsWith('http://localhost')}
            />
          ) : (
            <span className="text-xl font-semibold text-gray-900">{siteName}</span>
          )}
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-600 hover:text-gray-900">Home</Link>
          {pages.filter((p) => !['home'].includes(p.slug)).map((p) => (
            <Link key={p.slug} href={p.slug === 'home' ? '/' : `/${p.slug}`} className="text-gray-600 hover:text-gray-900">
              {p.title}
            </Link>
          ))}
          <Link href="/services" className="text-gray-600 hover:text-gray-900">Services</Link>
          <Link href="/universities" className="text-gray-600 hover:text-gray-900">Universities</Link>
          <Link href="/blog" className="text-gray-600 hover:text-gray-900">Blog</Link>
          <Link href="/testimonials" className="text-gray-600 hover:text-gray-900">Testimonials</Link>
          <Link href="/faqs" className="text-gray-600 hover:text-gray-900">FAQs</Link>
          <Link href="/contact" className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">Contact</Link>
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          className="md:hidden rounded-md p-2 text-gray-600 hover:bg-gray-100"
          onClick={() => setMobileMenuOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            {mobileMenuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 py-4">
          <nav className="flex flex-col gap-2">
            <Link href="/" className="py-2 text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Home</Link>
            {pages.filter((p) => p.slug !== 'home').map((p) => (
              <Link key={p.slug} href={`/${p.slug}`} className="py-2 text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>{p.title}</Link>
            ))}
            <Link href="/services" className="py-2 text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Services</Link>
            <Link href="/universities" className="py-2 text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Universities</Link>
            <Link href="/blog" className="py-2 text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Blog</Link>
            <Link href="/testimonials" className="py-2 text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>Testimonials</Link>
            <Link href="/faqs" className="py-2 text-gray-600 hover:text-gray-900" onClick={() => setMobileMenuOpen(false)}>FAQs</Link>
            <Link href="/contact" className="py-2 font-medium text-blue-600" onClick={() => setMobileMenuOpen(false)}>Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}
