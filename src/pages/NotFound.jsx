import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-5">
      <div className="text-center space-y-5 max-w-md">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#55C7FF]">404 Error</p>
        <h1 className="font-display text-4xl font-bold text-[#F5F3FF]">Page not found</h1>
        <p className="text-sm text-[#9896A8]">
          The route you requested doesn&apos;t exist. Return to the homepage to explore the
          portfolio.
        </p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#9270FF] hover:bg-[#A285FF] text-[#08090D] font-semibold text-sm transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}
