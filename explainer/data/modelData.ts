export interface AuthorInfo {
  name: string;
  bio: string;
  organization: string;
}

export interface TechInfo {
  name: string;
  explanation: string;
}

export const authorBios: Record<string, AuthorInfo> = {
  'Jacob Devlin': {
    name: 'Jacob Devlin',
    bio: 'Staff Research Scientist at Google who co-created BERT in 2018—basically the linguistic equivalent of teaching computers to read both directions at once, which somehow made them way smarter at understanding language. With a Master\'s degree from the University of Maryland and significant expertise forged at Microsoft Research, Devlin revolutionized NLP by proving that maybe computers just needed better left-right reading skills. His BERT paper became one of the most-cited papers in AI history (30,000+ citations), proving that even machines appreciate good bidirectional thinking.',
    organization: 'Google AI',
  },
  'Ming-Wei Chang': {
    name: 'Ming-Wei Chang',
    bio: 'Research Scientist at Google DeepMind who helped create BERT, the language model that basically taught machines to read both directions at once (left AND right context—revolutionary stuff in 2018!). With a PhD from the University of Illinois under advisor Dan Roth, he\'s spent his career wielding machine learning for practical NLP problems, racking up nearly 190,000 citations in the process. Now working at Google DeepMind after his time at Google AI Language, he continues to push boundaries in natural language processing and multimodal AI.',
    organization: 'Google DeepMind',
  },
  'Kenton Lee': {
    name: 'Kenton Lee',
    bio: 'Google Research scientist who helped birth BERT, the transformer model that taught machines to actually understand language bidirectionally (instead of just squinting at it one way at a time). Armed with a PhD from the University of Washington and a BS from Penn, he\'s spent his career at Google creating models that excel at everything from question answering to semantic role labeling, becoming one of the most cited researchers in NLP in the process. When he\'s not revolutionizing how machines read, he\'s likely publishing papers on yet another mind-bending NLP challenge that the rest of us didn\'t know existed.',
    organization: 'Google DeepMind',
  },
  'Kristina Toutanova': {
    name: 'Kristina Toutanova',
    bio: 'Turned text bidirectionally inside-out and convinced the entire NLP world that this was the future—and spoiler alert, she was right. From Stanford to Microsoft Research to Google, she co-authored BERT, the transformer that became NLP\'s golden ticket and spawned approximately one billion fine-tuned variants. In true academic fashion, after eight years at Pinterest (presumably pinning things while secretly revolutionizing language models), she\'s now rejoining BYU\'s Computer Science faculty to train the next generation of researchers.',
    organization: 'Google AI',
  },
  'Yinhan Liu': {
    name: 'Yinhan Liu',
    bio: 'NLP researcher who basically said "Let\'s make BERT *actually* work" and then went ahead and created RoBERTa (plus BART and mBART for good measure) while at Facebook AI Research, racking up 60,000+ citations along the way. Since her research days, she\'s traded the lab coat for the startup grind, co-founding BirchAI as CTO and now building AI-powered creative production tools at LeyLine in Seattle, proving that once you\'ve optimized a pre-training approach into immortality, regular software engineering is probably a breeze.',
    organization: 'Facebook AI Research (Meta)',
  },
  'Myle Ott': {
    name: 'Myle Ott',
    bio: 'NLP researcher who convinced Facebook (now Meta) that BERT could be robustly optimized—and thus RoBERTa was born, proving that more pretraining epochs and bigger batches truly do solve everything (at least in 2019). With a PhD from Cornell University and a track record of building influential open-source tools like fairseq and pioneering distributed training techniques at Meta AI Research, he\'s the kind of researcher who makes "state-of-the-art" look easy. Most recently, he leveled up to founding team status at Character.AI, because apparently optimizing language models wasn\'t ambitious enough without also creating personalized AI chatbots.',
    organization: 'Facebook AI Research (Meta)',
  },
  'Naman Goyal': {
    name: 'Naman Goyal',
    bio: 'Research Engineer at Meta who helped convince the NLP community that BERT was basically sleeping on the job—co-authoring the RoBERTa paper that proved the original model was dramatically undertrained. Since then, he\'s been busy scaling language models to speak every language on Earth (literally, 100 of them with XLM-RoBERTa), proving that bigger really can be better when you know the right hyperparameters. Most recently, he\'s been helping build the kind of AI that\'s actually useful, having contributed to Gemini 2.5 and other foundation models that the rest of us depend on.',
    organization: 'Facebook AI Research (Meta)',
  },
  'Jingfei Du': {
    name: 'Jingfei Du',
    bio: 'Researcher at Meta AI Research who helped birth RoBERTa, a model so thoroughly and robustly optimized that it basically bullied BERT back to 2018 where it belonged. Co-authoring the landmark 2019 RoBERTa paper alongside NLP luminaries like Yinhan Liu, Myle Ott, and Luke Zettlemoyer, Du contributed to one of the most influential pretraining approaches that demonstrated BERT had been dramatically undertraining—like showing up to the gym and only doing bicep curls. Beyond RoBERTa, Du has published on multilingual language models, few-shot learning, and data augmentation techniques, racking up over 12,000 citations.',
    organization: 'Facebook AI Research (Meta)',
  },
  'Danqi Chen': {
    name: 'Danqi Chen',
    bio: 'Associate professor of Computer Science at Princeton University who somehow managed to teach BERT how to read—or at least pretend to really well while visiting Facebook AI Research. With a Ph.D. from Stanford and a track record of opening entirely new research directions (from neural dependency parsing to open-domain question answering), she\'s basically the person who keeps language models from embarrassing themselves in public, now leading the Princeton NLP Group with the kind of relentless efficiency typically reserved for actual robots.',
    organization: 'Princeton University / Facebook AI Research',
  },
  'Pengcheng He': {
    name: 'Pengcheng He',
    bio: 'Brilliant mind who taught computers to pay attention in all the right places as one of the principal architects of DeBERTa at Microsoft Research—a model so good at language understanding it literally beat humans at the SuperGLUE benchmark, which is basically the AI equivalent of winning at Jeopardy. After 11 years of pushing the boundaries of NLP and leading Azure\'s cognitive services teams, he decided to take his language model expertise to Zoom in 2023 to presumably make sure AI actually understands what people say in video calls. With over 17,000 research citations and a knack for developing neural networks with disentangled attention mechanisms, he\'s the kind of researcher who somehow makes quadratic complexity sound charming.',
    organization: 'Microsoft Research',
  },
  'Xiaodong Liu': {
    name: 'Xiaodong Liu',
    bio: 'Researcher at Microsoft\'s Deep Learning Group who co-created DeBERTa, a transformer model so impressively "disentangled" it managed to do what humans couldn\'t—ace the SuperGLUE benchmark on the first try, leaving human performance in the dust by a whopping 0.1%. When he\'s not teaching neural networks to outperform people, he\'s busy working on language model compression and adversarial training, proving that bigger isn\'t always better. With over 32,000 citations to his name, Liu\'s contributions to NLP and deep learning have made him one of the field\'s most influential researchers.',
    organization: 'Microsoft Research',
  },
  'Jianfeng Gao': {
    name: 'Jianfeng Gao',
    bio: 'Mastermind behind DeBERTa, Microsoft Research\'s disentangled attention transformer that literally beat humans at language understanding—proving that sometimes computers just need to pay attention *differently* to outsmart us. As the Distinguished Scientist and head of MSR\'s Deep Learning Group, he\'s spent two decades pushing the boundaries of NLP and deep learning, moving from web search and machine translation to building models that make SuperGLUE look like a children\'s puzzle. When he\'s not teaching AI to understand language better than linguists, he holds fellowships across IEEE, ACM, ACL, and AAIA, which is basically the "hall of fame" credentials of computer science.',
    organization: 'Microsoft Research',
  },
  'Weizhu Chen': {
    name: 'Weizhu Chen',
    bio: 'Microsoft researcher and current Corporate Vice President who co-developed DeBERTa, a transformer model that achieved the impressive feat of outperforming humans on the SuperGLUE benchmark (beating the human baseline 90.3 to 89.8 - basically bragging rights in the NLP world). His career trajectory took him from Microsoft Research Asia in 2005 through various leadership roles, and he now leads a modeling team in Microsoft GenAI working on large-scale model training and, apparently, teaching computers to be smarter than us. Beyond DeBERTa, Chen has been instrumental in developing other groundbreaking AI contributions including LoRA, Phi, and Rho-1.',
    organization: 'Microsoft Research',
  },
  'Benjamin Warner': {
    name: 'Benjamin Warner',
    bio: 'Deep learning alchemist and first author of ModernBERT at Answer.AI, where he helped resurrect BERT from its dated 512-token grave and gave it superpowers (8K context, 2x faster inference, and actual competence on modern tasks). A self-taught ML researcher with a background in economics, he\'s also the mastermind behind fastxtend and optimi—libraries that make training neural networks faster and less memory-hungry than a transformer attending a diet camp. When not optimizing the heck out of PyTorch, he\'s probably writing about mixed precision training or plotting how to make AI models run on even smaller GPUs.',
    organization: 'Answer.AI',
  },
  'Antoine Chaffin': {
    name: 'Antoine Chaffin',
    bio: 'R&D engineer at LightOn who traded in traditional misinformation detection for the slightly less controversial task of making BERT models actually good in 2024. With a PhD in multimodal AI and a gift for breathing new life into aging transformer architectures, he co-developed ModernBERT—a modern encoder that\'s racked up 75+ research paper citations and inspired countless healthcare variants. When he\'s not optimizing retrieval systems or maximizing inference speed on consumer GPUs, Antoine channels his academic energy into the never-ending quest to make neural networks run faster and smarter.',
    organization: 'LightOn',
  },
  'Benjamin Clavié': {
    name: 'Benjamin Clavié',
    bio: 'French NLP wizard based in Tokyo who co-led the ModernBERT project at Answer.AI, proving that BERT didn\'t need to be put in a museum after all. From crafting ColBERT retrieval toolkits (RAGatouille) to boosting Japanese search by 20+ percentage points, he\'s built a reputation for making cutting-edge information retrieval systems both powerful and actually usable. Currently at Mixedbread, he splits his time between building multimodal retrieval systems and open-sourcing contributions that make the entire IR ecosystem smarter.',
    organization: 'Answer.AI',
  },
  'Orion Weller': {
    name: 'Orion Weller',
    bio: 'Final-year PhD student at Johns Hopkins University who co-authored ModernBERT—a 16x-longer-context BERT replacement that somehow manages to be both 2-4x faster AND smarter than its predecessors, proving that Pareto improvements aren\'t just a myth. With stints at Google DeepMind, Meta, the Allen Institute for AI, and a degree in Computer Science and Statistics from BYU, Orion has spent his career figuring out how to make language models actually find, use, and understand information better. His research interests span LLM improvements, information retrieval, and socially impactful NLP.',
    organization: 'Johns Hopkins University',
  },
  'Oskar Hallström': {
    name: 'Oskar Hallström',
    bio: 'Head of Training and Inference at LightOn, where he helped bring BERT kicking and screaming into the 21st century as a co-author of ModernBERT—a lightning-fast, memory-efficient encoder that makes its ancient BERT ancestors look positively prehistoric. With an MSc in Computer Science and a Master\'s thesis on conjuring synthetic data for LLM reward modeling, he\'s the kind of person who can optimize both neural networks and your conference coffee breaks. Based in Paris, he spends his time aligning large language models and proving that sometimes the best way to improve an old classic is to rebuild it from the ground up.',
    organization: 'LightOn',
  },
};

