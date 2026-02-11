'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { TrendingUp } from 'lucide-react';

interface Phase {
  name: string;
  tokens: number;
  tokensFormatted: string;
  seqLength: number;
  color: string;
  startToken: number;
  endToken: number;
  description: string;
  details: {
    label: string;
    value: string;
  }[];
}

const phases: Phase[] = [
  {
    name: 'Phase 1: Base Training',
    tokens: 1.7e12,
    tokensFormatted: '1.7T',
    seqLength: 1024,
    color: 'from-teal-500 to-emerald-500',
    startToken: 0,
    endToken: 1.7e12,
    description: 'Base training on diverse web data, code, and scientific text',
    details: [
      { label: 'Tokens (Base)', value: '1.7T (continuous)' },
      { label: 'Tokens (Large)', value: '900B + 800B (tiling break)' },
      { label: 'Sequence Length', value: '1024' },
      { label: 'Learning Rate', value: '8e-4 (base), 5e-4 (large)' },
      { label: 'Batch Size', value: '768→4608 (base), 448→4928 (large)' },
    ],
  },
  {
    name: 'Phase 2: Context Extension',
    tokens: 0.25e12,
    tokensFormatted: '250B',
    seqLength: 8192,
    color: 'from-emerald-500 to-cyan-500',
    startToken: 1.7e12,
    endToken: 1.95e12,
    description: 'Extend context by increasing RoPE theta and sequence length',
    details: [
      { label: 'Tokens', value: '250B' },
      { label: 'Sequence Length', value: '8192 (8x longer!)' },
      { label: 'RoPE Theta', value: '10K→160K (global layers)' },
      { label: 'Learning Rate', value: 'Continue from Phase 1' },
      { label: 'Strategy', value: 'Increase theta for extrapolation' },
    ],
  },
  {
    name: 'Phase 3: Quality Upsampling',
    tokens: 0.05e12,
    tokensFormatted: '50B',
    seqLength: 8192,
    color: 'from-cyan-500 to-teal-500',
    startToken: 1.95e12,
    endToken: 2.0e12,
    description: 'High-quality data + annealing for optimal performance',
    details: [
      { label: 'Tokens', value: '50B' },
      { label: 'Sequence Length', value: '8192' },
      { label: 'Learning Rate', value: 'Decay to 5e-5 (large)' },
      { label: 'Data', value: 'High-quality upsampled mix' },
      { label: 'Goal', value: 'Fine-tune performance, stabilize' },
    ],
  },
];

