import React from 'react';
import Link from 'next/link';
import type { LayoutData } from '@/lib/getLayoutData';
import { getStrapiMediaUrl } from '@/lib/api';

interface FooterProps {
  layoutData?: LayoutData | null;
}

export default function Footer({ layoutData }: FooterProps) {
  const settings = layoutData?.globalSettings;
  const pages = layoutData?.pages ?? [];
  const siteName = settings?.site_name ?? 'Achievement Education';
  const copyright = settings?.copyright_text ?? `© ${new Date().getFullYear()} ${siteName}. All rights reserved.`;
  const email = settings?.contact_email;
  const phone = settings?.phone_number;
  const socialLinks = settings?.social_media_links ?? [];
  const privacyPage = pages.find((p) => p.slug === 'privacy-policy');
  const termsPage = pages.find((p) => p.slug === 'terms-of-service');

  return (
    <footer className="border-t border-gray-200 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">{siteName}</h3>
            <p className="mt-2 text-sm text-gray-600">Education and Visa Services</p>
            {email && (
              <a href={`mailto:${email}`} className="mt-2 block text-sm text-blue-600 hover:underline">{email}</a>
            )}
            {phone && (
              <a href={`tel:${phone}`} className="mt-1 block text-sm text-blue-600 hover:underline">{phone}</a>
            )}
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">Quick links</h3>
            <ul className="mt-2 space-y-2">
              <li><Link href="/" className="text-sm text-gray-600 hover:text-gray-900">Home</Link></li>
              {pages.filter((p) => !['home', 'privacy-policy', 'terms-of-service'].includes(p.slug)).map((p) => (
                <li key={p.slug}><Link href={`/${p.slug}`} className="text-sm text-gray-600 hover:text-gray-900">{p.title}</Link></li>
              ))}
              <li><Link href="/services" className="text-sm text-gray-600 hover:text-gray-900">Services</Link></li>
              <li><Link href="/universities" className="text-sm text-gray-600 hover:text-gray-900">Universities</Link></li>
              <li><Link href="/blog" className="text-sm text-gray-600 hover:text-gray-900">Blog</Link></li>
              <li><Link href="/contact" className="text-sm text-gray-600 hover:text-gray-900">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">Legal</h3>
            <ul className="mt-2 space-y-2">
              {privacyPage && <li><Link href="/privacy-policy" className="text-sm text-gray-600 hover:text-gray-900">Privacy Policy</Link></li>}
              {termsPage && <li><Link href="/terms-of-service" className="text-sm text-gray-600 hover:text-gray-900">Terms of Service</Link></li>}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-900">Follow us</h3>
            <div className="mt-2 flex gap-4">
              {socialLinks.map((s, i) => (
                <a key={i} href={s.url} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-gray-900">
                  {s.platform_name || 'Link'}
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-8 border-t border-gray-200 pt-8 text-center text-sm text-gray-500">
          {copyright}
        </div>
      </div>
    </footer>
  );
}
