'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as d3 from 'd3';

interface ModelScores {
  [model: string]: number;
}

interface BenchmarkData {
  [key: string]: ModelScores | { base: ModelScores; large: ModelScores };
}

interface BenchmarkComparisonProps {
  data: BenchmarkData;
  title: string;
  subtitle: string;
  modelSize: 'base' | 'large';
  highlightModel?: string | null;
  type?: 'bar' | 'radar';
  showAllModels?: boolean;
}

const MODEL_COLORS: { [key: string]: string } = {
  'BERT': '#71717a',
  'RoBERTa': '#a1a1aa',
  'DeBERTaV3': '#d4d4d8',
  'NomicBERT': '#52525b',
  'GTE-en-MLM': '#3f3f46',
  'ModernBERT': '#06b6d4',
};

export default function BenchmarkComparison({
  data,
  title,
  subtitle,
  modelSize,
  highlightModel,
  type = 'bar',
  showAllModels = true,
}: BenchmarkComparisonProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [hoveredModel, setHoveredModel] = useState<string | null>(null);
  const [selectedModel, setSelectedModel] = useState<string | null>(null);

  useEffect(() => {
    if (!svgRef.current || !data) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = svgRef.current.clientWidth;
    const height = svgRef.current.clientHeight;
    const margin = { top: 40, right: 100, bottom: 60, left: 60 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    if (type === 'bar') {
      renderBarChart(g, data, innerWidth, innerHeight);
    } else if (type === 'radar') {
      renderRadarChart(g, data, innerWidth, innerHeight);
    }
  }, [data, type, modelSize, highlightModel, hoveredModel, selectedModel, showAllModels]);

  const renderBarChart = (
    g: d3.Selection<SVGGElement, unknown, null, undefined>,
    benchmarkData: BenchmarkData,
    width: number,
    height: number
  ) => {
    // Extract datasets (handle both direct data and nested by size)
    let datasets: ModelScores;

    // Check if data has size variants (base/large)
    const firstValue = Object.values(benchmarkData)[0];
    if (firstValue && typeof firstValue === 'object' && ('base' in firstValue || 'large' in firstValue)) {
      datasets = (benchmarkData as any)[modelSize] as ModelScores;
    } else {
      datasets = benchmarkData as unknown as ModelScores;
    }

    const models = Object.keys(datasets);
    const scores = Object.values(datasets) as number[];

    // Filter models if showAllModels is false
    const displayModels = showAllModels
      ? models
      : models.filter(m => m === 'ModernBERT' || m === highlightModel);

    const displayData = displayModels.map(model => ({
      model,
      score: datasets[model] as number
    }));

    // Scales
    const x = d3.scaleBand()
      .domain(displayModels)
      .range([0, width])
      .padding(0.3);

    const y = d3.scaleLinear()
      .domain([0, Math.max(...scores) * 1.1])
      .range([height, 0]);

    // X Axis
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x))
      .selectAll('text')
      .attr('fill', '#a1a1aa')
      .attr('transform', 'rotate(-45)')
      .style('text-anchor', 'end')
      .style('font-size', '12px');

    // Y Axis
    g.append('g')
      .call(d3.axisLeft(y).ticks(5))
      .selectAll('text')
      .attr('fill', '#a1a1aa')
      .style('font-size', '12px');

    // Grid lines
    g.append('g')
      .attr('class', 'grid')
      .call(
        d3.axisLeft(y)
          .ticks(5)
          .tickSize(-width)
          .tickFormat(() => '')
      )
      .selectAll('line')
      .attr('stroke', '#27272a')
      .attr('stroke-opacity', 0.3);

    // Bars
    const bars = g.selectAll('.bar')
      .data(displayData)
      .enter()
      .append('rect')
      .attr('class', 'bar')
      .attr('x', d => x(d.model)!)
      .attr('y', height)
      .attr('width', x.bandwidth())
      .attr('height', 0)
      .attr('fill', d => {
        if (selectedModel && d.model !== selectedModel) {
          return MODEL_COLORS[d.model] + '40';
        }
        if (hoveredModel && d.model !== hoveredModel) {
          return MODEL_COLORS[d.model] + '60';
        }
        return MODEL_COLORS[d.model] || '#71717a';
      })
      .attr('rx', 4)
      .style('cursor', 'pointer')
      .on('mouseenter', function(event, d) {
        setHoveredModel(d.model);
        d3.select(this).attr('opacity', 0.8);
      })
      .on('mouseleave', function() {
        setHoveredModel(null);
        d3.select(this).attr('opacity', 1);
      })
      .on('click', function(event, d) {
        setSelectedModel(selectedModel === d.model ? null : d.model);
      });

    // Animate bars
    bars.transition()
      .duration(800)
      .delay((d, i) => i * 100)
      .attr('y', d => y(d.score))
      .attr('height', d => height - y(d.score));

    // Score labels
    g.selectAll('.score-label')
      .data(displayData)
      .enter()
      .append('text')
      .attr('class', 'score-label')
      .attr('x', d => x(d.model)! + x.bandwidth() / 2)
      .attr('y', height)
      .attr('text-anchor', 'middle')
      .attr('fill', '#e4e4e7')
      .attr('font-size', '14px')
      .attr('font-weight', 'bold')
      .style('opacity', 0)
      .text(d => d.score.toFixed(1))
      .transition()
      .duration(800)
      .delay((d, i) => i * 100 + 400)
      .attr('y', d => y(d.score) - 8)
      .style('opacity', 1);
  };

  const renderRadarChart = (
    g: d3.Selection<SVGGElement, unknown, null, undefined>,
    benchmarkData: BenchmarkData,
    width: number,
    height: number
  ) => {
    // For radar charts, we expect multiple datasets (e.g., multiple BEIR tasks)
    const datasets = Object.keys(benchmarkData);
    const models = Object.keys(Object.values(benchmarkData)[0] as ModelScores);

    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(width, height) / 2 - 40;
    const angleStep = (2 * Math.PI) / datasets.length;

    // Display only selected models if filter is on
    const displayModels = showAllModels
      ? models
      : models.filter(m => m === 'ModernBERT' || m === highlightModel);

    // Max value for scaling
    const maxValue = Math.max(
      ...datasets.map(dataset =>
        Math.max(...Object.values(benchmarkData[dataset] as ModelScores) as number[])
      )
    );

    // Draw axes and labels
    datasets.forEach((dataset, i) => {
      const angle = i * angleStep - Math.PI / 2;
      const x = centerX + radius * Math.cos(angle);
      const y = centerY + radius * Math.sin(angle);

      // Axis line
      g.append('line')
        .attr('x1', centerX)
        .attr('y1', centerY)
        .attr('x2', x)
        .attr('y2', y)
        .attr('stroke', '#27272a')
        .attr('stroke-width', 1);

      // Label
      const labelX = centerX + (radius + 20) * Math.cos(angle);
      const labelY = centerY + (radius + 20) * Math.sin(angle);

      g.append('text')
        .attr('x', labelX)
        .attr('y', labelY)
        .attr('text-anchor', 'middle')
        .attr('dominant-baseline', 'middle')
        .attr('fill', '#a1a1aa')
        .attr('font-size', '11px')
        .text(dataset.replace(/_/g, ' ').toUpperCase());
    });

    // Draw concentric circles
    [0.25, 0.5, 0.75, 1].forEach(fraction => {
      const r = radius * fraction;
      g.append('circle')
        .attr('cx', centerX)
        .attr('cy', centerY)
        .attr('r', r)
        .attr('fill', 'none')
        .attr('stroke', '#27272a')
        .attr('stroke-width', 0.5)
        .attr('stroke-dasharray', '2,2');
    });

    // Draw data for each model
    displayModels.forEach((model, modelIndex) => {
      const points = datasets.map((dataset, i) => {
        const angle = i * angleStep - Math.PI / 2;
        const value = (benchmarkData[dataset] as ModelScores)[model] as number;
        const r = (value / maxValue) * radius;
        return {
          x: centerX + r * Math.cos(angle),
          y: centerY + r * Math.sin(angle),
          value,
          dataset
        };
      });

      // Create path
      const lineGenerator = d3.line<typeof points[0]>()
        .x(d => d.x)
        .y(d => d.y)
        .curve(d3.curveLinearClosed);

      // Path with fill
      g.append('path')
        .datum(points)
        .attr('d', lineGenerator)
        .attr('fill', MODEL_COLORS[model] || '#71717a')
        .attr('fill-opacity', model === 'ModernBERT' ? 0.15 : 0.05)
        .attr('stroke', MODEL_COLORS[model] || '#71717a')
        .attr('stroke-width', model === 'ModernBERT' ? 3 : 1.5)
        .attr('stroke-opacity', selectedModel && model !== selectedModel ? 0.3 : 1)
        .style('cursor', 'pointer')
        .on('mouseenter', () => setHoveredModel(model))
        .on('mouseleave', () => setHoveredModel(null))
        .on('click', () => setSelectedModel(selectedModel === model ? null : model));

      // Points
      g.selectAll(`.point-${modelIndex}`)
        .data(points)
        .enter()
        .append('circle')
        .attr('class', `point-${modelIndex}`)
        .attr('cx', d => d.x)
        .attr('cy', d => d.y)
        .attr('r', 0)
        .attr('fill', MODEL_COLORS[model] || '#71717a')
        .transition()
        .duration(600)
        .delay((d, i) => i * 100)
        .attr('r', model === 'ModernBERT' ? 5 : 3);
    });

    // Legend
    const legend = g.append('g')
      .attr('transform', `translate(${width - 120}, 20)`);

    displayModels.forEach((model, i) => {
      const legendRow = legend.append('g')
        .attr('transform', `translate(0, ${i * 25})`)
        .style('cursor', 'pointer')
        .on('click', () => setSelectedModel(selectedModel === model ? null : model));

      legendRow.append('rect')
        .attr('width', 15)
        .attr('height', 15)
        .attr('fill', MODEL_COLORS[model] || '#71717a')
        .attr('opacity', selectedModel && model !== selectedModel ? 0.3 : 1);

      legendRow.append('text')
        .attr('x', 20)
        .attr('y', 12)
        .attr('fill', '#e4e4e7')
        .attr('font-size', '12px')
        .text(model);
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-zinc-900 border border-zinc-800 rounded-lg p-6"
    >
      <div className="mb-4">
        <h3 className="text-xl font-bold text-white mb-1">{title}</h3>
        <p className="text-sm text-zinc-400">{subtitle}</p>
      </div>

      <svg
        ref={svgRef}
        className="w-full"
        style={{ height: type === 'radar' ? '500px' : '400px' }}
      />

      {hoveredModel && (
        <div className="mt-4 p-3 bg-zinc-800 rounded-lg border border-zinc-700">
          <p className="text-sm text-zinc-300">
            <span className="font-bold" style={{ color: MODEL_COLORS[hoveredModel] }}>
              {hoveredModel}
            </span>
            {' - Click to highlight across all charts'}
          </p>
        </div>
      )}
    </motion.div>
  );
}
