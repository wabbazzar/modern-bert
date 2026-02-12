# ModernBERT Interactive Explainer - Specification

## Project Overview
An interactive web application that visually explains the ModernBERT paper in a 3Blue1Brown style - making complex concepts accessible through animations, interactive visualizations, and clear explanations.

**Target:** 10-page interactive experience
**Purpose:** Presentation companion for paper walkthrough (meeting next week)
**Style:** Visual, intuitive, engaging - think 3B1B math explanations but for ML/transformers

---

## Key Questions to Resolve

### 1. Audience & Depth
- **Who is your audience?**
  - ML researchers (technical deep dive)?
  - Engineers (practical understanding)?
  - Mixed technical audience?
  - Leadership/stakeholders (high-level)?

### 2. Technical Stack
- **Preferred tech?**
  - React/Next.js + D3.js?
  - Svelte?
  - Plain HTML/CSS/JS?
  - Python (Streamlit/Dash)?

### 3. Interactivity Level
- **How interactive?**
  - Static animations that play?
  - User-controlled sliders/parameters?
  - Live code demos?
  - Click-through explanations?

### 4. Development
- **Who builds this?**
  - You'll implement?
  - We prototype together?
  - Needs to be simple/quick?

### 5. Deployment
- **Where will this live?**
  - GitHub Pages?
  - Vercel/Netlify?
  - Local presentation only?

---

## Proposed 10-Page Structure

### Page 1: The Problem
**Why do we need ModernBERT?**
- Timeline showing BERT (2018) → ModernBERT (2024)
- Visual comparison: old BERT limitations
- Interactive timeline of encoder model history

### Page 2: Architecture Overview
**What is ModernBERT?**
- Side-by-side comparison: BERT vs ModernBERT architecture
- Key improvements at a glance
- Parameter counts visualization (149M base, 395M large)

### Page 3: RoPE - Rotary Position Embeddings
**The Position Encoding Revolution**
- Interactive visualization: absolute vs rotary embeddings
- Why RoPE enables 8K context (vs 512 in BERT)
- Animated rotation demonstration

### Page 4: Alternating Attention Pattern
**Making Long Context Efficient**
- Visual layer stack showing global/local attention pattern
- Animation: every 3rd layer = global, others = local (128 token window)
- Complexity comparison: O(n²) → near-linear

### Page 5: Unpadding & Flash Attention
**Speed & Memory Efficiency**
- Before/After: padded vs unpadded sequences
- Memory savings visualization
- Throughput comparison charts (tokens/sec)

### Page 6: Training at Scale
**2 Trillion Tokens**
- Data mixture breakdown (web, code, scientific)
- Three-phase training visualization
- Context extension: 1024 → 8192 tokens

### Page 7: GeGLU & Modern Architecture Choices
**Small Changes, Big Impact**
- Activation function comparison
- Bias term removal
- Pre-normalization benefits
- Hardware-aware design decisions

### Page 8: Performance Results
**State-of-the-Art Across the Board**
- Interactive benchmark comparison
- GLUE, BEIR, Code retrieval charts
- Filter by task type/model size

### Page 9: Efficiency Wins
**2-3x Faster, 5x Less Memory**
- Speed comparison charts
- Memory usage visualization
- Real GPU utilization (RTX 3090, 4090, etc.)

### Page 10: Key Takeaways & Impact
**The Encoder Renaissance**
- Summary of innovations
- When to use ModernBERT
- Future directions
- Call to action / GitHub links

---

## Visual Design Philosophy

### Color Palette
- Primary: Modern blues/teals (think tech, transformer architecture)
- Accent: Orange/amber for highlights and comparisons
- Background: Dark mode friendly

### Animation Principles
- Smooth, purposeful transitions
- User can pause/replay
- Progressive disclosure (reveal complexity gradually)
- Synchronized with narration/text

### Typography
- Large, readable fonts
- Code snippets in monospace
- Emphasis on key numbers (2T tokens, 8192 context, 2-3x faster)

---

## Interactive Elements Ideas

1. **Attention Visualizer**: Show how tokens attend to each other in global vs local attention
2. **Context Length Slider**: Demonstrate how RoPE handles different sequence lengths
3. **Training Timeline**: Scrub through 2 trillion tokens of training
4. **Benchmark Explorer**: Filter and sort results by task/model
5. **Architecture Diff Tool**: Toggle between BERT and ModernBERT architecture
6. **Memory Calculator**: Input batch size, see memory requirements
7. **Tokenizer Comparison**: Show how modern BPE vs BERT tokenizer handles code
8. **Speed Race**: Animated race between models processing text

---

## Technical Implementation Notes

### Data Needed
- Model architecture specs (from Table 4 in paper)
- Benchmark results (Tables 1, 5, 7, 8)
- Training hyperparameters (Table 3)
- Efficiency metrics (Table 2, 11)

### Assets to Create
- Architecture diagrams
- Attention pattern visualizations
- Performance charts
- Training phase illustrations
- Icon set for different concepts

### Code Structure (if React/Next.js)
```
/components
  /pages
    - Page1Problem.tsx
    - Page2Architecture.tsx
    ...
  /visualizations
    - AttentionVisualizer.tsx
    - RoPEAnimation.tsx
    - PerformanceChart.tsx
  /ui
    - Navigation.tsx
    - AnimationControls.tsx
/data
  - benchmarks.json
  - architectureSpecs.json
/styles
  - theme.ts
  - animations.css
```

---

## Success Criteria

✓ Each page takes 2-3 minutes to understand
✓ Animations enhance (not distract from) comprehension
✓ Can stand alone without presenter, but also support live presentation
✓ Mobile-responsive (bonus)
✓ Fast load times
✓ Accessible (keyboard navigation, alt text)

---

## Timeline & Next Steps

**Decision Point:** Need to decide on tech stack and interactivity level
**Development:** [To be determined based on your answers]
**Testing:** Run through with test audience before meeting
**Deployment:** [To be determined]

