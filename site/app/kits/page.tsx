import type { Metadata } from 'next';
import { SITE } from '@/lib/icons';
import { KITS } from '@/lib/kits';
import { KitGallery } from '@/components/KitGallery';

export const metadata: Metadata = {
  title: 'Kits',
  description: `${KITS.length} ready-made sets of ${SITE.name}: feature grids, app launchers, onboarding steps, settings menus, commerce and empty states. Copy the code or download the SVGs.`,
  alternates: { canonical: '/kits/' },
};

export default function Kits() {
  return (
    <div className="container">
      <div className="page-head">
        <h1 className="display">Kits</h1>
        <p className="lede">
          {KITS.length} sets of icons for the screens people look at most: feature grids, launchers, onboarding,
          settings and empty states. Pick a finish, then copy the code or download the files.
        </p>
        <pre className="kit-install"><code>{`import { kits, kit } from '${SITE.pkg}/kits';`}</code></pre>
      </div>
      <KitGallery />
    </div>
  );
}
