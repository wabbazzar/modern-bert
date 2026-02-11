'use client';

import { motion } from 'framer-motion';
import { TrendingUp, Zap, Settings, Database } from 'lucide-react';
import TrainingTimeline from '@/components/visualizations/TrainingTimeline';
import DataMixture from '@/components/visualizations/DataMixture';
import TokenizerComparison from '@/components/visualizations/TokenizerComparison';

interface Innovation {
  title: string;
  description: string;
  icon: React.ReactNode;
  details: string[];
  color: string;
}

const innovations: Innovation[] = [
  {
    title: 'StableAdamW Optimizer',
    description: 'More stable training than standard AdamW',
    icon: <TrendingUp className="w-5 h-5" />,
    details: [
      'Better convergence properties',
      'Reduced sensitivity to learning rate',
      'Improved numerical stability',
      'Handles large batch sizes better',
    ],
    color: 'from-teal-500 to-emerald-500',
  },
  {
    title: 'Trapezoidal LR Schedule',
    description: 'Warmup → Stable → 1-sqrt decay',
    icon: <Zap className="w-5 h-5" />,
    details: [
      'Linear warmup phase (5% of training)',
      'Long stable period (85% of training)',
      'Smooth 1-sqrt decay (10% of training)',
      'Better than cosine for encoder models',
    ],
    color: 'from-emerald-500 to-cyan-500',
  },
  {
    title: 'Progressive Batch Size',
    description: 'Warmup batch size for stability',
    icon: <Settings className="w-5 h-5" />,
    details: [
      'Base: 768 → 4608 tokens/batch',
      'Large: 448 → 4928 tokens/batch',
      'Gradual increase over training',
      'Improves training stability',
    ],
    color: 'from-cyan-500 to-teal-500',
  },
  {
    title: 'Context Extension Strategy',
    description: 'Increase RoPE theta for longer sequences',
    icon: <Database className="w-5 h-5" />,
    details: [
      'Phase 1: θ=10K at 1024 length',
      'Phase 2: θ=160K at 8192 length (global)',
      'Phase 2: θ=10K at 8192 length (local)',
      'Smooth extrapolation to long contexts',
    ],
    color: 'from-teal-500 to-emerald-500',
  },
];