export default function TrainingTimeline() {
  const [scrubberPosition, setScrubberPosition] = useState(0); // 0 to 1
  const [isDragging, setIsDragging] = useState(false);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [selectedPhase, setSelectedPhase] = useState<Phase>(phases[0]);
  const [hoveredPhase, setHoveredPhase] = useState<Phase | null>(null);

  const totalTokens = 2e12;

  // Auto-play animation
  useEffect(() => {
    if (!isAutoPlaying || isDragging) return;

    const interval = setInterval(() => {
      setScrubberPosition((prev) => {
        const next = prev + 0.001;
        if (next >= 1) {
          setIsAutoPlaying(false);
          return 1;
        }
        return next;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isAutoPlaying, isDragging]);

  // Update selected phase based on scrubber position
  useEffect(() => {
    const currentTokens = scrubberPosition * totalTokens;
    const phase = phases.find(
      (p) => currentTokens >= p.startToken && currentTokens <= p.endToken
    );
    if (phase) setSelectedPhase(phase);
  }, [scrubberPosition]);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    setScrubberPosition(percentage);
    setIsAutoPlaying(false);
  };

  const handleMouseDown = () => {
    setIsDragging(true);
    setIsAutoPlaying(false);
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = Math.max(0, Math.min(1, x / rect.width));
    setScrubberPosition(percentage);
  };

  const currentTokens = scrubberPosition * totalTokens;
  const formattedTokens = (currentTokens / 1e12).toFixed(2);

  // Calculate loss curve (simulated decreasing loss)
  const loss = 2.5 - scrubberPosition * 1.2 + Math.sin(scrubberPosition * 20) * 0.05;

  return (
    <div className="bg-zinc-900 border border-teal-500/30 rounded-lg p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-2xl font-bold text-white mb-1 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-teal-400" />
            Training Journey: 2 Trillion Tokens
          </h3>
          <p className="text-sm text-zinc-400">
            Interactive timeline showing three training phases
          </p>
        </div>
        <div className="text-right">
          <div className="text-3xl font-bold text-teal-400 font-mono">
            {formattedTokens}T
          </div>
          <div className="text-xs text-zinc-500">Tokens Processed</div>
        </div>
      </div>

      {/* Loss Curve Visualization */}
      <div className="mb-6 bg-zinc-950 rounded-lg p-4 border border-zinc-800">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-zinc-400">Training Loss</span>
          <span className="text-lg font-bold text-teal-400 font-mono">
            {loss.toFixed(3)}
          </span>
        </div>
        <div className="relative h-20 bg-zinc-900 rounded overflow-hidden">
          {/* Loss curve path */}
          <svg className="absolute inset-0 w-full h-full">
            <defs>
              <linearGradient id="lossGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
                <stop offset="50%" stopColor="#10b981" stopOpacity="0.3" />
                <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            <path
              d={`M 0 ${80 - ((2.5 - 0 * 1.2) / 2.5) * 70} ${Array.from(
                { length: 100 },
                (_, i) => {
                  const x = (i / 100) * 100;
                  const pos = i / 100;
                  const y =
                    80 -
                    ((2.5 - pos * 1.2 + Math.sin(pos * 20) * 0.05) / 2.5) * 70;
                  return `L ${x}% ${y}`;
                }
              ).join(' ')}`}
              fill="none"
              stroke="url(#lossGradient)"
              strokeWidth="2"
            />
          </svg>
          {/* Current position indicator */}
          <motion.div
            className="absolute top-0 bottom-0 w-0.5 bg-teal-400"
            style={{ left: `${scrubberPosition * 100}%` }}
          />
        </div>
      </div>

      {/* Timeline */}
      <div
        className="relative mb-6 cursor-pointer"
        onClick={handleTimelineClick}
        onMouseDown={handleMouseDown}
        onMouseUp={handleMouseUp}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseUp}
      >
        {/* Phase bars */}
        <div className="flex h-16 rounded-lg overflow-hidden">
          {phases.map((phase, idx) => {
            const widthPercent = (phase.tokens / totalTokens) * 100;
            const isHovered = hoveredPhase === phase;
            return (
              <motion.div
                key={idx}
                className={`relative bg-gradient-to-r ${phase.color} border-r border-zinc-950`}
                style={{ width: `${widthPercent}%` }}
                onMouseEnter={() => setHoveredPhase(phase)}
                onMouseLeave={() => setHoveredPhase(null)}
                whileHover={{ scale: 1.02, opacity: 0.9 }}
                transition={{ duration: 0.2 }}
              >
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white">
                    <div className="text-xs font-bold opacity-90">
                      Phase {idx + 1}
                    </div>
                    <div className="text-sm font-bold">{phase.tokensFormatted}</div>
                  </div>
                </div>
                {/* Hover tooltip */}
                {isHovered && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-zinc-800 border border-zinc-700 rounded-lg p-3 z-20 w-64 text-sm"
                  >
                    <div className="font-bold text-white mb-1">{phase.name}</div>
                    <div className="text-zinc-400 text-xs">{phase.description}</div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Scrubber */}
        <motion.div
          className="absolute top-0 bottom-0 w-1 bg-white shadow-lg shadow-white/50 cursor-grab active:cursor-grabbing rounded-full"
          style={{ left: `calc(${scrubberPosition * 100}% - 2px)` }}
          animate={{ scale: isDragging ? 1.2 : 1 }}
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 bg-white rounded-full shadow-lg" />
        </motion.div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 mb-6">
        <button
          onClick={() => {
            setScrubberPosition(0);
            setIsAutoPlaying(true);
          }}
          className="px-4 py-2 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/50 rounded-lg text-teal-400 text-sm transition-colors"
        >
          Reset
        </button>
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className="px-4 py-2 bg-teal-500/10 hover:bg-teal-500/20 border border-teal-500/50 rounded-lg text-teal-400 text-sm transition-colors"
        >
          {isAutoPlaying ? 'Pause' : 'Play'}
        </button>
      </div>

      {/* Phase details */}
      <motion.div
        key={selectedPhase.name}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-zinc-950 border border-zinc-800 rounded-lg p-6"
      >
        <div className={`inline-block px-3 py-1 rounded-full bg-gradient-to-r ${selectedPhase.color} text-white text-sm font-bold mb-3`}>
          {selectedPhase.name}
        </div>
        <p className="text-zinc-400 text-sm mb-4">{selectedPhase.description}</p>
        <div className="grid grid-cols-2 gap-4">
          {selectedPhase.details.map((detail, idx) => (
            <div key={idx} className="flex flex-col">
              <span className="text-xs text-zinc-500 mb-1">{detail.label}</span>
              <span className="text-sm text-white font-semibold">{detail.value}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Learning rate schedule visualization */}
      <div className="mt-6 bg-zinc-950 rounded-lg p-4 border border-zinc-800">
        <h4 className="text-sm font-bold text-white mb-3">Learning Rate Schedule</h4>
        <div className="relative h-12 bg-zinc-900 rounded overflow-hidden">
          <svg className="absolute inset-0 w-full h-full">
            {/* Trapezoidal LR schedule */}
            <defs>
              <linearGradient id="lrGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#14b8a6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            <path
              d="M 0 48 L 5 20 L 80 20 L 100 45"
              fill="none"
              stroke="url(#lrGradient)"
              strokeWidth="2"
            />
            <circle cx="0" cy="48" r="2" fill="#14b8a6" />
            <circle cx="5" cy="20" r="2" fill="#14b8a6" />
            <circle cx="80" cy="20" r="2" fill="#06b6d4" />
            <circle cx="100" cy="45" r="2" fill="#06b6d4" />
          </svg>
        </div>
        <div className="flex justify-between text-xs text-zinc-500 mt-2">
          <span>Warmup</span>
          <span>Stable</span>
          <span>1-sqrt Decay</span>
        </div>
      </div>
    </div>
  );
}
