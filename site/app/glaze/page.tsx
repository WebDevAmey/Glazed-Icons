import type { Metadata } from 'next';
import { GlazeAny } from '@/components/GlazeAny';
import './glaze.css';

export const metadata: Metadata = {
  title: 'Glaze any icon',
  description: 'Drop in any SVG, paste markup or pick an outline glyph, and get it back as a glossy Glazed tile. Download SVG, PNG or React, or a whole batch as a zip.',
  alternates: { canonical: '/glaze/' },
};

export default function GlazePage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1 className="display">Glaze any icon</h1>
        <p className="lede">Bring your own SVG and give it the same finish as the built-in set. Everything runs in your browser.</p>
      </div>
      <GlazeAny />
      <p className="glz-credit">
        The glyph picker uses outline icons from <a href="https://tabler.io/icons" target="_blank" rel="noopener">Tabler Icons</a>, MIT licence, Copyright (c) 2020-2024 Paweł Kuna.
      </p>
    </div>
  );
}
