'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Play, Pause, RotateCw, Layers } from 'lucide-react';
import RoPEVisualizer from '@/components/visualizations/RoPEVisualizer';
import AttentionLayerStack from '@/components/visualizations/AttentionLayerStack';
import Acronym from '@/components/ui/Acronym';

export default function Page3LongContext() {
  const [isRoPEPlaying, setIsRoPEPlaying] = useState(true);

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
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
          >
            Long Context Revolution
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400"
          >
            How ModernBERT handles 8,192 tokens efficiently
          </motion.p>
        </div>

        {/* Two-part approach callout */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-12 bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-lg p-6"
        >
          <h2 className="text-lg font-bold text-cyan-400 mb-3">
            Two Complementary Innovations
          </h2>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-zinc-300">
            <div className="flex items-start gap-3">
              <RotateCw className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">RoPE:</span> Rotary
                position embeddings enable extrapolation to any sequence length
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Layers className="w-5 h-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white">
                  Alternating Attention:
                </span>{' '}
                Mix global and local attention for efficiency
              </div>
            </div>
          </div>
        </motion.div>

        {/* Part 1: RoPE */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <RotateCw className="w-8 h-8 text-cyan-400" />
              Part 1: RoPE - Rotary Position Embeddings
            </h2>
            <p className="text-zinc-400">
              The key to extending context length from 512 to 8,192 tokens
            </p>
          </div>

          {/* Problem/Solution */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-zinc-900 border border-red-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-red-400 mb-3">
                ❌ Problem: Absolute Positions
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  BERT uses learned position embeddings (0, 1, 2, ... 511)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Fixed vocabulary of positions - can't extrapolate
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Limited to max training length (512 tokens)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  No notion of relative distances
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900 border border-cyan-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">
                ✓ Solution: Rotary Embeddings
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Encode positions as rotations in high-dimensional space
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Relative distances preserved through rotation angles
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Extrapolates to any sequence length naturally
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Used in modern <Acronym>LLM</Acronym>s (Llama, Gemma, etc.)
                </li>
              </ul>
            </div>
          </div>

          {/* RoPE Visualizer */}
          <div className="mb-6">
            <RoPEVisualizer isPlaying={isRoPEPlaying} />
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mb-8">
            <button
              onClick={() => setIsRoPEPlaying(!isRoPEPlaying)}
              className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 hover:bg-cyan-500/20 border border-cyan-500/50 rounded-lg text-cyan-400 transition-colors"
            >
              {isRoPEPlaying ? (
                <>
                  <Pause className="w-4 h-4" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="w-4 h-4" />
                  Play
                </>
              )}
            </button>
          </div>

          {/* Key insight */}
          <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-sm text-cyan-400">
              <span className="font-bold">Key Insight:</span> By encoding
              positions as rotations rather than fixed vectors, RoPE allows the
              model to understand relative distances at any scale. This enables
              ModernBERT to process 8,192 tokens even though different RoPE θ
              values are used for global (160K) and local (10K) attention.
            </p>
          </div>
        </motion.section>

        {/* Part 2: Alternating Attention */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <Layers className="w-8 h-8 text-cyan-400" />
              Part 2: Alternating Attention Pattern
            </h2>
            <p className="text-zinc-400">
              Making long context efficient through strategic attention mixing
            </p>
          </div>

          {/* Problem/Solution */}
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="bg-zinc-900 border border-red-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-red-400 mb-3">
                ❌ Problem: Full Attention is O(n²)
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Every token attends to every other token
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  8,192 tokens = 67M attention pairs per layer!
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Memory and compute costs explode with length
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-red-400">•</span>
                  Makes long context impractical
                </li>
              </ul>
            </div>

            <div className="bg-zinc-900 border border-cyan-500/50 rounded-lg p-6">
              <h3 className="text-lg font-bold text-cyan-400 mb-3">
                ✓ Solution: Mix Global + Local
              </h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Every 3rd layer: Global attention (8,192 tokens)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Other layers: Local sliding window (128 tokens)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Near-linear complexity overall
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-cyan-400">•</span>
                  Maintains long-range information flow
                </li>
              </ul>
            </div>
          </div>

          {/* Attention Layer Stack Visualizer */}
          <div className="mb-8">
            <AttentionLayerStack />
          </div>

          {/* Key insight */}
          <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
            <p className="text-sm text-cyan-400">
              <span className="font-bold">Key Insight:</span> By alternating
              between global and local attention, ModernBERT achieves the best
              of both worlds: long-range dependencies through periodic global
              layers, and computational efficiency through local attention. This
              pattern is inspired by Gemma 2 and enables practical 8K context.
            </p>
          </div>
        </motion.section>

        {/* Complexity Comparison */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-white mb-6">
            Complexity Comparison
          </h2>

          <div className="grid md:grid-cols-3 gap-6">
            <ComplexityCard
              title="BERT"
              subtitle="Full Attention"
              complexity="O(n²)"
              color="red"
              description="Every layer uses full attention. Quadratic scaling makes long context impractical."
              example="8K tokens = 67M pairs × 22 layers = 1.47B operations"
            />
            <ComplexityCard
              title="Local Only"
              subtitle="Sliding Window"
              complexity="O(n)"
              color="amber"
              description="Linear scaling but loses long-range information. Can't capture document-level patterns."
              example="8K tokens × 128 window × 22 layers = ~2.3M operations"
            />
            <ComplexityCard
              title="ModernBERT"
              subtitle="Alternating"
              complexity="O(n) + O(n²)/3"
              color="cyan"
              description="Best of both: mostly linear with periodic global attention. Efficient AND effective."
              example="Local + (7 global layers) = ~500M operations"
              highlight
            />
          </div>
        </motion.section>

        {/* Final stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="grid md:grid-cols-3 gap-4"
        >
          <StatCard
            label="Context Length"
            value="8,192"
            sublabel="16x BERT's 512"
            color="cyan"
          />
          <StatCard
            label="Global Layers"
            value="7 of 22"
            sublabel="Every 3rd layer"
            color="cyan"
          />
          <StatCard
            label="Local Window"
            value="128"
            sublabel="Tokens per layer"
            color="cyan"
          />
        </motion.div>
      </motion.div>
    </div>
  );
}

function ComplexityCard({
  title,
  subtitle,
  complexity,
  color,
  description,
  example,
  highlight = false,
}: {
  title: string;
  subtitle: string;
  complexity: string;
  color: 'red' | 'amber' | 'cyan';
  description: string;
  example: string;
  highlight?: boolean;
}) {
  const colors = {
    red: 'border-red-500/50 bg-red-500/5',
    amber: 'border-amber-500/50 bg-amber-500/5',
    cyan: 'border-cyan-500/50 bg-cyan-500/10 shadow-lg shadow-cyan-500/20',
  };

  const textColors = {
    red: 'text-red-400',
    amber: 'text-amber-400',
    cyan: 'text-cyan-400',
  };

  return (
    <div
      className={`bg-zinc-900 border rounded-lg p-6 ${colors[color]} ${
        highlight ? 'scale-105' : ''
      } transition-transform`}
    >
      <h3 className="text-lg font-bold text-white mb-1">{title}</h3>
      <p className="text-xs text-zinc-500 mb-4">{subtitle}</p>

      <div
        className={`text-3xl font-bold mb-4 font-mono ${textColors[color]}`}
      >
        {complexity}
      </div>

      <p className="text-sm text-zinc-400 mb-4">{description}</p>

      <div className="text-xs text-zinc-600 bg-zinc-800 rounded p-3 font-mono">
        {example}
      </div>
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
        className={`text-2xl font-bold bg-gradient-to-r from-${color}-400 to-teal-400 bg-clip-text text-transparent mb-1`}
      >
        {value}
      </div>
      <div className="text-xs text-zinc-600">{sublabel}</div>
    </div>
  );
}
