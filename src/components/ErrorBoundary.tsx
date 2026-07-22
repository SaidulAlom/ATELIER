import React, { Component, ErrorInfo, ReactNode } from 'react';
import { ShieldAlert } from 'lucide-react';

interface Props {
  children?: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  };

  public static getDerivedStateFromError(error: Error): State {
    // Update state so the next render will show the fallback UI.
    return { hasError: true, error };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('Uncaught error in ErrorBoundary:', error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      return (
        <div className="p-8 sm:p-12 bg-[#EFE0D3] rounded-3xl border border-[#C85C48]/40 text-[#182326] max-w-2xl mx-auto my-12 text-center shadow-diffused">
          <div className="w-12 h-12 rounded-full bg-[#C85C48]/10 text-[#C85C48] mx-auto flex items-center justify-center mb-5">
            <ShieldAlert className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-serif-editorial text-[#182326] mb-3">
            Interactive Element Offline
          </h3>
          <p className="text-sm text-[#48595E] font-sans-body mb-6 leading-relaxed">
            The interactive WebGL components encountered a rendering error. Standard interface elements are still fully functional.
          </p>
          <button
            onClick={() => this.setState({ hasError: false, error: null })}
            className="px-5 py-2.5 bg-[#2A6E60] text-[#F7EADE] rounded-full text-xs font-bold uppercase tracking-wider hover:bg-[#1E4D43] transition-colors"
          >
            Retry Render
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
