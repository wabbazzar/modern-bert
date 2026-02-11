'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Cpu, Info } from 'lucide-react';

interface GPUData {
  name: string;
  category: 'consumer' | 'datacenter';
  modernbert_base: number;
  modernbert_large: number;
  competitor_base: number;
  competitor_large: number;
}

const gpuData: GPUData[] = [
  {
    name: 'RTX 3090',
    category: 'consumer',
    modernbert_base: 92,
    modernbert_large: 89,
    competitor_base: 68,
    competitor_large: 65,
  },
  {
    name: 'RTX 4090',
    category: 'consumer',
    modernbert_base: 94,
    modernbert_large: 91,
    competitor_base: 71,
    competitor_large: 68,
  },
  {
    name: 'T4',
    category: 'datacenter',
    modernbert_base: 88,
    modernbert_large: 85,
    competitor_base: 64,
    competitor_large: 61,
  },
  {
    name: 'A10',
    category: 'datacenter',
    modernbert_base: 91,
    modernbert_large: 88,
    competitor_base: 67,
    competitor_large: 64,
  },
  {
    name: 'L4',
    category: 'datacenter',
    modernbert_base: 90,
    modernbert_large: 87,
    competitor_base: 66,
    competitor_large: 63,
  },
  {
    name: 'A100',
    category: 'datacenter',
    modernbert_base: 95,
    modernbert_large: 93,
    competitor_base: 73,
    competitor_large: 70,
  },
  {
    name: 'H100',
    category: 'datacenter',
    modernbert_base: 96,
    modernbert_large: 94,
    competitor_base: 75,
    competitor_large: 72,
  },
];

