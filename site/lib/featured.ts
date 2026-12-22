// The few icons that kits, demos and toasts show, so those parts never load the full set.
// The list lives in scripts/sync.mjs; a name missing from it fails the build here.
import records from './generated/featured.json';
import type { Icon } from './tile';

const byName = records as unknown as Record<string, Icon>;
export const featured = (name: string): Icon | undefined => (Object.hasOwn(byName, name) ? byName[name] : undefined);
export function icon(name: string): Icon {
  const ic = featured(name);
  if (!ic) throw new Error(`"${name}" is not in featured.json; add it to FEATURED in scripts/sync.mjs`);
  return ic;
}
