'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Trophy, Code, Search, BookOpen, BarChart3 } from 'lucide-react';
import BenchmarkComparison from '@/components/visualizations/BenchmarkComparison';
import benchmarkData from '@/data/benchmarks.json';
import Acronym from '@/components/ui/Acronym';

type ModelSize = 'base' | 'large';
type TaskFilter = 'all' | 'nlu' | 'retrieval' | 'code' | 'long-context';

export default function Page6Performance() {
  const [modelSize, setModelSize] = useState<ModelSize>('base');
  const [taskFilter, setTaskFilter] = useState<TaskFilter>('all');
  const [showAllModels, setShowAllModels] = useState(true);
  const [highlightedModel, setHighlightedModel] = useState<string | null>(null);

  const shouldShowSection = (section: TaskFilter) => {
    return taskFilter === 'all' || taskFilter === section;
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl w-full"
      >
        {/* Header */}
        <div className="text-center mb-12">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
          >
            Performance Results
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400 mb-8"
          >
            State-of-the-art across the board
          </motion.p>

          {/* Key message callout */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-lg p-6 mb-8"
          >
            <div className="flex items-center justify-center gap-3 mb-3">
              <Trophy className="w-6 h-6 text-cyan-400" />
              <h2 className="text-lg font-bold text-cyan-400">
                Pareto Improvement: Better Everywhere
              </h2>
            </div>
            <p className="text-sm text-zinc-300 max-w-3xl mx-auto">
              ModernBERT isn&apos;t just faster and more efficient - it achieves state-of-the-art
              performance on <Acronym>GLUE</Acronym> (<Acronym>NLU</Acronym>), <Acronym>BEIR</Acronym> (retrieval), CodeSearchNet (code), and MLDR
              (long-context). No compromises.
            </p>
          </motion.div>
        </div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-8 flex flex-wrap gap-4 items-center justify-between bg-zinc-900 border border-zinc-800 rounded-lg p-4"
        >
          {/* Model Size Toggle */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-400">Model Size:</span>
            <div className="flex bg-zinc-800 rounded-lg p-1">
              <button
                onClick={() => setModelSize('base')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  modelSize === 'base'
                    ? 'bg-cyan-500 text-white'
                    : 'text-zinc-400 hover:text-zinc-300'
                }`}
              >
                Base
              </button>
              <button
                onClick={() => setModelSize('large')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  modelSize === 'large'
                    ? 'bg-cyan-500 text-white'
                    : 'text-zinc-400 hover:text-zinc-300'
                }`}
              >
                Large
              </button>
            </div>
          </div>

          {/* Task Filter */}
          <div className="flex items-center gap-2">
            <span className="text-sm text-zinc-400">Task:</span>
            <div className="flex bg-zinc-800 rounded-lg p-1 flex-wrap">
              {[
                { id: 'all', label: 'All', icon: BarChart3 },
                { id: 'nlu', label: 'NLU', icon: BookOpen },
                { id: 'retrieval', label: 'Retrieval', icon: Search },
                { id: 'code', label: 'Code', icon: Code },
              ].map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTaskFilter(id as TaskFilter)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2 ${
                    taskFilter === id
                      ? 'bg-cyan-500 text-white'
                      : 'text-zinc-400 hover:text-zinc-300'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>
          </div>

          {/* Show All Toggle */}
          <div className="flex items-center gap-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={showAllModels}
                onChange={(e) => setShowAllModels(e.target.checked)}
                className="w-4 h-4 accent-cyan-500"
              />
              <span className="text-sm text-zinc-400">Show all models</span>
            </label>
          </div>
        </motion.div>

        {/* Section 1: GLUE (NLU) */}
        {shouldShowSection('nlu') && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9 }}
            className="mb-12"
          >
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <BookOpen className="w-8 h-8 text-cyan-400" />
                Natural Language Understanding (GLUE)
              </h2>
              <p className="text-zinc-400">
                Average performance across 8 NLU tasks. ModernBERT-base surpasses DeBERTaV3
                (88.4 vs 88.1) despite being trained on modern, diverse data.
              </p>
            </div>

            <BenchmarkComparison
              data={benchmarkData.glue}
              title={`GLUE ${modelSize === 'base' ? 'Base' : 'Large'} Models`}
              subtitle="Average score across CoLA, SST-2, MRPC, STS-B, QQP, MNLI, QNLI, RTE"
              modelSize={modelSize}
              highlightModel={highlightedModel}
              type="bar"
              showAllModels={showAllModels}
            />

            <div className="mt-4 bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
              <p className="text-sm text-cyan-400">
                <span className="font-bold">Key Insight:</span> ModernBERT-base achieves 88.4
                on GLUE, beating DeBERTaV3&apos;s 88.1 and setting a new baseline for encoder models.
                {modelSize === 'large' && ' ModernBERT-large reaches 90.4, approaching DeBERTaV3&apos;s 91.4.'}
              </p>
            </div>
          </motion.section>
        )}

        {/* Section 2: BEIR Retrieval */}
        {shouldShowSection('retrieval') && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1 }}
            className="mb-12"
          >
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <Search className="w-8 h-8 text-cyan-400" />
                Information Retrieval (BEIR)
              </h2>
              <p className="text-zinc-400">
                Average nDCG@10 across 13 retrieval datasets. ModernBERT leads in both DPR
                (bi-encoder) and ColBERT (late-interaction) settings.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <BenchmarkComparison
                data={benchmarkData.beir_dpr}
                title="BEIR DPR (Bi-encoder)"
                subtitle="Dense passage retrieval with separate encoders"
                modelSize={modelSize}
                highlightModel={highlightedModel}
                type="bar"
                showAllModels={showAllModels}
              />

              <BenchmarkComparison
                data={benchmarkData.beir_colbert}
                title="BEIR ColBERT (Late interaction)"
                subtitle="Token-level similarity for better ranking"
                modelSize={modelSize}
                highlightModel={highlightedModel}
                type="bar"
                showAllModels={showAllModels}
              />
            </div>

            <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
              <p className="text-sm text-cyan-400">
                <span className="font-bold">Key Insight:</span> ModernBERT achieves 41.6 (base)
                and 44.0 (large) on BEIR DPR, and 51.3 (base) and 52.4 (large) on ColBERT,
                leading all encoder models on retrieval tasks.
              </p>
            </div>
          </motion.section>
        )}

        {/* Section 3: Code Retrieval */}
        {shouldShowSection('code') && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3 }}
            className="mb-12"
          >
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <Code className="w-8 h-8 text-cyan-400" />
                Code Retrieval
              </h2>
              <p className="text-zinc-400">
                ModernBERT&apos;s massive lead on code tasks (56.4 vs 44.9 on CodeSearchNet-base)
                demonstrates the power of training on diverse, modern data including code.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-4">
              <BenchmarkComparison
                data={{
                  base: benchmarkData.code.codesearchnet_base,
                  large: benchmarkData.code.codesearchnet_large,
                }}
                title="CodeSearchNet"
                subtitle="Code search across 6 programming languages"
                modelSize={modelSize}
                highlightModel={highlightedModel}
                type="bar"
                showAllModels={showAllModels}
              />

              <BenchmarkComparison
                data={{
                  base: benchmarkData.code.stackqa_base,
                  large: benchmarkData.code.stackqa_large,
                }}
                title="StackQA"
                subtitle="Question answering on Stack Overflow"
                modelSize={modelSize}
                highlightModel={highlightedModel}
                type="bar"
                showAllModels={showAllModels}
              />
            </div>

            <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
              <p className="text-sm text-cyan-400">
                <span className="font-bold">Key Insight:</span> ModernBERT-base scores 56.4 on
                CodeSearchNet (vs 44.9 for GTE-en-MLM) and 73.6 on StackQA (vs 71.4). The large
                model dominates with 59.5 and 83.9, showing the benefit of modern training data.
              </p>
            </div>
          </motion.section>
        )}

        {/* Section 4: Long-Context (MLDR) */}
        {shouldShowSection('long-context') && modelSize === 'base' && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.5 }}
            className="mb-12"
          >
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white mb-2 flex items-center gap-3">
                <Trophy className="w-8 h-8 text-cyan-400" />
                Long-Context Retrieval (MLDR)
              </h2>
              <p className="text-zinc-400">
                Multilingual long-doc retrieval at 8K tokens. ModernBERT&apos;s ColBERT results
                (80.2 vs 69.3) show the power of 8K context and alternating attention.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-4">
              <BenchmarkComparison
                data={{ base: benchmarkData.mldr.base_ood }}
                title="MLDR Out-of-Domain"
                subtitle="Zero-shot on unseen languages"
                modelSize="base"
                highlightModel={highlightedModel}
                type="bar"
                showAllModels={showAllModels}
              />

              <BenchmarkComparison
                data={{ base: benchmarkData.mldr.base_id }}
                title="MLDR In-Domain"
                subtitle="Performance on trained languages"
                modelSize="base"
                highlightModel={highlightedModel}
                type="bar"
                showAllModels={showAllModels}
              />

              <BenchmarkComparison
                data={{ base: benchmarkData.mldr.base_colbert }}
                title="MLDR ColBERT"
                subtitle="Late interaction retrieval"
                modelSize="base"
                highlightModel={highlightedModel}
                type="bar"
                showAllModels={showAllModels}
              />
            </div>

            <div className="bg-cyan-500/5 border border-cyan-500/20 rounded-lg p-4">
              <p className="text-sm text-cyan-400">
                <span className="font-bold">Key Insight:</span> ModernBERT dominates on
                ColBERT (80.2 vs 69.3 for GTE), proving that 8K context and efficient attention
                enable superior long-document retrieval. The large model maintains leadership at 80.4.
              </p>
            </div>
          </motion.section>
        )}

        {/* Overall Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.7 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Overall Performance Summary
          </h2>

          <div className="grid md:grid-cols-4 gap-4">
            <SummaryCard
              icon={<Trophy className="w-6 h-6" />}
              label="GLUE (NLU)"
              value="88.4"
              comparison="vs 88.1 DeBERTaV3"
              status="leader"
            />
            <SummaryCard
              icon={<Search className="w-6 h-6" />}
              label="BEIR ColBERT"
              value="51.3"
              comparison="vs 49.9 NomicBERT"
              status="leader"
            />
            <SummaryCard
              icon={<Code className="w-6 h-6" />}
              label="CodeSearchNet"
              value="56.4"
              comparison="vs 44.9 GTE-en-MLM"
              status="dominant"
            />
            <SummaryCard
              icon={<Trophy className="w-6 h-6" />}
              label="MLDR ColBERT"
              value="80.2"
              comparison="vs 69.3 GTE-en-MLM"
              status="dominant"
            />
          </div>
        </motion.div>

        {/* Final message */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.9 }}
          className="mt-12 text-center"
        >
          <div className="bg-gradient-to-r from-cyan-500/10 to-teal-500/10 border border-cyan-500/30 rounded-lg p-8">
            <Trophy className="w-12 h-12 text-cyan-400 mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-white mb-3">
              The Complete Package
            </h3>
            <p className="text-zinc-300 text-lg max-w-3xl mx-auto">
              ModernBERT achieves state-of-the-art results on NLU, retrieval, code, and
              long-context tasks - all while being 2-3x faster and using 5x less memory
              than previous encoders. It&apos;s not a trade-off, it&apos;s a Pareto improvement.
            </p>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function SummaryCard({
  icon,
  label,
  value,
  comparison,
  status,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  comparison: string;
  status: 'leader' | 'dominant';
}) {
  const statusColors = {
    leader: 'border-cyan-500/50 bg-cyan-500/5',
    dominant: 'border-teal-500/50 bg-teal-500/5',
  };

  return (
    <div
      className={`bg-zinc-900 border rounded-lg p-6 text-center ${statusColors[status]}`}
    >
      <div className="flex justify-center mb-3 text-cyan-400">{icon}</div>
      <div className="text-xs text-zinc-500 mb-2">{label}</div>
      <div className="text-3xl font-bold text-cyan-400 mb-2">{value}</div>
      <div className="text-xs text-zinc-400">{comparison}</div>
      {status === 'dominant' && (
        <div className="mt-3 inline-block px-3 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded-full">
          <span className="text-xs text-cyan-400 font-semibold">Dominant</span>
        </div>
      )}
    </div>
  );
}
