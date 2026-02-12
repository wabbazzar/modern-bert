# ModernBERT Research

Understanding the core technology behind ModernBERT - a modern bidirectional encoder that brings BERT into 2024/2025 with significant architectural improvements.

## What is ModernBERT?

ModernBERT is a state-of-the-art encoder model developed by Answer.AI and LightOn that represents a major Pareto improvement over older encoders like BERT and DeBERTa. It was trained on 2 trillion tokens with a native 8192 sequence length and achieves:

- 2x faster than DeBERTa; 4x faster with variable-length inputs
- 1/5th of DeBERTa's memory usage
- First base-size model to beat DeBERTaV3 on GLUE
- Only encoder trained on large code corpus
- 16x longer context length than most encoders (8,192 vs 512 tokens)

## Top 3 Papers for Understanding ModernBERT

### 1. **ModernBERT (Primary Paper)**
**Title:** Smarter, Better, Faster, Longer: A Modern Bidirectional Encoder for Fast, Memory Efficient, and Long Context Finetuning and Inference

**Authors:** Answer.AI & LightOn teams

**arXiv:** [2412.13663](https://arxiv.org/abs/2412.13663)

**Why read this:** This is the main paper that introduces ModernBERT. It covers all the architectural innovations, training methodology, and performance improvements that make ModernBERT superior to previous encoders.

**Key concepts:** Alternating attention patterns, unpadding & sequence packing, RoPE positional embeddings, GeGLU activation, modern training on 2T tokens including code.

### 2. **Original BERT (Foundational Understanding)**
**Title:** BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding

**Authors:** Jacob Devlin, Ming-Wei Chang, Kenton Lee, Kristina Toutanova (Google AI)

**arXiv:** [1810.04805](https://arxiv.org/abs/1810.04805)

**Why read this:** Understanding the original BERT architecture is essential for appreciating what ModernBERT improves upon. This paper introduced the bidirectional encoder concept, masked language modeling, and next sentence prediction.

**Key concepts:** Bidirectional transformers, masked language modeling (MLM), pre-training and fine-tuning paradigm, WordPiece embeddings.

### 3. **RoPE - Rotary Position Embeddings (Key Innovation)**
**Title:** RoFormer: Enhanced Transformer with Rotary Position Embedding

**Authors:** Jianlin Su, Y. Lu, S. Pan, A. Murtadha, B. Wen, Y. Liu

**arXiv:** [2104.09864](https://arxiv.org/abs/2104.09864)

**Why read this:** RoPE is one of the most important architectural changes in ModernBERT, replacing the old absolute positional embeddings. Understanding RoPE is crucial for understanding how ModernBERT handles longer contexts and achieves better positional awareness.

**Key concepts:** Rotary position encoding, relative position dependencies in self-attention, length extrapolation capabilities.

## Key Architectural Improvements in ModernBERT

1. **Rotary Position Embeddings (RoPE)** - Better positional understanding and longer context support
2. **GeGLU Activation** - Improved performance over original GeLU
3. **Alternating Attention** - Global attention every 3rd layer, local attention (128-token sliding window) otherwise
4. **Flash Attention-based Unpadding** - 10-20% speedup by removing padding waste
5. **Modern Training Scale** - 2 trillion tokens (mostly unique) vs 20-40 repetitions in older models
6. **Code Understanding** - First encoder trained on substantial code data

## Resources

- **[Interactive Explainer](https://wabbazzar.github.io/modern-bert/)** - Visual guide to ModernBERT's architecture
- [GitHub Repository](https://github.com/AnswerDotAI/ModernBERT)
- [HuggingFace Blog Post](https://huggingface.co/blog/modernbert)
- [HuggingFace Models](https://huggingface.co/answerdotai)

## Project Structure

This repository is for studying and understanding the core technology behind ModernBERT.
