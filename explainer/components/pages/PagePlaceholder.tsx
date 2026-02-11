'use client';

import { motion } from 'framer-motion';

interface PagePlaceholderProps {
  pageNumber: number;
  title: string;
  description: string;
}

export default function PagePlaceholder({
  pageNumber,
  title,
  description,
}: PagePlaceholderProps) {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full text-center"
      >
        <div className="text-6xl mb-6">{pageNumber}</div>
        <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent">
          {title}
        </h1>
        <p className="text-xl text-zinc-400 mb-8">{description}</p>
        <div className="text-sm text-zinc-600">Coming soon...</div>
      </motion.div>
    </div>
  );
}
