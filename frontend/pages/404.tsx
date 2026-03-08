import Head from 'next/head';
import Link from 'next/link';

export default function Custom404() {
  return (
    <>
      <Head>
        <title>Page not found | Achievement Education</title>
      </Head>
      <section className="flex min-h-[60vh] flex-col items-center justify-center px-4">
        <h1 className="text-4xl font-bold text-gray-900">404</h1>
        <p className="mt-2 text-gray-600">The page you are looking for does not exist.</p>
        <Link href="/" className="mt-6 text-blue-600 hover:underline">Back to home</Link>
      </section>
    </>
  );
}
