'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import ModelModal from '@/components/ui/ModelModal';

interface TimelineEvent {
  year: string;
  name: string;
  description: string;
  limitation?: string;
  color: string;
  authors: string[];
  organization: string;
  coreTech: string[];
}

const timeline: TimelineEvent[] = [
  {
    year: '2018',
    name: 'BERT',
    description: 'Bidirectional Encoder Representations from Transformers',
    limitation: '512 token limit, inefficient attention',
    color: 'from-zinc-600 to-zinc-700',
    authors: ['Jacob Devlin', 'Ming-Wei Chang', 'Kenton Lee', 'Kristina Toutanova'],
    organization: 'Google AI',
    coreTech: [
      'Bidirectional Transformers - processes text in both directions simultaneously',
      'Masked Language Modeling (MLM) - predicts randomly masked tokens',
      'WordPiece Embeddings - subword tokenization for handling rare words',
      'Absolute Positional Embeddings - learned position encodings',
    ],
  },
  {
    year: '2019',
    name: 'RoBERTa',
    description: 'Robustly Optimized BERT Approach',
    limitation: 'Still 512 tokens, same architectural constraints',
    color: 'from-zinc-500 to-zinc-600',
    authors: ['Yinhan Liu', 'Myle Ott', 'Naman Goyal', 'Jingfei Du', 'Danqi Chen'],
    organization: 'Facebook AI Research (Meta)',
    coreTech: [
      'Dynamic Masking - changes masked tokens for each epoch',
      'Larger Training Batches - 8K batch size vs BERT\'s 256',
      'Byte-Level BPE - better handling of rare words and morphology',
      'Removed Next Sentence Prediction (NSP) - simplified pre-training objective',
    ],
  },
  {
    year: '2020',
    name: 'DeBERTa',
    description: 'Decoding-enhanced BERT with Disentangled Attention',
    limitation: 'Complex, still limited context',
    color: 'from-zinc-400 to-zinc-500',
    authors: ['Pengcheng He', 'Xiaodong Liu', 'Jianfeng Gao', 'Weizhu Chen'],
    organization: 'Microsoft Research',
    coreTech: [
      'Disentangled Attention - separates content and position attention',
      'Enhanced Mask Decoder - uses absolute positions for downstream tasks',
      'Virtual Adversarial Training - improves model generalization',
      'Relative Position Bias - better handling of position information',
    ],
  },
  {
    year: '2024',
    name: 'ModernBERT',
    description: 'Modern bidirectional encoder for the AI era',
    limitation: undefined,
    color: 'from-cyan-500 to-teal-500',
    authors: ['Benjamin Warner', 'Antoine Chaffin', 'Benjamin Clavié', 'Orion Weller', 'Oskar Hallström'],
    organization: 'Answer.AI & LightOn',
    coreTech: [
      'Rotary Position Embeddings (RoPE) - enables 8K context length and better positional understanding',
      'GeGLU Activations - improved gating mechanism for better performance',
      'Alternating Local-Global Attention - global attention every 3rd layer, local sliding window (128 tokens) otherwise',
      'Flash Attention with Unpadding - 10-20% speedup by removing padding waste',
      'Modern Training Scale - 2 trillion tokens including code data',
    ],
  },
];

export default function Page1Problem() {
  const [visibleEvents, setVisibleEvents] = useState(0);
  const [selectedModel, setSelectedModel] = useState<TimelineEvent | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleEvents((prev) => {
        if (prev < timeline.length) {
          return prev + 1;
        }
        return prev;
      });
    }, 800);

    return () => clearInterval(timer);
  }, []);

  const handleModelClick = (event: TimelineEvent) => {
    setSelectedModel(event);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-5xl w-full"
      >
        {/* Title */}
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
          >
            The Problem
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400"
          >
            Why do we need ModernBERT?
          </motion.p>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-zinc-700 via-zinc-600 to-cyan-500" />

          {/* Timeline events */}
          <div className="space-y-12">
            {timeline.map((event, index) => (
              <motion.div
                key={event.year}
                initial={{ opacity: 0, x: -50 }}
                animate={{
                  opacity: visibleEvents > index ? 1 : 0,
                  x: visibleEvents > index ? 0 : -50,
                }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-20"
              >
                {/* Year marker */}
                <div
                  className={`absolute left-0 w-16 h-16 rounded-full bg-gradient-to-br ${event.color} flex items-center justify-center font-bold text-white shadow-lg`}
                >
                  {event.year}
                </div>

                {/* Event card */}
                <div
                  onClick={() => handleModelClick(event)}
                  className={`bg-zinc-900 rounded-lg p-6 border cursor-pointer transition-all hover:scale-[1.02] ${
                    event.limitation
                      ? 'border-zinc-800 hover:border-zinc-700'
                      : 'border-cyan-500/50 shadow-lg shadow-cyan-500/20 hover:border-cyan-400 hover:shadow-cyan-400/30'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-white">
                      {event.name}
                    </h3>
                    <span className="text-zinc-500 text-sm">Click for details →</span>
                  </div>
                  <p className="text-zinc-400 mb-3">{event.description}</p>
                  {event.limitation && (
                    <div className="flex items-start gap-2 text-amber-400 text-sm">
                      <span className="text-lg">⚠️</span>
                      <span>{event.limitation}</span>
                    </div>
                  )}
                  {!event.limitation && (
                    <div className="flex items-start gap-2 text-cyan-400 text-sm font-medium">
                      <span className="text-lg">✨</span>
                      <span>8K context, 2-3x faster, state-of-the-art performance</span>
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Key problems section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.6 }}
          className="mt-20 grid md:grid-cols-3 gap-6"
        >
          <ProblemCard
            icon="🐌"
            title="Limited Context"
            description="BERT's 512 token limit is too small for modern documents, code, and retrieval tasks"
          />
          <ProblemCard
            icon="💸"
            title="Inefficient"
            description="Quadratic attention complexity and padding waste compute and memory"
          />
          <ProblemCard
            icon="⏰"
            title="Outdated"
            description="6+ years old architecture missing modern improvements in transformers"
          />
        </motion.div>
      </motion.div>

      {/* Model Details Modal */}
      <ModelModal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        model={selectedModel}
      />
    </div>
  );
}

function ProblemCard({
  icon,
  title,
  description,
}: {
  icon: string;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-lg p-6 hover:border-zinc-700 transition-colors">
      <div className="text-4xl mb-3">{icon}</div>
      <h4 className="text-xl font-bold mb-2 text-white">{title}</h4>
      <p className="text-zinc-400 text-sm">{description}</p>
    </div>
  );
}
