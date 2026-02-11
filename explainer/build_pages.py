#!/usr/bin/env python3
"""
Build remaining ModernBERT explainer pages using Claude CLI.
Each page is built in a separate Claude session with a complete prompt.
"""

import subprocess
import json
import time
from pathlib import Path
from typing import Dict, List

# Project root
ROOT = Path(__file__).parent

# Page build configurations
PAGES = {
    "page4": {
        "name": "Page 4: Efficiency Architecture",
        "priority": "HIGH",
        "files_to_create": [
            "components/visualizations/UnpaddingVisualizer.tsx",
            "components/visualizations/FlashAttentionDemo.tsx",
            "components/visualizations/GPUUtilization.tsx",
            "components/pages/Page4Efficiency.tsx",
        ],
        "prompt": """Build Page 4: Efficiency Architecture for the ModernBERT interactive explainer.

CONTEXT:
- You're building page 4 of an 8-page interactive explainer
- Pages 1-3 are complete (Problem, Solution Overview, Long Context)
- Tech stack: Next.js 16, TypeScript, Tailwind CSS, Framer Motion, Lucide React, D3.js
- Dark theme with cyan (#06b6d4) primary, amber (#f59e0b) secondary
- Target audience: ML researchers
- Style: 3Blue1Brown-inspired with smooth animations

PAGE 4 REQUIREMENTS:

**Title:** Efficiency Architecture
**Subtitle:** Making it fast and memory-efficient

**Section 1: Unpadding - Stop Wasting Compute**
Create UnpaddingVisualizer.tsx showing:
- Before: Padded batch with wasted tokens (show 4 sequences: 512, 200, 450, 300 → all padded to 512)
- After: Unpadded (concatenate to single sequence: 1462 tokens)
- Visual: Horizontal bars showing tokens, padding in red/gray, actual tokens in cyan
- Benefit callout: "10-20% speedup, better memory usage"
- Problem card: Traditional batching wastes compute on padding
- Solution card: Remove padding, concatenate sequences, process as batch of one

**Section 2: Flash Attention**
Create FlashAttentionDemo.tsx showing:
- What: Memory-efficient attention kernels
- How: IO-aware algorithm, fused operations
- Comparison: Standard attention vs Flash Attention memory access patterns
- Visual: Memory hierarchy diagram (HBM → SRAM → Compute)
- ModernBERT uses: Flash Attention 3 (global) + Flash Attention 2 (local)
- Speed/memory improvements chart

**Section 3: Hardware-Aware Model Design**
Create GPUUtilization.tsx showing:
- Target GPUs: T4, A10, L4, RTX 3090, RTX 4090, A100, H100
- Design principles:
  * Tensor core alignment (dimensions divisible by 64)
  * Optimal tiling (128×256 blocks)
  * Deep & Narrow (more layers, smaller width)
- Interactive chart: GPU utilization across different hardware
- ModernBERT-base: 22 layers, 768 hidden (optimal for GPUs)
- ModernBERT-large: 28 layers, 1024 hidden
- Bar chart showing utilization % by GPU

**Section 4: Key Results**
- Speed: 2-3x faster inference than alternatives
- Memory: 2x larger batch sizes
- Stats cards at bottom

**Main Page Component:**
Create Page4Efficiency.tsx that:
- Orchestrates all three visualizations
- Smooth entrance animations (staggered delays)
- Problem/solution cards for each section
- Interactive controls where appropriate
- Stats footer: Batch sizes, Speed gains, Memory efficiency

**Files to Create:**
1. components/visualizations/UnpaddingVisualizer.tsx
2. components/visualizations/FlashAttentionDemo.tsx
3. components/visualizations/GPUUtilization.tsx
4. components/pages/Page4Efficiency.tsx

**Integration:**
- Update app/page.tsx to import Page4Efficiency and add to pages array
- Use consistent styling with pages 1-3
- Follow same animation patterns (motion.div with staggered delays)

**Key Design Elements:**
- Use amber color for efficiency theme (vs cyan for long context)
- Show before/after comparisons prominently
- Include real numbers from the paper (Table 2)
- Make GPU utilization chart interactive (hover for details)

Build all 4 files and update the main app page. Focus on visual clarity and smooth interactions."""
    },

    "page5": {
        "name": "Page 5: Modern Training Recipe",
        "priority": "MEDIUM",
        "files_to_create": [
            "components/visualizations/TrainingTimeline.tsx",
            "components/visualizations/DataMixture.tsx",
            "components/visualizations/TokenizerComparison.tsx",
            "components/pages/Page5Training.tsx",
        ],
        "prompt": """Build Page 5: Modern Training Recipe for the ModernBERT interactive explainer.

CONTEXT:
- You're building page 5 of an 8-page interactive explainer
- Pages 1-4 are complete (Problem, Solution Overview, Long Context, Efficiency)
- Tech stack: Next.js 16, TypeScript, Tailwind CSS, Framer Motion, Lucide React, D3.js
- Dark theme with teal (#14b8a6) primary for this page
- Target audience: ML researchers

PAGE 5 REQUIREMENTS:

**Title:** Modern Training Recipe
**Subtitle:** 2 trillion tokens of modern data

**Section 1: Training Scale & Phases**
Create TrainingTimeline.tsx showing:
- Interactive timeline scrubber across 2T tokens
- Three phases:
  * Phase 1: 1.7T tokens @ 1024 length (base) / 900B + 800B (large)
  * Phase 2: 250B tokens @ 8192 length (context extension)
  * Phase 3: 50B tokens @ 8192 (quality upsampling + annealing)
- Show loss curve over training
- Clickable phase markers with details
- Learning rate schedule visualization (trapezoidal: warmup-stable-decay)
- Batch size schedule (768→4608 for base, 448→4928 for large)

**Section 2: Data Mixture**
Create DataMixture.tsx showing:
- Pie chart or stacked bar of data sources:
  * Web documents (largest portion)
  * Code (GitHub, StackOverflow - NEW for encoders!)
  * Scientific literature (papers, docs)
- Hover over sections for token counts
- Comparison: "What BERT trained on" vs "What ModernBERT trains on"
- Highlight: First encoder to include code data at scale

**Section 3: Modern Tokenizer**
Create TokenizerComparison.tsx showing:
- Side-by-side comparison:
  * BERT tokenizer: 30K vocab, no code support
  * ModernBERT tokenizer: 50K vocab (modified OLMo), code-aware
- Live tokenization examples:
  * Code snippet: `function() {}` - show tokenization difference
  * Technical text
  * Show efficiency gains (fewer tokens for same text)
- Vocabulary comparison: 50,368 (multiple of 64 for GPU efficiency)
- Special tokens maintained for backwards compatibility: [CLS], [SEP]

**Section 4: Training Innovations**
Cards showing:
- StableAdamW optimizer (better than AdamW)
- Trapezoidal LR schedule with 1-sqrt decay
- Batch size warmup (progressive training)
- Context extension strategy (increase RoPE theta)
- Weight initialization (Megatron for base, tiling from base for large)

**Main Page Component:**
Create Page5Training.tsx that:
- Orchestrates all visualizations
- Shows the complete training journey
- 3-column layout for Phase 1/2/3 details
- Interactive timeline as hero element
- Data mixture and tokenizer as supporting sections
- Training innovations as cards at bottom

**Files to Create:**
1. components/visualizations/TrainingTimeline.tsx
2. components/visualizations/DataMixture.tsx
3. components/visualizations/TokenizerComparison.tsx
4. components/pages/Page5Training.tsx

**Integration:**
- Update app/page.tsx to import Page5Training
- Use teal/emerald color scheme for this page
- Scrubber should feel smooth (60fps)

**Key Data Points:**
- Total tokens: 2 trillion
- Sequence lengths: 1024 → 8192
- Learning rates: 8e-4 (base), 5e-4→5e-5 (large)
- Context extension: RoPE theta 10K → 160K (global layers)

Build all 4 files and integrate. Focus on showing the scale and modernity of training."""
    },

    "page6": {
        "name": "Page 6: Performance Results",
        "priority": "MEDIUM",
        "files_to_create": [
            "components/visualizations/BenchmarkComparison.tsx",
            "data/benchmarks.json",
            "components/pages/Page6Performance.tsx",
        ],
        "prompt": """Build Page 6: Performance Results for the ModernBERT interactive explainer.

CONTEXT:
- You're building page 6 of an 8-page interactive explainer
- Pages 1-5 are complete
- Tech stack: Next.js 16, TypeScript, Tailwind CSS, Framer Motion, D3.js
- Dark theme with cyan primary
- Target audience: ML researchers

PAGE 6 REQUIREMENTS:

**Title:** Performance Results
**Subtitle:** State-of-the-art across the board

**Data File:**
Create data/benchmarks.json with results from the paper:

```json
{
  "glue": {
    "base": {
      "BERT": 84.7, "RoBERTa": 86.4, "DeBERTaV3": 88.1,
      "NomicBERT": 84.0, "GTE-en-MLM": 85.6, "ModernBERT": 88.4
    },
    "large": {
      "BERT": 85.2, "RoBERTa": 88.9, "DeBERTaV3": 91.4,
      "GTE-en-MLM": 87.6, "ModernBERT": 90.4
    }
  },
  "beir_dpr": {
    "base": {
      "BERT": 38.9, "RoBERTa": 37.7, "DeBERTaV3": 20.2,
      "NomicBERT": 41.0, "GTE-en-MLM": 41.4, "ModernBERT": 41.6
    },
    "large": {
      "BERT": 38.9, "RoBERTa": 41.4, "DeBERTaV3": 25.6,
      "GTE-en-MLM": 42.5, "ModernBERT": 44.0
    }
  },
  "beir_colbert": {
    "base": {
      "BERT": 49.0, "RoBERTa": 48.7, "DeBERTaV3": 47.1,
      "NomicBERT": 49.9, "GTE-en-MLM": 48.2, "ModernBERT": 51.3
    },
    "large": {
      "BERT": 49.5, "RoBERTa": 49.8, "DeBERTaV3": 46.7,
      "GTE-en-MLM": 50.7, "ModernBERT": 52.4
    }
  },
  "code": {
    "codesearchnet_base": {
      "BERT": 41.2, "RoBERTa": 44.3, "DeBERTaV3": 17.5,
      "NomicBERT": 41.6, "GTE-en-MLM": 44.9, "ModernBERT": 56.4
    },
    "codesearchnet_large": {
      "BERT": 41.6, "RoBERTa": 47.3, "DeBERTaV3": 21.2,
      "GTE-en-MLM": 40.5, "ModernBERT": 59.5
    },
    "stackqa_base": {
      "BERT": 59.5, "RoBERTa": 59.6, "DeBERTaV3": 18.6,
      "NomicBERT": 61.4, "GTE-en-MLM": 71.4, "ModernBERT": 73.6
    },
    "stackqa_large": {
      "BERT": 60.8, "RoBERTa": 68.1, "DeBERTaV3": 19.7,
      "GTE-en-MLM": 66.9, "ModernBERT": 83.9
    }
  },
  "mldr": {
    "base_ood": {
      "NomicBERT": 26.7, "GTE-en-MLM": 34.3, "ModernBERT": 27.4
    },
    "base_id": {
      "NomicBERT": 30.3, "GTE-en-MLM": 44.4, "ModernBERT": 44.0
    },
    "base_colbert": {
      "NomicBERT": 61.3, "GTE-en-MLM": 69.3, "ModernBERT": 80.2
    },
    "large_colbert": {
      "GTE-en-MLM": 71.3, "ModernBERT": 80.4
    }
  }
}
```

**Main Visualization:**
Create BenchmarkComparison.tsx with:
- Interactive filtering: Toggle Base vs Large, Filter by task type
- Four main sections:

**Section 1: GLUE (NLU)**
- Bar chart comparing all models
- Highlight: ModernBERT-base FIRST to beat DeBERTaV3-base (88.4 vs 88.1)
- ModernBERT-large second-best (90.4, close to DeBERTa 91.4)
- Tooltip on hover with exact scores

**Section 2: BEIR Retrieval**
- Two subsections: DPR (single-vector) and ColBERT (multi-vector)
- Radar chart showing performance across different domains
- Bar charts for average scores
- ModernBERT leads in both settings

**Section 3: Code Retrieval**
- CodeSearchNet and StackQA results
- Massive lead over competitors (only model trained on code)
- Before/after comparison: "Without code training" vs "With code training"
- ModernBERT: 56.4 vs next best 44.9 (CodeSearchNet base)

**Section 4: Long-Context (MLDR)**
- Three scenarios: Out-of-domain, In-domain, ColBERT
- Show ModernBERT's dominant ColBERT performance (80.2 vs 69.3)
- Note about in-domain fine-tuning bringing it to parity

**Interactive Features:**
- Toggle between base and large models
- Filter by task category (NLU, Retrieval, Code)
- Hover any bar for exact scores and model details
- Click model name to highlight across all charts
- "Show all" vs "Show ModernBERT only" comparison mode

**Main Page Component:**
Create Page6Performance.tsx that:
- Loads data from benchmarks.json
- Orchestrates the benchmark comparison tool
- Shows key insights for each section
- Summary at top: "Pareto improvement - better everywhere"
- Stats footer: GLUE, BEIR, Code scores

**Files to Create:**
1. data/benchmarks.json (complete data file)
2. components/visualizations/BenchmarkComparison.tsx
3. components/pages/Page6Performance.tsx

**Integration:**
- Update app/page.tsx to import Page6Performance
- Use D3.js for charts (bar charts, radar chart)
- Smooth transitions when filtering/toggling

**Key Messages:**
- Best-in-class on classification (GLUE)
- State-of-the-art on retrieval (BEIR)
- Dominant on code (only encoder with code training)
- Excellent long-context in ColBERT mode

Build all files with real data from the paper. Make charts beautiful and interactive."""
    },

    "page7": {
        "name": "Page 7: Efficiency Wins",
        "priority": "MEDIUM",
        "files_to_create": [
            "components/visualizations/SpeedRace.tsx",
            "components/visualizations/MemoryChart.tsx",
            "data/efficiency.json",
            "components/pages/Page7Efficiency.tsx",
        ],
        "prompt": """Build Page 7: Efficiency Wins for the ModernBERT interactive explainer.

CONTEXT:
- You're building page 7 of an 8-page interactive explainer
- Pages 1-6 are complete
- Tech stack: Next.js 16, TypeScript, Tailwind CSS, Framer Motion, D3.js
- Dark theme with amber primary for efficiency theme
- Target audience: ML researchers

PAGE 7 REQUIREMENTS:

**Title:** Efficiency Wins
**Subtitle:** 2-3x faster, 5x less memory

**Data File:**
Create data/efficiency.json from Table 2 of paper:

```json
{
  "speed": {
    "short_fixed": {
      "BERT_base": 180.4, "RoBERTa_base": 179.9, "DeBERTaV3_base": 70.2,
      "NomicBERT_base": 117.1, "GTE-en-MLM_base": 123.7, "ModernBERT_base": 148.1,
      "BERT_large": 54.4, "RoBERTa_large": 42.0, "DeBERTaV3_large": 24.6,
      "GTE-en-MLM_large": 38.7, "ModernBERT_large": 52.3
    },
    "short_variable": {
      "BERT_base": 90.2, "RoBERTa_base": 89.9, "DeBERTaV3_base": 35.1,
      "NomicBERT_base": 58.5, "GTE-en-MLM_base": 61.8, "GTE-en-MLM_xformers_base": 128.6,
      "ModernBERT_base": 147.3,
      "BERT_large": 27.2, "RoBERTa_large": 21.0, "DeBERTaV3_large": 12.3,
      "GTE-en-MLM_large": 19.3, "GTE-en-MLM_xformers_large": 40.4, "ModernBERT_large": 52.9
    },
    "long_fixed": {
      "NomicBERT_base": 46.1, "GTE-en-MLM_base": 46.8, "GTE-en-MLM_xformers_base": 47.5,
      "ModernBERT_base": 123.7,
      "GTE-en-MLM_large": 16.2, "GTE-en-MLM_xformers_large": 16.5, "ModernBERT_large": 46.8
    },
    "long_variable": {
      "NomicBERT_base": 23.1, "GTE-en-MLM_base": 23.4, "GTE-en-MLM_xformers_base": 67.3,
      "ModernBERT_base": 133.8,
      "GTE-en-MLM_large": 8.1, "GTE-en-MLM_xformers_large": 22.8, "ModernBERT_large": 49.8
    }
  },
  "memory": {
    "batch_size_short": {
      "BERT_base": 1096, "RoBERTa_base": 664, "DeBERTaV3_base": 236,
      "NomicBERT_base": 588, "GTE-en-MLM_base": 640, "ModernBERT_base": 1604,
      "BERT_large": 792, "RoBERTa_large": 460, "DeBERTaV3_large": 134,
      "GTE-en-MLM_large": 472, "ModernBERT_large": 770
    },
    "batch_size_long": {
      "NomicBERT_base": 36, "GTE-en-MLM_base": 38, "ModernBERT_base": 98,
      "GTE-en-MLM_large": 28, "ModernBERT_large": 48
    }
  },
  "gpus": ["T4", "A10", "L4", "RTX 3090", "RTX 4090", "A100", "H100"]
}
```

**Section 1: Speed Comparison**
Create SpeedRace.tsx with:
- Animated race visualization showing models processing documents
- Four race tracks: Short Fixed, Short Variable, Long Fixed, Long Variable
- Progress bars racing across screen
- Real-time tokens/sec counter
- ModernBERT pulls ahead on long context (highlight the 2.6x speedup)
- Click to replay animation
- Show multiplier: "2.6x faster than GTE" on long context

**Section 2: Memory Efficiency**
Create MemoryChart.tsx with:
- Two charts: Short context (512) and Long context (8192)
- Bar chart of maximum batch sizes
- ModernBERT-base: 1604 @ short, 98 @ long
- Comparison: 2x+ larger batches than competitors
- Visual: Stack of GPU memory blocks showing capacity
- Highlight unpadding benefit
- Interactive: Select sequence length, see batch sizes

**Section 3: Hardware Utilization**
- Target GPUs listed with utilization %
- ModernBERT optimized for: RTX 3090, 4090 (consumer) and T4, A10, L4 (server)
- Table showing throughput on each GPU
- Note: Designed for real-world hardware, not just A100/H100

**Section 4: Practical Impact Calculator**
- Interactive calculator:
  * Input: Corpus size (e.g., 1M documents)
  * Input: Average document length (e.g., 2K tokens)
  * Output: Processing time comparison (ModernBERT vs alternatives)
  * Output: Cost implications (faster = cheaper)
- Real example: RAG pipeline processing time
- Show ROI: "Process same corpus in 1/3 the time"

**Main Page Component:**
Create Page7Efficiency.tsx that:
- Shows speed race as hero element
- Memory charts in 2-column layout
- GPU utilization table
- Practical calculator at bottom
- Stats footer: Speed gains, Memory improvements, Cost savings

**Files to Create:**
1. data/efficiency.json (complete efficiency data)
2. components/visualizations/SpeedRace.tsx
3. components/visualizations/MemoryChart.tsx
4. components/pages/Page7Efficiency.tsx

**Integration:**
- Update app/page.tsx to import Page7Efficiency
- Use Framer Motion for race animation
- D3.js for memory charts
- Make calculator interactive with live updates

**Key Numbers:**
- Short context: Competitive with classic BERT/RoBERTa
- Long context: 2.6x faster (base), 3x faster (large)
- Memory: 2x+ larger batches
- Real GPU: RTX 4090 processing speed shown

Build all files with smooth animations. The speed race should be the star of the show."""
    },

    "page8": {
        "name": "Page 8: Key Takeaways",
        "priority": "LOW",
        "files_to_create": [
            "components/pages/Page8Takeaways.tsx",
        ],
        "prompt": """Build Page 8: Key Takeaways for the ModernBERT interactive explainer.

CONTEXT:
- You're building the FINAL page (8 of 8) of the interactive explainer
- All previous pages are complete (Problem, Solution, Long Context, Efficiency, Training, Performance, Efficiency Wins)
- Tech stack: Next.js 16, TypeScript, Tailwind CSS, Framer Motion, Lucide React
- Dark theme with gradient accents
- Target audience: ML researchers

PAGE 8 REQUIREMENTS:

**Title:** Key Takeaways & Impact
**Subtitle:** The encoder renaissance

This is the synthesis page - bring everything together.

**Section 1: Innovation Summary**
Two-column checklist:

**Architectural Breakthroughs:**
- ✓ RoPE position embeddings (enables 8K context)
- ✓ Alternating global/local attention (efficient long context)
- ✓ Full model unpadding (10-20% faster)
- ✓ Hardware-aware design (2x better GPU utilization)
- ✓ GeGLU activation (modern transformer)
- ✓ Pre-normalization (stable training)

**Training Breakthroughs:**
- ✓ 2 trillion tokens (10x BERT's scale)
- ✓ Code + web + scientific data (first encoder with code!)
- ✓ Modern tokenizer - 50K vocab (better efficiency)
- ✓ 8192 native context (16x BERT's 512)
- ✓ Three-phase training with context extension
- ✓ StableAdamW + trapezoidal LR schedule

**Section 2: When to Use ModernBERT**

**✅ Perfect For:**
- **Semantic Search / RAG:** Best-in-class retrieval (BEIR leader)
- **Classification Tasks:** Near-DeBERTa quality, 2x speed
- **Long Documents:** Native 8K context with efficiency
- **Code Applications:** Trained on code, dominant performance
- **Production Pipelines:** 2-3x faster = lower costs, better UX

**⚠️ Consider Alternatives:**
- **Multilingual:** ModernBERT is English-only (use XLM-R, mBERT)
- **Generative Tasks:** Use decoder models (Llama, Mistral, etc.)
- **Extreme Context:** >8K tokens? Use Llama 3 or similar

**Section 3: The Bigger Picture**
Visual timeline or flow showing:
- 2018: BERT revolutionizes NLP
- 2019-2023: Decoder models dominate (GPT, Llama)
- 2024: Encoder renaissance (ModernBERT)
- Future: Encoders + Decoders working together

**Key Message:**
"Encoders aren't dead - they're evolving. Essential for RAG, specialized for retrieval and classification, better cost/performance at scale."

**Section 4: Try It Yourself**

Code block with syntax highlighting:
```python
from transformers import AutoModel, AutoTokenizer

# Load ModernBERT
tokenizer = AutoTokenizer.from_pretrained(
    "answerdotai/ModernBERT-base"
)
model = AutoModel.from_pretrained(
    "answerdotai/ModernBERT-base"
)

# Process up to 8192 tokens!
text = "Your long document here..."
inputs = tokenizer(text, return_tensors="pt")
outputs = model(**inputs)

# Get embeddings
embeddings = outputs.last_hidden_state
```

**Section 5: Resources**
Link cards with icons:
- 🔗 GitHub: github.com/AnswerDotAI/ModernBERT (models, code, FlexBERT)
- 🔗 Paper: arxiv.org/abs/2412.13663 (full technical details)
- 🔗 Models: huggingface.co/answerdotai (base & large)
- 🔗 FlexBERT: Modular framework for custom architectures

**Section 6: Comparison Table**
Final comparison showing ModernBERT vs alternatives:
| Feature | BERT | DeBERTaV3 | GTE-en-MLM | ModernBERT |
|---------|------|-----------|------------|------------|
| Context | 512 | 512 | 8192 | 8192 ✓ |
| GLUE | 84.7 | 88.1 | 85.6 | 88.4 ✓ |
| BEIR | 38.9 | 20.2 | 41.4 | 41.6 ✓ |
| Code | 41.2 | 17.5 | 44.9 | 56.4 ✓ |
| Speed | 180K | 70K | 124K | 148K ✓ |
| Long Context | ❌ | ❌ | ⚠️ | ✓ |

**Section 7: Final Message**
Large, centered quote:
> "ModernBERT brings encoders into the modern era - faster, smarter, ready for production. The encoder renaissance is here."

**Stats Bar:**
- 8,192 context • 2T tokens • 2-3x faster • State-of-the-art

**Main Page Component:**
Create Page8Takeaways.tsx that:
- Smooth entrance animations for each section
- Checkmark animations (sequential reveal)
- Code block with syntax highlighting (use Prism or similar)
- Interactive comparison table (hover to highlight)
- Beautiful gradient backgrounds
- End with call-to-action: "Start building with ModernBERT"

**Files to Create:**
1. components/pages/Page8Takeaways.tsx

**Integration:**
- Update app/page.tsx to import Page8Takeaways
- This is the final page - make it memorable
- Add a "Restart tour" button that goes back to page 1
- Celebrate completion with subtle confetti or particle effect

**Design:**
- Use all three colors (cyan, amber, teal) in gradients
- Make it feel like a satisfying conclusion
- Clear, actionable next steps
- Professional but inspiring tone

Build the finale page that ties everything together beautifully."""
    }
}

