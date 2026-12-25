import { Component } from 'react';
import { ArrowLeft, RefreshCw } from 'lucide-react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.error('ErrorBoundary caught an error:', error);
    }
  }

  handleReset = () => {
    this.setState({ hasError: false });
    window.location.assign('/');
  };

  render() {
    if (this.state.hasError) {
      if (this.props.fallback !== undefined) {
        return this.props.fallback;
      }

      return (
        <div className="min-h-screen bg-[#08090D] text-[#F5F3FF] flex items-center justify-center px-5">
          <div className="max-w-md w-full rounded-2xl bg-[#10121A] border border-white/[0.1] p-8 text-center space-y-5 shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)]">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#55C7FF]">
              Unexpected Error
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold text-[#F5F3FF]">
              Something went wrong
            </h1>
            <p className="text-sm text-[#9896A8] leading-relaxed">
              A component encountered an unexpected issue. You can return home or reload the page.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={this.handleReset}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#9270FF] hover:bg-[#A285FF] text-[#08090D] font-semibold text-sm transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Return Home</span>
              </button>
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#171A25] hover:bg-[#1F2333] text-[#F5F3FF] font-medium text-sm border border-white/[0.1] transition-colors"
              >
                <RefreshCw className="w-4 h-4 text-[#55C7FF]" />
                <span>Reload</span>
              </button>
            </div>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
