'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Zap, Layers, Database, ChevronRight } from 'lucide-react';

type Pillar = 'context' | 'efficiency' | 'training' | null;

const pillars = [
  {
    id: 'context' as const,
    icon: Layers,
    title: 'Long Context',
    subtitle: '8192 tokens',
    color: 'from-cyan-500 to-blue-500',
    description: 'RoPE embeddings + alternating attention pattern',
    features: ['RoPE position embeddings', 'Global attention every 3rd layer', 'Local 128-token windows', '16x longer than BERT'],
    connections: ['Enables long documents', 'Powers code understanding', 'Critical for RAG'],
  },
  {
    id: 'efficiency' as const,
    icon: Zap,
    title: 'Efficiency',
    subtitle: '2-3x faster',
    color: 'from-amber-500 to-orange-500',
    description: 'Full unpadding + Flash Attention + hardware-aware design',
    features: ['Complete model unpadding', 'Flash Attention 2 & 3', 'GPU-optimized dimensions', '5x less memory'],
    connections: ['Production-ready speed', 'Lower inference costs', 'Bigger batch sizes'],
  },
  {
    id: 'training' as const,
    icon: Database,
    title: 'Modern Training',
    subtitle: '2 trillion tokens',
    color: 'from-teal-500 to-emerald-500',
    description: 'Code + web + scientific data with modern tokenizer',
    features: ['2T training tokens (10x BERT)', 'Code data included', 'Modern 50K tokenizer', 'Three-phase training'],
    connections: ['Code-aware encoder', 'Up-to-date knowledge', 'Better generalization'],
  },
];

const architectureComparison = {
  bert: {
    name: 'BERT (2018)',
    features: [
      { label: 'Context Length', value: '512 tokens', bad: true },
      { label: 'Attention', value: 'Full O(n²)', bad: true },
      { label: 'Position Encoding', value: 'Absolute', bad: true },
      { label: 'Padding', value: 'Wasteful', bad: true },
      { label: 'Tokenizer', value: '30K vocab', bad: true },
      { label: 'Training Data', value: '~16B tokens', bad: true },
    ],
  },
  modern: {
    name: 'ModernBERT (2024)',
    features: [
      { label: 'Context Length', value: '8192 tokens', bad: false },
      { label: 'Attention', value: 'Alternating (efficient)', bad: false },
      { label: 'Position Encoding', value: 'RoPE', bad: false },
      { label: 'Padding', value: 'Full unpadding', bad: false },
      { label: 'Tokenizer', value: '50K vocab', bad: false },
      { label: 'Training Data', value: '2T tokens', bad: false },
    ],
  },
};

export default function Page2Overview() {
  const [selectedPillar, setSelectedPillar] = useState<Pillar>(null);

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
            The Solution
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400"
          >
            A complete modernization across three dimensions
          </motion.p>
        </div>

        {/* Architecture Comparison */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-20"
        >
          <h2 className="text-2xl font-bold text-center mb-8 text-white">
            BERT vs ModernBERT Architecture
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* BERT */}
            <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 text-zinc-400">
                {architectureComparison.bert.name}
              </h3>
              <div className="space-y-3">
                {architectureComparison.bert.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-zinc-500">{feature.label}</span>
                    <span className={`text-sm font-medium ${feature.bad ? 'text-red-400' : 'text-zinc-400'}`}>
                      {feature.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* ModernBERT */}
            <div className="bg-gradient-to-br from-cyan-900/20 to-teal-900/20 border border-cyan-500/50 rounded-lg p-6 shadow-lg shadow-cyan-500/10">
              <h3 className="text-xl font-bold mb-4 text-cyan-400">
                {architectureComparison.modern.name}
              </h3>
              <div className="space-y-3">
                {architectureComparison.modern.features.map((feature, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center justify-between"
                  >
                    <span className="text-sm text-zinc-400">{feature.label}</span>
                    <span className="text-sm font-medium text-cyan-400">
                      {feature.value}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Three Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-2xl font-bold text-center mb-8 text-white">
            Three Pillars of Innovation
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((pillar, index) => {
              const Icon = pillar.icon;
              const isSelected = selectedPillar === pillar.id;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.3 + index * 0.15 }}
                  onHoverStart={() => setSelectedPillar(pillar.id)}
                  onHoverEnd={() => setSelectedPillar(null)}
                  className={`relative bg-zinc-900 border rounded-lg p-6 cursor-pointer transition-all ${
                    isSelected
                      ? 'border-cyan-500 shadow-lg shadow-cyan-500/20 scale-105'
                      : 'border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  {/* Icon & Title */}
                  <div className="mb-4">
                    <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${pillar.color} flex items-center justify-center mb-3`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-white mb-1">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{pillar.subtitle}</p>
                  </div>

                  {/* Description */}
                  <p className="text-sm text-zinc-500 mb-4">
                    {pillar.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-2 mb-4">
                    {pillar.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-2">
                        <ChevronRight className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <span className="text-xs text-zinc-400">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Connections - Show on hover */}
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{
                      opacity: isSelected ? 1 : 0,
                      height: isSelected ? 'auto' : 0,
                    }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden border-t border-zinc-800 pt-4"
                  >
                    <p className="text-xs font-semibold text-cyan-400 mb-2">
                      Enables:
                    </p>
                    {pillar.connections.map((connection, i) => (
                      <div key={i} className="text-xs text-zinc-500 mb-1">
                        • {connection}
                      </div>
                    ))}
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Key Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="grid md:grid-cols-4 gap-4"
        >
          <StatCard
            label="Model Sizes"
            value="149M / 395M"
            sublabel="Base / Large"
          />
          <StatCard
            label="Context Length"
            value="8,192"
            sublabel="16x BERT"
          />
          <StatCard
            label="Training Tokens"
            value="2 Trillion"
            sublabel="10x BERT"
          />
          <StatCard
            label="Speed Gain"
            value="2-3x"
            sublabel="vs. alternatives"
          />
        </motion.div>

        {/* Coming Up */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.6 }}
          className="mt-16 text-center"
        >
          <p className="text-sm text-zinc-500 mb-2">Next: Deep dive into each pillar →</p>
          <div className="flex items-center justify-center gap-4 text-xs text-zinc-600">
            <span>Page 3: Long Context</span>
            <span>•</span>
            <span>Page 4: Efficiency</span>
            <span>•</span>
            <span>Page 5: Training</span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function StatCard({ label, value, sublabel }: { label: string; value: string; sublabel: string }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 text-center">
      <div className="text-xs text-zinc-500 mb-1">{label}</div>
      <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent mb-1">
        {value}
      </div>
      <div className="text-xs text-zinc-600">{sublabel}</div>
    </div>
  );
}
