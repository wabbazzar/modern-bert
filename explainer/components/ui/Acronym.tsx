'use client';

import { useState } from 'react';
import AcronymModal from './AcronymModal';
import { acronymDefinitions } from '@/data/acronymData';

interface AcronymProps {
  children: string;
  tooltip?: boolean;
}

export default function Acronym({ children, tooltip = false }: AcronymProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const acronymKey = children.replace(/[^A-Z]/g, ''); // Extract just the letters
  const definition = acronymDefinitions[acronymKey];

  if (!definition) {
    // If no definition found, return as plain text
    return <span>{children}</span>;
  }

  return (
    <>
      <button
        onClick={() => setIsModalOpen(true)}
        className="inline-flex items-center px-2 py-0.5 bg-amber-500/10 border border-amber-500/30 rounded text-amber-400 hover:bg-amber-500/20 hover:border-amber-500/50 transition-all cursor-pointer font-mono text-sm font-semibold"
        title={tooltip ? definition.fullName : undefined}
      >
        {children}
      </button>

      <AcronymModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        acronym={definition}
      />
    </>
  );
}
