'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Check, ExternalLink, Github, FileText, Download, Sparkles, RefreshCcw } from 'lucide-react';

interface ChecklistItem {
  text: string;
  category: 'architectural' | 'training';
}

const innovations: ChecklistItem[] = [
  { text: 'RoPE position embeddings', category: 'architectural' },
  { text: 'Alternating attention pattern', category: 'architectural' },
  { text: 'Full model unpadding', category: 'architectural' },
  { text: 'Hardware-aware dimensions', category: 'architectural' },
  { text: 'GeGLU activation', category: 'architectural' },
  { text: 'Pre-LayerNorm', category: 'architectural' },
  { text: '2 trillion training tokens', category: 'training' },
  { text: 'Code + web + scientific data', category: 'training' },
  { text: '50K modern tokenizer', category: 'training' },
  { text: '8K native context', category: 'training' },
  { text: '3-phase training strategy', category: 'training' },
  { text: 'StableAdamW optimizer', category: 'training' },
];

const comparisonData = [
  { model: 'BERT', context: '512', glue: '84.7', beir: '38.9', code: '41.2', speed: '180K', longContext: '❌' },
  { model: 'DeBERTaV3', context: '512', glue: '88.1', beir: '20.2', code: '17.5', speed: '70K', longContext: '❌' },
  { model: 'GTE-en-MLM', context: '8192', glue: '85.6', beir: '41.4', code: '44.9', speed: '124K', longContext: '⚠️' },
  { model: 'ModernBERT', context: '8192', glue: '88.4', beir: '41.6', code: '56.4', speed: '148K', longContext: '✓', highlight: true },
];

