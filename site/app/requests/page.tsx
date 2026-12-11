import type { Metadata } from 'next';
import { RequestBoard } from '@/components/RequestBoard';

export const metadata: Metadata = {
  title: 'Icon requests',
  description: 'Search Glazed for an icon, and if it is missing, ask for it. Open requests are listed by votes; the most-voted ship in the next drop.',
  alternates: { canonical: '/requests/' },
};

export default function RequestsPage() {
  return (
    <div className="container">
      <header className="page-head">
        <h1 className="display">Requests</h1>
        <p className="lede">Search first. If Glazed does not have it, ask on GitHub, and vote on what others asked for.</p>
      </header>
      <div className="req-page">
        <RequestBoard />
      </div>
    </div>
  );
}