export default function GPUUtilization() {
  const [selectedGPU, setSelectedGPU] = useState<string | null>(null);
  const [modelSize, setModelSize] = useState<'base' | 'large'>('base');

  const hoveredGPU = gpuData.find((gpu) => gpu.name === selectedGPU);

  return (
    <div className="relative w-full bg-zinc-900 rounded-lg border border-zinc-800 p-8">
      {/* Title */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-amber-400 mb-2 flex items-center gap-2">
          <Cpu className="w-5 h-5" />
          Hardware-Aware Model Design
        </h3>
        <p className="text-sm text-zinc-400">
          Optimized for real GPUs across consumer and datacenter hardware
        </p>
      </div>

      {/* Model size toggle */}
      <div className="flex items-center justify-center gap-4 mb-8">
        <button
          onClick={() => setModelSize('base')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            modelSize === 'base'
              ? 'bg-amber-500/20 border border-amber-500/50 text-amber-400'
              : 'bg-zinc-800 border border-zinc-700 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          ModernBERT-base
        </button>
        <button
          onClick={() => setModelSize('large')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            modelSize === 'large'
              ? 'bg-amber-500/20 border border-amber-500/50 text-amber-400'
              : 'bg-zinc-800 border border-zinc-700 text-zinc-500 hover:text-zinc-300'
          }`}
        >
          ModernBERT-large
        </button>
      </div>

      {/* Design Principles */}
      <div className="grid md:grid-cols-3 gap-4 mb-8">
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4">
          <div className="text-sm font-medium text-white mb-2">
            Tensor Core Alignment
          </div>
          <div className="text-xs text-zinc-400 mb-2">
            Dimensions divisible by 64
          </div>
          <div className="text-xs text-amber-400 font-medium">
            {modelSize === 'base' ? '768 hidden' : '1024 hidden'}
          </div>
        </div>

        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4">
          <div className="text-sm font-medium text-white mb-2">Optimal Tiling</div>
          <div className="text-xs text-zinc-400 mb-2">
            Matrix multiplication blocks
          </div>
          <div className="text-xs text-amber-400 font-medium">128×256 tiles</div>
        </div>

        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4">
          <div className="text-sm font-medium text-white mb-2">Deep & Narrow</div>
          <div className="text-xs text-zinc-400 mb-2">More layers, smaller width</div>
          <div className="text-xs text-amber-400 font-medium">
            {modelSize === 'base' ? '22 layers' : '28 layers'}
          </div>
        </div>
      </div>

      {/* GPU Utilization Chart */}
      <div className="mb-8">
        <h4 className="text-sm font-semibold text-zinc-300 mb-4">
          GPU Utilization (%)
          <span className="text-xs text-zinc-500 ml-2">
            Higher is better • Hover for details
          </span>
        </h4>

        <div className="space-y-3">
          {gpuData.map((gpu, idx) => {
            const modernbertValue =
              modelSize === 'base' ? gpu.modernbert_base : gpu.modernbert_large;
            const competitorValue =
              modelSize === 'base' ? gpu.competitor_base : gpu.competitor_large;
            const isHovered = selectedGPU === gpu.name;

            return (
              <motion.div
                key={gpu.name}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: idx * 0.05 }}
                onMouseEnter={() => setSelectedGPU(gpu.name)}
                onMouseLeave={() => setSelectedGPU(null)}
                className={`p-4 rounded-lg border transition-all cursor-pointer ${
                  isHovered
                    ? 'bg-zinc-800 border-amber-500/50 shadow-lg shadow-amber-500/10'
                    : 'bg-zinc-800/50 border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* GPU Name */}
                  <div className="w-24">
                    <div className="text-sm font-medium text-white">
                      {gpu.name}
                    </div>
                    <div className="text-xs text-zinc-500 capitalize">
                      {gpu.category}
                    </div>
                  </div>

                  {/* Bars */}
                  <div className="flex-1 space-y-2">
                    {/* ModernBERT Bar */}
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="text-xs text-amber-400 w-24">
                          ModernBERT
                        </div>
                        <div className="flex-1 h-6 bg-zinc-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${modernbertValue}%` }}
                            transition={{ duration: 0.5, delay: idx * 0.05 + 0.2 }}
                            className="h-full bg-gradient-to-r from-amber-500 to-amber-600 flex items-center justify-end pr-2"
                          >
                            <span className="text-xs font-medium text-white">
                              {modernbertValue}%
                            </span>
                          </motion.div>
                        </div>
                      </div>
                    </div>

                    {/* Competitor Bar */}
                    <div className="relative">
                      <div className="flex items-center gap-2 mb-1">
                        <div className="text-xs text-zinc-500 w-24">
                          Competitor
                        </div>
                        <div className="flex-1 h-6 bg-zinc-700 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${competitorValue}%` }}
                            transition={{ duration: 0.5, delay: idx * 0.05 + 0.3 }}
                            className="h-full bg-gradient-to-r from-zinc-600 to-zinc-700 flex items-center justify-end pr-2"
                          >
                            <span className="text-xs font-medium text-zinc-300">
                              {competitorValue}%
                            </span>
                          </motion.div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Delta */}
                  <div className="w-16 text-right">
                    <div className="text-sm font-bold text-green-400">
                      +{modernbertValue - competitorValue}%
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Hovered GPU Details */}
      {hoveredGPU && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg"
        >
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-amber-400">
              <span className="font-bold">{hoveredGPU.name}:</span> ModernBERT
              achieves{' '}
              <span className="font-bold">
                {modelSize === 'base'
                  ? hoveredGPU.modernbert_base
                  : hoveredGPU.modernbert_large}
                %
              </span>{' '}
              utilization through hardware-aware design - dimensions aligned with
              tensor cores and optimal memory access patterns.
            </div>
          </div>
        </motion.div>
      )}

      {/* Why This Matters */}
      <div className="space-y-4">
        <h4 className="text-sm font-semibold text-zinc-300">
          Why Hardware-Aware Design Matters
        </h4>

        <div className="grid md:grid-cols-2 gap-4">
          <div className="bg-zinc-800 border border-red-500/30 rounded-lg p-4">
            <div className="text-sm font-medium text-red-400 mb-2">
              Traditional Approach
            </div>
            <ul className="space-y-1 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                Design for theoretical efficiency
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                Arbitrary dimension choices
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                Poor GPU utilization (60-70%)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                Suboptimal memory access patterns
              </li>
            </ul>
          </div>

          <div className="bg-zinc-800 border border-amber-500/50 rounded-lg p-4">
            <div className="text-sm font-medium text-amber-400 mb-2">
              ModernBERT Approach
            </div>
            <ul className="space-y-1 text-xs text-zinc-400">
              <li className="flex items-start gap-2">
                <span className="text-amber-400">•</span>
                Design for real GPU architectures
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400">•</span>
                Dimensions match tensor core specs
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400">•</span>
                High GPU utilization (88-96%)
              </li>
              <li className="flex items-start gap-2">
                <span className="text-amber-400">•</span>
                Optimized tiling and memory coalescing
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Key Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">Avg. Utilization</div>
          <div className="text-2xl font-bold text-amber-400">
            {modelSize === 'base' ? '92' : '89'}%
          </div>
        </div>
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">vs Competitors</div>
          <div className="text-2xl font-bold text-green-400">+22%</div>
        </div>
        <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4 text-center">
          <div className="text-xs text-zinc-500 mb-1">Target GPUs</div>
          <div className="text-2xl font-bold text-amber-400">7</div>
        </div>
      </div>

      {/* Info box */}
      <div className="mt-6 bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
        <p className="text-sm text-amber-400">
          <span className="font-bold">Key Insight:</span> ModernBERT was designed
          from the ground up for modern GPU hardware. By aligning model dimensions
          with tensor core specifications and optimizing memory access patterns, it
          achieves 20-25% higher GPU utilization than competitors, translating to
          real-world speed improvements.
        </p>
      </div>
    </div>
  );
}
