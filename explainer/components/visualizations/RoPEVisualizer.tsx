'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface RoPEVisualizerProps {
  isPlaying: boolean;
}

export default function RoPEVisualizer({ isPlaying }: RoPEVisualizerProps) {
  const [rotation, setRotation] = useState(0);
  const [selectedPosition, setSelectedPosition] = useState(0);

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setRotation((prev) => (prev + 2) % 360);
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Generate position vectors (4 positions for demo)
  const positions = [0, 1, 2, 3];
  const baseAngle = 10; // degrees per position

  return (
    <div className="relative w-full h-[400px] bg-zinc-900 rounded-lg border border-zinc-800 p-8">
      {/* Title */}
      <div className="absolute top-4 left-4 right-4">
        <h3 className="text-sm font-semibold text-cyan-400 mb-1">
          RoPE: Rotary Position Embeddings
        </h3>
        <p className="text-xs text-zinc-500">
          Positions encoded as rotations • Click positions to compare
        </p>
      </div>

      {/* Main visualization area */}
      <div className="flex items-center justify-center h-full gap-12">
        {/* Left: Traditional absolute positions */}
        <div className="flex flex-col items-center">
          <div className="text-xs text-zinc-400 mb-4 font-semibold">
            Old: Absolute
          </div>
          <div className="space-y-2">
            {positions.map((pos) => (
              <div
                key={pos}
                className={`w-24 h-10 rounded border flex items-center justify-center text-sm ${
                  pos === selectedPosition
                    ? 'border-red-500 bg-red-500/10 text-red-400'
                    : 'border-zinc-700 bg-zinc-800 text-zinc-400'
                }`}
              >
                Pos {pos}
              </div>
            ))}
          </div>
          <div className="mt-4 text-xs text-zinc-600 text-center max-w-[120px]">
            Fixed vectors
            <br />
            Limited to training length
          </div>
        </div>

        {/* Center: Circular visualization */}
        <div className="relative">
          <svg width="200" height="200" viewBox="-100 -100 200 200">
            {/* Circle */}
            <circle
              cx="0"
              cy="0"
              r="80"
              fill="none"
              stroke="#3f3f46"
              strokeWidth="1"
            />

            {/* Position vectors */}
            {positions.map((pos) => {
              const angle = pos * baseAngle + (isPlaying ? rotation : 0);
              const radian = (angle * Math.PI) / 180;
              const x = Math.cos(radian) * 80;
              const y = Math.sin(radian) * 80;
              const isSelected = pos === selectedPosition;

              return (
                <g key={pos}>
                  {/* Vector line */}
                  <line
                    x1="0"
                    y1="0"
                    x2={x}
                    y2={y}
                    stroke={isSelected ? '#06b6d4' : '#52525b'}
                    strokeWidth={isSelected ? '2' : '1'}
                    opacity={isSelected ? '1' : '0.6'}
                  />
                  {/* Endpoint */}
                  <circle
                    cx={x}
                    cy={y}
                    r={isSelected ? '6' : '4'}
                    fill={isSelected ? '#06b6d4' : '#71717a'}
                    className="cursor-pointer"
                    onClick={() => setSelectedPosition(pos)}
                  />
                  {/* Label */}
                  <text
                    x={x * 1.3}
                    y={y * 1.3}
                    fill={isSelected ? '#06b6d4' : '#a1a1aa'}
                    fontSize="12"
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className="cursor-pointer select-none"
                    onClick={() => setSelectedPosition(pos)}
                  >
                    {pos}
                  </text>
                </g>
              );
            })}

            {/* Center dot */}
            <circle cx="0" cy="0" r="3" fill="#52525b" />
          </svg>

          {/* Angle indicator */}
          <div className="absolute -bottom-6 left-0 right-0 text-center text-xs text-cyan-400">
            {selectedPosition} × {baseAngle}° = {selectedPosition * baseAngle}°
          </div>
        </div>

        {/* Right: RoPE positions */}
        <div className="flex flex-col items-center">
          <div className="text-xs text-cyan-400 mb-4 font-semibold">
            New: RoPE
          </div>
          <div className="space-y-2">
            {positions.map((pos) => (
              <motion.div
                key={pos}
                animate={{
                  rotate: isPlaying ? [0, 360] : 0,
                }}
                transition={{
                  duration: 3,
                  repeat: isPlaying ? Infinity : 0,
                  ease: 'linear',
                  delay: pos * 0.2,
                }}
                className={`w-24 h-10 rounded border flex items-center justify-center text-sm cursor-pointer ${
                  pos === selectedPosition
                    ? 'border-cyan-500 bg-cyan-500/10 text-cyan-400'
                    : 'border-zinc-700 bg-zinc-800 text-zinc-400'
                }`}
                onClick={() => setSelectedPosition(pos)}
              >
                Pos {pos}
              </motion.div>
            ))}
          </div>
          <div className="mt-4 text-xs text-zinc-600 text-center max-w-[120px]">
            Rotating vectors
            <br />
            Extrapolates to any length
          </div>
        </div>
      </div>

      {/* Bottom info */}
      <div className="absolute bottom-4 left-4 right-4">
        <div className="flex items-center justify-between text-xs">
          <div className="text-zinc-600">
            Relative distances preserved through rotation
          </div>
          <div className="text-cyan-400">
            {isPlaying ? '▶ Playing' : '⏸ Paused'}
          </div>
        </div>
      </div>
    </div>
  );
}
