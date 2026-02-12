'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

interface RoPEVisualizerProps {
  isPlaying: boolean;
}

// RoPE frequency configuration for ModernBERT
const ROPE_CONFIG = {
  dim: 768,
  base: 10000,
  dimensionPairs: [
    { d: 0, label: 'Dim 0-1', color: '#ef4444' },      // Red - fastest
    { d: 32, label: 'Dim 32-33', color: '#f97316' },   // Orange
    { d: 64, label: 'Dim 64-65', color: '#10b981' },   // Green
    { d: 128, label: 'Dim 128-129', color: '#06b6d4' }, // Cyan - slowest
  ],
};

// Calculate theta (rotation frequency) for a given dimension
// θ_d = base^(-2d/dim) = 10000^(-2d/768)
function calculateTheta(d: number): number {
  return Math.pow(ROPE_CONFIG.base, (-2 * d) / ROPE_CONFIG.dim);
}

// Calculate rotation angle for a position and dimension
// angle = position × θ_d
function getRotationAngle(position: number, dimension: number): number {
  const theta = calculateTheta(dimension);
  return (position * theta * 180) / Math.PI; // Convert to degrees
}

export default function RoPEVisualizer({ isPlaying }: RoPEVisualizerProps) {
  const [highlightedPosition, setHighlightedPosition] = useState(0);
  const [tokenA, setTokenA] = useState(1);
  const [tokenB, setTokenB] = useState(3);
  const [positionOffset, setPositionOffset] = useState(0);

  // Animation: cycle through positions
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setHighlightedPosition((prev) => (prev + 1) % 5);
    }, 1500);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Generate positions to display (0-4)
  const positions = [0, 1, 2, 3, 4];

  // Calculate actual positions with offset for extrapolation
  const actualTokenA = tokenA + positionOffset;
  const actualTokenB = tokenB + positionOffset;
  const relativeDistance = Math.abs(actualTokenB - actualTokenA);

  // Handle extrapolation
  const handleExtrapolation = () => {
    setPositionOffset((prev) => prev + 100);
  };

  // Calculate angular difference between two tokens
  const getAngularDifference = (dimension: number): number => {
    const theta = calculateTheta(dimension);
    const angleA = (actualTokenA * theta * 180) / Math.PI;
    const angleB = (actualTokenB * theta * 180) / Math.PI;
    let diff = angleB - angleA;
    // Normalize to [-180, 180]
    while (diff > 180) diff -= 360;
    while (diff < -180) diff += 360;
    return diff;
  };

  return (
    <div className="w-full space-y-8">
      {/* ============================================
          SECTION 1: MULTI-FREQUENCY ROTATIONS
          ============================================ */}
      <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-cyan-400 mb-2">
            Part 1: Multi-Frequency Rotations
          </h3>
          <p className="text-sm text-zinc-400">
            Positions are fixed locations (like yard lines). Each dimension pair rotates at a different frequency as you move through positions.
          </p>
        </div>

        {/* Position Timeline */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="text-xs font-semibold text-zinc-500">
              SEQUENCE POSITIONS (Fixed Locations)
            </div>
            <div className="text-xs text-cyan-400">
              {isPlaying ? '▶ Playing' : '⏸ Paused'}
            </div>
          </div>

          {/* Position markers */}
          <div className="flex items-center justify-between mb-8 px-4">
            {positions.map((pos) => (
              <button
                key={pos}
                onClick={() => setHighlightedPosition(pos)}
                className={`flex flex-col items-center cursor-pointer transition-all ${
                  pos === highlightedPosition
                    ? 'transform scale-110'
                    : 'opacity-60 hover:opacity-100'
                }`}
              >
                <div
                  className={`w-3 h-3 rounded-full mb-1 ${
                    pos === highlightedPosition
                      ? 'bg-yellow-400 ring-4 ring-yellow-400/30'
                      : 'bg-zinc-600'
                  }`}
                />
                <div
                  className={`text-xs font-mono ${
                    pos === highlightedPosition
                      ? 'text-yellow-400 font-bold'
                      : 'text-zinc-500'
                  }`}
                >
                  {pos}
                </div>
              </button>
            ))}
          </div>

          {/* Dimension rows with rotation states */}
          <div className="space-y-6">
            {ROPE_CONFIG.dimensionPairs.map(({ d, label, color }) => {
              const theta = calculateTheta(d);
              const speedLabel = d === 0 ? 'Fast' : d === 128 ? 'Slow' : '';

              return (
                <div key={d} className="flex items-center gap-4">
                  {/* Dimension label */}
                  <div className="w-32 text-right">
                    <div className="text-sm font-semibold" style={{ color }}>
                      {label}
                    </div>
                    <div className="text-[10px] text-zinc-600">
                      θ={theta.toExponential(2)}
                    </div>
                    {speedLabel && (
                      <div className="text-[10px] text-zinc-500">
                        {speedLabel}
                      </div>
                    )}
                  </div>

                  {/* Timeline with clock faces at each position */}
                  <div className="flex-1 flex items-center justify-between">
                    {positions.map((pos) => {
                      const angle = getRotationAngle(pos, d);
                      const isHighlighted = pos === highlightedPosition;

                      return (
                        <div
                          key={pos}
                          className="flex flex-col items-center"
                        >
                          {/* Clock face showing rotation angle */}
                          <svg
                            width="60"
                            height="60"
                            viewBox="-30 -30 60 60"
                            className={`transition-all ${
                              isHighlighted
                                ? 'opacity-100 ring-2 ring-yellow-400/50 rounded-full'
                                : 'opacity-40'
                            }`}
                          >
                            {/* Circle */}
                            <circle
                              cx="0"
                              cy="0"
                              r="25"
                              fill="none"
                              stroke={isHighlighted ? color : '#3f3f46'}
                              strokeWidth={isHighlighted ? '2' : '1'}
                            />

                            {/* Rotation hand */}
                            <line
                              x1="0"
                              y1="0"
                              x2={Math.cos((angle * Math.PI) / 180) * 22}
                              y2={Math.sin((angle * Math.PI) / 180) * 22}
                              stroke={color}
                              strokeWidth={isHighlighted ? '3' : '2'}
                              strokeLinecap="round"
                            />

                            {/* Center dot */}
                            <circle
                              cx="0"
                              cy="0"
                              r={isHighlighted ? '3' : '2'}
                              fill={color}
                            />

                            {/* Angle label */}
                            {isHighlighted && (
                              <text
                                x="0"
                                y="35"
                                fill={color}
                                fontSize="8"
                                textAnchor="middle"
                                className="font-mono"
                              >
                                {Math.abs(angle).toFixed(0)}°
                              </text>
                            )}
                          </svg>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Explanation */}
          <div className="mt-6 p-4 bg-zinc-800/50 rounded border border-zinc-700">
            <div className="text-xs text-zinc-400">
              <span className="font-semibold text-cyan-400">Key Insight:</span>{' '}
              Each "clock hand" shows the rotation angle at that position. High-frequency dimensions (red) rotate quickly,
              low-frequency dimensions (cyan) rotate slowly. Click or watch positions to see all dimensions synchronized.
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-6 text-xs">
          <div className="font-semibold text-zinc-500">Frequency Spectrum:</div>
          {ROPE_CONFIG.dimensionPairs.map(({ d, label, color }) => (
            <div key={d} className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: color }}
              />
              <span className="text-zinc-400">{label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ============================================
          SECTION 2: RELATIVE DISTANCE EXPLORER
          ============================================ */}
      <div className="bg-zinc-900 rounded-lg border border-zinc-800 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-semibold text-yellow-400 mb-2">
            Part 2: Relative Distance Explorer
          </h3>
          <p className="text-sm text-zinc-400 mb-1">
            <span className="font-semibold text-cyan-400">Key Insight:</span>{' '}
            The angular distance between any two tokens depends ONLY on their relative distance (B - A), not their absolute positions.
          </p>
          <p className="text-sm text-zinc-400">
            This is why RoPE works at ANY sequence length - even positions never seen during training!
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-start gap-8 mb-8">
          <div className="flex-1 space-y-4">
            {/* Token A slider */}
            <div>
              <label className="text-xs text-zinc-400 mb-2 block">
                Token A Position: <span className="font-mono text-red-400">{actualTokenA}</span>
              </label>
              <input
                type="range"
                min="0"
                max="8"
                value={tokenA}
                onChange={(e) => setTokenA(Number(e.target.value))}
                className="w-full accent-red-500"
              />
            </div>

            {/* Token B slider */}
            <div>
              <label className="text-xs text-zinc-400 mb-2 block">
                Token B Position: <span className="font-mono text-blue-400">{actualTokenB}</span>
              </label>
              <input
                type="range"
                min="0"
                max="8"
                value={tokenB}
                onChange={(e) => setTokenB(Number(e.target.value))}
                className="w-full accent-blue-500"
              />
            </div>

            {/* Relative distance display */}
            <div className="text-base font-semibold text-cyan-400">
              Relative Distance: |{actualTokenB} - {actualTokenA}| = {relativeDistance}
            </div>

            {/* Extrapolation button */}
            <button
              onClick={handleExtrapolation}
              className="px-4 py-2 bg-yellow-500/20 border border-yellow-500 text-yellow-400 rounded text-sm font-semibold hover:bg-yellow-500/30 transition-colors"
            >
              Test Extrapolation (+100)
            </button>

            {/* Extrapolation message */}
            {positionOffset > 0 && (
              <div className="text-sm text-yellow-400 font-semibold animate-pulse">
                Positions shifted to {actualTokenA} and {actualTokenB}, but angular differences stay constant!
              </div>
            )}
          </div>

          {/* Mathematical formula */}
          <div className="p-4 bg-zinc-800/50 rounded border border-zinc-700 w-72">
            <div className="text-xs text-zinc-400 mb-2 font-semibold">
              Mathematical Property:
            </div>
            <div className="text-sm text-zinc-300 font-mono space-y-2">
              <div>Δθ = (pos_B - pos_A) × θ_d</div>
              <div className="text-cyan-400">
                Example: ({actualTokenB} - {actualTokenA}) × θ_d
              </div>
              <div className="text-yellow-400 text-base">
                = {relativeDistance}θ_d (constant!)
              </div>
            </div>
            <div className="text-xs text-zinc-500 mt-3">
              The angular difference is always proportional to the relative distance,
              regardless of absolute positions.
            </div>
          </div>
        </div>

        {/* Angular differences visualization */}
        <div className="flex items-center justify-center gap-8 mb-6">
          {ROPE_CONFIG.dimensionPairs.map(({ d, label, color }) => {
            const theta = calculateTheta(d);
            const angleA = (actualTokenA * theta * 180) / Math.PI;
            const angleB = (actualTokenB * theta * 180) / Math.PI;
            const radianA = (angleA * Math.PI) / 180;
            const radianB = (angleB * Math.PI) / 180;
            const xA = Math.cos(radianA) * 45;
            const yA = Math.sin(radianA) * 45;
            const xB = Math.cos(radianB) * 45;
            const yB = Math.sin(radianB) * 45;
            const angularDiff = getAngularDifference(d);

            return (
              <div key={d} className="flex flex-col items-center">
                {/* Dimension label */}
                <div className="text-xs font-semibold mb-2" style={{ color }}>
                  {label}
                </div>

                {/* Circular plot */}
                <svg width="110" height="110" viewBox="-55 -55 110 110">
                  {/* Background circle */}
                  <circle
                    cx="0"
                    cy="0"
                    r="45"
                    fill="none"
                    stroke="#3f3f46"
                    strokeWidth="1"
                  />

                  {/* Arc showing angular difference */}
                  <path
                    d={`M ${xA} ${yA} A 45 45 0 ${Math.abs(angularDiff) > 180 ? 1 : 0} 1 ${xB} ${yB}`}
                    fill="none"
                    stroke="#fbbf24"
                    strokeWidth="2"
                    opacity="0.5"
                  />

                  {/* Token A */}
                  <line x1="0" y1="0" x2={xA} y2={yA} stroke="#ef4444" strokeWidth="2" />
                  <circle cx={xA} cy={yA} r="4" fill="#ef4444" />
                  <text
                    x={xA * 1.35}
                    y={yA * 1.35}
                    fill="#ef4444"
                    fontSize="10"
                    textAnchor="middle"
                    className="font-bold"
                  >
                    A
                  </text>

                  {/* Token B */}
                  <line x1="0" y1="0" x2={xB} y2={yB} stroke="#3b82f6" strokeWidth="2" />
                  <circle cx={xB} cy={yB} r="4" fill="#3b82f6" />
                  <text
                    x={xB * 1.35}
                    y={yB * 1.35}
                    fill="#3b82f6"
                    fontSize="10"
                    textAnchor="middle"
                    className="font-bold"
                  >
                    B
                  </text>

                  {/* Center */}
                  <circle cx="0" cy="0" r="2" fill="#52525b" />
                </svg>

                {/* Angular difference label */}
                <div className="text-xs text-yellow-400 font-semibold mt-2">
                  Δθ = {Math.abs(angularDiff).toFixed(1)}°
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom instruction */}
        <div className="text-center text-xs text-zinc-500">
          Try moving the sliders or clicking "Test Extrapolation" - notice how the angular differences (Δθ) stay constant!
        </div>
      </div>
    </div>
  );
}
