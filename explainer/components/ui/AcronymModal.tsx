'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X, Info } from 'lucide-react';
import { useEffect } from 'react';
import { AcronymDefinition } from '@/data/acronymData';

interface AcronymModalProps {
  isOpen: boolean;
  onClose: () => void;
  acronym: AcronymDefinition | null;
}

export default function AcronymModal({ isOpen, onClose, acronym }: AcronymModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onClose]);

  if (!acronym) return null;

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
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', duration: 0.5 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            onClick={onClose}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl max-w-xl w-full"
            >
              {/* Header */}
              <div className="bg-gradient-to-r from-amber-500/20 to-orange-500/20 border-b border-amber-500/30 p-6 rounded-t-xl relative">
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-black/20 hover:bg-black/40 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5 text-white" />
                </button>

                <div className="flex items-start gap-3">
                  <div className="p-2 bg-amber-500/20 rounded-lg">
                    <Info className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <div className="text-sm font-medium text-amber-400 mb-1">ACRONYM</div>
                    <h2 className="text-3xl font-bold text-white mb-1 font-mono">
                      {acronym.acronym}
                    </h2>
                    <p className="text-amber-100 text-lg">{acronym.fullName}</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                {/* Definition */}
                <div>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Definition
                  </h3>
                  <p className="text-zinc-200 leading-relaxed">
                    {acronym.definition}
                  </p>
                </div>

                {/* Context (if provided) */}
                {acronym.context && (
                  <div>
                    <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                      Context in ModernBERT
                    </h3>
                    <div className="p-4 bg-zinc-800/50 rounded-lg border border-zinc-700/50">
                      <p className="text-zinc-300 text-sm leading-relaxed">
                        {acronym.context}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Footer hint */}
              <div className="px-6 pb-6">
                <div className="text-xs text-zinc-500 text-center">
                  Press <kbd className="px-1.5 py-0.5 bg-zinc-800 border border-zinc-700 rounded text-zinc-400 font-mono">ESC</kbd> to close
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
