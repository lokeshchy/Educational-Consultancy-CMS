import type { AppProps } from 'next/app';
import '@/styles/globals.css';
import MainLayout from '@/components/layout/MainLayout';

export default function App({ Component, pageProps }: AppProps) {
  return (
    <MainLayout layoutData={pageProps.layoutData}>
      <Component {...pageProps} />
    </MainLayout>
  );
}
