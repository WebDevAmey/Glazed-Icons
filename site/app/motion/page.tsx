import type { Metadata } from 'next';
import { MotionLab } from './MotionLab';
import './motion-page.css';

export const metadata: Metadata = {
  title: 'Motion',
  description: 'Living tiles: a sheen on hover, a press that dips the gloss, glyph morphs, a loading rim and a success state. Every one respects reduced motion.',
  alternates: { canonical: '/motion/' },
};

export default function MotionPage() {
  return (
    <div className="container">
      <div className="page-head">
        <h1 className="display">Living tiles</h1>
        <p className="lede">The motion comes from the material. Light sweeps across the glass, the gloss dips when you press, and the glyph changes inside a tile that stays still.</p>
      </div>
      <MotionLab />
    </div>
  );
}
