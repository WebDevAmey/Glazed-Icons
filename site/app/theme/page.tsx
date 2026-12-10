import type { Metadata } from 'next';
import { SITE } from '@/lib/icons';
import { ThemeStudio } from './ThemeStudio';
import './theme.css';

export const metadata: Metadata = {
  title: 'A theme from one colour',
  description: `Pick one brand colour and get all ${SITE.count} Glazed icons as a matching theme: CSS variables, a Tailwind v4 block, design tokens and SVGs.`,
  alternates: { canonical: '/theme/' },
};

export default function ThemePage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1 className="display">A theme from one colour</h1>
        <p className="lede">Pick your brand colour. Primary icons take it, the rest take its neighbours at the same lightness, and the glyph colour follows for contrast.</p>
      </div>
      <ThemeStudio />
    </div>
  );
}
