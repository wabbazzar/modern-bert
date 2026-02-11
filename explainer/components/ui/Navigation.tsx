'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface NavigationProps {
  currentPage: number;
  totalPages: number;
  onNavigate: (page: number) => void;
}

const pageNames = [
  'The Problem',
  'The Solution',
  'Long Context',
  'Efficiency Architecture',
  'Modern Training',
  'Performance Results',
  'Efficiency Wins',
  'Key Takeaways',
];

export default function Navigation({ currentPage, totalPages, onNavigate }: NavigationProps) {
  const canGoPrev = currentPage > 0;
  const canGoNext = currentPage < totalPages - 1;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-zinc-900/95 backdrop-blur-sm border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Previous button */}
          <button
            onClick={() => canGoPrev && onNavigate(currentPage - 1)}
            disabled={!canGoPrev}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              canGoPrev
                ? 'text-cyan-400 hover:bg-cyan-400/10'
                : 'text-zinc-600 cursor-not-allowed'
            }`}
          >
            <ChevronLeft className="w-5 h-5" />
            <span className="hidden sm:inline">Previous</span>
          </button>

          {/* Page indicator */}
          <div className="flex items-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => onNavigate(i)}
                className="group relative"
                aria-label={`Go to ${pageNames[i]}`}
              >
                <motion.div
                  className={`w-2 h-2 rounded-full transition-all ${
                    i === currentPage
                      ? 'bg-cyan-400 w-8'
                      : 'bg-zinc-600 hover:bg-zinc-500'
                  }`}
                  layoutId={i === currentPage ? 'active-page' : undefined}
                />
                {/* Tooltip */}
                <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-3 py-1 bg-zinc-800 text-white text-sm rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                  {i + 1}. {pageNames[i]}
                </div>
              </button>
            ))}
          </div>

          {/* Next button */}
          <button
            onClick={() => canGoNext && onNavigate(currentPage + 1)}
            disabled={!canGoNext}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
              canGoNext
                ? 'text-cyan-400 hover:bg-cyan-400/10'
                : 'text-zinc-600 cursor-not-allowed'
            }`}
          >
            <span className="hidden sm:inline">Next</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Page title */}
        <div className="text-center mt-2 text-sm text-zinc-400">
          {currentPage + 1} / {totalPages}: {pageNames[currentPage]}
        </div>
      </div>
    </div>
  );
}
