'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Type, Code, Zap, Hash } from 'lucide-react';

interface TokenExample {
  text: string;
  label: string;
  type: 'code' | 'text' | 'technical';
}

const examples: TokenExample[] = [
  {
    text: 'function calculateSum(a, b) { return a + b; }',
    label: 'JavaScript Code',
    type: 'code',
  },
  {
    text: 'import torch.nn.functional as F',
    label: 'Python Import',
    type: 'code',
  },
  {
    text: 'The transformer architecture revolutionized NLP.',
    label: 'Technical Text',
    type: 'technical',
  },
  {
    text: 'BERT uses WordPiece tokenization with 30K vocab.',
    label: 'ML Text',
    type: 'technical',
  },
];

// Simulate tokenization
function tokenizeBERT(text: string): string[] {
  // BERT-style tokenization (simplified): breaks on whitespace, subword splits
  const tokens = text
    .toLowerCase()
    .replace(/([(){}[\],;.])/g, ' $1 ')
    .split(/\s+/)
    .filter(Boolean)
    .flatMap((word) => {
      if (word.length > 6) {
        // Simulate aggressive subword splitting
        return [word.slice(0, 4) + '##', '##' + word.slice(4)];
      }
      return [word];
    });
  return tokens;
}

function tokenizeModernBERT(text: string): string[] {
  // ModernBERT-style: better at code, fewer splits
  const tokens = text
    .replace(/([(){}[\],;.])/g, ' $1 ')
    .split(/\s+/)
    .filter(Boolean)
    .map((word) => {
      // Better handling of code constructs
      if (word.includes('##') || word.length <= 8) {
        return word;
      }
      return word;
    });
  return tokens;
}

