'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Zap, ArrowRight } from 'lucide-react';

export default function FlashAttentionDemo() {
  const [view, setView] = useState<'standard' | 'flash'>('standard');

  return (
    <div className="relative w-full bg-zinc-900 rounded-lg border border-zinc-800 p-8">
      {/* Title */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-amber-400 mb-2 flex items-center gap-2">
          <Zap className="w-5 h-5" />
          Flash Attention: Memory-Efficient Kernels
        </h3>
        <p className="text-sm text-zinc-400">
          IO-aware algorithm with fused operations for faster attention
        </p>
      </div>

      {/* Toggle */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <button
          onClick={() => setView('standard')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            view === 'standard'
              ? 'bg-red-500/20 border border-red-500/50 text-red-400'
              : 'bg-zinc-800 border border-zinc-700 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Standard Attention
        </button>
        <ArrowRight className="w-5 h-5 text-zinc-600" />
        <button
          onClick={() => setView('flash')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            view === 'flash'
              ? 'bg-amber-500/20 border border-amber-500/50 text-amber-400'
              : 'bg-zinc-800 border border-zinc-700 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          Flash Attention
        </button>
      </div>

      {/* Visualization */}
      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Memory Hierarchy */}
        <div>
          <h4 className="text-sm font-semibold text-zinc-300 mb-4">
            Memory Hierarchy
          </h4>
          <div className="space-y-3">
            {/* HBM (High Bandwidth Memory) */}
            <div
              className={`border rounded-lg p-4 transition-all ${
                view === 'standard'
                  ? 'border-red-500/50 bg-red-500/10'
                  : 'border-zinc-700 bg-zinc-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-white">HBM (GPU RAM)</div>
                <div className="text-xs text-zinc-400">Slow</div>
              </div>
              <div className="text-xs text-zinc-500 mb-2">
                Large capacity, high latency
              </div>
              {view === 'standard' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-red-400 font-medium"
                >
                  Multiple reads/writes per operation
                </motion.div>
              )}
              {view === 'flash' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-amber-400 font-medium"
                >
                  Minimal IO operations
                </motion.div>
              )}
            </div>

            {/* Arrow down */}
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-zinc-600 rotate-90" />
            </div>

            {/* SRAM (Shared memory) */}
            <div
              className={`border rounded-lg p-4 transition-all ${
                view === 'flash'
                  ? 'border-amber-500/50 bg-amber-500/10'
                  : 'border-zinc-700 bg-zinc-800'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-white">SRAM (On-Chip)</div>
                <div className="text-xs text-zinc-400">Fast</div>
              </div>
              <div className="text-xs text-zinc-500 mb-2">
                Small capacity, low latency
              </div>
              {view === 'flash' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs text-amber-400 font-medium"
                >
                  Process in chunks, keep data on-chip
                </motion.div>
              )}
            </div>

            {/* Arrow down */}
            <div className="flex justify-center">
              <ArrowRight className="w-5 h-5 text-zinc-600 rotate-90" />
            </div>

            {/* Compute */}
            <div className="border border-cyan-500/50 bg-cyan-500/10 rounded-lg p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="text-sm font-medium text-white">Tensor Cores</div>
                <div className="text-xs text-cyan-400">Compute</div>
              </div>
              <div className="text-xs text-zinc-500">
                Matrix multiplication units
              </div>
            </div>
          </div>
        </div>

        {/* Right: Operation Flow */}
        <div>
          <h4 className="text-sm font-semibold text-zinc-300 mb-4">
            {view === 'standard' ? 'Standard Attention Flow' : 'Flash Attention Flow'}
          </h4>

          {view === 'standard' ? (
            <motion.div
              key="standard"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              <div className="bg-zinc-800 border border-red-500/30 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  1. Load Q, K, V from HBM
                </div>
                <div className="text-xs text-zinc-500">Slow memory read</div>
              </div>

              <div className="bg-zinc-800 border border-red-500/30 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  2. Compute S = QK<sup>T</sup>
                </div>
                <div className="text-xs text-zinc-500">Write to HBM</div>
              </div>

              <div className="bg-zinc-800 border border-red-500/30 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  3. Load S, compute softmax
                </div>
                <div className="text-xs text-zinc-500">Read + Write HBM</div>
              </div>

              <div className="bg-zinc-800 border border-red-500/30 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  4. Load P, compute PV
                </div>
                <div className="text-xs text-zinc-500">Read + Write HBM</div>
              </div>

              <div className="mt-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
                <div className="text-xs text-red-400 font-medium">
                  Problem: 4+ HBM reads/writes per token
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="flash"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              <div className="bg-zinc-800 border border-amber-500/50 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  1. Load Q, K, V chunks to SRAM
                </div>
                <div className="text-xs text-amber-400">Process in blocks</div>
              </div>

              <div className="bg-zinc-800 border border-amber-500/50 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  2. Fused attention computation
                </div>
                <div className="text-xs text-amber-400">
                  QK<sup>T</sup> → softmax → PV in one pass
                </div>
              </div>

              <div className="bg-zinc-800 border border-amber-500/50 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  3. Write output to HBM
                </div>
                <div className="text-xs text-amber-400">Only final result</div>
              </div>

              <div className="bg-zinc-800 border border-amber-500/50 rounded-lg p-4">
                <div className="text-sm font-medium text-white mb-2">
                  4. Repeat for next chunk
                </div>
                <div className="text-xs text-amber-400">Parallel processing</div>
              </div>

              <div className="mt-4 p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                <div className="text-xs text-amber-400 font-medium">
                  Solution: 1 HBM read + 1 write per chunk
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </div>

      {/* ModernBERT Implementation */}
      <div className="mt-8 pt-8 border-t border-zinc-800">
        <h4 className="text-sm font-semibold text-zinc-300 mb-4">
          ModernBERT Flash Attention Strategy
        </h4>
        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-zinc-800 border border-cyan-500/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <div className="text-sm font-medium text-white">
                Global Layers (Every 3rd)
              </div>
            </div>
            <div className="text-xs text-zinc-400 mb-2">
              Full 8,192 token attention
            </div>
            <div className="text-xs text-cyan-400 font-medium">
              Uses: Flash Attention 3
            </div>
          </div>

          <div className="bg-zinc-800 border border-teal-500/50 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-teal-400" />
              <div className="text-sm font-medium text-white">
                Local Layers (Others)
              </div>
            </div>
            <div className="text-xs text-zinc-400 mb-2">
              128 token sliding window
            </div>
            <div className="text-xs text-teal-400 font-medium">
              Uses: Flash Attention 2
            </div>
          </div>
        </div>
      </div>

      {/* Performance Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">Memory Reduction</div>
          <div className="text-2xl font-bold text-amber-400">2-5x</div>
        </div>
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">Speed Improvement</div>
          <div className="text-2xl font-bold text-amber-400">2-4x</div>
        </div>
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">HBM Accesses</div>
          <div className="text-2xl font-bold text-amber-400">75% less</div>
        </div>
      </div>

      {/* Info box */}
      <div className="mt-6 bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
        <p className="text-sm text-amber-400">
          <span className="font-bold">Key Insight:</span> Flash Attention is an
          IO-aware algorithm that keeps intermediate attention matrices in fast
          on-chip SRAM. By fusing operations and minimizing slow HBM accesses,
          it dramatically reduces memory usage and wall-clock time.
        </p>
      </div>
    </div>
  );
}