export const techExplanations: Record<string, TechInfo> = {
  'Bidirectional Transformers': {
    name: 'Bidirectional Transformers',
    explanation: 'BERT processes text simultaneously from both left and right directions using a stack of transformer layers with self-attention mechanisms. Unlike traditional sequential NLP models that read text in one direction, BERT\'s bidirectionality allows each token to attend to all surrounding tokens at every layer, creating rich contextual representations. This is achieved through masked self-attention where during pre-training, about 15% of input tokens are randomly masked, forcing the model to predict them using context from both sides. This enables deeper semantic understanding of context and ambiguity, making it superior for understanding tasks like question answering and sentiment analysis.',
  },
  'Masked Language Modeling (MLM)': {
    name: 'Masked Language Modeling (MLM)',
    explanation: 'MLM is BERT\'s primary training objective, where 15% of input tokens are randomly selected for prediction using an 80-10-10 corruption scheme: selected tokens are replaced with a [MASK] token 80% of the time, replaced with a random word 10% of the time, and left unchanged 10% of the time. This stochastic approach forces the model to learn robust representations that don\'t over-rely on any single corruption pattern. The key innovation is bidirectional context utilization—the model predicts masked tokens using both preceding and succeeding words simultaneously. The training objective minimizes cross-entropy loss on the predicted token distribution, teaching the model to develop deep contextual embeddings.',
  },
  'WordPiece Embeddings': {
    name: 'WordPiece Embeddings',
    explanation: 'WordPiece is a subword tokenization algorithm that breaks text into smaller, more frequent units using a greedy longest-match-first strategy. Unlike simple word-based approaches, WordPiece iteratively selects the longest substring from the model\'s vocabulary. For rare or unknown words, the algorithm decomposes them into smaller subword pieces marked with "##" prefix (e.g., "playing" becomes "play" + "##ing"). The vocabulary is built during training by starting with individual characters and then iteratively merging symbol pairs that maximize the likelihood of the training data. This elegantly balances model vocabulary size and generalization: frequent words remain intact while rare words gracefully degrade to their constituent morphemes.',
  },
  'Absolute Positional Embeddings': {
    name: 'Absolute Positional Embeddings',
    explanation: 'BERT uses fully learnable absolute positional embeddings, where each unique position in a sequence is assigned its own trainable embedding vector. These position embeddings are initialized randomly and trained during pre-training, with each position vector learned independently. The position embedding is added directly to the corresponding token\'s word embedding before passing into transformer layers. A key limitation is that BERT\'s learned embeddings are tied to a fixed maximum sequence length (typically 512 tokens), causing significant performance degradation beyond the training range. This constraint is why BERT struggles with longer sequences compared to modern alternatives like RoPE.',
  },
  'Dynamic Masking': {
    name: 'Dynamic Masking',
    explanation: 'Dynamic masking in RoBERTa differs fundamentally from BERT\'s static masking: while BERT pre-masks the same tokens once and reuses that fixed mask throughout all training epochs, RoBERTa generates different random masks on-the-fly during each epoch. This variability prevents the model from memorizing specific token positions and forces it to learn robust contextual representations. Key benefits include improved generalization, more efficient use of training data since each sequence is seen with multiple masking variations, and better handling of out-of-distribution data. Empirically, dynamic masking consistently matches or slightly improves performance across benchmark tasks.',
  },
  'Byte-Level BPE': {
    name: 'Byte-Level BPE',
    explanation: 'Byte-Level BPE operates by converting text into UTF-8 bytes and iteratively merging the most frequently occurring byte pairs into new tokens. Unlike BERT\'s WordPiece, which uses likelihood-based merging, RoBERTa\'s BPE uses a simpler frequency-based approach. A critical advantage is universal coverage—maintaining a fixed base vocabulary of just 256 bytes means no input ever needs an unknown token and the vocabulary is truly language-agnostic. This approach is particularly effective for handling diverse, noisy datasets like web text, including rare Unicode characters, emojis, and special symbols. The efficiency gains come from reduced vocabulary overhead and elimination of out-of-vocabulary token handling.',
  },
  'Larger Training Batches': {
    name: 'Larger Training Batches',
    explanation: 'RoBERTa dramatically increased the training batch size from BERT\'s 256 sequences to 8,000 sequences (achieved through gradient accumulation), allowing the model to process and learn from significantly more data in each optimization step. Larger batches provide more stable gradient estimates and enable the use of higher learning rates, which accelerates convergence and improves final model performance. This scaling approach also allows for more efficient use of modern hardware accelerators like GPUs and TPUs, which have high throughput but can be underutilized with small batches. The combination of larger batches with longer training (500K steps vs BERT\'s 1M steps with smaller batches) resulted in RoBERTa seeing more unique training data per epoch, contributing to its superior performance across NLP benchmarks.',
  },
  'Removed Next Sentence Prediction (NSP)': {
    name: 'Removed Next Sentence Prediction (NSP)',
    explanation: 'RoBERTa eliminated BERT\'s Next Sentence Prediction (NSP) pre-training objective, which had the model predict whether two sentence segments appeared consecutively in the original text. The RoBERTa authors found that NSP actually hurt performance on downstream tasks, hypothesizing that the task was too easy (since the negative examples were from different documents entirely) and that it conflated topic prediction with coherence modeling. Instead, RoBERTa trains exclusively with masked language modeling on full-length sequences, packing sentences from multiple documents up to the maximum sequence length without the artificial sentence-pair structure. This simpler training objective proved more effective, demonstrating that sometimes less is more—removing an auxiliary task actually improved the model\'s ability to learn meaningful representations for downstream NLP tasks.',
  },
  'Disentangled Attention': {
    name: 'Disentangled Attention',
    explanation: 'Disentangled Attention separates content and position information that traditional Transformers combine into a single embedding vector, representing each word with two distinct vectors—one encoding semantic content and another encoding relative position. The attention weight between any two words is computed as a sum of three components: content-to-content, content-to-position, and position-to-content. This decomposition addresses a fundamental limitation: traditional models lose information by conflating what a word means with where it appears. By disentangling these factors, DeBERTa enables the model to more precisely capture linguistic dependencies. This resulted in improved performance: DeBERTa achieved +0.9% on MNLI, +2.3% on SQuAD v2.0, and +3.6% on RACE compared to RoBERTa-Large.',
  },
  'Enhanced Mask Decoder': {
    name: 'Enhanced Mask Decoder',
    explanation: 'The Enhanced Mask Decoder represents a strategic architectural shift in how position information is integrated. Unlike BERT, which incorporates absolute position embeddings at the input layer, DeBERTa uses relative positions throughout all transformer layers, then injects absolute position embeddings only at the final decoding stage right before the softmax layer. This design allows the model to fully leverage relative positional information during deep encoding while using absolute positions where they matter most—when predicting masked tokens. The EMD consists of one or two additional transformer layers that fuse the aggregated contextual embeddings with absolute position embeddings, significantly improving performance on downstream tasks.',
  },
  'Virtual Adversarial Training': {
    name: 'Virtual Adversarial Training',
    explanation: 'Virtual Adversarial Training (VAT) is a regularization technique that improves model generalization by computing adversarial perturbations in an unsupervised manner—finding the direction in input space that maximally destabilizes the network\'s predictions without requiring label information. During training, VAT applies small perturbations to embeddings and forces the model to maintain consistent predictions by minimizing the Kullback-Leibler divergence between original and perturbed output distributions. This creates a "smoothness" constraint around each training example, making the decision boundary more robust to input noise. Unlike traditional adversarial training which requires labels, VAT\'s label-free approach makes it particularly effective for semi-supervised learning.',
  },
  'Relative Position Bias': {
    name: 'Relative Position Bias',
    explanation: 'Relative Position Bias is a technique used in DeBERTa\'s disentangled attention that encodes the distance between tokens rather than their absolute positions. DeBERTa represents each word using two separate vectors: one capturing content and another capturing relative positional information. The attention mechanism computes four distinct interaction components—content-to-content, content-to-position, position-to-content, and position-to-position. The key advantage is generalization and extrapolation: since the model learns relationships between token distances rather than specific absolute positions, it can theoretically handle sequences longer than those seen during training. This leads to measurable performance improvements across NLP benchmarks.',
  },
  'Rotary Position Embeddings (RoPE)': {
    name: 'Rotary Position Embeddings (RoPE)',
    explanation: 'RoPE encodes positional information by rotating token embeddings in their high-dimensional space using rotation matrices parameterized by position indices. Rather than adding fixed positional vectors, RoPE applies 2D rotations across different dimension pairs, where each pair rotates by an angle proportional to the token\'s position multiplied by a frequency specific to that dimension. This approach naturally captures relative position distances because the angular difference between two rotated embeddings depends only on their separation, not absolute positions. RoPE enables longer context lengths (ModernBERT supports 8,192 tokens vs. BERT\'s 512) because the rotation mechanism extrapolates smoothly to unseen sequence lengths through continuous rotations.',
  },
  'GeGLU Activations': {
    name: 'GeGLU Activations',
    explanation: 'GeGLU (Gated Linear Unit with GELU) is an activation function that replaces the standard GeLU used in older transformers. It introduces a gating mechanism by splitting the feed-forward projection into two parallel pathways—one applies the GELU activation, while the other projects a "gate" signal that controls how much activated information flows through. The gate acts as a multiplicative mask, allowing the network to dynamically regulate information flow based on learned parameters. This gating approach provides consistent empirical improvements over standard GeLU activations at minimal computational cost. The advantage lies in creating multiplicative interactions between features without significantly increasing parameter count.',
  },
  'Alternating Local-Global Attention': {
    name: 'Alternating Local-Global Attention',
    explanation: 'ModernBERT uses an alternating attention pattern where every third layer employs global attention across the full 8,192-token sequence, while intermediate layers use efficient local attention restricted to a 128-token sliding window. This design strategically balances computational complexity—global layers compute O(n²) attention but occur only 7 times across 22 total layers, while local layers achieve O(n) complexity. The sliding window in local layers restricts each token to attending only to nearby neighbors, dramatically reducing memory and compute requirements, while periodic global layers preserve long-range dependencies. This hybrid approach enables ModernBERT to process sequences 16 times longer than BERT while maintaining 2-3x faster inference.',
  },
  'Flash Attention with Unpadding': {
    name: 'Flash Attention with Unpadding',
    explanation: 'Flash Attention with Unpadding removes computational waste by eliminating padding tokens typically added to make sequences uniform length in a batch. Instead of processing padded sequences, ModernBERT concatenates all sequences from a minibatch into a single unpadded sequence, leveraging Flash Attention\'s variable-length attention and RoPE implementations that support jagged attention masks. This approach avoids wasting GPU compute on semantically empty tokens while reducing memory bandwidth requirements—the primary bottleneck in attention operations. ModernBERT unpads inputs before the token embedding layer, yielding a 10-20% speedup over previous unpadding methods, enabling efficient processing of longer sequences with significantly lower memory overhead.',
  },
  'Modern Training Scale': {
    name: 'Modern Training Scale',
    explanation: 'ModernBERT was trained on 2 trillion tokens of predominantly unique data, representing a massive scale-up from older encoders like BERT (which saw only 137 billion tokens with 20-40 repetitions) and DeBERTa (which trained on 78 billion tokens). The training corpus includes a diverse mix of web text, books, scientific papers, and notably, a substantial amount of code data—making ModernBERT the first encoder model trained on large-scale code. This modern training approach follows the scaling laws demonstrated by recent decoder models, showing that encoders also benefit significantly from larger and more diverse training data. The inclusion of code data is particularly impactful, enabling ModernBERT to excel at structured text understanding and retrieval tasks involving technical content. The sheer volume of mostly-unique tokens (rather than seeing the same data repeated dozens of times) allows the model to learn more robust and generalizable representations across a broader range of linguistic patterns and domains.',
  },
};
