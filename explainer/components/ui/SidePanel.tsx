'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { authorBios, techExplanations, AuthorInfo, TechInfo } from '@/data/modelData';

interface SidePanelProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'author' | 'tech' | null;
  itemName: string | null;
}

export default function SidePanel({ isOpen, onClose, type, itemName }: SidePanelProps) {
  if (!itemName || !type) return null;

  const authorInfo: AuthorInfo | undefined = type === 'author' ? authorBios[itemName] : undefined;
  const techInfo: TechInfo | undefined = type === 'tech' ? techExplanations[itemName] : undefined;

  if (!authorInfo && !techInfo) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-[60]"
          />

          {/* Side Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 w-full sm:w-[500px] bg-zinc-900 border-l border-zinc-700 shadow-2xl z-[60] overflow-y-auto"
          >
            {/* Header */}
            <div className="sticky top-0 bg-zinc-900 border-b border-zinc-800 p-6 flex items-start justify-between">
              <div className="flex-1 pr-4">
                <div className="text-xs font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                  {type === 'author' ? 'Author Bio' : 'Technology Explanation'}
                </div>
                <h2 className="text-2xl font-bold text-white">
                  {type === 'author' ? authorInfo?.name : techInfo?.name}
                </h2>
                {type === 'author' && authorInfo && (
                  <p className="text-sm text-cyan-400 mt-1">{authorInfo.organization}</p>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors flex-shrink-0"
                aria-label="Close panel"
              >
                <X className="w-5 h-5 text-zinc-300" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {type === 'author' && authorInfo && (
                <div className="prose prose-invert max-w-none">
                  <p className="text-zinc-300 leading-relaxed text-base">
                    {authorInfo.bio}
                  </p>
                </div>
              )}

              {type === 'tech' && techInfo && (
                <div className="prose prose-invert max-w-none">
                  <p className="text-zinc-300 leading-relaxed text-base">
                    {techInfo.explanation}
                  </p>
                </div>
              )}
            </div>

            {/* Footer hint */}
            <div className="p-6 text-center text-sm text-zinc-500">
              Click outside or press ESC to close
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
