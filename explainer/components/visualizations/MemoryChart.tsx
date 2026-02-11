'use client';

import { motion } from 'framer-motion';
import { useState, useMemo } from 'react';
import efficiencyData from '@/data/efficiency.json';

export default function MemoryChart() {
  const [sequenceLength, setSequenceLength] = useState<'short' | 'long'>('short');

  const chartData = useMemo(() => {
    const data = sequenceLength === 'short'
      ? efficiencyData.memory.batch_size_short
      : efficiencyData.memory.batch_size_long;

    const maxBatchSize = Math.max(...Object.values(data));

    return Object.entries(data).map(([model, batchSize]) => ({
      model: model.replace(/_/g, ' '),
      batchSize,
      percentage: (batchSize / maxBatchSize) * 100,
      isModernBERT: model.includes('ModernBERT'),
    }));
  }, [sequenceLength]);

  const maxBatchSize = Math.max(...chartData.map(d => d.batchSize));
  const modernBERTData = chartData.find(d => d.isModernBERT);
  const comparisonModel = chartData.find(d => !d.isModernBERT && d.batchSize > 0);

  const improvement = modernBERTData && comparisonModel
    ? (modernBERTData.batchSize / comparisonModel.batchSize).toFixed(1)
    : '2';

  return (
    <div className="bg-zinc-900 border border-amber-500/30 rounded-lg p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-white mb-2">Memory Efficiency</h3>
        <p className="text-sm text-zinc-400 mb-4">
          Maximum batch sizes on NVIDIA RTX 4090
        </p>

        <div className="flex gap-2">
          <button
            onClick={() => setSequenceLength('short')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              sequenceLength === 'short'
                ? 'bg-amber-500 text-zinc-900'
                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            }`}
          >
            512 tokens
          </button>
          <button
            onClick={() => setSequenceLength('long')}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              sequenceLength === 'long'
                ? 'bg-amber-500 text-zinc-900'
                : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            }`}
          >
            8192 tokens
          </button>
        </div>
      </div>

      <div className="space-y-4 mb-6">
        {chartData
          .sort((a, b) => b.batchSize - a.batchSize)
          .map((item, index) => (
            <motion.div
              key={item.model}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="space-y-2"
            >
              <div className="flex items-center justify-between text-sm">
                <span
                  className={`font-medium ${
                    item.isModernBERT ? 'text-amber-400' : 'text-zinc-400'
                  }`}
                >
                  {item.model}
                </span>
                <span
                  className={`text-xs ${
                    item.isModernBERT ? 'text-amber-400' : 'text-zinc-500'
                  }`}
                >
                  {item.batchSize} batch size
                </span>
              </div>
              <div className="relative h-10 bg-zinc-800 rounded-lg overflow-hidden">
                <motion.div
                  className={`absolute inset-y-0 left-0 ${
                    item.isModernBERT
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                      : 'bg-zinc-700'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${item.percentage}%` }}
                  transition={{ duration: 0.8, delay: index * 0.05 }}
                />
                <div className="absolute inset-0 flex items-center px-3">
                  <span
                    className={`text-xs font-bold ${
                      item.isModernBERT ? 'text-white' : 'text-zinc-500'
                    }`}
                  >
                    {item.percentage > 15 && item.batchSize}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
          <div className="text-xs text-amber-400 mb-1">Max Batch Size</div>
          <div className="text-2xl font-bold text-amber-400">{maxBatchSize}</div>
          <div className="text-xs text-zinc-500 mt-1">
            {sequenceLength === 'short' ? '512' : '8192'} token sequences
          </div>
        </div>
        <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
          <div className="text-xs text-amber-400 mb-1">vs. Competition</div>
          <div className="text-2xl font-bold text-amber-400">{improvement}x</div>
          <div className="text-xs text-zinc-500 mt-1">More efficient</div>
        </div>
      </div>

      <div className="mt-4 bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
        <p className="text-xs text-amber-400">
          <span className="font-bold">Key Insight:</span> ModernBERT can process{' '}
          {sequenceLength === 'short' ? '2x+' : '2x+'} larger batches than
          competing models, dramatically reducing processing time for large
          document collections.
        </p>
      </div>
    </div>
  );
}
