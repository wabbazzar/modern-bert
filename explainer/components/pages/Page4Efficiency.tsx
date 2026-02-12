'use client';

import { motion } from 'framer-motion';
import { Zap, Cpu, TrendingUp } from 'lucide-react';
import UnpaddingVisualizer from '@/components/visualizations/UnpaddingVisualizer';
import FlashAttentionDemo from '@/components/visualizations/FlashAttentionDemo';
import GPUUtilization from '@/components/visualizations/GPUUtilization';
import Acronym from '@/components/ui/Acronym';

export default function Page4Efficiency() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent"
          >
            Efficiency Architecture
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400"
          >
            Making it fast and memory-efficient
          </motion.p>
        </div>

        {/* Three pillars callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12 bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-lg p-6"
        >
          <h2 className="text-lg font-bold text-amber-400 mb-3">
            Hardware-Aware Design from the Ground Up
          </h2>
          <div className="grid md:grid-cols-3 gap-4 text-sm text-zinc-300">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Unpadding:</span> Stop
                wasting compute on padding tokens
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">Flash Attention:</span>{' '}
                Memory-efficient attention kernels
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Cpu className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">
                  Hardware-Aware:
                </span>{' '}
                Optimized for real GPUs
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 1: Unpadding */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <TrendingUp className="w-8 h-8 text-amber-400" />
              Part 1: Unpadding - Stop Wasting Compute
            </h2>
            <p className="text-zinc-400">
              Traditional batching pads all sequences to the same length, wasting
              compute
            </p>
          </div>

          {/* Problem/Solution */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-zinc-900 border border-red-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-red-400 mb-3">
                Problem: Padded Batching
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  All sequences padded to max length in batch
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Wasted compute on padding tokens
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Typically 20-40% of batch is padding
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Poor <Acronym>GPU</Acronym> utilization
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900 border border-amber-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-3">
                Solution: Full Unpadding
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Remove all padding tokens
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Concatenate sequences into single batch
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Process as "batch of one" with position tracking
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  10-20% speedup from better utilization
                </li>
              </ul>
            </div>
          </div>

          {/* Visualizer */}
          <UnpaddingVisualizer />
        </motion.section>

        {/* Section 2: Flash Attention */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <Zap className="w-8 h-8 text-amber-400" />
              Part 2: Flash Attention
            </h2>
            <p className="text-zinc-400">
              Memory-efficient attention through IO-aware algorithms
            </p>
          </div>

          {/* Problem/Solution */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-zinc-900 border border-red-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-red-400 mb-3">
                Problem: Memory Bottleneck
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Standard attention: multiple <Acronym>HBM</Acronym> reads/writes
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Materializes full attention matrix (O(n²) memory)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Slow memory access dominates compute time
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Limited by bandwidth, not compute
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900 border border-amber-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-3">
                Solution: Flash Attention
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  <Acronym>I/O</Acronym>-aware algorithm: minimize <Acronym>HBM</Acronym> access
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Process attention in chunks on fast <Acronym>SRAM</Acronym>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Fused operations: no intermediate writes
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  2-4x faster, 2-5x less memory
                </li>
              </ul>
            </div>
          </div>

          {/* Visualizer */}
          <FlashAttentionDemo />
        </motion.section>

        {/* Section 3: Hardware-Aware Design */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <Cpu className="w-8 h-8 text-amber-400" />
              Part 3: Hardware-Aware Model Design
            </h2>
            <p className="text-zinc-400">
              Designed for real <Acronym>GPU</Acronym>s, not theoretical efficiency
            </p>
          </div>

          {/* Problem/Solution */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-zinc-900 border border-red-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-red-400 mb-3">
                Problem: Theoretical Design
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Arbitrary dimension choices (768, 1024, etc.)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  No consideration for tensor core specs
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Suboptimal memory access patterns
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Poor GPU utilization (60-70%)
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900 border border-amber-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-3">
                Solution: Hardware-First Design
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Dimensions aligned with tensor cores (div by 64)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Optimal tiling for matrix multiplication
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  Deep & narrow: 22 layers × 768 (base)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400">•</span>
                  High GPU utilization (88-96%)
                </li>
              </ul>
            </div>
          </div>

          {/* Visualizer */}
          <GPUUtilization />
        </motion.section>

        {/* Key Results Summary */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Combined Impact: Production-Ready Efficiency
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <ResultCard
              title="Speed"
              value="2-3x"
              subtitle="faster inference"
              description="Especially on long sequences (8K tokens)"
              color="amber"
            />
            <ResultCard
              title="Memory"
              value="2x"
              subtitle="larger batches"
              description="Better GPU memory utilization"
              color="amber"
              highlight
            />
            <ResultCard
              title="Utilization"
              value="88-96%"
              subtitle="GPU efficiency"
              description="Across consumer and datacenter GPUs"
              color="amber"
            />
          </div>
        </motion.section>

        {/* Final stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="grid md:grid-cols-4 gap-4"
        >
          <StatCard
            label="Speedup"
            value="2-3x"
            sublabel="vs alternatives"
            color="amber"
          />
          <StatCard
            label="Batch Size"
            value="2x"
            sublabel="larger batches"
            color="amber"
          />
          <StatCard
            label="GPU Util."
            value="92%"
            sublabel="average"
            color="amber"
          />
          <StatCard
            label="Memory"
            value="75%"
            sublabel="less HBM access"
            color="amber"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function ResultCard({
  title,
  value,
  subtitle,
  description,
  color,
  highlight = false,
}: {
  title: string;
  value: string;
  subtitle: string;
  description: string;
  color: 'amber';
  highlight?: boolean;
}) {
  const colors = {
    amber: 'border-amber-500/50 bg-amber-500/10 shadow-lg shadow-amber-500/20',
  };

  const textColors = {
    amber: 'text-amber-400',
  };

  return (
    <div
      className={`bg-zinc-900 border rounded-lg p-6 ${colors[color]} ${
        highlight ? 'scale-105' : ''
      } transition-transform`}
    >
      <h3 className="text-sm font-semibold text-zinc-400 mb-2">{title}</h3>

      <div className={`text-4xl font-bold mb-2 font-mono ${textColors[color]}`}>
        {value}
      </div>

      <div className="text-sm text-white mb-3 font-medium">{subtitle}</div>

      <p className="text-xs text-zinc-500">{description}</p>
    </div>
  );
}

function StatCard({
  label,
  value,
  sublabel,
  color,
}: {
  label: string;
  value: string;
  sublabel: string;
  color: string;
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-center">
      <div className="text-xs text-zinc-500 mb-1">{label}</div>
      <div
        className={`text-2xl font-bold bg-gradient-to-r from-${color}-400 to-orange-400 bg-clip-text text-transparent mb-1`}
      >
        {value}
      </div>
      <div className="text-xs text-zinc-600">{sublabel}</div>
    </div>
  );
}
