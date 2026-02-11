'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';
import efficiencyData from '@/data/efficiency.json';

interface SpeedRaceProps {
  track: 'short_fixed' | 'short_variable' | 'long_fixed' | 'long_variable';
  title: string;
  description: string;
}

export default function SpeedRace({ track, title, description }: SpeedRaceProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [elapsed, setElapsed] = useState(0);

  const speedData = efficiencyData.speed[track];
  const models = Object.keys(speedData);
  const maxSpeed = Math.max(...Object.values(speedData));

  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setElapsed((e) => {
        const newElapsed = e + 0.05;
        if (newElapsed >= 5) {
          setIsPlaying(false);
          return 5;
        }
        return newElapsed;
      });

      setProgress((prev) => {
        const newProgress: Record<string, number> = {};
        models.forEach((model) => {
          const speed = speedData[model as keyof typeof speedData] as number;
          const tokensProcessed = speed * 1000 * (elapsed + 0.05);
          const percentComplete = Math.min((tokensProcessed / (maxSpeed * 1000 * 5)) * 100, 100);
          newProgress[model] = percentComplete;
        });
        return newProgress;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying, elapsed, models, speedData, maxSpeed]);

  const handleReset = () => {
    setIsPlaying(false);
    setProgress({});
    setElapsed(0);
  };

  const handlePlayPause = () => {
    if (elapsed >= 5) {
      handleReset();
    }
    setIsPlaying(!isPlaying);
  };

  const sortedModels = [...models].sort((a, b) => {
    const progressA = progress[a] || 0;
    const progressB = progress[b] || 0;
    return progressB - progressA;
  });

  return (
    <div className="bg-zinc-900 border border-amber-500/30 rounded-lg p-6">
      <div className="mb-4">
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-sm text-zinc-400">{description}</p>
      </div>

      <div className="space-y-3 mb-6">
        {sortedModels.map((model) => {
          const speed = speedData[model as keyof typeof speedData] as number;
          const currentProgress = progress[model] || 0;
          const isModernBERT = model.includes('ModernBERT');

          return (
            <div key={model} className="space-y-1">
              <div className="flex items-center justify-between text-sm">
                <span
                  className={`font-medium ${
                    isModernBERT ? 'text-amber-400' : 'text-zinc-400'
                  }`}
                >
                  {model.replace(/_/g, ' ')}
                </span>
                <span className="text-zinc-500 text-xs">
                  {speed.toFixed(1)}k tok/s
                </span>
              </div>
              <div className="relative h-8 bg-zinc-800 rounded-lg overflow-hidden">
                <motion.div
                  className={`absolute inset-y-0 left-0 ${
                    isModernBERT
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500'
                      : 'bg-zinc-700'
                  }`}
                  initial={{ width: 0 }}
                  animate={{ width: `${currentProgress}%` }}
                  transition={{ duration: 0.05, ease: 'linear' }}
                />
                <div className="absolute inset-0 flex items-center justify-end pr-3">
                  <span
                    className={`text-xs font-bold ${
                      isModernBERT ? 'text-white' : 'text-zinc-500'
                    }`}
                  >
                    {currentProgress.toFixed(1)}%
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex items-center justify-center gap-4">
        <button
          onClick={handlePlayPause}
          className="flex items-center gap-2 px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/50 rounded-lg text-amber-400 transition-colors"
        >
          {isPlaying ? (
            <>
              <Pause className="w-4 h-4" />
              Pause
            </>
          ) : (
            <>
              <Play className="w-4 h-4" />
              {elapsed >= 5 ? 'Replay' : 'Start Race'}
            </>
          )}
        </button>
        <button
          onClick={handleReset}
          className="flex items-center gap-2 px-4 py-2 bg-zinc-800 hover:bg-zinc-700 border border-zinc-700 rounded-lg text-zinc-400 transition-colors"
        >
          <RotateCcw className="w-4 h-4" />
          Reset
        </button>
      </div>

      {track.includes('long') && (
        <div className="mt-4 bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
          <p className="text-xs text-amber-400">
            <span className="font-bold">Long Context Advantage:</span> ModernBERT
            processes 8K token documents{' '}
            {track === 'long_fixed' ? '2.6x' : '2x'} faster than the
            next-fastest model
          </p>
        </div>
      )}
    </div>
  );
}
