'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { Globe, Scan } from 'lucide-react';

interface Layer {
  index: number;
  type: 'global' | 'local';
  tokens: number;
  ropeTheta: number;
}

export default function AttentionLayerStack() {
  const [selectedLayer, setSelectedLayer] = useState<number | null>(null);
  const [hoveredLayer, setHoveredLayer] = useState<number | null>(null);

  // Generate 22 layers (ModernBERT-base)
  const layers: Layer[] = Array.from({ length: 22 }, (_, i) => ({
    index: i,
    type: i % 3 === 2 ? 'global' : 'local', // Every 3rd layer is global
    tokens: i % 3 === 2 ? 8192 : 128,
    ropeTheta: i % 3 === 2 ? 160000 : 10000,
  }));

  const activeLayer = hoveredLayer ?? selectedLayer ?? null;

  return (
    <div className="relative w-full bg-zinc-900 rounded-lg border border-zinc-800 p-8">
      {/* Title */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold text-cyan-400 mb-1">
          Alternating Attention Pattern
        </h3>
        <p className="text-xs text-zinc-500">
          Every 3rd layer = Global (8192 tokens) • Others = Local (128 token window)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Left: Layer stack visualization */}
        <div className="space-y-1">
          {layers.map((layer) => {
            const isActive = activeLayer === layer.index;
            const isGlobal = layer.type === 'global';

            return (
              <motion.div
                key={layer.index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: layer.index * 0.02 }}
                onMouseEnter={() => setHoveredLayer(layer.index)}
                onMouseLeave={() => setHoveredLayer(null)}
                onClick={() => setSelectedLayer(layer.index)}
                className={`relative h-6 rounded flex items-center justify-between px-3 cursor-pointer transition-all ${
                  isGlobal
                    ? isActive
                      ? 'bg-cyan-500/30 border border-cyan-500'
                      : 'bg-cyan-500/10 border border-cyan-500/30'
                    : isActive
                    ? 'bg-zinc-700 border border-zinc-600'
                    : 'bg-zinc-800 border border-zinc-700'
                }`}
              >
                {/* Layer number */}
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-mono ${
                      isGlobal ? 'text-cyan-400' : 'text-zinc-400'
                    }`}
                  >
                    L{layer.index}
                  </span>
                  {isGlobal ? (
                    <Globe className="w-3 h-3 text-cyan-400" />
                  ) : (
                    <Scan className="w-3 h-3 text-zinc-500" />
                  )}
                </div>

                {/* Type indicator */}
                <div
                  className={`text-[10px] font-semibold ${
                    isGlobal ? 'text-cyan-400' : 'text-zinc-500'
                  }`}
                >
                  {layer.type === 'global' ? 'GLOBAL' : 'LOCAL'}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Right: Detail view */}
        <div className="flex flex-col justify-center">
          {activeLayer !== null ? (
            <motion.div
              key={activeLayer}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4"
            >
              {/* Layer info card */}
              <div
                className={`p-6 rounded-lg border ${
                  layers[activeLayer].type === 'global'
                    ? 'bg-cyan-500/10 border-cyan-500/50'
                    : 'bg-zinc-800 border-zinc-700'
                }`}
              >
                <div className="flex items-center gap-2 mb-4">
                  {layers[activeLayer].type === 'global' ? (
                    <Globe className="w-5 h-5 text-cyan-400" />
                  ) : (
                    <Scan className="w-5 h-5 text-zinc-400" />
                  )}
                  <h4 className="text-lg font-bold text-white">
                    Layer {activeLayer}
                  </h4>
                </div>

                <div className="space-y-3">
                  <DetailRow
                    label="Type"
                    value={
                      layers[activeLayer].type === 'global'
                        ? 'Global Attention'
                        : 'Local Sliding Window'
                    }
                    highlight={layers[activeLayer].type === 'global'}
                  />
                  <DetailRow
                    label="Context Window"
                    value={`${layers[activeLayer].tokens.toLocaleString()} tokens`}
                    highlight={layers[activeLayer].type === 'global'}
                  />
                  <DetailRow
                    label="RoPE θ (theta)"
                    value={layers[activeLayer].ropeTheta.toLocaleString()}
                    highlight={layers[activeLayer].type === 'global'}
                  />
                  <DetailRow
                    label="Complexity"
                    value={
                      layers[activeLayer].type === 'global'
                        ? 'O(n²) but every 3rd layer'
                        : 'O(n) with 128 window'
                    }
                    highlight={layers[activeLayer].type === 'local'}
                  />
                </div>
              </div>

              {/* Attention pattern visualization */}
              <div className="h-48 bg-zinc-800 rounded-lg border border-zinc-700 p-4">
                <div className="text-xs text-zinc-400 mb-2">
                  Attention Pattern:
                </div>
                {layers[activeLayer].type === 'global' ? (
                  <GlobalAttentionGrid />
                ) : (
                  <LocalAttentionGrid />
                )}
              </div>
            </motion.div>
          ) : (
            <div className="text-center text-zinc-500 text-sm">
              Hover or click a layer to see details
            </div>
          )}
        </div>
      </div>

      {/* Legend */}
      <div className="mt-6 pt-6 border-t border-zinc-800 flex items-center justify-center gap-8 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-cyan-500/30 border border-cyan-500" />
          <span className="text-zinc-400">
            Global Attention (layers 2, 5, 8, 11, 14, 17, 20)
          </span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-4 h-4 rounded bg-zinc-800 border border-zinc-700" />
          <span className="text-zinc-400">Local Attention (128 window)</span>
        </div>
      </div>
    </div>
  );
}

function DetailRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight: boolean;
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-xs text-zinc-500">{label}</span>
      <span
        className={`text-sm font-medium ${
          highlight ? 'text-cyan-400' : 'text-zinc-300'
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function GlobalAttentionGrid() {
  return (
    <div className="grid grid-cols-8 gap-1 h-32">
      {Array.from({ length: 64 }, (_, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: i * 0.005 }}
          className="bg-cyan-500/20 rounded-sm"
        />
      ))}
    </div>
  );
}

function LocalAttentionGrid() {
  return (
    <div className="grid grid-cols-8 gap-1 h-32">
      {Array.from({ length: 64 }, (_, i) => {
        // Create diagonal band pattern for local attention
        const row = Math.floor(i / 8);
        const col = i % 8;
        const isInWindow = Math.abs(row - col) <= 1;

        return (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: i * 0.005 }}
            className={`rounded-sm ${
              isInWindow ? 'bg-amber-500/20' : 'bg-zinc-700/20'
            }`}
          />
        );
      })}
    </div>
  );
}