export default function Page5Training() {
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
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent"
          >
            Modern Training Recipe
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400"
          >
            2 trillion tokens of modern data
          </motion.p>
        </div>

        {/* Overview Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12"
        >
          <StatCard
            label="Total Tokens"
            value="2T"
            sublabel="250x more than BERT"
            color="teal"
          />
          <StatCard
            label="Training Phases"
            value="3"
            sublabel="Base → Extend → Anneal"
            color="emerald"
          />
          <StatCard
            label="Final Context"
            value="8,192"
            sublabel="16x BERT's 512"
            color="cyan"
          />
          <StatCard
            label="Vocabulary"
            value="50K"
            sublabel="Code-aware tokenizer"
            color="teal"
          />
        </motion.div>

        {/* Section 1: Training Timeline */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-16"
        >
          <SectionHeader
            icon={<TrendingUp className="w-6 h-6 text-teal-400" />}
            title="Training Timeline: 3-Phase Strategy"
            description="Interactive scrubber showing the journey from 0 to 2 trillion tokens"
          />
          <TrainingTimeline />
        </motion.section>

        {/* Three Phases Detail Cards */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-16"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Phase Breakdown</h3>
          <div className="grid md:grid-cols-3 gap-6">
            <PhaseCard
              phase={1}
              title="Base Training"
              tokens="1.7T"
              duration="85% of training"
              color="from-teal-500 to-emerald-500"
              details={[
                'Sequence length: 1024 tokens',
                'High learning rate: 8e-4 (base)',
                'Batch size: 768→4608 (base)',
                'Build core language understanding',
              ]}
            />
            <PhaseCard
              phase={2}
              title="Context Extension"
              tokens="250B"
              duration="12.5% of training"
              color="from-emerald-500 to-cyan-500"
              details={[
                'Sequence length: 8192 tokens (8x!)',
                'RoPE theta: 10K→160K (global)',
                'Same learning rate',
                'Learn long-range dependencies',
              ]}
            />
            <PhaseCard
              phase={3}
              title="Quality Upsampling"
              tokens="50B"
              duration="2.5% of training"
              color="from-cyan-500 to-teal-500"
              details={[
                'Sequence length: 8192 tokens',
                'Learning rate decay: 8e-4→5e-5',
                'High-quality data mixture',
                'Stabilize and fine-tune',
              ]}
            />
          </div>
        </motion.section>

        {/* Section 2: Data Mixture */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-16"
        >
          <SectionHeader
            icon={<Database className="w-6 h-6 text-teal-400" />}
            title="Data Mixture: Beyond Traditional Text"
            description="First encoder to include code data at scale (600B tokens)"
          />
          <DataMixture />
        </motion.section>

        {/* Section 3: Tokenizer */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mb-16"
        >
          <SectionHeader
            icon={<Settings className="w-6 h-6 text-teal-400" />}
            title="Modern Tokenizer: Built for Code"
            description="50K vocab with 20-40% better efficiency than BERT"
          />
          <TokenizerComparison />
        </motion.section>

        {/* Section 4: Training Innovations */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mb-12"
        >
          <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
            <Zap className="w-8 h-8 text-teal-400" />
            Training Innovations
          </h2>
          <p className="text-zinc-400 mb-8">
            Modern techniques for stable, efficient training at scale
          </p>

          <div className="grid md:grid-cols-2 gap-6">
            {innovations.map((innovation, idx) => (
              <motion.div
                key={innovation.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + idx * 0.1 }}
                className="bg-zinc-900 border border-teal-500/30 rounded-lg p-6 hover:border-teal-500/50 transition-all"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div
                    className={`p-3 rounded-lg bg-gradient-to-br ${innovation.color}`}
                  >
                    {innovation.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-white mb-1">
                      {innovation.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{innovation.description}</p>
                  </div>
                </div>
                <ul className="space-y-2">
                  {innovation.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm">
                      <span className="text-teal-400 mt-1">•</span>
                      <span className="text-zinc-300">{detail}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </motion.section>

        {/* Weight Initialization */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/30 rounded-lg p-6">
            <h3 className="text-lg font-bold text-teal-400 mb-3 flex items-center gap-2">
              <Settings className="w-5 h-5" />
              Weight Initialization Strategy
            </h3>
            <div className="grid md:grid-cols-2 gap-6 text-sm">
              <div>
                <h4 className="font-bold text-white mb-2">Base Model (135M, 139M)</h4>
                <ul className="space-y-1 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">•</span>
                    Megatron-style initialization
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">•</span>
                    Depth-aware scaling
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">•</span>
                    Trained from scratch
                  </li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-white mb-2">Large Model (395M)</h4>
                <ul className="space-y-1 text-zinc-300">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">•</span>
                    Tiling from base model weights
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">•</span>
                    Resume training after 900B tokens
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-400">•</span>
                    Efficient scaling to larger model
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Key Takeaways */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.1 }}
          className="bg-zinc-950 border border-zinc-800 rounded-lg p-6"
        >
          <h3 className="text-xl font-bold text-white mb-4">Key Takeaways</h3>
          <div className="grid md:grid-cols-2 gap-4 text-sm text-zinc-300">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-teal-500/20 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-teal-400 font-bold">1</span>
              </div>
              <div>
                <span className="font-semibold text-white">Scale Matters:</span> 2T
                tokens is 250x more than BERT, with diverse modern data including code
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-teal-500/20 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-teal-400 font-bold">2</span>
              </div>
              <div>
                <span className="font-semibold text-white">3-Phase Strategy:</span>{' '}
                Base training → context extension → quality upsampling
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-teal-500/20 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-teal-400 font-bold">3</span>
              </div>
              <div>
                <span className="font-semibold text-white">Code-Aware:</span> First
                encoder trained on 600B tokens of code (GitHub, StackOverflow)
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 bg-teal-500/20 rounded flex items-center justify-center flex-shrink-0">
                <span className="text-teal-400 font-bold">4</span>
              </div>
              <div>
                <span className="font-semibold text-white">Modern Infrastructure:</span>{' '}
                StableAdamW, progressive batching, efficient tokenization
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function SectionHeader({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
        {icon}
        {title}
      </h2>
      <p className="text-zinc-400">{description}</p>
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
        className={`text-3xl font-bold bg-gradient-to-r from-${color}-400 to-emerald-400 bg-clip-text text-transparent mb-1`}
      >
        {value}
      </div>
      <div className="text-xs text-zinc-600">{sublabel}</div>
    </div>
  );
}

function PhaseCard({
  phase,
  title,
  tokens,
  duration,
  color,
  details,
}: {
  phase: number;
  title: string;
  tokens: string;
  duration: string;
  color: string;
  details: string[];
}) {
  return (
    <div className="bg-zinc-900 border border-teal-500/30 rounded-lg p-6 hover:border-teal-500/50 transition-all">
      <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${color} text-white text-sm font-bold mb-3`}>
        Phase {phase}
      </div>
      <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
      <div className="flex items-center gap-3 mb-4">
        <div>
          <span className="text-2xl font-bold text-teal-400">{tokens}</span>
          <span className="text-xs text-zinc-500 ml-2">{duration}</span>
        </div>
      </div>
      <ul className="space-y-2">
        {details.map((detail, idx) => (
          <li key={idx} className="flex items-start gap-2 text-sm">
            <span className="text-teal-400 mt-0.5">•</span>
            <span className="text-zinc-300">{detail}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