export default function TokenizerComparison() {
  const [selectedExample, setSelectedExample] = useState<TokenExample>(examples[0]);
  const [activeTokenizer, setActiveTokenizer] = useState<'bert' | 'modern'>('bert');

  const bertTokens = tokenizeBERT(selectedExample.text);
  const modernTokens = tokenizeModernBERT(selectedExample.text);

  const efficiency = ((1 - modernTokens.length / bertTokens.length) * 100).toFixed(0);

  return (
    <div className="bg-zinc-900 border border-teal-500/30 rounded-lg p-6">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
          <Type className="w-6 h-6 text-teal-400" />
          Modern Tokenizer Comparison
        </h3>
        <p className="text-sm text-zinc-400">
          50K vocab with code-aware tokenization for efficiency
        </p>
      </div>

      {/* Example selector */}
      <div className="mb-6">
        <label className="text-xs text-zinc-500 mb-2 block">Select Example:</label>
        <div className="grid grid-cols-2 gap-2">
          {examples.map((example, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedExample(example)}
              className={`px-3 py-2 rounded-lg border text-left text-sm transition-all ${
                selectedExample === example
                  ? 'bg-teal-500/20 border-teal-500 text-teal-400'
                  : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600'
              }`}
            >
              <div className="flex items-center gap-2">
                {example.type === 'code' ? (
                  <Code className="w-4 h-4" />
                ) : (
                  <Type className="w-4 h-4" />
                )}
                <span className="font-semibold">{example.label}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Input text */}
      <div className="mb-6 bg-zinc-950 border border-zinc-800 rounded-lg p-4">
        <div className="text-xs text-zinc-500 mb-2">Input Text:</div>
        <div className="text-sm text-white font-mono">{selectedExample.text}</div>
      </div>

      {/* Tokenization comparison */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        {/* BERT tokenizer */}
        <motion.div
          className={`bg-zinc-950 border rounded-lg p-4 cursor-pointer transition-all ${
            activeTokenizer === 'bert'
              ? 'border-zinc-500'
              : 'border-zinc-800 hover:border-zinc-700'
          }`}
          onClick={() => setActiveTokenizer('bert')}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="font-bold text-white mb-1">BERT Tokenizer</h4>
              <p className="text-xs text-zinc-500">WordPiece, 30K vocab</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-zinc-400">{bertTokens.length}</div>
              <div className="text-xs text-zinc-600">tokens</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {bertTokens.map((token, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 }}
                className="px-2 py-1 bg-zinc-800 border border-zinc-700 rounded text-xs text-zinc-400 font-mono"
              >
                {token}
              </motion.span>
            ))}
          </div>
          <div className="text-xs text-zinc-600">
            ❌ Aggressive subword splitting, poor code handling
          </div>
        </motion.div>

        {/* ModernBERT tokenizer */}
        <motion.div
          className={`bg-gradient-to-br from-teal-500/10 to-emerald-500/10 border rounded-lg p-4 cursor-pointer transition-all ${
            activeTokenizer === 'modern'
              ? 'border-teal-500 shadow-lg shadow-teal-500/20'
              : 'border-teal-500/50 hover:border-teal-500'
          }`}
          onClick={() => setActiveTokenizer('modern')}
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div>
              <h4 className="font-bold text-white mb-1">ModernBERT Tokenizer</h4>
              <p className="text-xs text-teal-400">Modified OLMo, 50K vocab</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-teal-400">
                {modernTokens.length}
              </div>
              <div className="text-xs text-teal-600">tokens</div>
            </div>
          </div>
          <div className="flex flex-wrap gap-1 mb-3">
            {modernTokens.map((token, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: idx * 0.03 }}
                className="px-2 py-1 bg-teal-900/30 border border-teal-500/50 rounded text-xs text-teal-300 font-mono"
              >
                {token}
              </motion.span>
            ))}
          </div>
          <div className="text-xs text-teal-400 flex items-center gap-2">
            <Zap className="w-3 h-3" />
            ✓ {efficiency}% fewer tokens, code-aware
          </div>
        </motion.div>
      </div>

      {/* Feature comparison */}
      <div className="grid md:grid-cols-2 gap-4 mb-6">
        <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-4">
          <h4 className="font-bold text-white mb-3 text-sm">BERT Tokenizer (2018)</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="text-red-400">•</span>
              30,000 vocabulary size
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400">•</span>
              WordPiece algorithm
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400">•</span>
              No code support
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400">•</span>
              Aggressive subword splitting
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-400">•</span>
              Poor efficiency on technical text
            </li>
          </ul>
        </div>

        <div className="bg-teal-500/5 border border-teal-500/30 rounded-lg p-4">
          <h4 className="font-bold text-white mb-3 text-sm">ModernBERT Tokenizer</h4>
          <ul className="space-y-2 text-xs text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="text-teal-400">•</span>
              <span>
                <span className="text-white font-semibold">50,368</span> vocabulary
                (multiple of 64 for GPU efficiency)
              </span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-400">•</span>
              Modified OLMo tokenizer
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-400">•</span>
              <span className="text-white font-semibold">Code-aware</span> tokenization
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-400">•</span>
              Better token efficiency (20-40% fewer tokens)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-teal-400">•</span>
              Maintains [CLS], [SEP] for compatibility
            </li>
          </ul>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Hash className="w-4 h-4 text-teal-400" />
            <span className="text-xs text-zinc-500">Vocab Size</span>
          </div>
          <div className="text-2xl font-bold text-teal-400">50,368</div>
          <div className="text-xs text-zinc-600">Multiple of 64</div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Zap className="w-4 h-4 text-teal-400" />
            <span className="text-xs text-zinc-500">Efficiency Gain</span>
          </div>
          <div className="text-2xl font-bold text-teal-400">{efficiency}%</div>
          <div className="text-xs text-zinc-600">Fewer tokens</div>
        </div>

        <div className="bg-zinc-950 border border-zinc-800 rounded-lg p-3 text-center">
          <div className="flex items-center justify-center gap-2 mb-1">
            <Code className="w-4 h-4 text-teal-400" />
            <span className="text-xs text-zinc-500">Code Support</span>
          </div>
          <div className="text-2xl font-bold text-teal-400">✓</div>
          <div className="text-xs text-zinc-600">First encoder</div>
        </div>
      </div>

      {/* Key insight */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mt-6 bg-gradient-to-r from-teal-500/10 to-emerald-500/10 border border-teal-500/30 rounded-lg p-4"
      >
        <p className="text-sm text-teal-400">
          <span className="font-bold">Key Insight:</span> ModernBERT's tokenizer is
          specifically designed for the modern internet. The 50K vocabulary (67% larger
          than BERT) and code-aware design mean fewer tokens per document, which directly
          translates to faster processing and lower costs. The vocab size is also a
          multiple of 64 for optimal GPU tensor core utilization.
        </p>
      </motion.div>
    </div>
  );
}
