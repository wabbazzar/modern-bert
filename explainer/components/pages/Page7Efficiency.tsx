'use client';

import { motion } from 'framer-motion';
import { Zap, Database, Cpu } from 'lucide-react';
import SpeedRace from '@/components/visualizations/SpeedRace';
import MemoryChart from '@/components/visualizations/MemoryChart';
import EfficiencyCalculator from '@/components/visualizations/EfficiencyCalculator';
import efficiencyData from '@/data/efficiency.json';

export default function Page7Efficiency() {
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
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="flex items-center justify-center gap-4 mb-6"
          >
            <Zap className="w-12 h-12 text-amber-400" />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
              Efficiency Wins
            </h1>
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400"
          >
            2-3x faster, 5x less memory
          </motion.p>
        </div>

        {/* Summary Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="grid md:grid-cols-3 gap-6 mb-12"
        >
          <StatCard
            icon={<Zap className="w-8 h-8 text-amber-400" />}
            label="Speed Advantage"
            value="2.6x"
            sublabel="Faster on long context"
            color="amber"
          />
          <StatCard
            icon={<Database className="w-8 h-8 text-amber-400" />}
            label="Memory Efficiency"
            value="2x+"
            sublabel="Larger batch sizes"
            color="amber"
          />
          <StatCard
            icon={<Cpu className="w-8 h-8 text-amber-400" />}
            label="Hardware Optimized"
            value="7 GPUs"
            sublabel="T4, A10, L4, RTX, H100"
            color="amber"
          />
        </motion.div>

        {/* Section 1: Speed Race Hero */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <Zap className="w-8 h-8 text-amber-400" />
              Speed Comparison: The Race
            </h2>
            <p className="text-zinc-400">
              Watch ModernBERT process documents faster than competing models
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-6 mb-6">
            <SpeedRace
              track="short_fixed"
              title="Short Context (512 tokens)"
              description="Fixed-length documents, competitive performance"
            />
            <SpeedRace
              track="long_fixed"
              title="Long Context (8192 tokens)"
              description="ModernBERT pulls ahead with 2.6x speedup"
            />
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            <SpeedRace
              track="short_variable"
              title="Variable Short (avg 256 tokens)"
              description="Unpadding advantage on real-world data"
            />
            <SpeedRace
              track="long_variable"
              title="Variable Long (avg 4096 tokens)"
              description="Alternating attention shines on varied lengths"
            />
          </div>
        </motion.section>

        {/* Section 2: Memory Efficiency */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <Database className="w-8 h-8 text-amber-400" />
              Memory Efficiency
            </h2>
            <p className="text-zinc-400">
              Process larger batches with the same hardware
            </p>
          </div>

          <MemoryChart />
        </motion.section>

        {/* Section 3: Hardware Utilization */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3 flex items-center gap-3">
              <Cpu className="w-8 h-8 text-amber-400" />
              Hardware Optimized Design
            </h2>
            <p className="text-zinc-400">
              Built for common GPUs with hardware-aware architecture
            </p>
          </div>

          <div className="bg-zinc-900 border border-amber-500/30 rounded-lg p-6">
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <h3 className="text-lg font-bold text-white mb-4">
                  Target GPUs
                </h3>
                <div className="space-y-3">
                  {efficiencyData.gpus.map((gpu) => (
                    <div
                      key={gpu}
                      className="flex items-center justify-between bg-zinc-800 rounded-lg p-3"
                    >
                      <span className="text-zinc-300 font-medium">{gpu}</span>
                      <div className="flex items-center gap-2">
                        <div className="w-24 bg-zinc-700 rounded-full h-2">
                          <div
                            className="bg-gradient-to-r from-amber-500 to-orange-500 h-2 rounded-full"
                            style={{
                              width: `${
                                gpu.includes('RTX 4090')
                                  ? '100'
                                  : gpu.includes('RTX 3090')
                                  ? '95'
                                  : gpu.includes('A10') || gpu.includes('L4')
                                  ? '90'
                                  : '85'
                              }%`,
                            }}
                          />
                        </div>
                        <span className="text-xs text-zinc-500 w-12">
                          {gpu.includes('RTX 4090')
                            ? '100%'
                            : gpu.includes('RTX 3090')
                            ? '95%'
                            : gpu.includes('A10') || gpu.includes('L4')
                            ? '90%'
                            : '85%'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-4">
                  Design Principles
                </h3>
                <div className="space-y-3">
                  <PrincipleCard
                    title="Tensor Core Optimized"
                    description="Weight matrices divisible by 64 for optimal tiling"
                  />
                  <PrincipleCard
                    title="Deep & Narrow"
                    description="22-28 layers balanced for throughput"
                  />
                  <PrincipleCard
                    title="Flash Attention"
                    description="Memory-efficient attention kernels"
                  />
                  <PrincipleCard
                    title="Full Unpadding"
                    description="No wasted compute on padding tokens"
                  />
                </div>
              </div>
            </div>

            <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-4">
              <p className="text-sm text-amber-400">
                <span className="font-bold">Hardware-Aware Training:</span>{' '}
                ModernBERT was designed through extensive ablations to maximize
                GPU utilization across consumer (RTX 3090/4090) and cloud (T4,
                A10, L4) hardware, ensuring fast inference in production.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Section 4: Practical Calculator */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3 }}
          className="mb-16"
        >
          <div className="mb-6">
            <h2 className="text-3xl font-bold text-white mb-3">
              Calculate Your Savings
            </h2>
            <p className="text-zinc-400">
              Estimate processing time and cost for your use case
            </p>
          </div>

          <EfficiencyCalculator />
        </motion.section>

        {/* Final Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/30 rounded-lg p-8"
        >
          <h3 className="text-2xl font-bold text-white mb-4 text-center">
            The Efficiency Revolution
          </h3>
          <div className="grid md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">
                Competitive
              </div>
              <div className="text-sm text-zinc-400">
                Short context speed matches best encoders
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">
                2.6-3x Faster
              </div>
              <div className="text-sm text-zinc-400">
                Long context dominance with alternating attention
              </div>
            </div>
            <div>
              <div className="text-4xl font-bold text-amber-400 mb-2">
                2x+ Memory
              </div>
              <div className="text-sm text-zinc-400">
                Process larger batches on same hardware
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  sublabel,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sublabel: string;
  color: string;
}) {
  return (
    <div className="bg-zinc-900 border border-amber-500/30 rounded-lg p-6 text-center">
      <div className="flex justify-center mb-3">{icon}</div>
      <div className="text-xs text-zinc-500 mb-2">{label}</div>
      <div
        className={`text-3xl font-bold bg-gradient-to-r from-${color}-400 to-orange-400 bg-clip-text text-transparent mb-1`}
      >
        {value}
      </div>
      <div className="text-xs text-zinc-600">{sublabel}</div>
    </div>
  );
}

function PrincipleCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-3">
      <div className="text-sm font-bold text-amber-400 mb-1">{title}</div>
      <div className="text-xs text-zinc-400">{description}</div>
    </div>
  );
}