export default function Page8Takeaways() {
  const [visibleChecks, setVisibleChecks] = useState(0);
  const [showCode, setShowCode] = useState(false);
  const [celebrate, setCelebrate] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleChecks((prev) => {
        if (prev < innovations.length) {
          return prev + 1;
        }
        return prev;
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    if (visibleChecks === innovations.length) {
      setTimeout(() => setCelebrate(true), 300);
      setTimeout(() => setShowCode(true), 800);
    }
  }, [visibleChecks]);

  const architecturalInnovations = innovations.filter((item) => item.category === 'architectural');
  const trainingInnovations = innovations.filter((item) => item.category === 'training');

  return (
    <div className="min-h-screen px-6 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-7xl mx-auto"
      >
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative inline-block"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 via-amber-400 to-teal-400 bg-clip-text text-transparent">
              Key Takeaways & Impact
            </h1>
            {celebrate && (
              <motion.div
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 15 }}
                className="absolute -top-8 -right-8"
              >
                <Sparkles className="w-8 h-8 text-amber-400" />
              </motion.div>
            )}
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
            className="text-xl md:text-2xl text-zinc-400"
          >
            The encoder renaissance
          </motion.p>
        </div>

        {/* Section 1: Innovation Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Innovation Summary</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {/* Architectural */}
            <div className="bg-gradient-to-br from-cyan-900/20 to-blue-900/20 border border-cyan-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-cyan-400 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-cyan-500/20 flex items-center justify-center">
                  🏗️
                </div>
                Architectural Innovations
              </h3>
              <div className="space-y-3">
                {architecturalInnovations.map((item, index) => {
                  const globalIndex = innovations.indexOf(item);
                  const isVisible = visibleChecks > globalIndex;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{
                        opacity: isVisible ? 1 : 0,
                        x: isVisible ? 0 : -20,
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center transition-all ${
                          isVisible ? 'bg-cyan-500' : 'bg-zinc-800'
                        }`}
                      >
                        {isVisible && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className={`text-sm ${isVisible ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {item.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>

            {/* Training */}
            <div className="bg-gradient-to-br from-teal-900/20 to-emerald-900/20 border border-teal-500/30 rounded-lg p-6">
              <h3 className="text-xl font-bold text-teal-400 mb-4 flex items-center gap-2">
                <div className="w-8 h-8 rounded bg-teal-500/20 flex items-center justify-center">
                  🎯
                </div>
                Training Innovations
              </h3>
              <div className="space-y-3">
                {trainingInnovations.map((item, index) => {
                  const globalIndex = innovations.indexOf(item);
                  const isVisible = visibleChecks > globalIndex;
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{
                        opacity: isVisible ? 1 : 0,
                        x: isVisible ? 0 : -20,
                      }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-3"
                    >
                      <div
                        className={`w-5 h-5 rounded flex items-center justify-center transition-all ${
                          isVisible ? 'bg-teal-500' : 'bg-zinc-800'
                        }`}
                      >
                        {isVisible && <Check className="w-3 h-3 text-white" />}
                      </div>
                      <span className={`text-sm ${isVisible ? 'text-zinc-300' : 'text-zinc-600'}`}>
                        {item.text}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 2: When to Use ModernBERT */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">When to Use ModernBERT</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Perfect For */}
            <div className="bg-zinc-900 border border-green-500/30 rounded-lg p-6">
              <h3 className="text-lg font-bold text-green-400 mb-4 flex items-center gap-2">
                <span className="text-xl">✅</span>
                Perfect For
              </h3>
              <div className="space-y-3 text-sm">
                <UseCaseItem
                  title="Semantic Search / RAG"
                  description="BEIR benchmark leader, excellent retrieval"
                />
                <UseCaseItem
                  title="Classification"
                  description="Near-DeBERTa accuracy at 2x speed"
                />
                <UseCaseItem
                  title="Long Documents"
                  description="8K native context, no chunking needed"
                />
                <UseCaseItem
                  title="Code Understanding"
                  description="Trained on code, best-in-class code performance"
                />
                <UseCaseItem
                  title="Production Deployments"
                  description="2-3x faster = lower costs, better UX"
                />
              </div>
            </div>

            {/* Consider Alternatives */}
            <div className="bg-zinc-900 border border-amber-500/30 rounded-lg p-6">
              <h3 className="text-lg font-bold text-amber-400 mb-4 flex items-center gap-2">
                <span className="text-xl">⚠️</span>
                Consider Alternatives
              </h3>
              <div className="space-y-3 text-sm">
                <UseCaseItem
                  title="Multilingual Tasks"
                  description="ModernBERT is English-only, use mBERT/XLM-R"
                  warning
                />
                <UseCaseItem
                  title="Generative Tasks"
                  description="Use decoder models (GPT, Llama, etc.)"
                  warning
                />
                <UseCaseItem
                  title="Extreme Context (>8K)"
                  description="Consider long-context decoders or chunking"
                  warning
                />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 3: The Bigger Picture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">The Bigger Picture</h2>
          <div className="bg-gradient-to-br from-zinc-900 to-zinc-800 border border-zinc-700 rounded-lg p-8">
            {/* Timeline */}
            <div className="flex items-center justify-between mb-8 relative">
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-zinc-700 via-zinc-600 to-cyan-500" />
              {[
                { year: '2018', label: 'BERT\nRevolution', color: 'from-zinc-600 to-zinc-700' },
                { year: '2019-2023', label: 'Decoder\nDominance', color: 'from-zinc-500 to-zinc-600' },
                { year: '2024', label: 'Encoder\nRenaissance', color: 'from-cyan-500 to-teal-500' },
                { year: 'Future', label: 'Encoders +\nDecoders', color: 'from-teal-500 to-emerald-500' },
              ].map((milestone, index) => (
                <div key={index} className="relative z-10 flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-full bg-gradient-to-br ${milestone.color} flex items-center justify-center text-xs font-bold text-white shadow-lg mb-2`}
                  >
                    {milestone.year}
                  </div>
                  <div className="text-xs text-center text-zinc-400 whitespace-pre-line">
                    {milestone.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Message */}
            <div className="text-center space-y-4">
              <p className="text-lg text-zinc-300 font-medium">
                Encoders aren&apos;t dead - they&apos;re evolving.
              </p>
              <div className="grid md:grid-cols-3 gap-4 text-sm">
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <p className="text-cyan-400 font-semibold mb-1">Essential for RAG</p>
                  <p className="text-zinc-500">Retrieval systems need fast, accurate embeddings</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <p className="text-amber-400 font-semibold mb-1">Specialized Architectures</p>
                  <p className="text-zinc-500">Better for retrieval & classification than decoders</p>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <p className="text-teal-400 font-semibold mb-1">Cost-Performance</p>
                  <p className="text-zinc-500">2-3x faster, lower inference costs at scale</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Section 4: Try It Yourself */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: showCode ? 1 : 0, y: showCode ? 0 : 20 }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Try It Yourself</h2>
          <div className="bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden">
            {/* Code header */}
            <div className="bg-zinc-900 border-b border-zinc-800 px-4 py-2 flex items-center gap-2">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-amber-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <span className="text-xs text-zinc-500 ml-2">quickstart.py</span>
            </div>
            {/* Code content */}
            <div className="p-6 font-mono text-sm overflow-x-auto">
              <CodeLine color="text-purple-400" text="from" />
              <CodeLine color="text-zinc-300" text=" transformers " inline />
              <CodeLine color="text-purple-400" text="import" inline />
              <CodeLine color="text-zinc-300" text=" AutoModel, AutoTokenizer" inline />
              <div className="h-4" />
              <CodeLine color="text-zinc-500" text="# Load ModernBERT" />
              <CodeLine color="text-zinc-300" text="tokenizer = AutoTokenizer." />
              <CodeLine color="text-cyan-400" text="from_pretrained" inline />
              <CodeLine color="text-zinc-300" text="(" inline />
              <CodeLine color="text-green-400" text='&quot;answerdotai/ModernBERT-base&quot;' inline />
              <CodeLine color="text-zinc-300" text=")" inline />
              <CodeLine color="text-zinc-300" text="model = AutoModel." />
              <CodeLine color="text-cyan-400" text="from_pretrained" inline />
              <CodeLine color="text-zinc-300" text="(" inline />
              <CodeLine color="text-green-400" text='&quot;answerdotai/ModernBERT-base&quot;' inline />
              <CodeLine color="text-zinc-300" text=")" inline />
              <div className="h-4" />
              <CodeLine color="text-zinc-500" text="# Process up to 8192 tokens!" />
              <CodeLine color="text-zinc-300" text='text = ' />
              <CodeLine color="text-green-400" text='&quot;Your long document here...&quot;' inline />
              <CodeLine color="text-zinc-300" text="inputs = tokenizer(text, " />
              <CodeLine color="text-amber-400" text="return_tensors" inline />
              <CodeLine color="text-zinc-300" text="=" inline />
              <CodeLine color="text-green-400" text='&quot;pt&quot;' inline />
              <CodeLine color="text-zinc-300" text=")" inline />
              <div className="h-4" />
              <CodeLine color="text-zinc-500" text="# Get embeddings" />
              <CodeLine color="text-zinc-300" text="outputs = model(**inputs)" />
              <CodeLine color="text-zinc-300" text="embeddings = outputs." />
              <CodeLine color="text-cyan-400" text="last_hidden_state" inline />
            </div>
          </div>
        </motion.div>

        {/* Section 5: Resources */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Resources</h2>
          <div className="grid md:grid-cols-4 gap-4">
            <ResourceCard
              icon={<Github className="w-5 h-5" />}
              title="GitHub"
              description="Models & FlexBERT framework"
              link="github.com/answerdotai/ModernBERT"
              color="from-purple-500 to-pink-500"
            />
            <ResourceCard
              icon={<FileText className="w-5 h-5" />}
              title="Paper"
              description="Full technical details"
              link="arxiv.org/abs/2412.13663"
              color="from-cyan-500 to-blue-500"
            />
            <ResourceCard
              icon={<Download className="w-5 h-5" />}
              title="Models"
              description="HuggingFace Hub"
              link="huggingface.co/answerdotai"
              color="from-amber-500 to-orange-500"
            />
            <ResourceCard
              icon={<Sparkles className="w-5 h-5" />}
              title="FlexBERT"
              description="Training framework"
              link="github.com/answerdotai/FlexBERT"
              color="from-teal-500 to-emerald-500"
            />
          </div>
        </motion.div>

        {/* Section 6: Comparison Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center">Final Comparison</h2>
          <div className="bg-zinc-900 border border-zinc-800 rounded-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-zinc-800 border-b border-zinc-700">
                    <th className="text-left px-4 py-3 font-semibold text-zinc-300">Model</th>
                    <th className="text-center px-4 py-3 font-semibold text-zinc-300">Context</th>
                    <th className="text-center px-4 py-3 font-semibold text-zinc-300">GLUE</th>
                    <th className="text-center px-4 py-3 font-semibold text-zinc-300">BEIR</th>
                    <th className="text-center px-4 py-3 font-semibold text-zinc-300">Code</th>
                    <th className="text-center px-4 py-3 font-semibold text-zinc-300">Speed</th>
                    <th className="text-center px-4 py-3 font-semibold text-zinc-300">Long Context</th>
                  </tr>
                </thead>
                <tbody>
                  {comparisonData.map((row, index) => (
                    <motion.tr
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 2.7 + index * 0.1 }}
                      className={`border-b border-zinc-800 ${
                        row.highlight
                          ? 'bg-gradient-to-r from-cyan-900/20 to-teal-900/20'
                          : ''
                      }`}
                    >
                      <td className={`px-4 py-3 font-medium ${row.highlight ? 'text-cyan-400' : 'text-zinc-400'}`}>
                        {row.model}
                      </td>
                      <td className="text-center px-4 py-3 text-zinc-400">{row.context}</td>
                      <td className={`text-center px-4 py-3 ${row.highlight ? 'text-cyan-400 font-semibold' : 'text-zinc-400'}`}>
                        {row.glue}
                      </td>
                      <td className={`text-center px-4 py-3 ${row.highlight ? 'text-cyan-400 font-semibold' : 'text-zinc-400'}`}>
                        {row.beir}
                      </td>
                      <td className={`text-center px-4 py-3 ${row.highlight ? 'text-cyan-400 font-semibold' : 'text-zinc-400'}`}>
                        {row.code}
                      </td>
                      <td className={`text-center px-4 py-3 ${row.highlight ? 'text-cyan-400 font-semibold' : 'text-zinc-400'}`}>
                        {row.speed}
                      </td>
                      <td className="text-center px-4 py-3 text-xl">{row.longContext}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Section 7: Final Message */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3 }}
          className="mb-12"
        >
          <div className="bg-gradient-to-br from-cyan-900/30 via-amber-900/30 to-teal-900/30 border border-cyan-500/50 rounded-xl p-12 text-center relative overflow-hidden">
            {/* Decorative background */}
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-teal-500/5" />

            <div className="relative z-10">
              <blockquote className="text-2xl md:text-3xl font-bold text-white mb-8 leading-relaxed">
                &quot;ModernBERT brings encoders into the modern era - faster, smarter, ready for production. The encoder renaissance is here.&quot;
              </blockquote>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
                <StatBadge label="8,192 context" />
                <StatBadge label="2T tokens" />
                <StatBadge label="2-3x faster" />
                <StatBadge label="State-of-the-art" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Restart Tour Button */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.3 }}
          className="text-center"
        >
          <button
            onClick={() => window.location.reload()}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-cyan-500/30 transition-all"
          >
            <RefreshCcw className="w-5 h-5" />
            Restart Tour
          </button>
          <p className="text-sm text-zinc-500 mt-4">
            Thank you for exploring ModernBERT
          </p>
        </motion.div>
      </motion.div>
    </div>
  );
}

function UseCaseItem({
  title,
  description,
  warning = false,
}: {
  title: string;
  description: string;
  warning?: boolean;
}) {
  return (
    <div>
      <p className={`font-semibold mb-0.5 ${warning ? 'text-amber-400' : 'text-green-400'}`}>
        {title}
      </p>
      <p className="text-zinc-500">{description}</p>
    </div>
  );
}

function CodeLine({ color, text, inline = false }: { color: string; text: string; inline?: boolean }) {
  const Element = inline ? 'span' : 'div';
  return <Element className={color}>{text}</Element>;
}

function ResourceCard({
  icon,
  title,
  description,
  link,
  color,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  link: string;
  color: string;
}) {
  return (
    <a
      href={`https://${link}`}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-zinc-900 border border-zinc-800 rounded-lg p-4 hover:border-zinc-700 transition-all group"
    >
      <div className={`w-10 h-10 rounded-lg bg-gradient-to-br ${color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
        <div className="text-white">{icon}</div>
      </div>
      <h3 className="font-semibold text-white mb-1 flex items-center gap-1">
        {title}
        <ExternalLink className="w-3 h-3 text-zinc-500 group-hover:text-cyan-400 transition-colors" />
      </h3>
      <p className="text-xs text-zinc-500 mb-2">{description}</p>
      <p className="text-xs text-cyan-400 font-mono truncate">{link}</p>
    </a>
  );
}

function StatBadge({ label }: { label: string }) {
  return (
    <div className="bg-zinc-900/50 backdrop-blur border border-cyan-500/30 rounded-lg px-4 py-2">
      <p className="text-sm font-semibold text-cyan-400">{label}</p>
    </div>
  );
}
