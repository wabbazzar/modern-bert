'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useState, useEffect } from 'react';
import SidePanel from './SidePanel';

interface ModelInfo {
  name: string;
  year: string;
  authors: string[];
  organization: string;
  coreTech: string[];
  description: string;
  color: string;
}

interface ModelModalProps {
  isOpen: boolean;
  onClose: () => void;
  model: ModelInfo | null;
}

export default function ModelModal({ isOpen, onClose, model }: ModelModalProps) {
  const [sidePanelOpen, setSidePanelOpen] = useState(false);
  const [sidePanelType, setSidePanelType] = useState<'author' | 'tech' | null>(null);
  const [sidePanelItem, setSidePanelItem] = useState<string | null>(null);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (sidePanelOpen) {
          setSidePanelOpen(false);
        } else {
          onClose();
        }
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, sidePanelOpen, onClose]);

  const handleAuthorClick = (author: string) => {
    setSidePanelType('author');
    setSidePanelItem(author);
    setSidePanelOpen(true);
  };

  const handleTechClick = (tech: string) => {
    setSidePanelType('tech');
    setSidePanelItem(tech);
    setSidePanelOpen(true);
  };

  const handleCloseSidePanel = () => {
    setSidePanelOpen(false);
  };

  if (!model) return null;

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
              className="bg-zinc-900 border border-zinc-700 rounded-xl shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-y-auto"
            >
              {/* Header */}
              <div className={`bg-gradient-to-r ${model.color} p-6 rounded-t-xl relative`}>
                <button
                  onClick={onClose}
                  className="absolute top-4 right-4 p-2 rounded-lg bg-black/20 hover:bg-black/40 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5 text-white" />
                </button>
                <div className="text-sm font-medium text-white/80 mb-2">{model.year}</div>
                <h2 className="text-3xl font-bold text-white mb-2">{model.name}</h2>
                <p className="text-white/90">{model.description}</p>
              </div>

              {/* Content */}
              <div className="p-6 space-y-6">
                {/* Organization */}
                <div>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-2">
                    Organization
                  </h3>
                  <p className="text-white text-lg">{model.organization}</p>
                </div>

                {/* Authors */}
                <div>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                    Key Authors (Click for bio)
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {model.authors.map((author, index) => (
                      <button
                        key={index}
                        onClick={() => handleAuthorClick(author)}
                        className="px-3 py-1.5 bg-zinc-800 text-zinc-300 rounded-full text-sm hover:bg-zinc-700 hover:text-white transition-colors cursor-pointer"
                      >
                        {author}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Core Technology */}
                <div>
                  <h3 className="text-sm font-semibold text-zinc-400 uppercase tracking-wider mb-3">
                    Core Technology (Click to learn more)
                  </h3>
                  <div className="space-y-2">
                    {model.coreTech.map((tech, index) => {
                      // Extract the main tech name (before the dash if present)
                      const techName = tech.split(' - ')[0].trim();
                      return (
                        <button
                          key={index}
                          onClick={() => handleTechClick(techName)}
                          className="w-full flex items-start gap-3 p-3 bg-zinc-800/50 rounded-lg border border-zinc-700/50 hover:bg-zinc-800 hover:border-zinc-600 transition-all cursor-pointer text-left"
                        >
                          <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${model.color} mt-2 flex-shrink-0`} />
                          <span className="text-zinc-200 flex-1">{tech}</span>
                          <span className="text-zinc-500 text-xs mt-0.5">→</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Side Panel */}
          <SidePanel
            isOpen={sidePanelOpen}
            onClose={handleCloseSidePanel}
            type={sidePanelType}
            itemName={sidePanelItem}
          />
        </>
      )}
    </AnimatePresence>
  );
}
