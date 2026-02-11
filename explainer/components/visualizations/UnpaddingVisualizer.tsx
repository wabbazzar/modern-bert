'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { ArrowRight } from 'lucide-react';

export default function UnpaddingVisualizer() {
  const [showAfter, setShowAfter] = useState(false);

  // Example sequences with their actual lengths
  const sequences = [
    { id: 1, actualLength: 512, color: 'cyan' },
    { id: 2, actualLength: 200, color: 'cyan' },
    { id: 3, actualLength: 450, color: 'cyan' },
    { id: 4, actualLength: 300, color: 'cyan' },
  ];

  const maxLength = 512;
  const totalActualTokens = sequences.reduce((sum, seq) => sum + seq.actualLength, 0);
  const totalWithPadding = sequences.length * maxLength;
  const wastedTokens = totalWithPadding - totalActualTokens;
  const wastePercentage = ((wastedTokens / totalWithPadding) * 100).toFixed(1);

  return (
    <div className="relative w-full bg-zinc-900 rounded-lg border border-zinc-800 p-8">
      {/* Title */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-amber-400 mb-2">
          Unpadding: Stop Wasting Compute
        </h3>
        <p className="text-sm text-zinc-400">
          Remove padding, concatenate sequences, process as batch of one
        </p>
      </div>

      {/* Toggle Controls */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <button
          onClick={() => setShowAfter(false)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            !showAfter
              ? 'bg-red-500/20 border border-red-500/50 text-red-400'
              : 'bg-zinc-800 border border-zinc-700 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Before: Padded
        </button>
        <ArrowRight className="w-5 h-5 text-zinc-600" />
        <button
          onClick={() => setShowAfter(true)}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            showAfter
              ? 'bg-amber-500/20 border border-amber-500/50 text-amber-400'
              : 'bg-zinc-800 border border-zinc-700 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          After: Unpadded
        </button>
      </div>

      {/* Visualization */}
      <div className="space-y-8">
        {!showAfter ? (
          // Before: Padded sequences
          <motion.div
            key="padded"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="text-sm font-medium text-zinc-400 mb-4">
              Traditional Batching: Each sequence padded to max length
            </div>
            {sequences.map((seq) => (
              <div key={seq.id} className="space-y-2">
                <div className="text-xs text-zinc-500">
                  Sequence {seq.id} ({seq.actualLength} tokens)
                </div>
                <div className="flex items-center gap-2">
                  <div className="flex-1 h-12 bg-zinc-800 rounded-lg overflow-hidden flex">
                    {/* Actual tokens */}
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(seq.actualLength / maxLength) * 100}%`,
                      }}
                      transition={{ duration: 0.5, delay: seq.id * 0.1 }}
                      className="h-full bg-gradient-to-r from-cyan-500 to-cyan-600 flex items-center justify-center"
                    >
                      <span className="text-xs font-medium text-white">
                        {seq.actualLength} tokens
                      </span>
                    </motion.div>
                    {/* Padding */}
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${((maxLength - seq.actualLength) / maxLength) * 100}%`,
                      }}
                      transition={{ duration: 0.5, delay: seq.id * 0.1 + 0.2 }}
                      className="h-full bg-gradient-to-r from-red-500/30 to-red-600/30 flex items-center justify-center border-l-2 border-red-500/50"
                    >
                      <span className="text-xs font-medium text-red-400">
                        {maxLength - seq.actualLength} padding
                      </span>
                    </motion.div>
                  </div>
                  <div className="text-xs text-zinc-600 w-20 text-right">
                    {maxLength} total
                  </div>
                </div>
              </div>
            ))}

            {/* Stats */}
            <div className="mt-6 pt-6 border-t border-zinc-800">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Actual Tokens</div>
                  <div className="text-xl font-bold text-cyan-400">
                    {totalActualTokens}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Wasted (Padding)</div>
                  <div className="text-xl font-bold text-red-400">
                    {wastedTokens}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Total Processed</div>
                  <div className="text-xl font-bold text-zinc-400">
                    {totalWithPadding}
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="text-sm text-red-400">
                  <span className="font-bold">{wastePercentage}%</span> of compute
                  wasted on padding
                </div>
              </div>
            </div>
          </motion.div>
        ) : (
          // After: Unpadded concatenation
          <motion.div
            key="unpadded"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <div className="text-sm font-medium text-zinc-400 mb-4">
              ModernBERT: Concatenate all sequences (batch of one)
            </div>

            {/* Show individual sequences stacked */}
            <div className="space-y-2 mb-6">
              {sequences.map((seq, idx) => (
                <div key={seq.id} className="flex items-center gap-2">
                  <div className="text-xs text-zinc-500 w-24">
                    Seq {seq.id}:
                  </div>
                  <div className="flex-1">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(seq.actualLength / totalActualTokens) * 100}%`,
                      }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      className="h-8 bg-gradient-to-r from-amber-500 to-amber-600 rounded flex items-center justify-center"
                    >
                      <span className="text-xs font-medium text-white">
                        {seq.actualLength}
                      </span>
                    </motion.div>
                  </div>
                </div>
              ))}
            </div>

            {/* Arrow down */}
            <div className="flex justify-center">
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                <ArrowRight className="w-6 h-6 text-amber-400 rotate-90" />
              </motion.div>
            </div>

            {/* Concatenated result */}
            <div className="space-y-2">
              <div className="text-xs text-zinc-500">
                Concatenated sequence ({totalActualTokens} tokens total)
              </div>
              <div className="h-16 bg-zinc-800 rounded-lg overflow-hidden flex">
                {sequences.map((seq, idx) => {
                  const colors = [
                    'from-amber-500 to-amber-600',
                    'from-amber-600 to-amber-700',
                    'from-amber-500 to-amber-600',
                    'from-amber-600 to-amber-700',
                  ];
                  return (
                    <motion.div
                      key={seq.id}
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(seq.actualLength / totalActualTokens) * 100}%`,
                      }}
                      transition={{ duration: 0.5, delay: 0.6 + idx * 0.1 }}
                      className={`h-full bg-gradient-to-r ${colors[idx]} flex items-center justify-center ${
                        idx > 0 ? 'border-l border-amber-900' : ''
                      }`}
                    >
                      <span className="text-xs font-medium text-white">
                        {seq.actualLength}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Stats */}
            <div className="mt-6 pt-6 border-t border-zinc-800">
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Actual Tokens</div>
                  <div className="text-xl font-bold text-amber-400">
                    {totalActualTokens}
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Wasted (Padding)</div>
                  <div className="text-xl font-bold text-green-400">0</div>
                </div>
                <div>
                  <div className="text-xs text-zinc-500 mb-1">Total Processed</div>
                  <div className="text-xl font-bold text-amber-400">
                    {totalActualTokens}
                  </div>
                </div>
              </div>
              <div className="mt-4 text-center">
                <div className="text-sm text-amber-400">
                  <span className="font-bold">0%</span> waste • 10-20% speedup
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Benefit callout */}
      <div className="mt-8 bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
        <p className="text-sm text-amber-400">
          <span className="font-bold">Key Benefit:</span> By removing padding and
          concatenating sequences, ModernBERT processes only actual tokens. This
          eliminates wasted compute and improves GPU utilization, resulting in
          10-20% throughput gains.
        </p>
      </div>
    </div>
  );
}
