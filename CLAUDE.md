# ModernBERT Research & Explainer Project

---

## 🔴 **SESSION PICKUP - DELETE THIS SECTION AFTER READING**

### Where We Left Off (Feb 11, 2026)

**Current Task:** Just finished setting up Chrome DevTools MCP for browser-based UI analysis

**What We Built Today:**
1. **Interactive Model Timeline (Page 1)**
   - Made BERT, RoBERTa, DeBERTa, and ModernBERT cards clickable
   - Created modal system showing authors, organizations, and core tech
   - Added side panel for nested information (click authors/tech for details)
   - Researched 18 author bios (LinkedIn verified, fun but accurate)
   - Created 17 technology explanations (3-5 sentences each)

2. **RoPE Visualization Improvements (Page 3)**
   - **Analysis-Implementation Loop:** Used 5 subagents iteratively
   - **Critical fixes:** Replaced uniform rotation with multi-frequency visualization
   - **Added:** 4 dimension pairs showing different rotation speeds (θ_d spectrum)
   - **Added:** Interactive Relative Distance Explorer with extrapolation testing
   - **Result:** Improved from 2/10 accuracy to 9/10, pedagogy from 3/10 to 8.5/10

3. **Chrome DevTools MCP Setup**
   - Created `~/.claude/mcp.json` with chrome-devtools-mcp@latest
   - Package verified and working
   - **Next Step:** Restart Claude Code session to load MCP server
   - **Then:** Navigate to http://localhost:3000 and analyze the live UI

**App Status:**
- ✅ Next.js dev server running (background task b5c6604)
- ✅ Running on http://localhost:3000
- ✅ All code committed (commit 48e9aa4)
- ✅ 49 files, 16,894 lines of code

**Immediate Next Actions:**
1. User will restart Claude Code to load MCP server
2. Use browser tools to navigate to localhost:3000
3. Analyze the RoPE visualization we improved
4. Take screenshots and provide visual feedback
5. Continue iterating on other visualizations if needed

**Key Files to Know:**
- `/explainer/components/visualizations/RoPEVisualizer.tsx` - Just improved
- `/explainer/components/pages/Page1Problem.tsx` - Timeline with clickable models
- `/explainer/components/ui/ModelModal.tsx` - Modal with author/tech details
- `/explainer/components/ui/SidePanel.tsx` - Nested information panel
- `/explainer/data/modelData.ts` - All author bios and tech explanations

---

## Project Overview

This repository contains research materials and an interactive explainer for **ModernBERT**, a state-of-the-art bidirectional encoder that represents a major improvement over BERT, RoBERTa, and DeBERTa.

