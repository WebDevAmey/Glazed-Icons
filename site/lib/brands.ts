// People search icon sets for company logos. This set has none (see LICENSES.md), so a search
// that names one gets an answer instead of a guess.
const BRANDS = ['Airbnb', 'Amazon', 'Android', 'Angular', 'Apple', 'Behance', 'Bitbucket', 'Bluesky', 'Discord', 'Docker', 'Dribbble', 'Dropbox', 'Facebook', 'Figma', 'Firebase', 'GitHub', 'GitLab', 'Gmail', 'Google', 'Instagram', 'Kubernetes', 'LinkedIn', 'Mastodon', 'Messenger', 'Microsoft', 'Netflix', 'Next.js', 'Notion', 'npm', 'OpenAI', 'PayPal', 'Pinterest', 'Reddit', 'Shopify', 'Slack', 'Snapchat', 'Spotify', 'Stripe', 'Svelte', 'Tailwind', 'Telegram', 'Threads', 'TikTok', 'Trello', 'Twitch', 'Twitter', 'Vercel', 'Visa', 'VS Code', 'WhatsApp', 'WordPress', 'YouTube', 'Zoom'];
// Names that are everyday words first: "apple" is a fruit here and "zoom" is a magnifier.
const WORDS = new Set(['apple', 'zoom', 'threads', 'messenger', 'stripe', 'visa']);
const byName = new Map(BRANDS.map((name) => [name.toLowerCase().replace(/[^a-z0-9]/g, ''), name]));

export function brandIn(query: string): { name: string } | null {
  const words = query.toLowerCase().replace(/\b(logo|icon|brand|social)s?\b/g, ' ').replace(/[^a-z0-9]/g, '');
  const name = byName.get(words);
  if (!name) return null;
  return WORDS.has(words) && !/logo|brand/i.test(query) ? null : { name };
}
