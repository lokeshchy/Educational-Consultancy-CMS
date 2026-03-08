import Head from 'next/head';
import { useState } from 'react';
import { getLayoutData } from '@/lib/getLayoutData';
import type { GetStaticPropsResult } from 'next';
import type { LayoutData } from '@/lib/getLayoutData';

interface ContactPageProps {
  layoutData: LayoutData;
}

export default function ContactPage({ layoutData }: ContactPageProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', subject: '', message: '' });
  const settings = layoutData?.globalSettings;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Integrate with Formspree, serverless function, or Strapi form endpoint as needed.
    setSubmitted(true);
  };

  return (
    <>
      <Head>
        <title>Contact Us | Achievement Education and Visa Services</title>
        <meta name="description" content="Get in touch with our team." />
      </Head>
      <section className="py-16">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          <h1 className="text-3xl font-bold text-gray-900">Contact Us</h1>
          <p className="mt-2 text-gray-600">We would love to hear from you.</p>
          {settings && (
            <div className="mt-6 text-sm text-gray-600">
              <p>Email: <a href={`mailto:${settings.contact_email}`} className="text-blue-600 hover:underline">{settings.contact_email}</a></p>
              <p>Phone: <a href={`tel:${settings.phone_number}`} className="text-blue-600 hover:underline">{settings.phone_number}</a></p>
              {settings.office_address && <p className="mt-2 whitespace-pre-wrap">{settings.office_address}</p>}
            </div>
          )}
          {submitted ? (
            <p className="mt-8 rounded-lg bg-green-50 p-4 text-green-800">Thank you. We will get back to you soon.</p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
                <input id="name" name="name" type="text" required value={formState.name} onChange={(e) => setFormState((s) => ({ ...s, name: e.target.value }))} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
                <input id="email" name="email" type="email" required value={formState.email} onChange={(e) => setFormState((s) => ({ ...s, email: e.target.value }))} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700">Subject</label>
                <input id="subject" name="subject" type="text" value={formState.subject} onChange={(e) => setFormState((s) => ({ ...s, subject: e.target.value }))} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700">Message</label>
                <textarea id="message" name="message" rows={4} required value={formState.message} onChange={(e) => setFormState((s) => ({ ...s, message: e.target.value }))} className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500" />
              </div>
              <button type="submit" className="rounded-lg bg-blue-600 px-6 py-2 text-white hover:bg-blue-700">Send</button>
            </form>
          )}
        </div>
      </section>
    </>
  );
}

export async function getStaticProps(): Promise<GetStaticPropsResult<ContactPageProps>> {
  const layoutData = await getLayoutData();
  return { props: { layoutData }, revalidate: 60 };
}
