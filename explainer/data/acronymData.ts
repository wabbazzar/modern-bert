// Acronym definitions for Page 4: Efficiency Architecture

export interface AcronymDefinition {
  acronym: string;
  fullName: string;
  definition: string;
  context?: string;
}

export const acronymDefinitions: Record<string, AcronymDefinition> = {
  'HBM': {
    acronym: 'HBM',
    fullName: 'High Bandwidth Memory',
    definition: 'The main GPU memory (VRAM) where data is stored. Examples include HBM2, HBM3, and GDDR6.',
    context: 'HBM has high capacity but relatively slow access compared to on-chip caches like SRAM. In transformers, minimizing HBM reads/writes is critical for performance because memory bandwidth is the bottleneck, not compute power.',
  },
  'SRAM': {
    acronym: 'SRAM',
    fullName: 'Static Random-Access Memory',
    definition: 'Fast on-chip cache memory built directly into the GPU. Much faster than HBM but much smaller (typically a few MB).',
    context: 'Flash Attention works by keeping intermediate attention computations in SRAM instead of writing them to slow HBM. This is why it\'s 2-4x faster - it dramatically reduces memory traffic.',
  },
  'GPU': {
    acronym: 'GPU',
    fullName: 'Graphics Processing Unit',
    definition: 'Specialized processor designed for parallel computation, originally for graphics but now essential for deep learning.',
    context: 'Modern GPUs like NVIDIA A100 or H100 have thousands of cores optimized for matrix operations, making them ideal for transformer models. ModernBERT is specifically designed to maximize GPU utilization.',
  },
  'IO': {
    acronym: 'I/O',
    fullName: 'Input/Output',
    definition: 'The process of reading data from memory (input) and writing results back to memory (output).',
    context: 'In GPU computing, I/O refers to data movement between different memory hierarchies (SRAM ↔ HBM ↔ CPU). Flash Attention is called "IO-aware" because it minimizes these expensive memory transfers.',
  },
  'LLM': {
    acronym: 'LLM',
    fullName: 'Large Language Model',
    definition: 'Neural network models trained on vast amounts of text data, capable of understanding and generating human-like text. Examples include GPT, Claude, and Llama.',
    context: 'RoPE (Rotary Position Embeddings) was first popularized in modern LLMs like Llama, PaLM, and GPT-NeoX. ModernBERT adopts this proven technique from decoder-only LLMs to enable long context in encoders.',
  },
  'NLU': {
    acronym: 'NLU',
    fullName: 'Natural Language Understanding',
    definition: 'The ability of a machine to understand and interpret human language, including tasks like sentiment analysis, question answering, and text classification.',
    context: 'ModernBERT achieves state-of-the-art performance on NLU benchmarks like GLUE, demonstrating its superior language understanding capabilities compared to older encoders like BERT and RoBERTa.',
  },
  'GLUE': {
    acronym: 'GLUE',
    fullName: 'General Language Understanding Evaluation',
    definition: 'A collection of 9 diverse NLU tasks used to evaluate how well models understand language, including sentiment analysis, textual entailment, and question answering.',
    context: 'ModernBERT-base achieves 86.7 on GLUE, surpassing DeBERTaV3-base (86.0) and significantly outperforming BERT-base (79.6). This demonstrates the effectiveness of modern architectural improvements.',
  },
  'BEIR': {
    acronym: 'BEIR',
    fullName: 'Benchmarking IR (Information Retrieval)',
    definition: 'A heterogeneous benchmark for evaluating information retrieval models across 18 diverse datasets, from Wikipedia search to biomedical retrieval.',
    context: 'ModernBERT excels at retrieval tasks with BEIR scores of 46.2 (base) and 48.7 (large), demonstrating strong zero-shot generalization across different domains - a key advantage for real-world applications.',
  },
};