### Key Achievements
- **8K context length** (16x longer than BERT's 512 tokens)
- **2-3x faster inference** with 5x less memory usage
- **First encoder trained on code** (2 trillion tokens)
- **State-of-the-art performance** across NLP benchmarks

## Repository Structure

```
modern-bert/
├── explainer/                    # Interactive Next.js explainer app
│   ├── app/                      # Next.js app router pages
│   ├── components/
│   │   ├── pages/                # 8 presentation pages
│   │   ├── ui/                   # UI components (Navigation, Modal, SidePanel)
│   │   └── visualizations/       # D3.js visualizations
│   ├── data/                     # Author bios, tech explanations, benchmarks
│   └── public/                   # Static assets
├── modernbert_paper.pdf          # Original research paper
├── spec.md                       # Architecture specification
└── README.md                     # Project documentation
```

## Interactive Explainer Architecture

### Tech Stack
- **Framework:** Next.js 16.1.6 (App Router)
- **Styling:** Tailwind CSS 4
- **Animations:** Framer Motion 12
- **Visualizations:** D3.js 7.9.0
- **Icons:** Lucide React
- **Language:** TypeScript 5

### Page Structure (8 Pages Total)

1. **Page 1: The Problem** - Timeline showing evolution from BERT → RoBERTa → DeBERTa → ModernBERT
   - Clickable model cards with detailed modals
   - Author bios and technology explanations in side panel

2. **Page 2: The Solution** - ModernBERT overview and key innovations

3. **Page 3: Long Context Revolution** - RoPE and alternating attention
   - Multi-frequency RoPE visualization (4 dimension pairs)
   - Relative Distance Explorer with extrapolation testing
   - Attention layer stack visualization

4. **Page 4: Efficiency Architecture** - Unpadding and Flash Attention

5. **Page 5: Modern Training** - 2 trillion token training data mixture

6. **Page 6: Performance Results** - Benchmark comparisons

7. **Page 7: Efficiency Wins** - Speed and memory improvements

8. **Page 8: Key Takeaways** - Summary and encoder renaissance

### Key Interactive Features

**Model Timeline (Page 1):**
- Click any model → Modal with authors, org, core tech
- Click author names → Side panel with bio
- Click technologies → Side panel with explanation
- ESC key navigation for nested UI

**RoPE Visualization (Page 3):**
- Multi-frequency rotation showing 4 dimension pairs
- Color-coded by frequency (red=fast, cyan=slow)
- Interactive position selection across all dimensions
- Relative Distance Explorer:
  - Sliders for Token A and B positions
  - Visual arcs showing angular differences
  - "Test Extrapolation (+100)" button
  - Live mathematical formula display

## Development Workflow

### Running the App

```bash
cd explainer
npm run dev
# Opens on http://localhost:3000
```

### Key Commands

```bash
# Development
npm run dev          # Start dev server with hot reload
npm run build        # Production build
npm run start        # Start production server
npm run lint         # Run ESLint

# Git workflow
git status           # Check changes
git add <files>      # Stage changes
git commit -m "msg"  # Commit with message
```

## Data Sources

### Author Research (18 Authors)
All bios researched and verified from:
- LinkedIn profiles
- Google Scholar
- Official company pages
- Research publications

Format: Real career highlights in a fun, accessible tone

### Technology Explanations (17 Technologies)
Each explanation:
- 3-5 sentences
- Technical but accessible
- Explains how it works
- Covers why it matters

## MCP Integration

### Chrome DevTools MCP Setup
**Config Location:** `~/.claude/mcp.json`

```json
{
  "mcpServers": {
    "chrome-devtools": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```

**Capabilities:**
- Browser navigation and screenshot capture
- DOM inspection and JavaScript evaluation
- Console log viewing
- Performance analysis
- Network request monitoring

**Usage:** Restart Claude Code after config changes to load MCP server

## Design Principles

### Visualization Guidelines
1. **Mathematical accuracy** - Use actual formulas, not approximations
2. **Progressive complexity** - Start simple, add detail interactively
3. **Multiple representations** - Visual, mathematical, and textual explanations
4. **Interactive exploration** - Let users change parameters and observe results
5. **Pedagogical clarity** - Focus on "aha moments" of understanding

### Code Quality Standards
- TypeScript for type safety
- Component reusability
- Clean separation of concerns
- Responsive design (mobile, tablet, desktop)
- Smooth animations (60fps target)
- Accessibility (keyboard navigation, ARIA labels)

## Analysis-Implementation Workflow

When improving visualizations, use this proven workflow:

1. **Analysis Agent** - Identify issues, prioritize fixes, provide detailed requirements
2. **Implementation Agent** - Build the solution with clean, well-documented code
3. **Review Agent** - Verify accuracy, check for bugs, suggest next steps
4. **Iterate** - Continue cycle until visualization is pedagogically sound

Example from RoPE improvements:
- Round 1: Analysis found critical uniform rotation bug
- Round 2: Implementation added multi-frequency visualization
- Round 3: Review found animation bug, recommended distance explorer
- Round 4: Implementation fixed bug, added interactive explorer
- Round 5: Final review rated 9/10 accuracy, 8.5/10 pedagogy

## Important Notes

### Git Configuration
The root `.gitignore` blocks `data/` directories and `*.json` files. Use `git add -f` to force-add essential files in the explainer directory.

### Environment
- Node.js: v24.13.0
- npm: 11.6.2
- TypeScript: 5
- Next.js: 16.1.6 (Turbopack)

### Performance Considerations
- Animations use `requestAnimationFrame` for smooth 60fps
- Visualizations optimized for <16ms frame time
- Lazy loading for MCP tools (95% context reduction)
- SVG for scalable, performant graphics

## Resources

### Research Papers
1. **ModernBERT** - arXiv:2412.13663
2. **BERT** - arXiv:1810.04805
3. **RoFormer (RoPE)** - arXiv:2104.09864

### External Links
- [GitHub - ModernBERT](https://github.com/AnswerDotAI/ModernBERT)
- [HuggingFace Blog](https://huggingface.co/blog/modernbert)
- [Answer.AI Announcement](https://www.answer.ai/posts/2024-12-19-modernbert.html)

### MCP Documentation
- [Chrome DevTools MCP](https://github.com/ChromeDevTools/chrome-devtools-mcp)
- [Claude Code MCP Docs](https://code.claude.com/docs/en/mcp)
- [MCP Servers Directory](https://mcpservers.org/)

---

**Last Updated:** February 11, 2026
**Version:** 1.0.0
**Status:** ✅ Active Development