def run_claude_command(prompt: str, page_name: str) -> Dict:
    """Run Claude CLI with the given prompt and return result."""
    print(f"\n{'='*80}")
    print(f"Building: {page_name}")
    print(f"{'='*80}\n")

    try:
        # Run Claude CLI in the explainer directory
        result = subprocess.run(
            ["claude", "--no-cache"],
            input=prompt,
            text=True,
            capture_output=True,
            cwd=ROOT,
            timeout=300  # 5 minute timeout per page
        )

        return {
            "success": result.returncode == 0,
            "stdout": result.stdout,
            "stderr": result.stderr,
            "returncode": result.returncode
        }
    except subprocess.TimeoutExpired:
        return {
            "success": False,
            "error": "Command timed out after 5 minutes"
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

def check_files_exist(files: List[str]) -> Dict[str, bool]:
    """Check if the expected files were created."""
    return {
        file: (ROOT / file).exists()
        for file in files
    }

def build_page(page_id: str, config: Dict) -> Dict:
    """Build a single page."""
    start_time = time.time()

    print(f"\n🚀 Starting {config['name']}...")
    print(f"Priority: {config['priority']}")
    print(f"Expected files: {len(config['files_to_create'])}")

    # Run Claude
    result = run_claude_command(config['prompt'], config['name'])

    elapsed = time.time() - start_time

    if result['success']:
        # Check if files were created
        file_status = check_files_exist(config['files_to_create'])
        all_created = all(file_status.values())

        print(f"\n✅ {config['name']} completed in {elapsed:.1f}s")
        print(f"Files created: {sum(file_status.values())}/{len(file_status)}")

        if not all_created:
            print("\n⚠️  Missing files:")
            for file, exists in file_status.items():
                if not exists:
                    print(f"  ❌ {file}")

        return {
            "page_id": page_id,
            "success": True,
            "elapsed": elapsed,
            "files": file_status,
            "all_files_created": all_created
        }
    else:
        print(f"\n❌ {config['name']} failed!")
        print(f"Error: {result.get('error', 'Unknown error')}")
        if result.get('stderr'):
            print(f"stderr: {result['stderr'][:500]}")

        return {
            "page_id": page_id,
            "success": False,
            "elapsed": elapsed,
            "error": result.get('error', 'Unknown error')
        }

def main():
    """Build all remaining pages."""
    print("="*80)
    print("ModernBERT Explainer - Automated Page Builder")
    print("="*80)
    print(f"\nBuilding {len(PAGES)} pages...")
    print(f"Working directory: {ROOT}")

    results = []

    for page_id, config in PAGES.items():
        result = build_page(page_id, config)
        results.append(result)

        # Small delay between pages
        if page_id != list(PAGES.keys())[-1]:
            print("\n⏳ Waiting 2 seconds before next page...")
            time.sleep(2)

    # Summary
    print("\n" + "="*80)
    print("BUILD SUMMARY")
    print("="*80)

    successful = sum(1 for r in results if r['success'])
    total_time = sum(r['elapsed'] for r in results)

    print(f"\nCompleted: {successful}/{len(results)} pages")
    print(f"Total time: {total_time:.1f}s ({total_time/60:.1f} minutes)")

    print("\n📊 Page Status:")
    for result in results:
        status = "✅" if result['success'] else "❌"
        page_name = PAGES[result['page_id']]['name']

        if result['success']:
            files_ok = "✓" if result.get('all_files_created') else "⚠️"
            print(f"  {status} {page_name} ({result['elapsed']:.1f}s) - Files: {files_ok}")
        else:
            print(f"  {status} {page_name} - Error: {result.get('error', 'Unknown')}")

    # Check project status
    print("\n📁 Project Status:")
    all_pages = [
        "Page1Problem.tsx",
        "Page2Overview.tsx",
        "Page3LongContext.tsx",
        "Page4Efficiency.tsx",
        "Page5Training.tsx",
        "Page6Performance.tsx",
        "Page7Efficiency.tsx",
        "Page8Takeaways.tsx"
    ]

    existing = sum(1 for p in all_pages if (ROOT / "components" / "pages" / p).exists())
    print(f"  Pages complete: {existing}/8 ({existing/8*100:.0f}%)")

    if existing == 8:
        print("\n🎉 All pages complete! Ready to present!")
    else:
        print(f"\n⏳ {8-existing} pages remaining")

    # Save results
    results_file = ROOT / "build_results.json"
    with open(results_file, 'w') as f:
        json.dump(results, f, indent=2)
    print(f"\n💾 Results saved to: {results_file}")

if __name__ == "__main__":
    main()
