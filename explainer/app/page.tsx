'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navigation from '@/components/ui/Navigation';
import Page1Problem from '@/components/pages/Page1Problem';
import Page2Overview from '@/components/pages/Page2Overview';
import Page3LongContext from '@/components/pages/Page3LongContext';
import Page4Efficiency from '@/components/pages/Page4Efficiency';
import Page5Training from '@/components/pages/Page5Training';
import Page6Performance from '@/components/pages/Page6Performance';
import Page7Efficiency from '@/components/pages/Page7Efficiency';
import Page8Takeaways from '@/components/pages/Page8Takeaways';
import PagePlaceholder from '@/components/pages/PagePlaceholder';

const pages = [
  { component: Page1Problem, title: 'The Problem', description: 'Why do we need ModernBERT?' },
  { component: Page2Overview, title: 'The Solution', description: 'ModernBERT Overview' },
  { component: Page3LongContext, title: 'Long Context Revolution', description: 'RoPE + Alternating Attention' },
  { component: Page4Efficiency, title: 'Efficiency Architecture', description: 'Unpadding + Flash Attention' },
  { component: Page5Training, title: 'Modern Training', description: '2 Trillion Tokens' },
  { component: Page6Performance, title: 'Performance Results', description: 'State-of-the-Art Across the Board' },
  { component: Page7Efficiency, title: 'Efficiency Wins', description: '2-3x Faster, 5x Less Memory' },
  { component: Page8Takeaways, title: 'Key Takeaways', description: 'The Encoder Renaissance' },
];

export default function Home() {
  const [currentPage, setCurrentPage] = useState(0);

  const PageComponent = pages[currentPage].component;

  return (
    <div className="relative min-h-screen pb-24">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-zinc-900/80 backdrop-blur-sm border-b border-zinc-800 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-cyan-500 to-teal-500 rounded-lg" />
            <div>
              <h1 className="text-lg font-bold text-white">ModernBERT</h1>
              <p className="text-xs text-zinc-400">Interactive Explainer</p>
            </div>
          </div>
          <div className="text-sm text-zinc-500">
            For ML Researchers
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="pt-20">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
          >
            {PageComponent ? (
              <PageComponent />
            ) : (
              <PagePlaceholder
                pageNumber={currentPage + 1}
                title={pages[currentPage].title}
                description={pages[currentPage].description}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation */}
      <Navigation
        currentPage={currentPage}
        totalPages={pages.length}
        onNavigate={setCurrentPage}
      />
    </div>
  );
}
