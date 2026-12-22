import type { Metadata } from 'next';
import { Suspense } from 'react';
import { AppIconMaker } from '@/components/AppIconMaker';
import './app-icon.css';

export const metadata: Metadata = {
  title: 'App icon maker',
  description: 'Turn any Glazed icon or your own SVG into a full app icon set: favicon.ico, Apple touch icon, maskable web app icons, a 1024 px App Store icon and Android adaptive icons, in one zip.',
  alternates: { canonical: '/app-icon/' },
};

export default function AppIconPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1 className="display">App icon maker</h1>
        <p className="lede">Pick a tile and download every file your site or app needs for its icon. It is all made in your browser.</p>
      </div>
      <Suspense fallback={<div style={{ minHeight: 900 }} />}>
        <AppIconMaker />
      </Suspense>
    </div>
  );
}
