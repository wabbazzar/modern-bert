'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Database, Code, FileText, Globe, TrendingUp } from 'lucide-react';

interface DataSource {
  name: string;
  percentage: number;
  tokens: string;
  color: string;
  icon: React.ReactNode;
  description: string;
  examples: string[];
}

const modernDataSources: DataSource[] = [
  {
    name: 'Web Documents',
    percentage: 55,
    tokens: '1.1T',
    color: 'from-teal-500 to-teal-600',
    icon: <Globe className="w-5 h-5" />,
    description: 'Diverse web crawl data including articles, forums, wikis',
    examples: ['News articles', 'Wikipedia', 'Forums', 'Blogs'],
  },
  {
    name: 'Code',
    percentage: 30,
    tokens: '600B',
    color: 'from-emerald-500 to-emerald-600',
    icon: <Code className="w-5 h-5" />,
    description: 'GitHub repositories, StackOverflow, code documentation',
    examples: ['Python', 'JavaScript', 'Java', 'C++', 'StackOverflow'],
  },
  {
    name: 'Scientific Literature',
    percentage: 15,
    tokens: '300B',
    color: 'from-cyan-500 to-cyan-600',
    icon: <FileText className="w-5 h-5" />,
    description: 'Research papers, technical documentation, academic texts',
    examples: ['arXiv papers', 'PubMed', 'Technical docs', 'Patents'],
  },
];

const bertDataSources: DataSource[] = [
  {
    name: 'BookCorpus',
    percentage: 50,
    tokens: '~4B',
    color: 'from-zinc-500 to-zinc-600',
    icon: <FileText className="w-5 h-5" />,
    description: 'Books from unpublished authors',
    examples: ['Fiction novels', 'Self-published books'],
  },
  {
    name: 'Wikipedia',
    percentage: 50,
    tokens: '~4B',
    color: 'from-zinc-600 to-zinc-700',
    icon: <Globe className="w-5 h-5" />,
    description: 'English Wikipedia articles',
    examples: ['Encyclopedia entries'],
  },
];

export default function DataMixture() {
  const [selectedModel, setSelectedModel] = useState<'modern' | 'bert'>('modern');
  const [hoveredSource, setHoveredSource] = useState<DataSource | null>(null);

  const currentSources = selectedModel === 'modern' ? modernDataSources : bertDataSources;

  return (
    <div className="bg-zinc-900 border border-teal-500/30 rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <Database className="w-6 h-6 text-teal-400" />
            Data Mixture Comparison
          </h3>
          <p className="text-sm text-zinc-400">
            First encoder to include code data at scale
          </p>
        </div>
      </div>

      {/* Toggle */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setSelectedModel('modern')}
          className={`flex-1 px-4 py-3 rounded-lg border transition-all ${
            selectedModel === 'modern'
              ? 'bg-teal-500/20 border-teal-500 text-teal-400'
              : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600'
          }`}
        >
          <div className="font-bold">ModernBERT</div>
          <div className="text-xs opacity-80">2 Trillion Tokens</div>
        </button>
        <button
          onClick={() => setSelectedModel('bert')}
          className={`flex-1 px-4 py-3 rounded-lg border transition-all ${
            selectedModel === 'bert'
              ? 'bg-zinc-700 border-zinc-600 text-zinc-300'
              : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600'
          }`}
        >
          <div className="font-bold">BERT (2018)</div>
          <div className="text-xs opacity-80">~8 Billion Tokens</div>
        </button>
      </div>

      {/* Stacked bar chart */}
      <div className="mb-6">
        <div className="flex h-24 rounded-lg overflow-hidden shadow-lg">
          {currentSources.map((source, idx) => (
            <motion.div
              key={source.name}
              className={`relative bg-gradient-to-br ${source.color} cursor-pointer border-r border-zinc-950`}
              style={{ width: `${source.percentage}%` }}
              initial={{ width: 0 }}
              animate={{ width: `${source.percentage}%` }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              onMouseEnter={() => setHoveredSource(source)}
              onMouseLeave={() => setHoveredSource(null)}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-2">
                {source.icon}
                <div className="text-sm font-bold mt-1 text-center">
                  {source.name}
                </div>
                <div className="text-xs opacity-90">{source.percentage}%</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Details grid */}
      <div className="grid md:grid-cols-3 gap-4 mb-6">
        {currentSources.map((source, idx) => (
          <motion.div
            key={source.name}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 + 0.3 }}
            className={`bg-zinc-950 border rounded-lg p-4 transition-all ${
              hoveredSource === source
                ? 'border-teal-500 shadow-lg shadow-teal-500/20'
                : 'border-zinc-800'
            }`}
          >
            <div className="flex items-center gap-2 mb-3">
              <div className={`p-2 rounded-lg bg-gradient-to-br ${source.color}`}>
                {source.icon}
              </div>
              <div className="flex-1">
                <div className="font-bold text-white text-sm">{source.name}</div>
                <div className="text-xs text-zinc-500">{source.tokens} tokens</div>
              </div>
            </div>
            <p className="text-xs text-zinc-400 mb-3">{source.description}</p>
            <div className="flex flex-wrap gap-1">
              {source.examples.map((example) => (
                <span
                  key={example}
                  className="px-2 py-0.5 bg-zinc-800 rounded text-xs text-zinc-400"
                >
                  {example}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Key insight */}
      {selectedModel === 'modern' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/30 rounded-lg p-4"
        >
          <div className="flex items-start gap-3">
            <Code className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-emerald-400 mb-1">
                First Encoder with Code Data at Scale
              </h4>
              <p className="text-xs text-zinc-400">
                ModernBERT is the first encoder-only model to be trained on significant
                code data (600B tokens). This gives it strong performance on technical
                tasks like code search, documentation retrieval, and technical Q&A -
                capabilities traditional encoders like BERT completely lack.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {selectedModel === 'bert' && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-zinc-800 border border-zinc-700 rounded-lg p-4"
        >
          <div className="flex items-start gap-3">
            <TrendingUp className="w-5 h-5 text-zinc-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-sm font-bold text-zinc-400 mb-1">
                Limited Data Diversity (2018)
              </h4>
              <p className="text-xs text-zinc-500">
                BERT trained on just ~8B tokens from two sources: BookCorpus and Wikipedia.
                No code, no modern web data, no scientific papers. This limited scope
                constrained its capabilities to general language understanding only.
              </p>
            </div>
          </div>
        </motion.div>
      )}

      {/* Scale comparison */}
      <div className="mt-6 pt-6 border-t border-zinc-800">
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4 text-center">
            <div className="text-xs text-zinc-500 mb-1">BERT (2018)</div>
            <div className="text-3xl font-bold text-zinc-400 mb-1">8B</div>
            <div className="text-xs text-zinc-600">Training Tokens</div>
          </div>
          <div className="bg-teal-500/10 border border-teal-500/50 rounded-lg p-4 text-center">
            <div className="text-xs text-teal-400 mb-1">ModernBERT (2024)</div>
            <div className="text-3xl font-bold text-teal-400 mb-1">2T</div>
            <div className="text-xs text-teal-600">250x more data!</div>
          </div>
        </div>
      </div>
    </div>
  );
}
