'use client';

import { useState, useMemo } from 'react';
import { Calculator, Zap, DollarSign } from 'lucide-react';

export default function EfficiencyCalculator() {
  const [corpusSize, setCorpusSize] = useState(1000000); // 1M documents
  const [avgDocLength, setAvgDocLength] = useState(2048); // tokens

  const calculations = useMemo(() => {
    const totalTokens = corpusSize * avgDocLength;

    // Speed data from Table 2 (tokens/sec)
    const modernBERTSpeed = avgDocLength <= 512 ? 148100 : 123700;
    const competitorSpeed = avgDocLength <= 512 ? 123700 : 46800;

    // Calculate processing time in hours
    const modernBERTTime = totalTokens / modernBERTSpeed / 3600;
    const competitorTime = totalTokens / competitorSpeed / 3600;

    // Cost calculations (assuming $1.50/hour for RTX 4090)
    const costPerHour = 1.5;
    const modernBERTCost = modernBERTTime * costPerHour;
    const competitorCost = competitorTime * costPerHour;

    const timeSpeedup = competitorTime / modernBERTTime;
    const costSavings = competitorCost - modernBERTCost;
    const costSavingsPercent = ((costSavings / competitorCost) * 100);

    return {
      modernBERTTime,
      competitorTime,
      modernBERTCost,
      competitorCost,
      timeSpeedup,
      costSavings,
      costSavingsPercent,
      totalTokens,
    };
  }, [corpusSize, avgDocLength]);

  const formatTime = (hours: number) => {
    if (hours < 1) return `${(hours * 60).toFixed(1)} min`;
    if (hours < 24) return `${hours.toFixed(1)} hrs`;
    return `${(hours / 24).toFixed(1)} days`;
  };

  const formatNumber = (num: number) => {
    if (num >= 1e9) return `${(num / 1e9).toFixed(1)}B`;
    if (num >= 1e6) return `${(num / 1e6).toFixed(1)}M`;
    if (num >= 1e3) return `${(num / 1e3).toFixed(1)}K`;
    return num.toString();
  };

  return (
    <div className="bg-zinc-900 border border-amber-500/30 rounded-lg p-6">
      <div className="flex items-center gap-3 mb-6">
        <Calculator className="w-6 h-6 text-amber-400" />
        <div>
          <h3 className="text-xl font-bold text-white">Efficiency Calculator</h3>
          <p className="text-sm text-zinc-400">
            Estimate processing time and cost savings
          </p>
        </div>
      </div>

      <div className="space-y-6 mb-6">
        {/* Corpus Size Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-300">
            Corpus Size (documents)
          </label>
          <input
            type="range"
            min="10000"
            max="10000000"
            step="10000"
            value={corpusSize}
            onChange={(e) => setCorpusSize(parseInt(e.target.value))}
            className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(251 191 36) 0%, rgb(251 191 36) ${
                ((corpusSize - 10000) / (10000000 - 10000)) * 100
              }%, rgb(39 39 42) ${
                ((corpusSize - 10000) / (10000000 - 10000)) * 100
              }%, rgb(39 39 42) 100%)`,
            }}
          />
          <div className="flex justify-between text-xs text-zinc-500">
            <span>10K</span>
            <span className="text-amber-400 font-bold">
              {formatNumber(corpusSize)}
            </span>
            <span>10M</span>
          </div>
        </div>

        {/* Document Length Input */}
        <div className="space-y-2">
          <label className="block text-sm font-medium text-zinc-300">
            Average Document Length (tokens)
          </label>
          <input
            type="range"
            min="512"
            max="8192"
            step="256"
            value={avgDocLength}
            onChange={(e) => setAvgDocLength(parseInt(e.target.value))}
            className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, rgb(251 191 36) 0%, rgb(251 191 36) ${
                ((avgDocLength - 512) / (8192 - 512)) * 100
              }%, rgb(39 39 42) ${
                ((avgDocLength - 512) / (8192 - 512)) * 100
              }%, rgb(39 39 42) 100%)`,
            }}
          />
          <div className="flex justify-between text-xs text-zinc-500">
            <span>512</span>
            <span className="text-amber-400 font-bold">{avgDocLength}</span>
            <span>8192</span>
          </div>
        </div>
      </div>

      {/* Results */}
      <div className="space-y-4 mb-6">
        <div className="bg-zinc-800 rounded-lg p-4">
          <div className="text-xs text-zinc-400 mb-1">Total Tokens</div>
          <div className="text-xl font-bold text-white">
            {formatNumber(calculations.totalTokens)}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="bg-amber-500/10 border border-amber-500/30 rounded-lg p-4">
            <div className="text-xs text-amber-400 mb-1">ModernBERT</div>
            <div className="text-lg font-bold text-white">
              {formatTime(calculations.modernBERTTime)}
            </div>
            <div className="text-xs text-zinc-500 mt-1">
              ${calculations.modernBERTCost.toFixed(2)}
            </div>
          </div>

          <div className="bg-zinc-800 border border-zinc-700 rounded-lg p-4">
            <div className="text-xs text-zinc-400 mb-1">GTE-en-MLM</div>
            <div className="text-lg font-bold text-zinc-300">
              {formatTime(calculations.competitorTime)}
            </div>
            <div className="text-xs text-zinc-500 mt-1">
              ${calculations.competitorCost.toFixed(2)}
            </div>
          </div>
        </div>
      </div>

      {/* Savings */}
      <div className="grid grid-cols-2 gap-4 mb-4">
        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-center gap-3">
          <Zap className="w-8 h-8 text-green-400" />
          <div>
            <div className="text-xs text-green-400 mb-1">Speedup</div>
            <div className="text-2xl font-bold text-green-400">
              {calculations.timeSpeedup.toFixed(1)}x
            </div>
          </div>
        </div>

        <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 flex items-center gap-3">
          <DollarSign className="w-8 h-8 text-green-400" />
          <div>
            <div className="text-xs text-green-400 mb-1">Cost Savings</div>
            <div className="text-2xl font-bold text-green-400">
              {calculations.costSavingsPercent.toFixed(0)}%
            </div>
          </div>
        </div>
      </div>

      <div className="bg-amber-500/5 border border-amber-500/20 rounded-lg p-3">
        <p className="text-xs text-amber-400">
          <span className="font-bold">RAG Pipeline Example:</span> Processing 1M
          documents saves ${calculations.costSavings.toFixed(0)} and{' '}
          {formatTime(calculations.competitorTime - calculations.modernBERTTime)}{' '}
          compared to GTE-en-MLM.
        </p>
      </div>
    </div>
  );
}
