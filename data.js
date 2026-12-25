/* AEVINITY — Endless by design · Endless by design · seed data (v2) */
const DATA = {
  tagline: "Endless by design",
  sheet: { name: "Striver A2Z (old sheet)", url: "https://bugaddr.github.io/a2z_old_sheet/" },

  rules: [
    "Consistency > Intensity: daily 2-3 hrs. 1 week gap = 2 week loss.",
    "DSA daily — kam se kam 1 problem. Contests Feb 2027 se skip mat karo.",
    "CGPA 8.0+ (aim 8.5), zero backlogs.",
    "Referral > portal apply. Har application ke saath 15 min networking.",
    "Apply EARLY — Microsoft/Google Aug-Sep mein hi khul jaati hain.",
    "4 strong projects > 10 todo apps.",
    "Open source = tier-1 tag.",
    "100 apps -> 10 tests -> 3 interviews -> 1 offer is NORMAL.",
    "Roz 1 problem khud ko explain karo (voice-out-loud).",
    "Neend 7 hrs + exercise. Burnout se placement nahi hoti."
  ],

  edge: [
    "LEARN IN PUBLIC — mahine mein 2 posts.",
    "2-3 serious peers ka group — Sunday mocks.",
    "Explain-to-learn — daily 60 sec voice note.",
    "Hafte mein 30 min REAL open-source code padho.",
    "Metrics dashboard — problems/week, apps, PRs, posts.",
    "Codeforces Div-3/4 monthly — OA speed insurance.",
    "OA format ki alag practice — timed sets + aptitude.",
    "English fluency daily 15 min.",
    "Juniors ko teach karo.",
    "Placement se pehli freelance earning.",
    "Rejection journal — 1 rejection = 1 lesson.",
    "Health = career strategy.",
    "Hard cheezein accept karo — leads, presentations.",
    "Private journey log — monthly 5 lines.",
    "Depth > breadth — ek domain mein go-to person."
  ],

  resume: [
    "1 page only, PDF, clean filename",
    "No spelling/grammar mistakes",
    "Contact info current + links working",
    "CGPA likha hai",
    "Skills mein sirf wahi jo aata hai",
    "Har project ka live link",
    "Har project ke bullets mein 1 number",
    "Most impressive project pehle",
    "Action verbs diverse",
    "Kahin 'I'/'me' nahi",
    "Dates consistent (MM/YYYY)",
    "Fonts 10-11pt, margins >= 0.5 inch",
    "ATS-safe (no graphics in text layer)",
    "Job description keywords mirror",
    "GitHub resume se consistent",
    "No filler sections",
    "Senior/recruiter se review liya",
    "Har bullet 1-2 lines",
    "OSS/internships section populated",
    "Resume + LinkedIn + GitHub ek story"
  ],

  /* old-sheet counts (bugaddr mirror) + sub-problems per step */
  dsaSteps: [
    { step: 1, name: "Learn the basics", probs: 31, target: "Done",
      topics: "I/O, data types, loops, functions, arrays/strings, STL, patterns, basic maths, hashing",
      subs: [
        "Basics: I/O, data types, if-else, switch, arrays & strings intro, for/while loops, functions (pass by ref), time complexity",
        "Logic: pattern problems (puraana fav — star patterns se pyramid tak)",
        "STL: vector, map, set, unordered_map, sort (C++ STL complete)",
        "Maths: count digits, reverse number, palindrome check, GCD/LCM, Armstrong, divisors, prime check",
        "Hashing: frequency count, highest/lowest frequency, map vs unordered_map theory",
        "Recursion: print 1-N / N-1, sum of N, factorial, reverse array, palindrome, fibonacci"
      ] },
    { step: 2, name: "Sorting techniques", probs: 7, target: "NOW",
      topics: "Selection, bubble, insertion, merge, quick",
      subs: [
        "Selection sort, Bubble sort (with optimization), Insertion sort",
        "Merge sort — + inversion count variation",
        "Quick sort — + recursive sorting basics"
      ] },
    { step: 3, name: "Arrays (E->M->H)", probs: 40, target: "Jan-Feb 2027",
      topics: "Kadane, Dutch flag, next permutation, 3sum, 4sum",
      subs: [
        "Easy: largest/second largest, sorted check, remove duplicates, left rotate by 1/D, move zeros to end, linear search",
        "Medium: 2-sum, sort 0s-1s-2s (Dutch flag), majority element, Kadane + print subarray, stock buy-sell, leaders, longest consecutive sequence, set matrix zero, rotate matrix, spiral matrix",
        "Hard: Pascal triangle, majority n/3, 3-sum, 4-sum, largest subarray with sum 0, count subarrays with XOR k, longest substring w/o repeat, trapping rain water, count inversions"
      ] },
    { step: 4, name: "Binary search", probs: 32, target: "Feb 2027",
      topics: "1D, 2D, search space (aggressive cows, book allocation)",
      subs: [
        "1D: first/last occurrence, floor & ceil, square root, search in rotated sorted array",
        "2D: row with maximum 1s, search in row-wise + column-wise sorted matrix",
        "Search space: Koko bananas, aggressive cows, book allocation, minimise max distance, median of two sorted arrays"
      ] },
    { step: 5, name: "Strings", probs: 15, target: "Mar 2027",
      topics: "Anagrams, palindromes, compression",
      subs: [
        "Basic: reverse words, largest odd number, longest common prefix, valid palindrome, atoi, roman to integer",
        "Medium: sort chars by frequency, rotate string, count palindromic substrings, longest palindromic substring, string compression"
      ] },
    { step: 6, name: "Linked lists", probs: 31, target: "Mar 2027",
      topics: "Singly, doubly, cycle detection, K-group reverse, LRU",
      subs: [
        "Singly LL: intro, insert/delete at pos, length, search + Doubly LL intro",
        "Medium: reverse LL (iterative+recursive), middle element, detect loop (Floyd), length of loop, check palindrome",
        "Hard: reverse in K-groups, starting point of loop, flatten LL, clone LL with random pointer, LRU cache"
      ] },
    { step: 7, name: "Recursion + backtracking", probs: 24, target: "Apr 2027",
      topics: "Subsets, N-queens, sudoku, partitioning",
      subs: [
        "Pattern-wise: subsequences, subsets, combination sum, all permutations",
        "Backtracking: N-queens, Sudoku solver, word search, rat in maze, palindrome partitioning"
      ] },
    { step: 8, name: "Bit manipulation", probs: 15, target: "May 2027",
      topics: "XOR tricks, power set, single number",
      subs: [
        "Concepts: bits basics, check/set/clear ith bit, count set bits, power of 2, odd/even check, divide without * /",
        "Problems: single number I/II/III, XOR arithmetic tricks, power set via bits, subset generation"
      ] },
    { step: 9, name: "Stacks & queues", probs: 30, target: "May 2027",
      topics: "Monotonic stack, NGE, histogram, sliding window max",
      subs: [
        "Learning: stack/queue using arrays, stack using queue, queue using stack, implement min stack",
        "Prefix/Infix/Postfix: conversions + postfix evaluation",
        "Monotonic: next greater element, previous smaller, largest rectangle in histogram, sliding window maximum, sum of subarray ranges"
      ] },
    { step: 10, name: "Sliding window & 2 ptr", probs: 14, target: "Jun 2027",
      topics: "Combined window problems",
      subs: [
        "Two pointers: pair sum, 3-sum closest, container with most water",
        "Sliding window: longest substring w/o repeat, max consecutive ones III, fruit into baskets, minimum window substring, count anagrams"
      ] },
    { step: 11, name: "Heaps", probs: 16, target: "Jun 2027",
      topics: "Kth largest, merge K lists, median stream, task scheduler",
      subs: [
        "Learning: heap basics, min/max heap, priority queue operations",
        "Medium: kth largest, sort K-sorted array, merge K sorted lists, task scheduler, hands of straights",
        "Hard: median from data stream, smallest range covering K lists"
      ] },
    { step: 12, name: "Greedy", probs: 15, target: "Jul 2027",
      topics: "Activity selection, knapsack, jump game, candy",
      subs: [
        "Easy: N meetings in one room, fractional knapsack, lemonade change, valid parentheses greedy",
        "Medium/Hard: jump game I/II, minimum platforms, job sequencing, candy, gas station"
      ] },
    { step: 13, name: "Binary trees", probs: 37, target: "Aug-Sep 2027",
      topics: "Traversals, views, diameter, LCA, max path sum",
      subs: [
        "Traversals: inorder/preorder/postorder (recursive + iterative), level order, all three in one pass",
        "Medium: height, diameter, balanced tree, max path sum, top/bottom view, left/right view, vertical order",
        "Hard: LCA, serialize/deserialize, construct from traversals, burn a tree, count complete nodes"
      ] },
    { step: 14, name: "BST", probs: 16, target: "Sep 2027",
      topics: "Insert/delete, validate, iterator, construct",
      subs: [
        "Concept + problems: BST intro, search, insert, delete, floor/ceil, Kth smallest/largest",
        "Advanced: validate BST, LCA in BST, recover BST, BST iterator, construct from preorder"
      ] },
    { step: 15, name: "Graphs", probs: 54, target: "Oct-Nov 2027",
      topics: "BFS/DFS, topo sort, dijkstra, bellman-ford, DSU",
      subs: [
        "Learning: BFS, DFS, connected components, cycle detection (undirected + directed), bipartite check",
        "Topo sort: Kahn's algo, topo DFS, course schedule, alien dictionary",
        "Shortest paths: Dijkstra, Bellman-Ford, Floyd-Warshall, network delay time",
        "MST + DSU: Prim's, Kruskal's, disjoint set union, accounts merge, number of provinces",
        "Advanced: bridges, articulation points, SCC (Kosaraju)"
      ] },
    { step: 16, name: "Dynamic programming", probs: 56, target: "Dec 2027-Jan 2028",
      topics: "1D, grid, subsets, strings, stocks, LIS, partition",
      subs: [
        "1D: climbing stairs, frog jump, house robber I/II",
        "Grids: unique paths, min path sum, triangle, falling path sum",
        "Subsequences: subset sum, partition equal subset, coin change, rod cutting, unbounded knapsack",
        "Strings: LCS, edit distance, wildcard matching, distinct subsequences",
        "Stocks: buy & sell I-VI",
        "LIS: longest increasing subsequence, printing LIS, largest divisible subset",
        "Partition: matrix chain multiplication, burst balloons, palindrome partitioning II"
      ] },
    { step: 17, name: "Tries", probs: 7, target: "Feb 2028",
      topics: "Insert/search/prefix, max XOR, distinct substrings",
      subs: [
        "Implement Trie I & II, count distinct substrings",
        "Maximum XOR of two numbers, max XOR with element queries"
      ] },
    { step: 18, name: "Advanced strings", probs: 6, target: "Feb 2028",
      topics: "KMP, Z algorithm, Rabin-Karp",
      subs: [
        "KMP pattern matching, Z algorithm, Rabin-Karp, shortest palindrome"
      ] }
  ],

  milestones: [
    { when: "31 Dec 2026", dsa: 100, other: "Resume v0 + GitHub + LinkedIn ready" },
    { when: "31 Mar 2027", dsa: 250, other: "Project 1 deployed + GSoC submitted" },
    { when: "30 Jun 2027", dsa: 400, other: "2 projects + ML started" },
    { when: "31 Dec 2027", dsa: 650, other: "Internship 2028 interviews/OAs" },
    { when: "31 May 2028", dsa: 850, other: "Internship/GSoC 2028 in hand" },
    { when: "Placements", dsa: 950, other: "Offer in hand" }
  ],

  /* PROJECT QUALITY BAR — flagship banane ka formula */
  bar: [
    "REAL USERS (50+) ya real production pain — 'todo app' nahi.",
    "1 HARD engineering core: scale / ML / real-time / safety.",
    "RELIABILITY: tests + CI/CD + monitoring + uptime story.",
    "METRICS: users, latency, accuracy, uptime — resume pe numbers.",
    "15 min architecture defend kar sako (interview ammo).",
    "Demo video + README with architecture diagram.",
    "STARTUP TEST: kya koi ise paise dekar kharidega?"
  ],

  /* ================= LEARNING TRACKS — har cheez ki apni sheet ================= */
  tracks: [
    {
      id: "aiml", name: "ML & AIML Models", kicker: "track · models", from: "2027-05", to: "2027-09",
      why: "Interviews mein ML fundamentals + AIML roles ki base. Summer 2027 se DSA ke saath parallel.",
      res: [
        { name: "Andrew Ng — ML Specialization", url: "https://www.coursera.org/specializations/machine-learning-introduction" },
        { name: "StatQuest (YouTube)", url: "https://www.youtube.com/@statquest" },
        { name: "Kaggle Learn", url: "https://www.kaggle.com/learn" },
        { name: "Hands-On ML (book)", url: "https://www.oreilly.com/library/view/hands-on-machine-learning/9781098125967/" }
      ],
      qs: [
        "Bias-variance tradeoff explain karo?",
        "Random forest vs XGBoost — kab kya?",
        "Precision vs recall — kab kaunsa matter?",
        "Vanishing gradient problem aur solutions?",
        "Batch normalization kyun use karte hain?",
        "K-means mein K kaise choose karte ho?",
        "L1 vs L2 regularization difference?"
      ],
      sections: [
        { title: "CLASSICAL ML", subs: [
          { title: "1. Regression family", topics: "Linear regression · gradient descent · cost functions · logistic regression · decision boundary", problems: [
            { n: "Andrew Ng — Weeks 1-2 assignments", l: "https://www.coursera.org/specializations/machine-learning-introduction" },
            { n: "StatQuest: Linear regression + gradient descent", l: "https://www.youtube.com/@statquest" },
            { n: "CHALLENGE: Linear regression from scratch (numpy)", tag: "challenge" }
          ]},
          { title: "2. Trees & ensembles", topics: "Decision trees (entropy/gini/pruning) · random forest · bagging · XGBoost · LightGBM · CatBoost", problems: [
            { n: "StatQuest: Decision trees, forests, XGBoost", l: "https://www.youtube.com/@statquest" },
            { n: "Kaggle: Intro to Machine Learning course", l: "https://www.kaggle.com/learn/intro-to-machine-learning" },
            { n: "XGBoost: official get-started tutorial", l: "https://xgboost.readthedocs.io/en/stable/get_started.html" }
          ]},
          { title: "3. Core algorithms", topics: "SVM + kernel trick · KNN · Naive Bayes · K-means · hierarchical · DBSCAN · PCA · t-SNE", problems: [
            { n: "StatQuest: SVM, K-means, PCA", l: "https://www.youtube.com/@statquest" },
            { n: "Kaggle: Intermediate Machine Learning", l: "https://www.kaggle.com/learn/intermediate-machine-learning" },
            { n: "CHALLENGE: K-means clustering from scratch", tag: "challenge" }
          ]},
          { title: "4. Evaluation & practice", topics: "Metrics (precision/recall/F1/ROC-AUC) · cross-validation · learning curves · feature engineering · imbalanced data · hyperparameter tuning", problems: [
            { n: "Kaggle: Feature Engineering course", l: "https://www.kaggle.com/learn/feature-engineering" },
            { n: "sklearn: model evaluation docs", l: "https://scikit-learn.org/stable/modules/model_evaluation.html" },
            { n: "CHALLENGE: End-to-end Kaggle notebook (EDA -> model -> metrics)", tag: "challenge" }
          ]}
        ]},
        { title: "DEEP LEARNING", subs: [
          { title: "5. Neural net fundamentals", topics: "Forward/backprop · activations (ReLU/GELU) · optimizers (SGD/Adam) · dropout · batch norm · early stopping", problems: [
            { n: "3Blue1Brown: Neural networks series", l: "https://www.3blue1brown.com/topics/neural-networks" },
            { n: "Karpathy: micrograd (backprop engine)", l: "https://github.com/karpathy/micrograd" },
            { n: "CHALLENGE: 2-layer NN from scratch (numpy)", tag: "challenge" }
          ]},
          { title: "6. Architectures", topics: "CNNs (ResNet/EfficientNet) · RNN/LSTM/GRU · transformers intuition · positional encoding · transfer learning", problems: [
            { n: "CS231n: CNN course notes", l: "https://cs231n.stanford.edu/" },
            { n: "Karpathy: Let's build GPT (transformer intuition)", l: "https://karpathy.ai/zero-to-hero.html" },
            { n: "CHALLENGE: Fine-tune a pretrained CNN on a custom dataset", tag: "challenge" }
          ]}
        ]}
      ]
    },
    {
      id: "genai", name: "Generative AI & LLMs", kicker: "track · llm", from: "2027-10", to: "2028-02",
      why: "2028 interviews ka hottest topic — LLM internals se lekar production tak.",
      res: [
        { name: "Karpathy — Zero to Hero", url: "https://karpathy.ai/zero-to-hero.html" },
        { name: "Karpathy — Intro to LLMs", url: "https://www.youtube.com/watch?v=zjkBMFhNj_g" },
        { name: "HuggingFace NLP Course", url: "https://huggingface.co/learn/nlp-course" },
        { name: "Anthropic Docs", url: "https://docs.anthropic.com" }
      ],
      qs: [
        "Self-attention mechanism explain karo?",
        "Transformer vs RNN — kyun jeeta?",
        "Temperature aur top-p kya karte hain?",
        "LoRA kaise kaam karta hai internally?",
        "Hallucination reduce kaise karte ho?",
        "LLM ka evaluation kaise karoge?",
        "Fine-tuning vs RAG — kab kya?"
      ],
      sections: [
        { title: "LLM FOUNDATIONS", subs: [
          { title: "1. Transformer deep-dive", topics: "Self-attention · multi-head attention · encoder vs decoder · positional encoding · KV cache", problems: [
            { n: "Jay Alammar: The Illustrated Transformer", l: "https://jalammar.github.io/illustrated-transformer/" },
            { n: "3Blue1Brown: Attention & transformers", l: "https://www.3blue1brown.com/topics/neural-networks" },
            { n: "CHALLENGE: Mini self-attention implement karo (numpy)", tag: "challenge" }
          ]},
          { title: "2. Tokenization & training", topics: "BPE tokenization · vocab · context window · pretraining vs fine-tuning vs in-context learning · scaling laws", problems: [
            { n: "Karpathy: Let's build GPT (full video)", l: "https://karpathy.ai/zero-to-hero.html" },
            { n: "HuggingFace: Tokenizers chapter", l: "https://huggingface.co/learn/nlp-course" },
            { n: "Karpathy: Intro to LLMs (1 hr)", l: "https://www.youtube.com/watch?v=zjkBMFhNj_g" }
          ]},
          { title: "3. Decoding & inference", topics: "Greedy/beam/sampling · temperature · top-p/top-k · KV cache · batching · quantization (GGUF)", problems: [
            { n: "HuggingFace: Generation strategies", l: "https://huggingface.co/docs/transformers/generation_strategies" },
            { n: "CHALLENGE: Sampling comparison notebook (temp/top-p sweep)", tag: "challenge" }
          ]}
        ]},
        { title: "PROMPTING + ALIGNMENT", subs: [
          { title: "4. Prompt engineering", topics: "Zero/few-shot · chain-of-thought · structured outputs · function calling · prompt injection defence", problems: [
            { n: "Anthropic: Prompt engineering docs", l: "https://docs.anthropic.com/en/docs/build-with-claude/prompt-engineering" },
            { n: "OpenAI: Prompting guide", l: "https://platform.openai.com/docs/guides/prompt-engineering" },
            { n: "CHALLENGE: JSON-output quiz app (function calling)", tag: "challenge" }
          ]},
          { title: "5. Fine-tuning & alignment", topics: "SFT · LoRA/QLoRA · RLHF/DPO intuition · data quality · eval golden sets", problems: [
            { n: "HuggingFace: Fine-tuning chapter", l: "https://huggingface.co/learn/nlp-course" },
            { n: "HuggingFace PEFT: LoRA docs", l: "https://huggingface.co/docs/peft" },
            { n: "CHALLENGE: Fine-tune small model on custom dataset (LoRA)", tag: "challenge" }
          ]},
          { title: "6. Production LLM", topics: "Streaming · retries · cost control · caching · LLM-as-judge · observability · guardrails", problems: [
            { n: "Anthropic: Building with Claude docs", l: "https://docs.anthropic.com" },
            { n: "CHALLENGE: Streaming chat UI + token cost counter", tag: "challenge" },
            { n: "CHALLENGE: Eval harness — golden set + scoring", tag: "challenge" }
          ]}
        ]}
      ]
    },
    {
      id: "agents", name: "Agentic AI", kicker: "track · agents", from: "2028-01", to: "2028-05",
      why: "InterviewOS type projects + AI engineering roles ka core. 2028 ka next wave.",
      res: [
        { name: "Anthropic: Building Effective Agents", url: "https://www.anthropic.com/research/building-effective-agents" },
        { name: "LangGraph Docs", url: "https://langchain-ai.github.io/langgraph/" },
        { name: "DeepLearning.AI Short Courses", url: "https://www.deeplearning.ai/short-courses/" },
        { name: "OpenAI Agents SDK", url: "https://openai.github.io/openai-agents-python/" }
      ],
      qs: [
        "Agent vs simple LLM chain — difference?",
        "ReAct pattern kya hai — example do?",
        "Agent ko infinite loop se kaise bachaoge?",
        "Multi-agent kab zaroori hai?",
        "Agent ka evaluation kaise karoge?",
        "Function calling ke failure modes?"
      ],
      sections: [
        { title: "AGENT FUNDAMENTALS", subs: [
          { title: "1. Core patterns", topics: "Agent vs chatbot vs workflow · ReAct · planning + decomposition · reflection", problems: [
            { n: "Anthropic: Building Effective Agents (blog)", l: "https://www.anthropic.com/research/building-effective-agents" },
            { n: "CHALLENGE: ReAct agent from scratch (LLM API + 2 tools)", tag: "challenge" },
            { n: "LangGraph: Quickstart tutorial", l: "https://langchain-ai.github.io/langgraph/" }
          ]},
          { title: "2. Tools & memory", topics: "Function calling schemas · tool validation · short-term vs long-term memory · context management", problems: [
            { n: "OpenAI: Function calling guide", l: "https://platform.openai.com/docs/guides/function-calling" },
            { n: "CHALLENGE: Tool-using agent with 3 tools + memory", tag: "challenge" }
          ]}
        ]},
        { title: "ORCHESTRATION + ENGINEERING", subs: [
          { title: "3. Multi-agent systems", topics: "Supervisor/swarm patterns · state machines · human-in-the-loop · guardrails · MCP protocol", problems: [
            { n: "LangGraph: Multi-agent concepts", l: "https://langchain-ai.github.io/langgraph/concepts/" },
            { n: "MCP: official docs", l: "https://modelcontextprotocol.io" },
            { n: "CHALLENGE: Supervisor agent with 2 sub-agents", tag: "challenge" }
          ]},
          { title: "4. Production agents", topics: "Streaming · retries/timeouts · failure recovery · cost control · task-success evaluation", problems: [
            { n: "OpenAI Agents SDK docs", l: "https://openai.github.io/openai-agents-python/" },
            { n: "CHALLENGE: Agent eval harness (10 tasks, success rate)", tag: "challenge" },
            { n: "CHALLENGE: InterviewOS ka agent loop banao", tag: "challenge" }
          ]}
        ]}
      ]
    },
    {
      id: "rag", name: "RAG Engineering", kicker: "track · retrieval", from: "2028-02", to: "2028-05",
      why: "Har AI interview mein RAG poochha jaata hai — aur projects ka backbone.",
      res: [
        { name: "RAGAS Docs", url: "https://docs.ragas.io" },
        { name: "Pinecone Learning Center", url: "https://www.pinecone.io/learn/" },
        { name: "LangChain RAG Tutorial", url: "https://python.langchain.com/docs/tutorials/rag/" },
        { name: "HuggingFace RAG Course", url: "https://huggingface.co/learn/rag-course" }
      ],
      qs: [
        "RAG vs fine-tuning — kab kya?",
        "Chunk size kaise choose karoge?",
        "Hybrid search kyun use karte hain?",
        "RAG pipeline ka evaluation kaise?",
        "Hallucination RAG ke baad bhi aaye toh?",
        "Retrieval achha nahi — debug kaise karoge?"
      ],
      sections: [
        { title: "RAG BASICS", subs: [
          { title: "1. Ingestion pipeline", topics: "RAG architecture · chunking strategies · embeddings · vector DBs (Chroma/pgvector/Pinecone)", problems: [
            { n: "LangChain: RAG tutorial (end-to-end)", l: "https://python.langchain.com/docs/tutorials/rag/" },
            { n: "HuggingFace: RAG course (free)", l: "https://huggingface.co/learn/rag-course" },
            { n: "CHALLENGE: PDF Q&A bot (ingest -> retrieve -> answer)", tag: "challenge" }
          ]},
          { title: "2. Embeddings & similarity", topics: "Embedding models · cosine vs dot · normalization · dimensional tradeoffs", problems: [
            { n: "Pinecone: What are embeddings", l: "https://www.pinecone.io/learn/vector-embeddings-for-beginners/" },
            { n: "CHALLENGE: Similarity search benchmark notebook", tag: "challenge" }
          ]}
        ]},
        { title: "RETRIEVAL QUALITY", subs: [
          { title: "3. Search strategies", topics: "Dense vs sparse · BM25 · hybrid search · reranking (cross-encoders) · metadata filters", problems: [
            { n: "Pinecone: Hybrid search guide", l: "https://www.pinecone.io/learn/hybrid-search-intro/" },
            { n: "CHALLENGE: Hybrid search + reranker comparison", tag: "challenge" }
          ]},
          { title: "4. Advanced retrieval", topics: "HyDE · query expansion · GraphRAG · agentic RAG · CRAG", problems: [
            { n: "LangGraph: Agentic RAG tutorial", l: "https://langchain-ai.github.io/langgraph/tutorials/rag/langgraph_agentic_rag/" },
            { n: "CHALLENGE: Query transformation ablation study", tag: "challenge" }
          ]}
        ]},
        { title: "PRODUCTION RAG", subs: [
          { title: "5. Evaluation + ops", topics: "RAGAS metrics · recall@k · groundedness · citations · caching · latency · guardrails", problems: [
            { n: "RAGAS: evaluation docs", l: "https://docs.ragas.io" },
            { n: "Anthropic: Contextual retrieval blog", l: "https://www.anthropic.com/news/contextual-retrieval" },
            { n: "CHALLENGE: Cited-answers RAG + RAGAS eval report", tag: "challenge" }
          ]}
        ]}
      ]
    },
    {
      id: "sysd", name: "System Design + LLD", kicker: "track · design", from: "2027-11", to: "2028-05",
      why: "Placements ke design rounds + internship interviews. LLD se HLD tak.",
      res: [
        { name: "Gaurav Sen (YouTube)", url: "https://www.youtube.com/c/GauravSensei" },
        { name: "ByteByteGo", url: "https://bytebytego.com" },
        { name: "Concept & Coding — LLD", url: "https://www.youtube.com/results?search_query=low+level+design+concept+and+coding" },
        { name: "Grokking System Design", url: "https://www.educative.io/courses/grokking-the-system-design-interview" }
      ],
      qs: [
        "URL shortener design karo — 100M URLs.",
        "Rate limiter implement karo (sliding window).",
        "Cache eviction policies — kaunsa kab?",
        "SQL vs NoSQL — decision framework?",
        "Feed system ko scale kaise karoge?",
        "Consistent hashing kyun use karte hain?"
      ],
      sections: [
        { title: "LLD (PEHLE YE)", subs: [
          { title: "1. Principles + patterns", topics: "SOLID · singleton/factory/observer/strategy/decorator · UML class + sequence diagrams", problems: [
            { n: "Concept & Coding: LLD playlist", l: "https://www.youtube.com/results?search_query=low+level+design+concept+and+coding" },
            { n: "CHALLENGE: Rate limiter implement karo (sliding window)", tag: "challenge" },
            { n: "CHALLENGE: 5 patterns ke examples repo banao", tag: "challenge" }
          ]},
          { title: "2. LLD case studies", topics: "Parking lot · BookMyShow · Splitwise · Elevator · Chat system", problems: [
            { n: "CHALLENGE: Parking lot — class diagram + code", tag: "challenge" },
            { n: "CHALLENGE: Splitwise — design + implementation", tag: "challenge" },
            { n: "CHALLENGE: Elevator system — state machine", tag: "challenge" }
          ]}
        ]},
        { title: "HLD BUILDING BLOCKS", subs: [
          { title: "3. Scaling primitives", topics: "Load balancing · caching (Redis/CDN) · SQL vs NoSQL · sharding · replication · queues (Kafka) · rate limiting · consistent hashing · CAP", problems: [
            { n: "Gaurav Sen: System design basics", l: "https://www.youtube.com/c/GauravSensei" },
            { n: "ByteByteGo: System design handbook", l: "https://bytebytego.com/courses/system-design-interview" },
            { n: "Redis docs: eviction policies", l: "https://redis.io/docs/latest/develop/reference/eviction/" }
          ]}
        ]},
        { title: "CASE STUDIES", subs: [
          { title: "4. Classic designs", topics: "URL shortener · Instagram feed · WhatsApp messaging · Uber matching · YouTube streaming", problems: [
            { n: "ByteByteGo: URL shortener design", l: "https://bytebytego.com" },
            { n: "CHALLENGE: Instagram feed design doc likho", tag: "challenge" },
            { n: "CHALLENGE: InterviewOS ka architecture document", tag: "challenge" }
          ]}
        ]}
      ]
    },
    {
      id: "hrprep", name: "HR & Behavioral", kicker: "track · people", from: "2027-12", to: "2029-05",
      why: "Interview ka wo 30% jo log ignore karte hain — aur offer yahin se final hota hai.",
      res: [
        { name: "STAR method guide", url: "https://www.themuse.com/advice/star-interview-method" },
        { name: "Pramp — mock interviews", url: "https://www.pramp.com" }
      ],
      qs: [
        "60-sec intro — record karke suno!",
        "Failure wala STAR story ready hai?",
        "'Why this company' — 3 customized answers?",
        "Unse kya poochhoge? (5 questions)"
      ],
      sections: [
        { title: "STORIES BANK", subs: [
          { title: "1. STAR stories banao", topics: "Intro pitch (60 sec) · failure · team conflict · deadline pressure · quick learning · biggest achievement", problems: [
            { n: "Muse: STAR method guide", l: "https://www.themuse.com/advice/star-interview-method" },
            { n: "CHALLENGE: 60-sec intro record karo (3 takes)", tag: "challenge" },
            { n: "CHALLENGE: 5 STAR stories likho (1 page each)", tag: "challenge" }
          ]}
        ]},
        { title: "CLASSICS + NEGOTIATION", subs: [
          { title: "2. Classic questions", topics: "Tell me about yourself · strengths/weaknesses · why this company · 5 years plan · questions for them", problems: [
            { n: "CHALLENGE: 'Why this company' — 2 customized answers", tag: "challenge" },
            { n: "CHALLENGE: 5 questions jo unse poochhoge", tag: "challenge" }
          ]},
          { title: "3. Offers + negotiation", topics: "Offer comparison (CTC vs role vs learning) · never accept first number · PPO discussion script", problems: [
            { n: "Levels.fyi: negotiation guide", l: "https://www.levels.fyi/blog/salary-negotiation" },
            { n: "CHALLENGE: Apna negotiation script likho", tag: "challenge" }
          ]}
        ]}
      ]
    }
  ],

  /* OPPORTUNITY PREP — kya padhna hai, kaise kya hota hai (alag tab, dashboard saaf) */
  prep: [
    { name: "Google STEP / SWE Intern", when: "Apply: Aug-Oct (SWE) / Nov-Dec (STEP)", rounds: [
      "Resume screening (CGPA + projects + DSA signal)",
      "Online assessment: 2 DSA problems, 90 min (LC medium)",
      "Technical interview 1: DSA (45 min, medium-hard)",
      "Technical interview 2: DSA + Googleyness (45 min)",
      "Hiring committee review"
    ], study: [
      "A2Z Steps 3-16 complete (arrays se DP tak) — LC medium 250+",
      "Patterns: sliding window, binary search, trees, graphs, DP",
      "Communication: approach bolte hue solve karo (voice-out-loud practice)",
      "Googleyness: teamwork STAR stories ready rakho"
    ], tips: [
      "Har problem mein: clarify -> approach -> code -> test -> optimize",
      "2-3 mock interviews zaroor (Pramp/peers) before the real one",
      "Resume projects ke architecture khud explain kar sako aise ready rakho"
    ] },
    { name: "Microsoft Engage (2nd-yr women)", when: "Registration: ~April", rounds: [
      "Resume screening (CGPA 6+, no backlogs)",
      "Test 1: MCQ — DSA, debugging, C++, logical reasoning",
      "Test 2: maths puzzle / descriptive",
      "4-week mentorship + project",
      "Final: direct SWE intern interview ya internship (performance pe)"
    ], study: [
      "A2Z Steps 1-7 strong (basics + arrays + LL + recursion)",
      "MCQ practice: output-based C++, OOP, time complexity",
      "Aptitude: series, puzzles, probability basics",
      "Project pitch ready rakho (InterviewOS jaisa)"
    ], tips: [
      "Registration April mein TURANT bharo — sirf 2nd-year women ke liye, one-time chance",
      "Mentorship phase mein visible raho — wahi interview ka raasta hai"
    ] },
    { name: "TCS CodeVita", when: "Season ~Nov-Dec (pre-qualifier)", rounds: [
      "Round 1 (3 hrs): 6 problems, C/C++/Java/Python only",
      "MockVita (practice round)",
      "Grand finale: live contest"
    ], study: [
      "CP-style DSA: sorting, greedy, strings, number theory, backtracking",
      "Speed practice: purani CodeVita problems solve karo",
      "Time management: easy problems pehle, 30 min rule"
    ], tips: [
      "Top performers ko TCS hiring interview ka shortcut",
      "Eligibility: 2027-2030 grads — tum eligible ho!"
    ] },
    { name: "TCS iON NQT / Off-campus drives", when: "Cycles year-round (paid NQT ₹599-999)", rounds: [
      "Cognitive: verbal + reasoning + numerical (120 min)",
      "IT: coding + CS MCQs (varies)",
      "Interview: technical + HR"
    ], study: [
      "Aptitude daily 30 min (percentages, series, P&C)",
      "CS core MCQs: OS/DBMS/OOP (CS Core tab!)",
      "Coding: 2 problems in 60 min speed practice",
      "TCS NextStep profile pehle se banao"
    ], tips: [
      "Score 2 saal valid rehta hai — ek baar do, multiple drives mein use",
      "60% / 6.0 CGPA usual cutoff — resume mein sahi likho"
    ] },
    { name: "HackWithInfy (Infosys)", when: "Registration ~Feb (pre-final year)", rounds: [
      "Coding round 1 (3 hrs) + Round 2 (3 hrs) — DSA",
      "Grand Finale: 40-hour hackathon (top 100)",
      "Power Programmer / DSE roles pipeline"
    ], study: [
      "LC medium-hard: graphs, DP, trees — 150+ problems",
      "Speed: 2 medium in 60 min",
      "Hackathon skills: MVP scope + demo (ORBIT tab!)"
    ], tips: [
      "TPO ke through registration — Feb mein link maangwao",
      "Finale mein idea + demo matter karta hai sirf code nahi"
    ] },
    { name: "GSoC (BEYOND tab se linked)", when: "Proposals: March", rounds: [
      "Org selection + contribution period (Feb-Mar)",
      "Proposal + mentor feedback",
      "Selection -> coding period (May-Aug)"
    ], study: [
      "Git/GitHub mastery + ek org ki codebase samajhna",
      "Proposal writing: goals, timeline, deliverables",
      "Ek tech stack deep (C++/Python/JS)"
    ], tips: [
      "Mentor se PEHLE baat = sabse bada factor",
      "Rejected? Free feedback — agle saal record ke saath wapas"
    ] },
    { name: "Hackathons general (SIH, Imagine Cup, ORBIT)", when: "Year-round", rounds: [
      "Registration + idea submission",
      "MVP build (24-48 hrs)",
      "Demo + judging"
    ], study: [
      "20/60/20 rule: problem selection, build, demo",
      "Pitch practice: 3-min demo video",
      "Tech: one stack fast build karne ki aadat"
    ], tips: [
      "Demo bekar = project bekar — practice karo",
      "Team: builder + designer + pitcher (ORBIT tab mein formula)"
    ] },
    { name: "Technical Interviews (generic)", when: "Placement season + internships", rounds: [
      "OA: 2 DSA problems (60-90 min) + MCQs",
      "Tech round 1: DSA + CS core (OS/DBMS/CN/OOP)",
      "Tech round 2: projects deep-dive + LLD",
      "HR: STAR stories + why-us"
    ], study: [
      "DSA: 650+ problems + revision (Striver 79)",
      "CS Core tab: OS/DBMS/CN/OOP — interviews ka 30%",
      "Projects: 15-min architecture explanation ready",
      "HR tab: STAR stories bank"
    ], tips: [
      "Approach loud bolo — silence = rejection risk",
      "Har round ke baad feedback note karo (review tab mein)",
      "Mock interviews: mahine mein 1, season mein weekly"
    ] }
  ],

  /* AI PATH — poora Agentic AI curriculum (9-stage sequence) */
  aipath: [{"no":"00","name":"Developer Toolkit & Data Foundations","window":"Dec 2026 - Apr 2027","note":"Base strong karo — ye sab har jagah kaam aata hai","from":"2026-12","to":"2027-04","groups":[{"title":"0. Developer Toolkit","topics":["Linux & terminal basics","VS Code (shortcuts + debugger)","Git workflows (branch, PR, rebase)","Debugging techniques","Regex basics","AI coding assistants (Copilot / Cursor / Claude Code)","Package managers (pip / npm)","Testing mindset (unit tests likhne ki aadat)"]},{"title":"0b. Data Foundations for AI","topics":["Data collection","Web scraping","Data cleaning","Data labeling","Dataset formats (JSONL / CSV / Parquet)","Pandas for data work","Train / validation / test splits","Data privacy basics"]}]},{"no":"01","name":"Programming Foundations","window":"Dec 2026 - May 2027","note":"Is stage ka material: SKILLS tab + CS Core tab","groups":[{"title":"1. Programming Foundations","topics":["Python Fundamentals","Data Types & Data Structures","Functions","Object-Oriented Programming (OOP)","Exception Handling","File Handling","Modules & Packages","Decorators","Iterators & Generators","Type Hinting","Asynchronous Programming (Async/Await)","Multithreading & Multiprocessing","Git & GitHub","SQL & Database Fundamentals"]},{"title":"3. APIs & Backend Development","topics":["HTTP & HTTPS","REST APIs","JSON","API Requests & Responses","Authentication & Authorization","API Keys","OAuth","Webhooks","FastAPI","Backend Fundamentals","Database Integration","Environment Variables"]}],"from":"2026-12","to":"2027-05"},{"no":"02","name":"AI/ML Fundamentals","window":"May - Sep 2027","note":"Is stage ka material: ML & AIML tab (deep dive)","groups":[{"title":"2. Mathematics & Computer Science Fundamentals","topics":["Linear Algebra","Vectors & Matrices","Probability & Statistics","Calculus Basics","Discrete Mathematics","Algorithms & Data Structures","Time & Space Complexity","Graph Theory","Search Algorithms","Optimization Fundamentals"]},{"title":"4. Machine Learning Fundamentals","topics":["Introduction to Machine Learning","Supervised Learning","Unsupervised Learning","Classification","Regression","Clustering","Model Training","Model Testing","Feature Engineering","Model Evaluation","Overfitting & Underfitting","Scikit-learn"]},{"title":"5. Deep Learning Fundamentals","topics":["Neural Networks","Artificial Neural Networks (ANN)","Perceptrons","Activation Functions","Forward Propagation","Backpropagation","Loss Functions","Optimizers","Gradient Descent","PyTorch","TensorFlow Basics"]}],"from":"2027-05","to":"2027-09"},{"no":"03","name":"Generative AI","window":"Oct - Dec 2027","note":"Is stage ka material: GenAI tab (deep dive)","groups":[{"title":"6. Natural Language Processing (NLP)","topics":["Text Preprocessing","Tokenization","Stemming & Lemmatization","Bag of Words","TF-IDF","Word2Vec","GloVe","Word Embeddings","Language Modeling","Sequence Models","RNN","LSTM","GRU"]},{"title":"7. Generative AI Fundamentals","topics":["Artificial Intelligence vs ML vs DL","Generative AI","Generative vs Discriminative Models","Large Language Models (LLMs)","Foundation Models","Multimodal AI","Text Generation","Image Generation","Audio Generation","Video Generation","Open-Source vs Closed-Source Models"]},{"title":"8. Transformer Architecture","topics":["Encoder-Decoder Architecture","Self-Attention","Multi-Head Attention","Query, Key & Value","Positional Encoding","Feed Forward Networks","Transformer Blocks","Masked Attention","Causal Attention","GPT Architecture","BERT Architecture"]}],"from":"2027-10","to":"2027-12"},{"no":"04","name":"LLM Development","window":"Dec 2027 - Feb 2028","note":"Is stage ka material: GenAI tab (LLM sections)","groups":[{"title":"9. Large Language Models (LLMs)","topics":["LLM Architecture","Tokenization","Embeddings","Context Windows","Pre-training","Fine-tuning","Instruction Tuning","Supervised Fine-Tuning (SFT)","RLHF","LoRA","QLoRA","Quantization","Temperature","Top-K Sampling","Top-P Sampling","Model Inference","LLM APIs","Hugging Face Transformers"]},{"title":"10. Prompt Engineering","topics":["Prompt Structure","System Prompts","User Prompts","Role-Based Prompting","Zero-Shot Prompting","Few-Shot Prompting","Chain-of-Thought Prompting","ReAct Prompting","Structured Outputs","Prompt Templates","Prompt Chaining","Prompt Optimization","Output Validation"]},{"title":"11. LLM Application Development","topics":["OpenAI API","Anthropic API","Gemini API","Hugging Face","Model Integration","Function Calling","Tool Calling","Structured Output Generation","Streaming Responses","Conversation Management","Chatbot Development","Model Selection","Token & Cost Management"]}],"from":"2027-12","to":"2028-02"},{"no":"05","name":"Agentic AI Fundamentals","window":"Feb - Mar 2028","note":"Is stage ka material: Agents tab","groups":[{"title":"12. Agentic AI Fundamentals","topics":["Introduction to Agentic AI","AI vs Generative AI vs Agentic AI","AI Agents","Agent Architecture","Agent Lifecycle","Agent Autonomy","Goal-Oriented Agents","Agent Reasoning","Planning","Decision Making","Task Decomposition","Autonomous Execution","Reflection","Self-Correction","Feedback Loops"]},{"title":"13. Core Agent Architecture","topics":["Perception","Reasoning Engine","Planning Engine","Execution Engine","Memory","Tools","Actions","State Management","Context Management","Agent Orchestration","Control Flow","Agent Communication"]}],"from":"2028-02","to":"2028-03"},{"no":"06","name":"Agent Development","window":"Mar - May 2028","note":"Is stage ka material: Agents tab + RAG tab","groups":[{"title":"14. Agent Reasoning & Design Patterns","topics":["ReAct (Reason + Act)","Plan-and-Execute","Reflection Pattern","Reflexion","Tool-Calling Pattern","Sequential Workflows","Parallel Workflows","Conditional Workflows","Routing","Orchestrator-Worker Pattern","Evaluator-Optimizer Pattern","Human-in-the-Loop","Multi-Step Reasoning","Error Handling & Recovery"]},{"title":"15. Agent Memory Systems","topics":["Short-Term Memory","Long-Term Memory","Working Memory","Episodic Memory","Semantic Memory","Procedural Memory","Conversation History","Persistent Memory","Vector Memory","Memory Retrieval","Memory Management","Context Window Management"]},{"title":"16. Retrieval-Augmented Generation (RAG)","topics":["RAG Fundamentals","Document Loading","Document Parsing","Text Chunking","Chunking Strategies","Embedding Models","Vector Embeddings","Vector Databases","Similarity Search","Semantic Search","Keyword Search","Hybrid Search","Reranking","Metadata Filtering","Query Transformation","RAG Evaluation","Agentic RAG","Adaptive RAG","Corrective RAG","Graph RAG"]},{"title":"17. Vector Databases & Knowledge Systems","topics":["Vector Database Fundamentals","FAISS","ChromaDB","Pinecone","Weaviate","Milvus","Approximate Nearest Neighbors (ANN)","Knowledge Graphs","Graph Databases","Knowledge Representation","Graph-Based Retrieval"]},{"title":"18. Agent Tools & Integrations","topics":["Function Calling","Custom Tool Development","API Integration","Database Integration","Web Search","Browser Automation","File Operations","Code Execution","Email Integration","Calendar Integration","External Tool Integration","Model Context Protocol (MCP)","MCP Servers","MCP Clients","MCP Tools","MCP Resources","MCP Prompts"]}],"from":"2028-03","to":"2028-05"},{"no":"07","name":"Frameworks","window":"May - Jun 2028","note":"Is stage ka material: Agents tab (frameworks)","groups":[{"title":"19. Agentic AI Frameworks","topics":["LangChain","LangGraph","LlamaIndex","CrewAI","Microsoft AutoGen","Semantic Kernel","OpenAI Agents SDK","Hugging Face smolagents","Framework Comparison","Workflow Orchestration"]},{"title":"20. Single-Agent Systems","topics":["Single-Agent Architecture","Tool-Using Agents","Reasoning Agents","Planning Agents","Research Agents","Coding Agents","Browser Agents","Data Analysis Agents","Customer Support Agents","Autonomous Task Execution"]}],"from":"2028-05","to":"2028-06"},{"no":"08","name":"Advanced Agent Systems","window":"Jun - Jul 2028","note":"Is stage ka material: Agents tab (advanced)","groups":[{"title":"21. Multi-Agent Systems","topics":["Multi-Agent Architecture","Agent Collaboration","Agent Communication","Role-Based Agents","Agent Handoffs","Supervisor Architecture","Hierarchical Agents","Sequential Agent Teams","Parallel Agent Teams","Collaborative Problem Solving","Conflict Resolution","Shared Memory","Multi-Agent Orchestration"]},{"title":"22. Advanced Agentic AI","topics":["Autonomous AI Systems","Self-Reflective Agents","Planning Algorithms","Graph-Based Workflows","Agentic Search","Computer-Using Agents","Browser-Using Agents","Coding Agents","Voice Agents","Multimodal Agents","Vision-Language Models (VLMs)","Long-Term Autonomous Agents","Multi-Agent Collaboration","Agent Swarms"]}],"from":"2028-06","to":"2028-07"},{"no":"09","name":"Production & Research","window":"Jul - Sep 2028","note":"Is stage ka material: Sys Design + deployment","groups":[{"title":"23. Agent Evaluation & Testing","topics":["Agent Evaluation","Task Completion Rate","Tool-Calling Accuracy","Reasoning Evaluation","Response Quality","Reliability Testing","LLM-as-a-Judge","RAG Evaluation","Benchmarking","Unit Testing","Integration Testing","End-to-End Testing","Agent Simulation","Regression Testing"]},{"title":"24. AI Safety & Security","topics":["Responsible AI","AI Ethics","Bias & Fairness","Hallucination Detection","Prompt Injection","Jailbreaking","Data Privacy","Secure Tool Execution","Permission Management","Guardrails","Input Validation","Output Validation","Human Approval","Access Control","Agent Security"]},{"title":"25. Deployment & Production","topics":["FastAPI","Streamlit","Docker","REST API Deployment","Cloud Deployment","AWS / Azure / GCP","Model Serving","GPU Inference","Ollama","vLLM","Model Quantization","State Persistence","Checkpointing","Logging","Monitoring","Tracing & Observability","LLMOps","Cost Optimization","Latency Optimization","Scalability"]},{"title":"26. Advanced Research Areas (bonus)","topics":["Agentic Workflow Optimization","Long-Horizon Planning","Continual Learning","Multi-Agent Reinforcement Learning","AI Agent Benchmarking","World Models","Neuro-Symbolic AI","Hierarchical Planning","Self-Improving Agents","Distributed Agent Systems"]},{"title":"27. AI System Design (interview)","topics":["Chatbot architecture design","RAG system design","Multi-agent platform design","LLM caching & rate limiting","Cost estimation for LLM apps","Scaling inference (batching, queues)","A/B testing AI features","Failure modes & fallbacks","Design-round practice: 'Design X with AI'"]}],"from":"2028-07","to":"2028-09"}],

  /* ELIGIBILITY — key = reminder id ya opportunity ka exact naam */
  eligibility: {
    "step27": { yrs: [1, 2] },
    "icts": { yrs: [3, 4] },
    "jncasr": { yrs: [2, 3, 4] },
    "nqt": { grads: [2027, 2028] },
    "infyse": { grads: [2027] },
    "codevita": { grads: [2027, 2028, 2029, 2030] },
    "hackwithinfy": { yrs: [3, 4], grads: [2028, 2029] },
    "gsolution": {},
    "iitsrfp": { yrs: [2, 3, 4] },
    "cmuriss": { yrs: [3, 4] },
    "charpak": { yrs: [3, 4] },
    "ggscholar": { women: true, yrs: [2, 3] },
    "codehers": { women: true, yrs: [2, 3, 4], cgpa: 7 },
    "sih27": { grads: [2028, 2029, 2030] },
    "gridon": { grads: [2028, 2029, 2030] },
    "Microsoft Engage (2nd-yr women)": { women: true, yrs: [2], grads: [2029] },
    "Google Girl Hackathon": { women: true, grads: [2027, 2028, 2029] },
    "Generation Google Scholarship (APAC)": { women: true, yrs: [2, 3] },
    "Walmart CodeHers": { women: true, yrs: [2, 3, 4], cgpa: 7 },
    "Adobe CoDiva": { women: true, yrs: [2, 3, 4] },
    "Adobe India WIT Scholarship": { women: true, yrs: [2, 3] },
    "GHCI (Grace Hopper India)": { women: true },
    "AICTE Pragati Scholarship": { women: true },
    "SWE Scholarships + Rewriting the Code": { women: true },
    "★ Microsoft Engage (2nd-yr women)": { women: true, yrs: [2], grads: [2029] },
    "★ Google Girl Hackathon": { women: true, grads: [2027, 2028, 2029] },
    "★ Generation Google Scholarship (APAC)": { women: true, yrs: [2, 3] },
    "★ ICTS-TIFR Fellowship (Bengaluru)": { yrs: [3, 4] },
    "★ JNCASR SRFP (Bengaluru)": { yrs: [2, 3, 4] },
    "IIT summer research (SRFP/SFP/SURGE/UGRIA)": { yrs: [2, 3] },
    "CMU RISS / Charpak / Viterbi": { yrs: [3, 4] },
    "Google STEP / ASDI (India)": { yrs: [1, 2] },
    "Microsoft Engage": { yrs: [2] },
    "Google SWE Intern 2028": { yrs: [3], grads: [2029] },
    "Microsoft SWE Intern 2028": { yrs: [3], grads: [2029] },
    "Amazon SDE Intern 2028": { yrs: [3], grads: [2029] },
    "Adobe/Uber/Atlassian/Goldman/JPMC + 10 more": { yrs: [3], grads: [2029] },
    "★ TCS iON NQT (Dec cycle)": { grads: [2027, 2028] },
    "★ Infosys SE — 2027 batch form LIVE": { grads: [2027] },
    "TCS CodeVita S14": { grads: [2027, 2028, 2029, 2030] },
    "HackWithInfy (Infosys)": { yrs: [3, 4], grads: [2028, 2029] },
    "Walmart Sparkathon / CodeHers": { women: true, yrs: [2, 3, 4] },
    "Flipkart GRiD 9.0": { grads: [2028, 2029, 2030] },
    "HackOn with Amazon S7": { grads: [2028, 2029] },
    "Smart India Hackathon 2027": { grads: [2028, 2029, 2030] }
  },

  /* LIVE STATUS — kya abhi sach mein apply khula hai? (verified Dec 2026) */
  liveDefaults: {
    "step27": false,
    "codevita": true,
    "icts": true,
    "jncasr": true,
    "nqt": true,
    "infyse": true
  },

  /* CAREER CALENDAR — dashboard inhe apne month mein khud inject karta hai */
  reminders: [
    { id: "step27", from: "2026-11", to: "2026-12", type: "APPLY", task: "Google STEP/ASDI 2027 — APPLY (mid-Dec deadline!)", link: "https://careers.google.com" },
    { id: "resumev0", from: "2026-12", to: "2026-12", type: "RESUME", task: "Resume v0 banao — ghatiya chalega, bas shuru karo" },
    { id: "gsocorgs", from: "2026-12", to: "2027-01", type: "OPEN", task: "GSoC 2027 ki purani org list padho, 5-8 orgs shortlist", link: "https://summerofcode.withgoogle.com" },
    { id: "lfxspring", from: "2027-01", to: "2027-01", type: "APPLY", task: "LFX spring listings check (mid-Jan) — PRs ke saath apply", link: "https://mentorship.lfx.linuxfoundation.org" },
    { id: "iitsrfp", from: "2027-01", to: "2027-02", type: "APPLY", task: "IIT summer research (SRFP/SFP/SURGE) + JNCASR forms bharo", link: "https://www.iitb.ac.in/en/education/summer-research-fellowship" },
    { id: "icts", from: "2026-12", to: "2026-12", type: "APPLY", task: "★ ICTS-TIFR research fellowship — 15 Dec deadline! (CS area)", link: "https://www.icts.res.in" },
    { id: "nqt", from: "2026-12", to: "2026-12", type: "APPLY", task: "★ TCS iON NQT — registration 14 Dec, test 25 Dec (score 2 saal valid)", link: "https://learn.tcsion.in/NQT/register" },
    { id: "infyse", from: "2026-12", to: "2027-03", type: "APPLY", task: "★ Infosys SE 2027 batch form LIVE — bhar do + TPO ko batao", link: "https://surveys.infosysapps.com/r/a/SEcampusregistration2027batch" },
    { id: "ggscholar", from: "2027-04", to: "2027-05", type: "APPLY", task: "Generation Google Scholarship (women, APAC) — applications ~Apr-May", link: "https://buildyourfuture.withgoogle.com" },
    { id: "codehers", from: "2027-06", to: "2027-07", type: "HACKATHON", task: "Walmart CodeHers + Google Girl Hackathon registrations (women-only)", link: "https://unstop.com" },
    { id: "codevita", from: "2026-12", to: "2026-12", type: "HACKATHON", task: "TCS CodeVita S14 pre-qualifier (Dec) + ICPC Amritapuri (1-2 Jan)", link: "https://codevita.tcsapps.com" },
    { id: "jncasr", from: "2027-01", to: "2027-01", type: "APPLY", task: "★ JNCASR SRFP — 15 Jan deadline (₹12.5k/month) + CMU RISS (~21 Jan)", link: "https://www.jncasr.ac.in/academic/fandeprogrammes/srfp/" },
    { id: "imaginecup", from: "2027-02", to: "2027-02", type: "HACKATHON", task: "Imagine Cup 2027 — applications CLOSE 28 Feb (startup-style)", link: "https://imaginecup.microsoft.com" },
    { id: "hackwithinfy", from: "2028-02", to: "2028-02", type: "HACKATHON", task: "HackWithInfy 2028 registration opens (~Feb) — 2029 batch ke liye! TPO se link mangwao", link: "https://www.hackwithinfy.com" },
    { id: "tcsnqt29", from: "2028-05", to: "2028-12", type: "APPLY", task: "TCS NQT + off-campus drives — 2029 batch cycles (expect mid-2028). NextStep profile pehle se ready rakho.", link: "https://nextstep.tcs.com" },
    { id: "infyse29", from: "2028-06", to: "2028-12", type: "APPLY", task: "Infosys SP/DSE/SE off-campus — 2029 batch forms (watch careers page)", link: "https://www.infosys.com/careers" },
    { id: "gsolution", from: "2027-03", to: "2027-04", type: "HACKATHON", task: "Google Solution Challenge — registration + prototype (spring window)", link: "https://developers.google.com/community/solution-challenge" },
    { id: "gsocchats", from: "2027-02", to: "2027-02", type: "OPEN", task: "GSoC orgs announced (~19 Feb) — chats join + intro + good-first-issue" },
    { id: "portfolio", from: "2027-02", to: "2027-02", type: "BUILD", task: "Portfolio site LIVE karo (Vercel)" },
    { id: "firstpr", from: "2027-02", to: "2027-02", type: "OPEN", task: "FIRST open-source PR land karo (docs/bug se start)" },
    { id: "gsoc27prop", from: "2027-03", to: "2027-03", type: "APPLY", task: "GSoC 2027 proposal SUBMIT (16-31 Mar) — 3 din pehle!", link: "https://summerofcode.withgoogle.com" },
    { id: "engage27", from: "2027-04", to: "2027-04", type: "APPLY", task: "Microsoft Engage 2027 registration (~April) — sirf 2nd yr ke liye!", link: "https://careers.microsoft.com" },
    { id: "lfxsummer", from: "2027-04", to: "2027-04", type: "APPLY", task: "LFX summer listings (mid-Apr) — apply with PRs" },
    { id: "interviewos", from: "2027-04", to: "2027-05", type: "BUILD", task: "InterviewOS pre-work: spec + wireframes + LLM API basics" },
    { id: "gridon", from: "2027-06", to: "2027-07", type: "HACKATHON", task: "Flipkart GRiD + Amazon HackOn registrations", link: "https://devfolio.co" },
    { id: "resumev1", from: "2027-06", to: "2027-06", type: "RESUME", task: "Resume v1 — projects + GSoC/OSS add karo (30 June)" },
    { id: "resumev2", from: "2027-08", to: "2027-08", type: "RESUME", task: "Resume v2 — application-ready banao (isise internships apply!)" },
    { id: "intern28", from: "2027-08", to: "2027-10", type: "APPLY", task: "INTERNSHIP 2028 APPLICATIONS — Google/Microsoft/Amazon week-1 + referrals", link: "https://www.linkedin.com/jobs" },
    { id: "sih27", from: "2027-08", to: "2027-09", type: "HACKATHON", task: "SIH registration + team banao", link: "https://sih.gov.in" },
    { id: "oaseason", from: "2027-10", to: "2027-11", type: "LEARN", task: "OA practice: timed sets + aptitude + CS MCQs" },
    { id: "mocks", from: "2027-11", to: "2027-12", type: "LEARN", task: "Mock interviews biweekly + starred problems revision" },
    { id: "gsoc28orgs", from: "2028-02", to: "2028-02", type: "OPEN", task: "GSoC 2028 orgs — contribute + proposal plan" },
    { id: "gsoc28prop", from: "2028-03", to: "2028-03", type: "APPLY", task: "GSoC 2028 proposal submit" },
    { id: "tr-aiml", from: "2027-05", to: "2027-09", type: "LEARN", task: "ML & AIML track chalu — models + DL (checklist: LEARN > ML & AIML)" },
    { id: "tr-sysd", from: "2027-11", to: "2028-05", type: "LEARN", task: "System Design + LLD track chalu (checklist: LEARN > Sys Design)" },
    { id: "tr-hr", from: "2027-12", to: "2029-05", type: "LEARN", task: "HR & Behavioral prep — STAR stories bank banao" },
    { id: "tr-genai", from: "2027-10", to: "2028-02", type: "LEARN", task: "GENERATIVE AI track chalu — transformers + LLMs (checklist: LEARN > GenAI)" },
    { id: "tr-agents", from: "2028-01", to: "2028-05", type: "LEARN", task: "AGENTIC AI track chalu — ReAct + tools (checklist: LEARN > Agents)" },
    { id: "tr-rag", from: "2028-02", to: "2028-05", type: "LEARN", task: "RAG Engineering track chalu (checklist: LEARN > RAG)" },
    { id: "placement", from: "2028-07", to: "2028-10", type: "APPLY", task: "PLACEMENT SEASON — 15-20 apps/week + referrals + mocks" },
    { id: "resumevf", from: "2028-07", to: "2028-07", type: "RESUME", task: "Resume v-final (placement version) + portfolio polish" },
    { id: "sk-web", from: "2027-01", to: "2027-02", type: "LEARN", task: "Web dev basics complete (HTML/CSS/JS) — Project 1 ki base" },
    { id: "sk-backend", from: "2027-03", to: "2027-05", type: "LEARN", task: "Backend (Node/FastAPI) + SQL + deploy seekho" },
    { id: "sk-python", from: "2027-05", to: "2027-07", type: "LEARN", task: "Python + NumPy/Pandas — AIML track shuru", link: "https://cs50.harvard.edu/python/" },
    { id: "sk-oopdbms", from: "2027-06", to: "2027-09", type: "LEARN", task: "OOP + DBMS/SQL (CS core) — interviews ka 30%", link: "https://leetcode.com/studyplan/top-sql-50/" },
    { id: "sk-ml", from: "2027-07", to: "2027-11", type: "LEARN", task: "ML basics (Andrew Ng) + DL intro", link: "https://www.coursera.org/specializations/machine-learning-introduction" },
    { id: "sk-oscN", from: "2027-09", to: "2027-12", type: "LEARN", task: "OS + Computer Networks — interview topics finish" },
    { id: "sk-lld", from: "2028-01", to: "2028-02", type: "LEARN", task: "LLD: SOLID + design patterns" },
    { id: "sk-sysdesign", from: "2028-03", to: "2028-04", type: "LEARN", task: "System design basics (Gaurav Sen)", link: "https://www.youtube.com/c/GauravSensei" },
    { id: "sk-posta2z", from: "2028-04", to: "2028-06", type: "LEARN", task: "Post-A2Z: Striver 79 + company-tagged + weekly mocks", link: "https://takeuforward.org/interview-experience/strivers-79-last-moment-dsa-sheet/" }
  ],

  /* STARTUP-GRADE FLAGSHIP BLUEPRINTS */
  flagship: [
    {
      name: "InterviewOS — AI mock interviews",
      pitch: "AI interviewer jo DSA + HR + LLD leta hai, structured feedback aur readiness score deta hai.",
      problem: "90% students akela practice karte hain — honest, structured feedback kahin nahi.",
      hard: "Adaptive follow-ups + evaluation rubric + honest scoring (LLM evals) + voice round.",
      tech: "Next.js + LLM API + Web Speech + Postgres",
      why: "Product thinking + ML evals + full-stack. Startup-ready (interviewing.io ka AI-first India version).",
      win: "Summer 2027 MVP",
      hot: true,
      chosen: true
    },
    {
      name: "CodePrint — code integrity engine",
      pitch: "Assignments ka plagiarism detector: AST + embeddings, part-wise explanation ke saath.",
      problem: "Colleges mein copying common — MOSS purana hai, explainable nahi, India-priced nahi.",
      hard: "10k submissions scale + false-positive control + explainable similarity.",
      tech: "Python, tree-sitter, vector search, FastAPI",
      why: "B2B SaaS for universities. ML + systems depth dono. Interview gold.",
      win: "Sem 5",
      hot: true
    },
    {
      name: "PlacementOS — campus career OS",
      pitch: "College placement ka OS: drives calendar, AI resume-vs-JD scoring, analytics, peer experiences.",
      problem: "Placement info WhatsApp mein scattered — TPO ka manual kaam, students ko signals nahi.",
      hard: "AI gap-analysis scoring + multi-tenant + real scale + scraping maintenance.",
      tech: "Next.js + Postgres + LLM scoring",
      why: "Day-1 REAL users (apna college). B2B startup-able. Full product ownership.",
      win: "Sem 5",
      hot: true
    },
    {
      name: "HealthTriage — voice-first health assistant",
      pitch: "Rural ke liye offline-first, regional-language symptom triage + referral guidance.",
      problem: "Villages mein basic symptom guidance nahi — language + literacy barrier.",
      hard: "Medical safety guardrails + on-device ML + low-literacy UX.",
      tech: "On-device models + voice + offline PWA",
      why: "Impact story = Google/Microsoft impact roles + serious AI engineering.",
      win: "Sem 6-8"
    },
    {
      name: "FlakyGuard — CI reliability devtool",
      pitch: "GitHub Action jo flaky tests detect + quarantine karta hai. OSS-first devtool.",
      problem: "Big tech ka universal pain: flaky tests waste infra + break trust in CI.",
      hard: "Statistical confidence + scale + plugin architecture.",
      tech: "TypeScript, GitHub Actions, stats, dashboards",
      why: "Devtool market proven (Trunk, BuildPulse). OSS -> stars -> GSoC/org relationships.",
      win: "Sem 4-6"
    },
    {
      name: "AgriVoice — farmer advisory",
      pitch: "Photo se crop disease detection + mandi price forecast + regional-language voice advisory.",
      problem: "Farmers ko price/disease info language barrier se door — decisions delayed.",
      hard: "Edge vision model + forecast accuracy + multilingual voice pipelines.",
      tech: "Python, on-device vision, voice, data pipelines",
      why: "Impact + ML engineering depth. Capstone-grade story.",
      win: "Sem 6-8"
    }
  ],

  weeks: [
    { w: "W1", dates: "7-13 Dec 26", dsa: "Step 2: sorting finish (merge, quick)", probs: 10, dev: "GitHub repo 'AEVINITY-tracker' — weekly push (Sunday batch)", career: "Google STEP/ASDI check + resume v0", done: false },
    { w: "W2", dates: "14-20 Dec", dsa: "Step 3: arrays easy (prefix, kadane)", probs: 12, dev: "C++ STL revision", career: "LinkedIn overhaul. 5 connects", done: false },
    { w: "W3", dates: "21-27 Dec", dsa: "Step 3: arrays easy-medium", probs: 12, dev: "Git basics + weekly push (Sunday)", career: "STEP deadline week. Winter internships", done: false },
    { w: "W4", dates: "28 Dec-3 Jan", dsa: "Step 3: arrays medium", probs: 12, dev: "HTML/CSS basics", career: "GSoC 2026 org list -> 5-8 shortlist", done: false },
    { w: "W5", dates: "4-10 Jan 27", dsa: "Step 3: arrays medium-hard", probs: 14, dev: "HTML/CSS pages", career: "Cold DM week: 5 connects", done: false },
    { w: "W6", dates: "11-17 Jan", dsa: "Step 3 finish", probs: 14, dev: "JavaScript basics", career: "LFX spring listings (~mid-Jan)", done: false },
    { w: "W7", dates: "18-24 Jan", dsa: "Step 4: binary search 1D", probs: 12, dev: "JS DOM mini-projects", career: "First LeetCode contest!", done: false },
    { w: "W8", dates: "25-31 Jan", dsa: "Step 4: BS on answers", probs: 12, dev: "Portfolio skeleton", career: "GSoC contributor guides padho", done: false },
    { w: "W9", dates: "1-7 Feb", dsa: "Step 4 finish", probs: 12, dev: "Portfolio hero+projects", career: "GSoC orgs announced! Chats join", done: false },
    { w: "W10", dates: "8-14 Feb", dsa: "Step 5: strings", probs: 10, dev: "Portfolio deploy (Vercel)", career: "Org intro + good-first-issue", done: false },
    { w: "W11", dates: "15-21 Feb", dsa: "Step 6: LL basics", probs: 12, dev: "React basics", career: "FIRST open-source PR. IIT SRFP", done: false },
    { w: "W12", dates: "22-28 Feb", dsa: "Step 6: LL medium", probs: 12, dev: "Project 1 spec", career: "GSoC idea w/ mentor. 2nd PR", done: false },
    { w: "W13", dates: "1-7 Mar", dsa: "Step 6: LL hard", probs: 12, dev: "Project 1: auth + CRUD", career: "Proposal outline", done: false },
    { w: "W14", dates: "8-14 Mar", dsa: "Step 7: recursion", probs: 12, dev: "Project 1: features", career: "Proposal -> mentor feedback", done: false },
    { w: "W15", dates: "15-21 Mar", dsa: "Step 7: backtracking", probs: 12, dev: "Project 1: deploy", career: "GSoC APPLICATIONS OPEN — submit!", done: false },
    { w: "W16", dates: "22-28 Mar", dsa: "Step 7 finish", probs: 12, dev: "README + demo video", career: "Summer startup internships", done: false },
    { w: "W17", dates: "29 Mar-4 Apr", dsa: "Step 8: bit manipulation", probs: 10, dev: "Python basics", career: "PRs continue", done: false },
    { w: "W18", dates: "5-11 Apr", dsa: "Step 9: stacks start", probs: 12, dev: "Python data structures", career: "Microsoft Engage check (~April)", done: false },
    { w: "W19", dates: "12-18 Apr", dsa: "Step 9: monotonic stack", probs: 12, dev: "NumPy basics", career: "LFX summer listings (~mid-Apr)", done: false },
    { w: "W20", dates: "19-25 Apr", dsa: "Step 9 finish", probs: 12, dev: "NumPy + pandas", career: "GSoC results (~late Apr). Plan B", done: false },
    { w: "W21", dates: "26 Apr-2 May", dsa: "Step 10: SW + 2 ptr", probs: 10, dev: "Pandas EDA mini-project", career: "SIH registration/team", done: false },
    { w: "W22", dates: "3-9 May", dsa: "Step 11: heaps", probs: 12, dev: "ML course start", career: "GSoC community bonding", done: false },
    { w: "W23", dates: "10-16 May", dsa: "Step 12: greedy", probs: 12, dev: "Scikit-learn models", career: "Internship/LFX term starts", done: false },
    { w: "W24", dates: "17-23 May", dsa: "Revision: starred problems", probs: 10, dev: "Flagship project spec", career: "Hackathon apps ready", done: false },
    { w: "W25", dates: "24-30 May", dsa: "Step 13: trees begin", probs: 12, dev: "Flagship: prototype", career: "GRiD / HackOn apply", done: false },
    { w: "W26", dates: "31 May-6 Jun", dsa: "Step 13: trees", probs: 12, dev: "Flagship: core build", career: "Resume v1 review", done: false },
    { w: "W27", dates: "3-9 Jul 27", dsa: "Step 12: greedy", probs: 12, dev: "InterviewOS: spec freeze + wireframes", career: "Companies ki list (20) + referral list banao", done: false },
    { w: "W28", dates: "10-16 Jul", dsa: "Step 12: greedy", probs: 12, dev: "InterviewOS: repo + CI + landing", career: "Resume v2 draft (projects + skills add)", done: false },
    { w: "W29", dates: "17-23 Jul", dsa: "Step 13: trees begin", probs: 12, dev: "InterviewOS: LLM API basics + prompts", career: "Resume v2 review (senior se) + LinkedIn", done: false },
    { w: "W30", dates: "24-30 Jul", dsa: "Step 13: trees", probs: 12, dev: "InterviewOS: question bank schema", career: "★ Application pack READY — resume + 20 companies + tracker", done: false },
    { w: "W31", dates: "31 Jul-6 Aug", dsa: "Step 13: trees", probs: 12, dev: "InterviewOS: engine v1", career: "★★ INTERNSHIP APPLICATIONS — Google/Microsoft/Amazon week 1!", done: false },
    { w: "W32", dates: "7-13 Aug", dsa: "Step 13-14: trees + BST", probs: 12, dev: "InterviewOS: evaluation pipeline", career: "10-15 apps + referral DMs daily", done: false },
    { w: "W33", dates: "14-20 Aug", dsa: "Step 14: BST", probs: 12, dev: "InterviewOS: report UI", career: "SIH registration + team; apps continue", done: false },
    { w: "W34", dates: "21-27 Aug", dsa: "Step 15: graphs begin", probs: 12, dev: "InterviewOS: MVP polish", career: "OA practice start (timed sets)", done: false },
    { w: "W35", dates: "28 Aug-3 Sep", dsa: "Step 15: BFS/DFS", probs: 12, dev: "InterviewOS: adaptive follow-ups", career: "SIH round prep; apps continue", done: false },
    { w: "W36", dates: "4-10 Sep", dsa: "Step 15: topo sort", probs: 12, dev: "InterviewOS: voice v1", career: "OA tests + Adobe/Uber hackathons", done: false },
    { w: "W37", dates: "11-17 Sep", dsa: "Step 15: shortest paths", probs: 12, dev: "InterviewOS: readiness dashboard", career: "Interview prep; company-wise DSA", done: false },
    { w: "W38", dates: "18-24 Sep", dsa: "Step 15: DSU + MST", probs: 12, dev: "InterviewOS: reliability week (tests+CI)", career: "Mock interviews start (biweekly)", done: false },
    { w: "W39", dates: "25 Sep-1 Oct", dsa: "Step 15: graphs finish", probs: 12, dev: "InterviewOS: beta prep (30 juniors)", career: "★ Interviews aa rahe hain toh hard revision", done: false },
    { w: "W40", dates: "2-8 Oct", dsa: "Step 16: DP 1D", probs: 12, dev: "InterviewOS: beta launch + AEVINITY posts", career: "OA season peak — timed practice daily", done: false },
    { w: "W41", dates: "9-15 Oct", dsa: "Step 16: DP grids", probs: 12, dev: "Feedback iteration", career: "Interviews + mocks", done: false },
    { w: "W42", dates: "16-22 Oct", dsa: "Step 16: DP subsequences", probs: 12, dev: "Flagship v2 backlog", career: "Rolling companies mein apps + interviews", done: false },
    { w: "W43", dates: "23-29 Oct", dsa: "Step 16: DP strings", probs: 12, dev: "Revision + notes", career: "Interviews + offer tracking", done: false },
    { w: "W44", dates: "30 Oct-5 Nov", dsa: "Step 16: stocks + LIS", probs: 12, dev: "Company-wise practice", career: "★ Offer decisions window — negotiate!", done: false },
    { w: "W45", dates: "6-12 Nov", dsa: "Step 16: partition DP", probs: 12, dev: "LLD basics start", career: "Interviews continue", done: false },
    { w: "W46", dates: "13-19 Nov", dsa: "Step 16 finish", probs: 12, dev: "LLD: 2 designs (parking, splitwise)", career: "GSoC 2028 planning + mocks", done: false },
    { w: "W47", dates: "20-26 Nov", dsa: "Step 17: tries", probs: 12, dev: "LLD: 2 more designs", career: "Interview backlog clear", done: false },
    { w: "W48", dates: "27 Nov-3 Dec", dsa: "Step 17 finish", probs: 12, dev: "System design basics start", career: "★ Target: offer in hand by Jan", done: false },
    { w: "W49", dates: "4-10 Dec", dsa: "Step 18: adv strings", probs: 10, dev: "SD: Gaurav Sen 1-5", career: "Winter internship option (1 month)", done: false },
    { w: "W50", dates: "11-17 Dec", dsa: "Step 18 finish", probs: 10, dev: "SD: case studies", career: "GSoC 2028 org research", done: false },
    { w: "W51", dates: "18-24 Dec", dsa: "Striver 79 revision start", probs: 10, dev: "Project 4 idea (capstone)", career: "Year review draft", done: false },
    { w: "W52", dates: "25-31 Dec", dsa: "Striver 79", probs: 10, dev: "Notes consolidation", career: "★ YEAR REVIEW — offer status + 2028 plan", done: false },
    { w: "W53", dates: "1-7 Jan 28", dsa: "Striver 79 + company-tagged", probs: 10, dev: "LLD: SOLID deep", career: "LFX spring listings; offer finalize", done: false },
    { w: "W54", dates: "8-14 Jan", dsa: "Company-tagged (Google list)", probs: 10, dev: "LLD: design patterns", career: "Rolling interviews", done: false },
    { w: "W55", dates: "15-21 Jan", dsa: "Company-tagged (Microsoft list)", probs: 10, dev: "Capstone spec", career: "Mocks weekly", done: false },
    { w: "W56", dates: "22-28 Jan", dsa: "Weak topics revision", probs: 10, dev: "Capstone build", career: "Interviews", done: false },
    { w: "W57", dates: "29 Jan-4 Feb", dsa: "DP + graphs revision", probs: 10, dev: "Capstone", career: "★ GSoC 2028 orgs (mid-late Feb) — chats join", done: false },
    { w: "W58", dates: "5-11 Feb", dsa: "Trees + LL revision", probs: 10, dev: "Capstone", career: "GSoC PRs land karo", done: false },
    { w: "W59", dates: "12-18 Feb", dsa: "Arrays + BS revision", probs: 10, dev: "Capstone deploy", career: "GSoC idea + mentor discussion", done: false },
    { w: "W60", dates: "19-25 Feb", dsa: "Mock contest (virtual)", probs: 10, dev: "Capstone metrics", career: "Proposal outline", done: false },
    { w: "W61", dates: "26 Feb-3 Mar", dsa: "Company-tagged", probs: 10, dev: "LLD: 2 designs", career: "★ GSoC proposal draft -> mentor feedback", done: false },
    { w: "W62", dates: "4-10 Mar", dsa: "Company-tagged", probs: 10, dev: "SD: 2 case studies", career: "Proposal polish", done: false },
    { w: "W63", dates: "11-17 Mar", dsa: "Revision", probs: 10, dev: "SD: scalability", career: "★ GSoC SUBMIT (16-31 Mar) — 3 din pehle!", done: false },
    { w: "W64", dates: "18-24 Mar", dsa: "Mock interviews 2x", probs: 10, dev: "Capstone final", career: "Interviews", done: false },
    { w: "W65", dates: "25-31 Mar", dsa: "Weak areas", probs: 10, dev: "Pre-internship prep", career: "GSoC results wait (~late Apr)", done: false },
    { w: "W66", dates: "1-7 Apr", dsa: "Revision + mocks", probs: 10, dev: "Company stack pre-learn", career: "Internship onboarding prep", done: false },
    { w: "W67", dates: "8-14 Apr", dsa: "Company-specific prep", probs: 8, dev: "Team docs/stack padho", career: "GSoC results", done: false },
    { w: "W68", dates: "15-21 Apr", dsa: "Light: 1-2 problems/day", probs: 8, dev: "Dev env setup", career: "PPO goals draft (30-60-90)", done: false },
    { w: "W69", dates: "22-28 Apr", dsa: "Light practice", probs: 8, dev: "Internship pre-work", career: "Week-1 plan ready", done: false },
    { w: "W70", dates: "29 Apr-5 May", dsa: "★ Internship/GSoC BEGINS", probs: 6, dev: "First PR / first task ship", career: "PPO playbook: first week", done: false },
    { w: "W71", dates: "6-12 May", dsa: "1-2/day maintenance", probs: 8, dev: "Own small task", career: "Har week impact document", done: false },
    { w: "W72", dates: "13-19 May", dsa: "1/day", probs: 7, dev: "Deliverable 1", career: "Feedback maango (explicitly)", done: false },
    { w: "W73", dates: "20-26 May", dsa: "1/day", probs: 7, dev: "Deliverable 2", career: "Mentor 1:1", done: false },
    { w: "W74", dates: "27 May-2 Jun", dsa: "1/day", probs: 7, dev: "Own feature end-to-end", career: "Impact doc + visible demo", done: false },
    { w: "W75", dates: "3-9 Jun", dsa: "1/day", probs: 7, dev: "Feature continue", career: "GSoC midterm prep (agar GSoC)", done: false },
    { w: "W76", dates: "10-16 Jun", dsa: "1/day", probs: 7, dev: "Deliverable 3", career: "Feedback round 2", done: false },
    { w: "W77", dates: "17-23 Jun", dsa: "1/day", probs: 7, dev: "Feature wrap + docs", career: "PPO discussion start", done: false },
    { w: "W78", dates: "24-30 Jun", dsa: "Interview revision", probs: 7, dev: "Final demo prep", career: "★ Internship wrap -> PPO decision", done: false },
    { w: "P1", dates: "Jul-Aug 2028", dsa: "Company-wise + weekly mocks", probs: 12, dev: "Resume v-final + portfolio polish", career: "★★ PLACEMENT SEASON: 15-20 apps/week + referrals + on-campus (if any)", done: false },
    { w: "P2", dates: "Sep-Oct 2028", dsa: "Daily interview practice", probs: 10, dev: "System design + LLD revision", career: "Interviews + offers + negotiation", done: false },
    { w: "P3", dates: "Nov-Dec 2028", dsa: "Weak areas + revision", probs: 8, dev: "Capstone project", career: "Remaining drives + best offer decide", done: false },
    { w: "P4", dates: "Jan-May 2029", dsa: "Light revision", probs: 5, dev: "Capstone + freelancing explore", career: "Pre-joining skills + GRADUATION!", done: false }
  ],

  months: [
    { m: "Dec 2026", dsa: "Sorting + arrays start. 100 total.", career: "STEP/ASDI apply (mid-Dec!). Resume v0.", win: "Google STEP India: Nov-mid Dec" },
    { m: "Jan 2027", dsa: "Arrays + binary search.", career: "LinkedIn + GSoC org shortlist.", win: "LFX spring: mid-Jan" },
    { m: "Feb 2027", dsa: "BS finish + strings + LL.", career: "GSoC chats + first PR. IIT SRFP.", win: "GSoC orgs: ~mid-late Feb" },
    { m: "Mar 2027", dsa: "LL finish + recursion.", career: "GSoC proposal + SUBMIT.", win: "GSoC apps: ~16-31 Mar" },
    { m: "Apr 2027", dsa: "Recursion + bits + stacks.", career: "Microsoft Engage. LFX summer.", win: "GSoC results: ~late Apr" },
    { m: "May 2027", dsa: "Stacks + SW + heaps.", career: "Summer internship / build sprint.", win: "GSoC coding: ~late May" },
    { m: "Jun 2027", dsa: "Heaps + greedy.", career: "GRiD/HackOn registrations.", win: "GRiD/HackOn: Jun-Jul" },
    { m: "Jul 2027", dsa: "Greedy + trees. 450+.", career: "Resume v2. Flagship project spec.", win: "Kuch companies jaldi kholti hain" },
    { m: "Aug 2027", dsa: "Trees.", career: "INTERNSHIP APPLICATIONS OPEN — week 1 apply!", win: "Big-tech apps: Aug-Oct" },
    { m: "Sep 2027", dsa: "Trees + BST.", career: "10-15 apps/week. SIH, Adobe.", win: "SIH rounds" },
    { m: "Oct 2027", dsa: "Graphs.", career: "OA season. Company-wise DSA.", win: "OA peak" },
    { m: "Nov 2027", dsa: "Graphs finish.", career: "Interviews + mocks.", win: "Interview season" },
    { m: "Dec 2027", dsa: "DP. 650+.", career: "Negotiation + GSoC 2028 research.", win: "Target: offer by Jan" },
    { m: "Jan 2028", dsa: "DP continue.", career: "Offer in hand. LFX spring.", win: "LFX: mid-Jan" },
    { m: "Feb 2028", dsa: "Tries + adv strings.", career: "GSoC 2028 contribute.", win: "GSoC orgs: mid-late Feb" },
    { m: "Mar 2028", dsa: "Revision + company-tagged.", career: "GSoC 2028 proposal.", win: "GSoC apps: ~16-31 Mar" },
    { m: "Apr 2028", dsa: "Mocks 2x/week.", career: "Internship onboarding prep.", win: "End-sem exams" },
    { m: "May 2028", dsa: "1/day maintenance.", career: "PPO playbook: first week.", win: "Summer internship" },
    { m: "Jun 2028", dsa: "Light revision.", career: "Weekly impact doc. Feedback.", win: "GSoC midterm: early Jul" },
    { m: "Jul 2028", dsa: "Company-wise restart.", career: "PPO decision. PLACEMENTS BEGIN.", win: "Off-campus drives" },
    { m: "Aug 2028", dsa: "Company-tagged + mocks.", career: "15-20 apps/week + referrals.", win: "Peak season" },
    { m: "Sep 2028", dsa: "Daily interview practice.", career: "Interviews. Offers.", win: "" },
    { m: "Oct 2028", dsa: "Weak areas.", career: "Remaining drives + negotiate.", win: "Most offers by Nov" },
    { m: "Nov 2028", dsa: "Maintenance.", career: "Niche + AIML roles.", win: "" },
    { m: "Dec 2028", dsa: "Maintenance.", career: "Wrap. Best offer decide.", win: "" },
    { m: "Jan 2029", dsa: "Light CP.", career: "Pre-joining skills.", win: "" },
    { m: "Feb 2029", dsa: "Revision.", career: "System design depth.", win: "" },
    { m: "Mar 2029", dsa: "Optional.", career: "First 90 days network.", win: "" },
    { m: "Apr 2029", dsa: "-", career: "Graduation + joining.", win: "End sem" },
    { m: "May 2029", dsa: "DONE", career: "Graduate + join. Learn forever.", win: "Graduation" }
  ],

  apply: [
    { name: "Google STEP / ASDI (India)", what: "2nd-yr summer internship, Google brand", window: "India: Nov - mid Dec", by: "DEC 2026 — abhi!", strategy: "Google Careers + university forms. Resume + transcript ready.", link: "https://careers.google.com", hot: true },
    { name: "Microsoft Engage", what: "Mentorship + project -> SWE intern interview. Sirf 2nd yr!", window: "Registration ~April", by: "Apr 2027", strategy: "Resume shortlist -> 2 tests (DSA MCQ + puzzle).", link: "https://careers.microsoft.com", hot: true },
    { name: "GSoC 2027", what: "Google-branded open source + stipend", window: "Proposals: 2nd half Mar", by: "Mar 2027", strategy: "Dec-Jan se org engagement + PRs. Proposal khud likho.", link: "https://summerofcode.withgoogle.com", hot: true },
    { name: "LFX Mentorship", what: "Mentored open source. GSoC warm-up", window: "Listings: mid-Jan/Apr/Jul", by: "Jan 2027", strategy: "1-2 PRs karke apply.", link: "https://mentorship.lfx.linuxfoundation.org", hot: true },
    { name: "IIT/IISc research internships", what: "Research + stipend + LOR", window: "Dec-Feb", by: "Jan-Feb 2027", strategy: "Official portals + professor cold email.", link: "https://www.iitb.ac.in/en/education/summer-research-fellowship" },
    { name: "Startup internships", what: "Real work, PPO chance", window: "Rolling Jan-Apr", by: "Feb-Apr 2027", strategy: "LinkedIn DMs to founders, Wellfound.", link: "https://wellfound.com" },
    { name: "Outreachy", what: "Paid OSS internship", window: "~Feb-Mar, ~Sep-Oct", by: "Feb 2027", strategy: "Strong first contributions.", link: "https://www.outreachy.org" },
    { name: "Google SWE Intern 2028", what: "Dream internship. PPO possible", window: "Aug-Oct 2027 (rolling!)", by: "SEP 2027", strategy: "Opening week apply + alumni referral.", link: "https://careers.google.com", hot: true },
    { name: "Microsoft SWE Intern 2028", what: "PPO-friendly", window: "Aug-Oct 2027", by: "SEP 2027", strategy: "Career page + on-campus + referral.", link: "https://careers.microsoft.com", hot: true },
    { name: "Amazon SDE Intern 2028", what: "Volume zyada. LP matter", window: "Jul-Nov 2027", by: "AUG 2027", strategy: "amazon.jobs + referral. STAR stories.", link: "https://www.amazon.jobs" },
    { name: "Adobe/Uber/Atlassian/Goldman/JPMC + more", what: "Top product + fintech", window: "Aug-Dec 2027", by: "Sep-Dec 2027", strategy: "Career pages + referrals + hackathon routes.", link: "https://www.linkedin.com/jobs" },
    { name: "★ ICTS-TIFR Fellowship (Bengaluru)", what: "Research internship — CS is a listed area! Stipend + accommodation.", window: "Deadline 15 Dec 2026!", by: "DEC 2026 — abhi!", strategy: "3rd-yr+ (exceptional 2nd-yr bhi try kar sakte ho). Referees by 31 Dec.", link: "https://www.icts.res.in", hot: true },
    { name: "★ JNCASR SRFP (Bengaluru)", what: "2-month research fellowship — ₹12,500/month + travel.", window: "Deadline 15 Jan 2027", by: "JAN 2027", strategy: "65% X/XII core + 60% sems. Referee ko PEHLE batao (auto-email jaati hai).", link: "https://www.jncasr.ac.in/academic/fandeprogrammes/srfp/", hot: true },
    { name: "IIT summer research (SRFP/SFP/SURGE/UGRIA)", what: "₹6-15k/month research internships at IITs + strong LOR.", window: "Dec-Feb (har IIT alag)", by: "FEB 2027", strategy: "IIT Bombay SRFP, IIT Madras SFP (opens Feb, ₹15k), Kanpur SURGE, Delhi UGRIA. Cold email professors bhi.", link: "https://www.iitb.ac.in/en/education/summer-research-fellowship" },
    { name: "CMU RISS / Charpak / Viterbi", what: "International research internships (US/France).", window: "Nov-Jan deadlines", by: "JAN 2027", strategy: "CMU RISS (~21 Jan), Charpak France (~Jan), Viterbi (~Dec). Resume + LOR strong rakho.", link: "https://riss.ri.cmu.edu/apply" },
    { name: "Mitacs Globalink (Canada)", what: "Funded research summer — AICTE route RENEWED (2028 cohort ke liye).", window: "Next call ~mid-2027 (for 2028)", by: "SEP 2027", strategy: "2027 call closed. 70% CGPA. Watch mitacs.ca in summer 2027.", link: "https://www.mitacs.ca" },
    { name: "DAAD WISE (Germany)", what: "Abhi DORMANT — koi current call nahi (Dec 2026).", window: "Not available", by: "Watch DAAD India", strategy: "DAAD India ki official site check karte raho — aggregator blogs ki deadlines fake hain.", link: "https://www.daad.de" }
  ],

  hackathons: [
    { name: "TCS CodeVita S14", when: "Pre-qualifier Dec 2026", from: "2026-11", to: "2026-12", why: "CP contest + TCS hiring pipeline. Season 14 LIVE hai.", link: "https://codevita.tcsapps.com" },
    { name: "ICPC India Regionals", when: "Dec-Jan (Amritapuri 1-2 Jan 2027)", from: "2026-12", to: "2027-01", why: "Team CP contest — resume gold + maza bhi.", link: "https://indiaicpc.in" },
    { name: "Microsoft Imagine Cup 2027", when: "Applications close 28 Feb 2027!", from: "2027-02", to: "2027-02", why: "Ab startup-style (Student Startup category). $250k + $1M credits.", hot: true, link: "https://imaginecup.microsoft.com" },
    { name: "HackWithInfy (Infosys)", when: "Registration ~6 Feb 2027 (2028 batch!)", from: "2027-02", to: "2027-02", why: "Pre-final year ke liye — Power Programmer pipeline. TPO se link mangwao.", hot: true, link: "https://www.hackwithinfy.com" },
    { name: "Google Solution Challenge", when: "Registration Mar-Apr (GDG India edition)", from: "2027-03", to: "2027-04", why: "Google brand + ₹10L India prize pool. 2027 AUR 2028 dono!", hot: true, link: "https://developers.google.com/community/solution-challenge" },
    { name: "TechGig Code Gladiators", when: "Mar-May", from: "2027-03", to: "2027-05", why: "India ki sabse badi coding series.", link: "https://www.techgig.com/codegladiators" },
    { name: "HackOn with Amazon S7", when: "Registration closes ~late May; hackathon Jun", from: "2027-05", to: "2027-06", why: "PPI at Amazon. CGPA 6.5+; 2028 grads eligible!", hot: true, link: "https://unstop.com" },
    { name: "Flipkart GRiD 9.0", when: "Opens mid-Jun (19 Jun-12 Jul pattern)", from: "2027-06", to: "2027-07", why: "Internship + SDE pipeline. Individual registration.", hot: true, link: "https://unstop.com" },
    { name: "Walmart Sparkathon / CodeHers", when: "Jun-Aug", from: "2027-06", to: "2027-08", why: "Retail tech innovation + women-only CodeHers.", link: "https://careers.walmart.com" },
    { name: "Amazon ML Challenge", when: "~Sep (real Amazon dataset)", from: "2027-09", to: "2027-09", why: "ML track + Amazon pipeline.", link: "https://unstop.com" },
    { name: "Smart India Hackathon 2027", when: "Problems Aug; nominations Sep-Oct", from: "2027-08", to: "2027-10", why: "Team of 6 (1 woman mandatory) + college SPOC route.", hot: true, link: "https://sih.gov.in" },
    { name: "Hacktoberfest", when: "October yearly", from: "2027-10", to: "2027-10", why: "OSS sprint. GSoC warm-up.", link: "https://hacktoberfest.com" },
    { name: "MLH season + Devfolio weekends", when: "Nov-Mar season + year-round", rolling: true, why: "Practice + tier-1 network. Sem mein 1.", link: "https://mlh.io" },
    { name: "Kaggle Competitions", when: "Year-round", rolling: true, why: "AIML roles ka proof. Monthly 1.", hot: true, link: "https://www.kaggle.com/competitions" }
  ],

  /* SKILLS — placement ke liye DSA se AAGE ka poora plan (timing + kaise + PROOF) */
  skills: [
    { track: "BUILD · Web Dev -> Products", items: [
      { t: "Git & GitHub (in depth)", res: "Kunal Kushwaha (YouTube)", url: "https://www.youtube.com/watch?v=apGV9Kg7ics", from: "2026-12", to: "2026-12",
        how: "2-ghante ka course dekho + Sunday ko batch mein push (daily pressure nahi, commit messages practice).",
        proof: "GitHub pe 30+ meaningful commits + 1 merged PR + clean profile README." },
      { t: "HTML + CSS basics", res: "freeCodeCamp RWD", url: "https://www.freecodecamp.org/learn/2022/responsive-web-design/", from: "2027-01", to: "2027-01",
        how: "FCC Responsive Web Design ke 5 projects banao (tribute page, survey form, product landing...).",
        proof: "3 pages deployed (GitHub Pages) + FCC certificate link resume pe." },
      { t: "JavaScript (ES6 + DOM)", res: "javascript.info", url: "https://javascript.info", from: "2027-02", to: "2027-02",
        how: "javascript.info chapters 1-11 + roz 1 mini-project (calculator, todo, quiz...).",
        proof: "GitHub repo 'js-projects' with 10 working mini apps." },
      { t: "React basics", res: "react.dev tutorial", url: "https://react.dev/learn", from: "2027-04", to: "2027-04",
        how: "Official tutorial complete + ek real app clone (weather/todo with API).",
        proof: "1 React app deployed on Vercel + README with screenshots." },
      { t: "Backend + SQL", res: "FastAPI/Express docs", url: "https://fastapi.tiangolo.com", from: "2027-04", to: "2027-05",
        how: "CRUD API + JWT auth + Postgres — Project 1 ke through seekho (tutorial nahi, banao).",
        proof: "Project 1 ka API live + Postman collection repo mein." },
      { t: "Deploy + auth + testing", res: "Vercel/Render docs", url: "https://vercel.com", from: "2027-05", to: "2027-06",
        how: "Poora app deploy karo + login flow + basic tests likho.",
        proof: "Live URL + architecture diagram README mein + uptime 30 days." }
    ]},
    { track: "CS CORE · Interviews ka ~30%", items: [
      { t: "OOP (SOLID, classes, patterns)", res: "Concept & Coding", url: "https://www.youtube.com/@ConceptAndCoding", from: "2027-06", to: "2027-07",
        how: "Playlist dekho + 10 problems class-based design mein likho (C++ mein).",
        proof: "GitHub repo 'oop-designs' with 10 designs + apne notes." },
      { t: "DBMS + SQL", res: "Gate Smashers + LeetCode", url: "https://leetcode.com/studyplan/top-sql-50/", from: "2027-08", to: "2027-09",
        how: "Gate Smashers DBMS (1.5x speed) + LeetCode SQL 50 solve.",
        proof: "SQL 50 badge (LeetCode) + DBMS notes PDF (jo interview se pehle revise karogi)." },
      { t: "Operating Systems", res: "Neso Academy", url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRj92V0dx6gXkCzksmfLbAhK", from: "2027-10", to: "2027-11",
        how: "Playlist + har topic ke 1-page notes (deadlock, paging, scheduling).",
        proof: "OS notes (5 pages) + 50 MCQs solved (GFG/Geeks quizzes)." },
      { t: "Computer Networks", res: "CodeHelp / PowerCert", url: "https://www.youtube.com/results?search_query=computer+networks+codehelp", from: "2027-11", to: "2027-12",
        how: "Playlist + OSI/TCP-IP/HTTP pe 1-page notes.",
        proof: "CN notes + 30 MCQs + 'what happens when you type google.com' explain kar sako." },
      { t: "CS MCQ revision (OA prep)", res: "GFG quizzes", url: "https://www.geeksforgeeks.org", from: "2027-12", to: "2028-01",
        how: "Daily 10 MCQs ek mahine (OS/DBMS/CN/OOP mix).",
        proof: "100+ MCQs solved + OA mock scores improve hue." }
    ]},
    { track: "AIML · Second track", items: [
      { t: "Python (CS50P)", res: "Harvard CS50P", url: "https://cs50.harvard.edu/python/", from: "2027-05", to: "2027-06",
        how: "Saare lectures + problem sets (9 units) — assignments khud karo.",
        proof: "CS50P certificate + GitHub repo with all solutions." },
      { t: "NumPy + Pandas + Matplotlib", res: "Kaggle Learn", url: "https://www.kaggle.com/learn", from: "2027-06", to: "2027-07",
        how: "Kaggle micro-courses + ek real dataset pe EDA notebook banao.",
        proof: "Kaggle profile (certificates) + EDA notebook GitHub pe (insights ke saath)." },
      { t: "ML basics", res: "Andrew Ng (Coursera)", url: "https://www.coursera.org/specializations/machine-learning-introduction", from: "2027-07", to: "2027-09",
        how: "Course 1-2 complete + assignments + ek end-to-end model (train -> evaluate -> tune).",
        proof: "Certificate + 1 polished notebook with metrics (accuracy/ROC) documented." },
      { t: "Deep Learning basics", res: "Karpathy Zero to Hero", url: "https://karpathy.ai/zero-to-hero.html", from: "2027-09", to: "2027-11",
        how: "micrograd -> makemore -> GPT series follow karo + notes.",
        proof: "Ek mini neural net from scratch repo mein + concepts notes." },
      { t: "ML engineering (model -> API -> deploy)", res: "FastAPI + Docker", url: "https://docs.docker.com", from: "2027-11", to: "2027-12",
        how: "Apna ML model FastAPI pe wrap + Dockerize + deploy (InterviewOS ke liye bhi kaam aayega).",
        proof: "Live ML API + latency number + README with architecture." }
    ]},
    { track: "DESIGN & DEPTH · 2028 interviews", items: [
      { t: "LLD: SOLID + design patterns", res: "Concept & Coding", url: "https://www.youtube.com/results?search_query=low+level+design+concept+and+coding", from: "2028-01", to: "2028-02",
        how: "Playlist + 5 designs banao: parking lot, BookMyShow, Splitwise, Elevator, Chat.",
        proof: "5 design docs (class diagrams) repo mein + 1 fully implemented in code." },
      { t: "System design basics", res: "Gaurav Sen", url: "https://www.youtube.com/c/GauravSensei", from: "2028-03", to: "2028-04",
        how: "Playlist + 5 case studies (URL shortener, Instagram, WhatsApp, Twitter, Uber).",
        proof: "5 case-study notes (ya blog posts) + mock mein confidently design explain kar pao." },
      { t: "Post-A2Z: Striver 79 + company-tagged", res: "takeuforward", url: "https://takeuforward.org/interview-experience/strivers-79-last-moment-dsa-sheet/", from: "2028-04", to: "2028-06",
        how: "Striver 79 (last-moment revision) + target companies ke tagged problems.",
        proof: "200+ tagged problems solved + LeetCode rating 1600+ (ya consistent contest performance)." },
      { t: "Mock interviews (weekly)", res: "Pramp / peers", url: "https://www.pramp.com", from: "2028-05", to: "2028-08",
        how: "Har hafte 1 mock (DSA + HR) — record karo aur review karo.",
        proof: "10+ mocks done + feedback log (kya improve hua)." }
    ]},
    { track: "SOFT SKILLS · Continuous", items: [
      { t: "Explain-to-learn (daily 60s voice)", res: "Roz — best retention hack", url: "", from: "2026-12", to: "2029-05",
        how: "Har problem ke baad voice note: kya approach tha, kyun kaam ki, kya trap tha.",
        proof: "30+ day streak (app tracker mein) + interview mein clear explanation." },
      { t: "English fluency (15 min/day)", res: "Podcast + shadowing", url: "", from: "2026-12", to: "2029-05",
        how: "Tech podcast suno + sentences repeat karo (shadowing) + self-talk.",
        proof: "Ek self-interview video abhi record karo, ek placement se pehle — dono compare karo." },
      { t: "Learn in public (AEVINITY posts)", res: "AEVINITY templates (app mein)", url: "https://www.linkedin.com", from: "2026-12", to: "2029-05",
        how: "2 posts/month minimum — templates AEVINITY tab mein ready hain.",
        proof: "Placement tak 24+ posts + follower growth + recruiter profile views." },
      { t: "Mock interviews monthly (Jun 2027 se)", res: "Peers + record", url: "https://www.pramp.com", from: "2027-06", to: "2029-05",
        how: "Mahine mein 1 full mock (DSA + HR) — camera pe, record karke review.",
        proof: "Monthly recordings ka folder + improving scores." }
    ]}
  ],

  /* SEMESTER ROADMAP — excel ke MASTER ROADMAP jaisa */
  semesters: [
    { sem: "SEM 3 · Jul-Dec 2026", phase: "FOUNDATION SPRINT", dsa: "Step 1-2 complete. 100 problems by Dec.", dev: "GitHub, VS Code, C++ STL, resume v0, LinkedIn.", career: "Google STEP/ASDI apply (Nov-mid Dec). Har week 1 application.", rules: "Daily 2 hrs DSA. Weekly GitHub push." },
    { sem: "SEM 4 · Jan-May 2027", phase: "DSA CORE + GSoC ATTEMPT", dsa: "Step 3-9 (arrays -> stacks). 300+. Weekly contests.", dev: "Web basics + Project 1 deployed. Python basics.", career: "GSoC 2027 submit. Microsoft Engage (Apr). IIT research forms. LFX.", rules: "2 hafte bina merged PR ke nahi. Contest streak." },
    { sem: "SUMMER 2027", phase: "BUILD SEASON", dsa: "Step 10-12. 400+.", dev: "Python/NumPy + InterviewOS pre-work + ★ ML & AIML track START (May-Sep checklist).", career: "GSoC coding ya internship. GRiD/HackOn registrations.", rules: "5-6 hrs/day. Resume v1 by 30 June." },
    { sem: "SEM 5 · Jul-Dec 2027", phase: "★ INTERNSHIP HUNTING (Summer 2028)", dsa: "Step 13-15 (trees, BST, graphs). 650+.", dev: "InterviewOS MVP + reliability. CS core + ★ GenAI track (Oct).", career: "★★ Internship 2028 applications (Aug-Oct). OAs + interviews Oct-Feb. SIH.", rules: "Opening week apply. 10-15 apps/week. Monthly mocks." },
    { sem: "WINTER 2027-28", phase: "INTERVIEW BOOTCAMP", dsa: "Step 16 DP start. 700+.", dev: "★ Sys Design + LLD track + HR prep start.", career: "Interview peak + negotiate. GSoC 2028 prep.", rules: "Offer target by Jan. Daily voice-out-loud practice." },
    { sem: "SEM 6 · Jan-May 2028", phase: "CONVERT + GSoC 2028", dsa: "Step 16-18 finish. 850+. Company-wise.", dev: "PlacementOS + capstone. ★ Agents + RAG tracks chalu.", career: "GSoC 2028 proposal (Mar). Summer internship confirm.", rules: "CGPA maintain. Company stack pre-learn." },
    { sem: "SUMMER 2028", phase: "★ PPO SPRINT", dsa: "1/day maintenance.", dev: "Internship excellence / GSoC coding / flagship.", career: "★ PPO playbook (R PPO page). Impact doc weekly.", rules: "Feedback every 2 weeks. Document everything." },
    { sem: "SEM 7 · Jul-Dec 2028", phase: "★ PLACEMENT SEASON", dsa: "900+. Company-tagged + weekly mocks.", dev: "Portfolio final. LLD + system design ready.", career: "★ 15-20 apps/week + referrals. Target: offer by Nov 2028.", rules: "Koi deadline miss nahi. Sab tracker mein." },
    { sem: "SEM 8 · Jan-May 2029", phase: "CLOSE STRONG", dsa: "Revision + light CP.", dev: "Capstone + freelancing/explore.", career: "Remaining drives + best offer + graduation.", rules: "Graduate with: offer + 900 DSA + 4 projects + OSS identity." }
  ],

  /* CS CORE — interviews ka ~30% (topics + interview questions) */
  cs: [
    { subj: "Operating Systems", why: "Interviews ~10% — concepts se seedha sawaal", res: "Neso Academy (YouTube)", url: "https://www.youtube.com/playlist?list=PLBlnK6fEyqRj92V0dx6gXkCzksmfLbAhK",
      topics: ["Process vs Thread, PCB & context switch", "CPU scheduling: FCFS, SJF, RR, Priority + numericals", "Concurrency: race condition, critical section", "Mutex vs Semaphore vs Spinlock", "Deadlock: 4 conditions, prevention, avoidance, Banker's algo", "Memory management: paging, segmentation", "Virtual memory + thrashing", "Page replacement: FIFO, LRU, Optimal + Belady", "File systems: inode, allocation methods", "Disk scheduling: SCAN, C-SCAN, LOOK", "IPC: pipes, shared memory, message passing", "Linux basics: fork, exec, signals"],
      qs: ["Process vs thread — kab kya use?", "Deadlock ko practically kaise handle karte ho?", "Context switch kya hota hai, cost kya hai?", "Virtual memory ke fayde?", "Mutex vs semaphore difference?"] },
    { subj: "DBMS + SQL", why: "Har interview + OA mein SQL", res: "Gate Smashers + LeetCode SQL 50", url: "https://leetcode.com/studyplan/top-sql-50/",
      topics: ["ER model + relational model", "Keys: primary, foreign, candidate, super", "SQL: SELECT, WHERE, GROUP BY, HAVING", "Joins: inner/left/right/full + subqueries", "Normalization: 1NF -> BCNF + functional dependencies", "Transactions + ACID properties", "Concurrency control: locking, 2PL", "Isolation levels + anomalies (dirty read etc.)", "Indexing: B+ trees, hashing, clustered vs non-clustered", "Query optimization basics", "Storage: file organization, heap vs sorted", "NoSQL vs SQL — kab kya"],
      qs: ["Normalization kya hai, kab skip karte ho?", "Clustered vs non-clustered index?", "ACID explain karo example se.", "Deadlock DBMS mein kaise?", "SQL query optimize kaise karte ho?"] },
    { subj: "Computer Networks", why: "System design ki base + interviews", res: "CodeHelp / PowerCert", url: "https://www.youtube.com/results?search_query=computer+networks+codehelp",
      topics: ["OSI vs TCP/IP model (7 layers kaam)", "Data link: MAC, error detection, CRC", "IP addressing + subnetting + CIDR", "Routing: distance vector vs link state (Dijkstra)", "TCP vs UDP + TCP 3-way handshake", "TCP flow control + congestion control", "HTTP/HTTPS + DNS resolution", "DHCP, NAT, ARP, ICMP", "Application layer: SMTP, FTP, WebSocket", "SSL/TLS + firewalls basics", "CDN, proxies, load balancers", "'Google.com type karne pe kya hota hai' — poora flow"],
      qs: ["TCP vs UDP — kis app mein kyun?", "3-way handshake explain karo.", "DNS resolution ke steps?", "HTTPS kaise secure karta hai?", "Browser mein URL type karne pe kya hota hai?"] },
    { subj: "OOP + C++", why: "Coding rounds + LLD ki base", res: "Concept & Coding (YouTube)", url: "https://www.youtube.com/@ConceptAndCoding",
      topics: ["Classes, objects, constructors, destructors", "Inheritance: types + diamond problem", "Polymorphism: compile-time vs run-time", "Abstraction vs encapsulation", "Virtual functions + vtable", "Abstract classes vs interfaces", "SOLID principles (5)", "Design patterns: singleton, factory, observer, strategy", "Rule of 3/5 + smart pointers", "STL deep: vector internals, map vs unordered_map", "Copy vs move semantics (basics)", "Exception handling"],
      qs: ["Virtual function kaise kaam karta hai internally?", "SOLID ka S explain karo example se.", "Vector vs list — kab kya?", "Singleton ka downside?", "Overloading vs overriding?"] },
    { subj: "Aptitude + CS MCQs", why: "OAs mein pehla filter (esp. India drives)", res: "GFG quizzes + IndiaBix", url: "https://www.geeksforgeeks.org",
      topics: ["Quant: percentages, ratios, probability, series", "Logical reasoning + puzzles", "CS MCQs: OS/DBMS/CN/OOP mix daily 10", "Output-based C++ questions", "SQL practice: 20 queries (joins + window functions)", "Memory hierarchy: cache levels, locality", "Time + work, speed-distance (frequent)"],
      qs: ["Daily 10 MCQs — 1 month streak.", "Har OA se pehle 2 timed mocks."] },
      { subj: "Software Engineering", why: "Interviews + real teams — process, testing, CI/CD", res: "Google SWE book (free) + GitHub Actions docs",
      topics: [
        "SDLC — waterfall vs iterative vs spiral; kab kaunsa model",
        "Agile & Scrum — sprints, standups, retros; user stories kaise likhein",
        "Requirement analysis — functional vs non-functional requirements",
        "Software architecture — monolith vs modular; layered architecture",
        "UML basics — class diagram, sequence diagram (interview-level)",
        "Testing fundamentals — unit, integration, system, regression, acceptance",
        "Unit testing — test cases kaise likhein; AAA pattern; mocking",
        "TDD vs BDD — kya farq, kab use",
        "CI/CD — pipeline kya hota hai; GitHub Actions se ek pipeline banao",
        "Version control — branching strategies (feature branch, git flow), rebase vs merge",
        "Code reviews — kaise review karein, kya dekhein (readability, tests, edge cases)",
        "Debugging method — reproduce → isolate → hypothesise → verify; logging vs debugger",
        "Maintainability — clean code, naming, DRY vs premature abstraction",
        "Documentation — README, inline comments kab, ADR (architecture decision record) kya"
      ],
      qs: ["SDLC ke models batao — konsa kab", "Unit vs integration vs system testing", "CI/CD pipeline kya hota hai? ek example", "Code review mein kya dekhte ho?"] },
    { subj: "Programming & Tools", why: "Daily engineering survival kit — interviews + internships dono", res: "Missing Semester (MIT) + Pro Git book",
      topics: [
        "Data representation — binary, hex, two's complement, floating point basics",
        "Memory hierarchy — cache, RAM, disk; locality kyun matter karta hai",
        "Compilers vs interpreters — compilation pipeline ka overview",
        "Programming language fundamentals — static vs dynamic typing, stack vs heap",
        "Linux & shell — ls/cd/grep/pipes/permissions; ek kaam CLI se karo roz",
        "Git internals — commits, refs, HEAD; reset vs revert vs checkout",
        "Debugging & profiling — breakpoints, call stack, basic profiler use",
        "Package management — npm/pip basics; lockfiles kyun",
        "Environment variables & secrets — .env, kabhi commit mat karo",
        "Clean code habits — small functions, meaningful names, refactor ruthlessly"
      ],
      qs: ["Cache kyun matter karta hai performance ke liye?", "Compiler vs interpreter", "git reset vs revert vs checkout", "Secrets ko kaise handle karte ho?"] },
],

  /* PPO + NETWORKING playbook */
  ppo: {
    phases: [
      { ph: "BEFORE JOINING", tips: ["Team ka tech stack pre-learn (repo docs padho)", "30-60-90 day goals draft karo (mentor se align karne ke liye)", "First week ka plan ready: kya poochna hai, kisko jaanna hai"] },
      { ph: "FIRST 30 DAYS", tips: ["Questions early pucho — phir wahi question dobara nahi", "Chhote PRs fast ship karo (visibility + trust)", "Codebase map banao, standups mein visible raho"] },
      { ph: "DAY 30-60", tips: ["Ek feature/module END-TO-END own karo", "Status over-communicate karo (blockers chhupao mat)", "Docs likho, peers ki help karo"] },
      { ph: "DAY 60-90", tips: ["Measurable impact deliver (metrics ke saath)", "Team ko demo do — visibility matters", "Explicit feedback maango: 'What would make you advocate for my PPO?'", "Written feedback collect karo"] }
    ],
    donts: ["2 din se zyada silently struggle karna", "Deadlines miss bina notice ke", "End pe gayab hona", "Politics mein padna", "'Ye intern ka kaam nahi' attitude"],
    linkedin: ["Headline: CSE-AIML '29 | C++ DSA | Full-stack + ML | Aspiring SWE Intern '28", "Banner (Canva) + professional photo", "About: 3-4 lines story + CTA", "Featured: resume + top 2 projects + 1 post", "Experience/Projects/Education complete", "Skills: 10+ (endorsements aate hain)", "Activity: 2 posts/month minimum", "Har week 5 connects (alumni, seniors, recruiters)"],
    templates: [
      { name: "T1: Referral DM", text: "Hi [Name], I'm a 2nd-year CSE-AIML student at [College]. I've been following [Company]'s work on [specific thing] and I'm applying for [Role] (Job ID: [id]).\nA bit about me: 400+ DSA problems, built [Project] (live link), [X] merged open-source PRs (resume: [link]).\nIf you could refer me or point me to the right process, it would mean a lot. Even 2 minutes is appreciated.\nThanks, [Name]" },
      { name: "T2: Professor research email", text: "Subject: Research internship inquiry — [topic] (2nd-year CSE-AIML)\nProf. [Name], I read your paper [title] on [topic] and it connected with my work on [project].\nI'm a 2nd-year CSE-AIML student (CGPA X, skills: Python/C++/ML basics). I'd love to contribute this summer — happy to start with literature review or data work.\nResume + transcript attached. Would a 15-minute call be possible?\n— [Name]" },
      { name: "T3: OSS maintainer", text: "Hi! I'm new to [project] and really like [specific aspect].\nI fixed [issue #x] in PR [link]. I'd love to take up [good-first-issue #y] — any guidance on scope before I start?" }
    ],
    math: "Portal apply: 2-5% response. Referral: 15-25%. Cold DMs: 50 DMs -> 5 replies -> 1-2 referrals (NORMAL). Har application ke saath 15 min networking."
  },

  /* extra checklists */
  checklists2: {
    github: ["Profile README (intro + tech + contact)", "4-6 pinned repos (live link + demo GIF + strong README)", "Weekly DSA push (Sunday batch) — daily zaroorat nahi", "Meaningful commit messages", "Har project README: problem, features, setup, learnings", ".gitignore + license + topics", "5+ merged OSS PRs (1-2 orgs)", "2-week gaps nahi — activity consistent"],
    portfolio: ["Stack: Next.js ya GitHub Pages (FAST > fancy)", "Sections: hero, about (AEVINITY story), projects, skills, contact", "Lighthouse 90+ + mobile responsive", "Deploy: Vercel/Netlify + (optional) custom domain", "Resume download button (updated PDF)", "Analytics (Plausible/GA)", "30-second test: dost ko do — samajh aaya?"]
  },

  /* WOMEN-ONLY opportunities (researched Dec 2026) */
  women: [
    { name: "★ Microsoft Engage (2nd-yr women)", what: "2-day networking + mentorship + DIRECT Microsoft hiring pipeline.", from: "2027-04", to: "2027-04", by: "Registration ~April 2027", link: "https://careers.microsoft.com", hot: true },
    { name: "★ Google Girl Hackathon", what: "Women-only hackathon -> interviews + internships + mentorship (2026-2029 grads).", from: "2027-02", to: "2027-04", by: "Spring window", link: "https://buildyourfuture.withgoogle.com", hot: true },
    { name: "★ Generation Google Scholarship (APAC)", what: "$2,500 + global community. India mein sirf female CS students (2nd/3rd yr).", from: "2027-04", to: "2027-05", by: "Applications ~Apr-May 2027", link: "https://buildyourfuture.withgoogle.com", hot: true },
    { name: "Walmart CodeHers", what: "India ki sabse badi women-only hiring challenge -> Walmart internships/SDE (7+ CGPA).", from: "2027-06", to: "2027-08", by: "Jun-Aug window (Unstop)", link: "https://unstop.com", hot: true },
    { name: "Adobe CoDiva", what: "2-hr women-only coding contest -> Adobe hiring fast-track.", from: "2027-08", to: "2027-10", by: "Watch firstnaukri.com", link: "https://firstnaukri.com" },
    { name: "Adobe India WIT Scholarship", what: "Tuition + Adobe internship interview + mentor + GHCI seat.", from: "2027-08", to: "2027-10", by: "Yearly window (confirm)", link: "https://research.adobe.com" },
    { name: "GHCI (Grace Hopper India)", what: "Student scholarship: registration + travel + stay + career fair recruiting!", from: "2027-06", to: "2027-09", by: "Scholarship apps ~mid-year", link: "https://ghci.anitabindia.org" },
    { name: "AICTE Pragati Scholarship", what: "₹50k/year for girls in tech (family income cap ₹8L).", from: "2027-08", to: "2027-10", by: "AICTE portal yearly", link: "https://www.aicte-india.org" },
    { name: "SWE Scholarships + Rewriting the Code", what: "SWE: NBA colleges eligible. RTC: 40k women community + mentorship + hidden jobs.", from: "2026-12", to: "2029-05", by: "Rolling — join now", link: "https://swe.org/india/scholarships" }
  ],

  /* OFF-CAMPUS DRIVES — Tier-3 reality (researched Dec 2026) */
  offcampus: [
    { name: "★ TCS iON NQT (Dec cycle)", what: "Qualification test — score 2 saal valid (TCS + many companies). ₹599-999.", from: "2026-12", to: "2026-12", by: "Registration 14 Dec 2026! Test 25 Dec.", link: "https://learn.tcsion.in/NQT/register", hot: true },
    { name: "★ Infosys SE — 2027 batch form LIVE", what: "Systems Engineer registration form abhi khula hai (₹3.6 LPA).", from: "2026-12", to: "2027-03", by: "Deadline nahi — ABHI bharo + TPO ko batao", link: "https://surveys.infosysapps.com/r/a/SEcampusregistration2027batch", hot: true },
    { name: "TCS NextStep Portal", what: "NQT hiring drives ke liye profile + CT/DT ID banao.", from: "2026-12", to: "2027-06", by: "Profile abhi banao", link: "https://nextstep.tcs.com" },
    { name: "Infosys SP/DSE off-campus", what: "Specialist Programmer (10-21 LPA!) — next cycle ~Jan-Feb.", from: "2027-01", to: "2027-03", by: "Watch infosys.com/careers", link: "https://www.infosys.com/careers" },
    { name: "TCS CodeVita S14", what: "2027-2030 grads eligible — top coders -> TCS hiring route.", from: "2026-11", to: "2026-12", by: "Registration LIVE", link: "https://codevita.tcsapps.com" }
  ],

  /* APEX. — gamified milestones (auto-unlock) */
  badges: [
    { id: "first", name: "Pehla Kadam", desc: "Pehla DSA problem solve kiya", type: "solved", n: 1 },
    { id: "s10", name: "Garam Hai", desc: "10 problems solve", type: "solved", n: 10 },
    { id: "century", name: "Century!", desc: "100 problems solve", type: "solved", n: 100 },
    { id: "half", name: "Halfway There", desc: "227 problems (aadhi sheet!)", type: "solved", n: 227 },
    { id: "slayer", name: "Sheet Slayer", desc: "455 problems — poora A2Z!", type: "solved", n: 455 },
    { id: "streak7", name: "Streak Starter", desc: "7 din ki streak", type: "streak", n: 7 },
    { id: "streak30", name: "Unstoppable", desc: "30 din ki streak", type: "streak", n: 30 },
    { id: "ai10", name: "AI Curious", desc: "10 AI Path topics", type: "ai", n: 10 },
    { id: "ai50", name: "AI Builder", desc: "50 AI Path topics", type: "ai", n: 50 },
    { id: "voice", name: "Voice of AEVINITY", desc: "10 posts publish kiye", type: "posts", n: 10 },
    { id: "mover", name: "On The Move", desc: "Pehli application bheji", type: "apps", n: 1 },
    { id: "rev10", name: "Revision Hero", desc: "10 spaced revisions complete", type: "revisions", n: 10 },
    { id: "lvl5", name: "Level 5", desc: "Journey Level 5 tak pahunche", type: "level", n: 5 },
    { id: "hours20", name: "Deep Worker", desc: "20 ghante study logged", type: "hours", n: 20 }
  ],

  /* GSoC — BEYOND. track */
  gsoc: {
    timeline: [
      { stage: "Mentoring orgs apply", when26: "19 Jan - 3 Feb", when27: "Mid-Jan - early Feb 2027", action: "Tab tak apni taiyari poori" },
      { stage: "Accepted orgs announced", when26: "19 Feb", when27: "Mid-late Feb 2027", action: "★ 2-3 orgs finalize + chats join + intro" },
      { stage: "Discuss ideas with orgs", when26: "19 Feb - 15 Mar", when27: "Late Feb - mid Mar 2027", action: "★ Mentor se idea + draft share + feedback" },
      { stage: "Contributor applications", when26: "16 - 31 Mar", when27: "2nd half March 2027", action: "★ Proposal SUBMIT — 3 din pehle" },
      { stage: "Results", when26: "30 Apr", when27: "Late Apr / early May", action: "PRs continue (wait mat karo)" },
      { stage: "Community bonding", when26: "1-24 May", when27: "May 2027", action: "Mentor ke saath plan finalize" },
      { stage: "Coding period", when26: "25 May - mid Aug", when27: "Late May - late Aug", action: "Weekly deliverables + blog" }
    ],
    prep: [
      "Dec-Jan: Git/GitHub deep + 2 stacks pick karo + 5-8 orgs shortlist",
      "Feb: org chats join + intro + good-first-issue + 2-3 PRs",
      "Mar: proposal (mentor feedback 2 hafte pehle) + submit early",
      "Har PR ke baad blog/post — FORGE. + BEYOND. content",
      "Rejected? = free feedback. LFX/Outreachy parallel chalte raho"
    ],
    planb: [
      { name: "LFX Mentorship", when: "Listings mid-Jan / mid-Apr / mid-Jul", link: "https://mentorship.lfx.linuxfoundation.org" },
      { name: "Outreachy", when: "Apps ~Feb-Mar, ~Sep-Oct", link: "https://www.outreachy.org" },
      { name: "Season of KDE / Season of Docs", when: "Yearly", link: "https://season.kde.org" }
    ]
  },

  /* PROJECT PIPELINE — hamesha kuch ban raha hota hai (har project ka A-to-Z plan) */
  pipeline: [
    {
      id: "p1", name: "AEVINITY Tracker", tag: "FORGE. Day 1",
      from: "2026-12", to: "2027-01", stack: "HTML/CSS/JS + localStorage + Vercel",
      pitch: "AEVINITY ka pehla product — apni DSA tracker site (455 problems, public progress).",
      why: "Pehla shipped project + khud ke kaam ka tool + AEVINITY content ki shuruaat.",
      phases: [
        { ph: "SETUP", tasks: [
          "GitHub repo + Vercel pe hello page deploy",
          "HTML/CSS skeleton: header, steps grid, footer (dark theme)",
          "Data model: 18 steps + problem counts (JSON file)"
        ]},
        { ph: "BUILD", tasks: [
          "Step cards with progress bars (done/total per step)",
          "Add-problem form + localStorage save",
          "Overall progress hero + weekly streak counter",
          "Mobile responsive + filters (all/unsolved/solved)"
        ]},
        { ph: "SHIP", tasks: [
          "README with screenshots + live link",
          "'Share progress' card (copy text for LinkedIn)",
          "FORGE. post: 'I built my own DSA tracker'"
        ]}
      ]
    },
    {
      id: "p2", name: "AEVINITY Portfolio", tag: "personal brand",
      from: "2027-02", to: "2027-02", stack: "React + Vercel (ya simple HTML)",
      pitch: "Woh 30-second page jo recruiter ko convince kar de.",
      why: "Internship applications ka face. Feb 2027 tak live hona chahiye.",
      phases: [
        { ph: "DESIGN", tasks: [
          "Rough sketch: hero, about, projects, contact",
          "Stack decide: React + Vercel (ya lightweight HTML)"
        ]},
        { ph: "BUILD", tasks: [
          "Hero + about (AEVINITY story — Endless by design)",
          "Projects section (cards: live link + code link)",
          "Skills + timeline + resume download button",
          "Dark mode + fully responsive"
        ]},
        { ph: "SHIP", tasks: [
          "Deploy + (optional) custom domain",
          "Lighthouse 90+ speed check",
          "FORGE. post: portfolio launch"
        ]}
      ]
    },
    {
      id: "p3", name: "AEVINITY Campus", tag: "Project 1 · full-stack",
      from: "2027-03", to: "2027-04", stack: "MERN ya FastAPI+React + Postgres",
      pitch: "College clubs ke liye events + registration + admin dashboard.",
      why: "Pehla REAL full-stack project (auth + DB + deploy) — internship resume ka base.",
      phases: [
        { ph: "SPEC", tasks: [
          "User stories: student, club admin, TPO",
          "DB schema: users, events, registrations"
        ]},
        { ph: "CORE", tasks: [
          "Auth: register/login (JWT)",
          "Event CRUD + image upload",
          "Registration flow + 'my events' dashboard",
          "Admin panel + analytics (registrations count)"
        ]},
        { ph: "POLISH", tasks: [
          "Basic email/notification (registration confirm)",
          "Tests (5 core flows) + error handling"
        ]},
        { ph: "SHIP", tasks: [
          "Deploy full-stack + README + demo video",
          "3 real users se testing + feedback lo",
          "Resume bullet + FORGE. post"
        ]}
      ]
    },
    {
      id: "p4", name: "InterviewOS — AI mock interviews", tag: "★ CHOSEN FLAGSHIP",
      from: "2027-05", to: "2027-07", stack: "Next.js + LLM API + Postgres",
      pitch: "AI interviewer jo DSA + HR leta hai, rubric-based honest feedback deta hai.",
      why: "Startup-grade flagship — 'I built the tool I needed' story. Internship applications (Aug 2027) se pehle ready!",
      chosen: true,
      phases: [
        { ph: "PRE-WORK · Apr 2027", tasks: [
          "Spec v1: user stories + question bank schema (A2Z notes se)",
          "Wireframes (5 screens) + repo + CI skeleton",
          "LLM API + structured outputs seekho",
          "Postgres schema + auth + deploy pipeline seekho"
        ]},
        { ph: "BUILD · W1-4", tasks: [
          "W1-2: Landing + auth + DB + question bank (50 Qs)",
          "W3: Interview engine (question -> answer -> follow-up)",
          "W4: Rubric evaluation + evidence quotes"
        ]},
        { ph: "BUILD · W5-8", tasks: [
          "W5: Report UI — ★ MVP USABLE",
          "W6: Adaptive follow-ups (weak tags -> next question)",
          "W7: Voice v1 (Web Speech)",
          "W8: Readiness score + company tracks"
        ]},
        { ph: "RELIABILITY + LAUNCH · W9-12", tasks: [
          "W9-10: Polish + tests + CI + monitoring",
          "W11: Beta launch (30 juniors) + AEVINITY posts",
          "W12: Feedback iteration + metrics (300+ interviews)",
          "Resume bullet ready — internship applications mein daal do"
        ]}
      ]
    },
    {
      id: "p5", name: "PlacementOS — campus career OS", tag: "USERS flagship",
      from: "2027-08", to: "2027-10", stack: "Next.js + Postgres + LLM scoring",
      pitch: "College placement ka OS: drives, AI resume-vs-JD scoring, experiences, analytics.",
      why: "Day-1 real users (apna college) + B2B startup-able. Sem-5 ka flagship.",
      phases: [
        { ph: "SPEC", tasks: [
          "TPO + seniors se interviews: asli pain points kya hain",
          "Modules: drives calendar, experiences, question bank, AI scoring"
        ]},
        { ph: "CORE", tasks: [
          "Auth + multi-college schema",
          "Drives calendar + notifications",
          "Experiences + Q&A module (placement stories)"
        ]},
        { ph: "AI MODULE", tasks: [
          "Resume-vs-JD scoring (LLM + rubric) + gap analysis",
          "TPO dashboard + analytics"
        ]},
        { ph: "LAUNCH", tasks: [
          "Beta: apne college ke 50 users",
          "Feedback iteration + metrics",
          "Resume story: '500+ students' target"
        ]}
      ]
    },
    {
      id: "p6", name: "FlakyGuard — CI devtool (OSS)", tag: "BEYOND. flagship",
      from: "2027-11", to: "2028-01", stack: "TypeScript + GitHub Actions + stats",
      pitch: "GitHub Action jo flaky tests detect + quarantine karta hai. OSS-first.",
      why: "Devtool market proven + OSS identity + GSoC 2028 ke liye perfect narrative.",
      phases: [
        { ph: "RESEARCH", tasks: [
          "Flaky test problem study + existing tools teardown (Trunk, BuildPulse)",
          "Repo + TypeScript + GitHub Action skeleton"
        ]},
        { ph: "CORE", tasks: [
          "Test history collector + statistical flakiness score",
          "Quarantine suggestions + PR comment bot",
          "Config + ignore rules"
        ]},
        { ph: "OSS LAUNCH", tasks: [
          "CI + docs + README with badges",
          "Launch: DEV.to post + Twitter/X + 3 community PRs",
          "200+ installs target + adoption in 1 real repo"
        ]}
      ]
    },
    {
      id: "p7", name: "AI Study Assistant (RAG)", tag: "capstone",
      from: "2028-02", to: "2028-06", stack: "LLM API + vector DB + Next.js",
      pitch: "Notes/PDF upload -> grounded Q&A with citations + flashcards + exam planner.",
      why: "Capstone-grade + classmates users + AI engineering depth. Placement ke saath side-story.",
      phases: [
        { ph: "SPEC", tasks: [
          "User flow: upload -> ask -> cited answer -> flashcards",
          "RAG architecture + chunking strategy research"
        ]},
        { ph: "CORE", tasks: [
          "Ingestion pipeline + vector store + retrieval evals",
          "Chat UI with citations",
          "Flashcard generator + spaced repetition"
        ]},
        { ph: "POLISH", tasks: [
          "Hallucination guardrails + eval dataset (30 golden Qs)",
          "Mobile UX + analytics + speed"
        ]},
        { ph: "LAUNCH", tasks: [
          "Classmates beta (200 users target)",
          "Metrics + demo video + architecture blog",
          "Final resume story complete"
        ]}
      ]
    }
  ],

  mad: {
    verticals: [
      { name: "AEVINITY.", tag: "Endless by design", pillar: "Mission + identity", series: "Signal", cadence: "2/month" },
      { name: "LOOP.", tag: "On algorithms, patterns and everything in between.", pillar: "DSA journey", series: "Pattern of the Day", cadence: "DAILY" },
      { name: "ORBIT.", tag: "On hackathons, deadlines and everything in between.", pillar: "Hackathons", series: "48 Hours", cadence: "Events" },
      { name: "FORGE.", tag: "On projects, making and everything in between.", pillar: "Projects", series: "Ship Log", cadence: "1-2/week" },
      { name: "BEYOND.", tag: "On open source, contributing and everything beyond.", pillar: "OSS + GSoC", series: "Merge Log", cadence: "Weekly" },
      { name: "QUEST.", tag: "On research, questions and everything in between.", pillar: "Research", series: "Open Questions", cadence: "2/month" },
      { name: "DRIFT.", tag: "On experiments, experiences and everything in between.", pillar: "Life + reflection", series: "Drift Notes", cadence: "1/week" },
      { name: "APEX.", tag: "On small wins, high points and everything in between.", pillar: "Milestones", series: "High Points", cadence: "Monthly" }
    ],
    templates: [
      { name: "LOGIC daily", text: "Day [N] | [Pattern].\nProblem: [X].\nBrute O(n^2) -> optimal O(n) via [technique].\nThe trap: [edge case].\nLesson: [1 line].\n[LOOP.] #DSA #C++" },
      { name: "BUILD ship log", text: "Shipped: [project].\nProblem: [X].\nStack: [...].\nHard part: [...].\nMetric: [number].\nNext: [...].\n[FORGE.] #buildinpublic" },
      { name: "ARENA recap", text: "48 hours at [hackathon].\nBuilt [X] with [team].\nWhat broke: [...].\nResult: [...].\nLesson: [...].\n[ORBIT.]" },
      { name: "OPEN merge log", text: "PR #[n] merged into [repo].\nFixed [...].\nReal codebases taught me: [...].\nNext: [...].\n[BEYOND.] #opensource" },
      { name: "FIELD notes", text: "Week [N] review.\nWon: [...].\nLost: [...].\nNumbers: [X problems, Y posts, Z PRs].\nNext week's one thing: [...].\n[DRIFT.]" },
      { name: "QUEST question", text: "Been wondering: [question].\nWhat I read: [...].\nMy current answer: [...].\nWhat am I missing?\n[QUEST.]" }
    ],
    calendar: [
      { m: "Dec 2026", logic: "Basics + sorting", second: "FIELD: 'Why AEVINITY — Endless by design'" },
      { m: "Jan 2027", logic: "Arrays", second: "BUILD: portfolio launch" },
      { m: "Feb 2027", logic: "Binary search + strings", second: "OPEN: 'My first open-source PR'" },
      { m: "Mar 2027", logic: "LL + recursion", second: "OPEN: 'GSoC proposal submitted'" },
      { m: "Apr 2027", logic: "Bits + stacks", second: "FIELD: 'GSoC results — honest breakdown'" },
      { m: "May-Jun 2027", logic: "Summer sprint", second: "ARENA: hackathon recap" },
      { m: "Jul 2027", logic: "Trees begin", second: "BUILD: flagship teaser" },
      { m: "Aug 2027", logic: "Trees + BST", second: "FIELD: '20 companies, 0 replies yet'" },
      { m: "Sep-Oct 2027", logic: "Graphs", second: "ARENA: SIH + BUILD: flagship launch" },
      { m: "Nov-Dec 2027", logic: "DP begins", second: "FIELD: 'My first interview'" },
      { m: "2028", logic: "DP + interviews", second: "OPEN: GSoC 2028 + FIELD: offer story" }
    ],
    weekGrid: [
      { day: "Mon", p1: "LOOP.", p2: "-" },
      { day: "Tue", p1: "LOOP.", p2: "FORGE. (agar ship kiya)" },
      { day: "Wed", p1: "LOOP.", p2: "-" },
      { day: "Thu", p1: "LOOP.", p2: "BEYOND. / QUEST." },
      { day: "Fri", p1: "LOOP.", p2: "-" },
      { day: "Sat", p1: "LOOP.", p2: "ORBIT. / DRIFT." },
      { day: "Sun", p1: "LOOP. + DRIFT. review", p2: "Content plan (10 min)" }
    ]
  },

  links: [
    { name: "A2Z sheet (old)", url: "https://bugaddr.github.io/a2z_old_sheet/" },
    { name: "LeetCode", url: "https://leetcode.com" },
    { name: "GSoC", url: "https://summerofcode.withgoogle.com" },
    { name: "Google Careers", url: "https://careers.google.com" },
    { name: "Microsoft Careers", url: "https://careers.microsoft.com" },
    { name: "LFX Mentorship", url: "https://mentorship.lfx.linuxfoundation.org" },
    { name: "Wellfound", url: "https://wellfound.com" },
    { name: "Devfolio", url: "https://devfolio.co" }
  ]
};
/* ===== AEVINITY v4 — the career roadmap: 1 Jan 2027 -> 31 May 2029 (spec Stage 4) ===== */
DATA.journey = [
  {
    id: "p1", phase: "Semester 4", when: "Jan – May 2027",
    focus: "Engineering foundations · DSA · GSoC · ML foundations",
    goal: "Strong engineering base: DSA sequence shuru, Python/C++ depth, web+backend basics, ML foundations, GSoC track",
    priority: ["Python (OOP, testing, SOLID)", "C++ STL", "DSA — Striver A2Z sequence", "CS foundations", "Mathematics for ML", "ML foundations", "Web + FastAPI + PostgreSQL", "GSoC 2027 track (Vacanza Holidays)"],
    dsa: ["A2Z sequence: arrays → sorting → binary search → strings → hashing → two pointers → sliding window → recursion → backtracking → linked lists → stacks/queues → trees → BST → heaps → greedy → graphs → DP → tries → advanced patterns", "Har problem pe: attempt date, independent/hint/editorial, complexity, mistakes, pattern, revision, reattempt"],
    dev: ["Python: OOP, file handling, exceptions, iterators/generators, decorators, type hints, logging, pytest, packaging", "C++: STL (vector, map, set, stack, queue, priority_queue), comparators, pointers, memory basics", "Git workflows, Linux, debugging, clean code, docs, basic APIs", "HTML/CSS/JS + React fundamentals, REST, FastAPI, PostgreSQL, auth basics"],
    extras: ["CS: OOP, DBMS+SQL, normalization, indexing, transactions, ACID, OS, processes/threads, scheduling, sync, deadlocks, memory, CN (OSI/TCP-IP, HTTP/S, DNS, TCP/UDP)", "Math for ML: linear algebra, matrices, eigen/SVD, calculus, gradients, probability, Bayes, statistics, hypothesis testing, optimization", "ML: numpy, pandas, viz, cleaning, EDA, feature engineering, regression, classification, trees, forests, SVM, KNN, NB, k-means, DBSCAN, PCA, ensembles, CV, tuning, evaluation", "GSoC: process samjho, org discovery/evaluation, contribution guidelines, docs/testing/bugfix PRs, proposal writing"],
    projects: ["Mini project (web) — foundations apply karo"],
    opportunities: ["GSoC 2027 — organization discovery (Vacanza Holidays explore)", "College hackathon exposure"],
    checkpoints: ["DSA: 100+ problems with independent-solve evidence", "Python OOP: bina tutorial ke ek OO application", "Ek deployed web mini project", "GitHub profile + quality README", "CS fundamentals ke short notes (OOP/DBMS/OS/CN)", "ML: ek EDA notebook + baseline models", "GSoC: pehla genuine contribution attempt"],
    note: "January 2027 se shuru. Abhi (Dec 2026) — pehle 3rd sem exams do. Ye direction hai, deadline nahi."
  },
  {
    id: "p2", phase: "Summer", when: "Jun – Jul 2027",
    focus: "Open source · internships · backend · practical ML",
    goal: "Deployable engineering product + open-source consistency + internship applications",
    priority: ["GSoC (agar select) / OSS continue", "Practical ML implementation", "FastAPI + PostgreSQL + deployment", "Internship applications", "Portfolio"],
    dsa: ["Consistent practice + revision of weak topics"],
    dev: ["Backend architecture, FastAPI, PostgreSQL, auth, deployment", "Testing + documentation discipline"],
    extras: ["PeerPrep build — collaborative learning platform: validated problem statement, users, requirements, architecture, DB, backend, frontend, testing, deployment, documentation", "Internship applications — SDE + ML roles"],
    projects: ["PeerPrep (full-stack, deployable, engineering product — college submission nahi)"],
    opportunities: ["Summer internships", "OSS programs continue"],
    checkpoints: ["PeerPrep deployed with docs", "OSS: merged/meaningful PRs tracked", "Internship applications active"],
    note: "Project ko engineering product ki tarah treat karo — evidence matters."
  },
  {
    id: "p3", phase: "Semester 5", when: "Aug – Dec 2027",
    focus: "Classical ML depth · software engineering · CS fundamentals · research start",
    goal: "Applied ML + maintainable software + defensible research question",
    priority: ["ML depth (regression/classification/ensembles)", "SWE (SOLID, patterns, API architecture, DB optimization)", "CS interview prep (DBMS/OS/CN/SQL)", "Data engineering basics", "Research: literature → gap → experiments"],
    dsa: ["Trees, graphs, DP patterns + mixed practice"],
    dev: ["Advanced OOP, SOLID, design patterns, API architecture, DB optimization, testing, maintainable architecture", "Data pipelines, ingestion, validation, ETL, storage, workflow automation"],
    extras: ["CS: advanced DBMS, OS interview prep, CN, SQL problem-solving, basic LLD", "Research: literature review, defensible gap, experimental design, baselines reproduce, controlled experiments"],
    projects: ["PlagScan-Lite — document similarity & analysis (real evaluation; similarity ≠ plagiarism detection)"],
    opportunities: ["Winter internships / research internships", "OSS programs (LFX etc.)"],
    checkpoints: ["ML pipeline project with honest evaluation", "SWE: design patterns applied in code", "Research: gap documented + baseline reproduced", "CS notes interview-ready (first pass)"],
    note: "Research mein kabhi results/dataset/novelty fabricate nahi."
  },
  {
    id: "p4", phase: "Semester 6", when: "Jan – May 2028",
    focus: "Deep Learning · PyTorch · Computer Vision · research implementation",
    goal: "DL+CV specialization with real research work (cattle facial recognition / lightweight ViT direction)",
    priority: ["Deep learning (CNNs, RNNs, attention, transformers)", "PyTorch (tensors, dataloaders, training loops, checkpoints, GPU)", "Computer Vision (classification, detection, segmentation, transfer learning, ViT/MobileViT, compression, edge)", "Research implementation", "EcoRoute project"],
    dsa: ["Graphs/DP advanced + timed practice"],
    dev: ["Experiment tracking, reproducibility, model evaluation"],
    extras: ["Research: literature, dataset, preparation, baselines, methodology, experiments, evaluation, ablation, limitations, reproducibility, paper writing"],
    projects: ["EcoRoute — routing & optimization", "Research implementation (cattle facial recognition)"],
    opportunities: ["Research internships", "Summer internship applications (early)"],
    checkpoints: ["PyTorch: ek trained model with tracked experiments", "CV: transfer-learning project with metrics", "Research: experiments run + documented (honest numbers)", "EcoRoute working + evaluated"],
    note: "Evidence-based: 'course dekh liya' ≠ 'aata hai'."
  },
  {
    id: "p5", phase: "Summer", when: "Jun – Jul 2028",
    focus: "Industry & research experience",
    goal: "Internship ya research implementation + production engineering skills",
    priority: ["SWE / AI-ML / research internship", "Research implementation continue", "Docker, CI/CD, cloud, monitoring, logging, testing, performance"],
    dsa: ["Interview-level revision shuru"],
    dev: ["Deployment & observability discipline"],
    extras: ["Agar internship milti hai — schedule ko actual work ke around adapt karo, impossible parallel workload mat banao"],
    projects: ["Internship project / research deployment"],
    opportunities: ["Internships (SWE, AI/ML, research)", "OSS contributions continue"],
    checkpoints: ["Internship/research experience documented", "Production-grade practices applied", "Resume updated with real evidence"],
    note: "Real experience > certificate collection."
  },
  {
    id: "p6", phase: "Semester 7", when: "Aug – Dec 2028",
    focus: "GenAI · LLMs · Agentic AI · system design · placements",
    goal: "GenAI/Agentic depth + system design + placement season shuru",
    priority: ["GenAI (NLP, embeddings, transformers, LLMs, RAG, fine-tuning, evaluation, guardrails)", "Agentic AI (tools, planning, memory, orchestration, multi-agent, MCP, HITL)", "System design (HLD + LLD)", "Placement preparation"],
    dsa: ["Revision mode + timed assessments"],
    dev: ["InfraWatch — intelligent infrastructure monitoring (real engineering + evaluation + deployment — LLM wrapper nahi)"],
    extras: ["Placement: DSA revision, CS, SQL, OOP, LLD/HLD, coding interviews, tech communication, resume, mocks"],
    projects: ["InfraWatch (engineering depth + deployment + evaluation)"],
    opportunities: ["On-campus placements begin", "Off-campus SDE + AI/ML roles"],
    checkpoints: ["RAG/LLM app built with evaluation", "Agent workflow with guardrails (approval-gated)", "System design: 5+ designs explained", "Resume + mocks started"],
    note: "AI feature sirf label ke liye mat lagao — technical justification chahiye."
  },
  {
    id: "p7", phase: "Semester 8", when: "Jan – May 2029",
    focus: "Placement readiness · interviews · portfolio · graduation",
    goal: "Offer + graduation portfolio",
    priority: ["Placements + interviews", "Timed assessments + advanced DSA", "AI/ML interviews", "Adaptive Learning Engine (final project)", "Portfolio completion"],
    dsa: ["Advanced problem solving + weak-topic elimination"],
    dev: ["Adaptive Learning Engine — recommendations + evaluation + evidence of competence"],
    extras: ["Behavioural interviews, resume refinement (SDE + AI/ML versions), research explanation, project explanation"],
    projects: ["Adaptive Learning Engine (capstone)"],
    opportunities: ["Full-time roles", "PPO conversions", "Research opportunities"],
    checkpoints: ["SDE resume + AI/ML resume ready", "Portfolio website live", "GitHub profile quality-checked", "Research documentation complete", "OSS contributions verified", "Interview-ready across tracks"],
    note: "Final deliverables: resume ×2, portfolio, quality repos, projects, research docs, verified OSS, interview readiness."
  }
];
DATA.weekSchedule = {
  college: [["Monday", "DSA + development"], ["Tuesday", "DSA + development + core CS"], ["Wednesday", "DSA + project"], ["Thursday", "DSA + development + core CS"], ["Friday", "DSA revision + project"], ["Saturday", "Project + open source/hackathon"], ["Sunday", "DSA revision + applications + rest"]],
  daily: [["DSA", "1.5 hrs"], ["Development / ML", "1-1.5 hrs"], ["Core CS", "30-45 min"], ["Revision / opportunities", "15-30 min"]],
  holiday: [["DSA + revision", "2 hrs"], ["Development / project", "2-2.5 hrs"], ["Core CS / ML", "1-1.5 hrs"], ["Applications / planning", "30 min"]],
  nots: ["Sirf question count chase mat karo", "Roz nayi language mat start karo", "Ek saath sab kuch mat seekho (React+ML+cloud+blockchain)", "Certificates collect karna goal nahi", "Copy projects resume mein mat daalo", "Meaningless PR count mat chase karo", "Har weekend hackathon = burnout", "Applications final year tak postpone mat karo", "CGPA ignore mat karo", "Dusron ke packages se panic mat karo"]
};
/* ===== Stage 5 — connected learning units (WHY -> ... -> NEXT, evidence-based states) ===== */
DATA.skillStates = ["Not Started", "Exploring", "Learning", "Practicing", "Guided Implementation", "Independent Implementation", "Applied in Project", "Demonstrated Proficiency"];
DATA.units = [
  { id: "py-oop", name: "Python OOP", why: "Maintainable software aur backend architecture ki bunyaad", problem: "Bina structure ke code scale nahi hota", req: [], depth: "Implementation + interview level",
    objectives: ["OOP ke 4 pillars independently implement karna", "Real problem mein OOP design karna"],
    concepts: ["Classes & objects", "Inheritance & polymorphism", "Encapsulation & abstraction", "Special methods", "Composition vs inheritance"],
    resources: [["Primary", "Python docs — Classes", "https://docs.python.org/3/tutorial/classes.html"], ["Supporting", "Real Python OOP", "https://realpython.com/python3-object-oriented-programming/"], ["Practice", "Exercism Python", "https://exercism.org/tracks/python"]],
    practice: ["Bina tutorial ke ek OO application", "Har pillar ka chhota example khud likho"],
    build: "Object-oriented expense/library tracker",
    apply: "FastAPI backend mein models/services mein",
    verify: "Assignment bina tutorial ke + design decisions explain karo",
    project: "PeerPrep backend", next: ["py-solid", "py-testing"] },
  { id: "py-solid", name: "SOLID & design principles", why: "Interview-level code quality aur team code samajhna", problem: "Rigid code change karne mein dard deta hai", req: ["py-oop"], depth: "Conceptual + applied",
    objectives: ["5 principles samjhana", "Existing code mein refactor karna"],
    concepts: ["SRP/OCP/LSP/ISP/DIP", "Refactoring patterns"],
    resources: [["Primary", "SOLID principles (freeCodeCamp)", "https://www.freecodecamp.org/news/solid-principles-explained-in-plain-english/"], ["Supporting", "Refactoring Guru", "https://refactoring.guru/design-patterns"]],
    practice: ["Apne purane project ko ek principle apply karke refactor karo"],
    build: "Ek chhote codebase ka refactor", apply: "PeerPrep ka ek module",
    verify: "Before/after code + reasoning likho", project: "PeerPrep", next: ["design-patterns"] },
  { id: "py-testing", name: "Testing with pytest", why: "Bina tests ke code trust nahi kar sakte — interviews mein bhi poochte hain", problem: "Bugs production mein jaate hain", req: ["py-oop"], depth: "Practical",
    objectives: ["Unit tests likhna", "AAA pattern", "Fixtures/mocking basics"],
    concepts: ["Unit vs integration", "AAA pattern", "Fixtures", "Parametrize", "Mocking"],
    resources: [["Primary", "pytest docs", "https://docs.pytest.org/"], ["Supporting", "Real Python pytest", "https://realpython.com/pytest-python-testing/"]],
    practice: ["Apne OO app ke liye 20+ tests likho"],
    build: "Tested library module (80%+ coverage)", apply: "PeerPrep API tests",
    verify: "CI-style test run with failures debug kiye", project: "PeerPrep", next: ["fastapi-basics"] },
  { id: "cpp-stl", name: "C++ STL", why: "DSA interviews ka standard toolkit", problem: "Har cheez khud likhne mein time waste", req: [], depth: "Interview level",
    objectives: ["Containers + iterators + comparators confidently use karna"],
    concepts: ["vector/string/pair", "map/unordered_map", "set/unordered_set", "stack/queue/priority_queue", "Sorting + custom comparators", "Complexity of operations"],
    resources: [["Primary", "CPPReference", "https://en.cppreference.com/w/cpp/container"], ["Supporting", "Striver STL video", "https://www.youtube.com/watch?v=RRVYpIET_RU"]],
    practice: ["Har container ka ek mini program", "Comparator wala custom sort"],
    build: "STL-based mini utility", apply: "DSA problems mein daily use",
    verify: "Bina docs ke common operations likh sako + complexities batao",
    project: "DSA practice", next: ["dsa-arrays"] },
  { id: "dsa-arrays", name: "DSA — Arrays & two pointers", why: "Interview DSA ka sabse common area", problem: "Pattern pehchan na aaye toh har problem nayi lagti hai", req: [], depth: "Independent solving",
    objectives: ["Traversal/reversal/prefix-sum/two-pointer patterns recognize + implement"],
    concepts: ["Traversal & manipulation", "Prefix sums", "Two pointers", "Kadane-type patterns", "Common easy/medium set"],
    resources: [["Primary", "Striver A2Z (sheet)", "https://takeuforward.org/strivers-a2z-dsa-course/strivers-a2z-dsa-course-sheet-2/"], ["Practice", "LeetCode Arrays", "https://leetcode.com/tag/array/"]],
    practice: ["Daily 1-2 problems — 20-30 min genuine try", "Pattern note har problem ka"],
    build: "Apna DSA notes + pattern notebook", apply: "Contests + mock interviews",
    verify: "3 problems bina hints ke + reattempt after gap",
    project: "Interview prep", next: ["dsa-binary-search"] },
  { id: "dsa-binary-search", name: "DSA — Binary search", why: "Search-space thinking — interviews ka favourite", problem: "Linear soch se optimized nahi banta", req: ["dsa-arrays"], depth: "Independent solving",
    objectives: ["Search space identify karna", "Lower/upper bound variants"],
    concepts: ["Classic BS", "Bound variants", "Search on answer", "Rotated arrays"],
    resources: [["Primary", "Striver BS playlist", "https://takeuforward.org/arrays/binary-search-in-arrays/"], ["Practice", "LeetCode Binary Search tag", "https://leetcode.com/tag/binary-search/"]],
    practice: ["10 BS problems — 5 bina hints"],
    build: "Apni BS template library", apply: "Real problems + contests",
    verify: "Template bina dekhe likho + edge cases batao",
    project: "Interview prep", next: ["dsa-strings"] },
  { id: "dsa-strings", name: "DSA — Strings & hashing", why: "String manipulation rounds mein common", problem: "Frequency/pattern tricks na aane se time lagta hai", req: ["dsa-arrays"], depth: "Independent solving",
    objectives: ["Frequency maps, palindrome logic, substring patterns"],
    concepts: ["Frequency counting", "Palindrome checks", "String builders", "Hashing basics"],
    resources: [["Primary", "Striver Strings", "https://takeuforward.org/strings/"], ["Practice", "LeetCode Strings", "https://leetcode.com/tag/string/"]],
    practice: ["10 string problems"],
    build: "String utility toolkit", apply: "Contests",
    verify: "Patterns explain karo + reattempt", project: "Interview prep", next: ["dsa-recursion"] },
  { id: "dsa-recursion", name: "DSA — Recursion & backtracking", why: "Trees/DP ke liye prerequisite", problem: "Recursion weak toh aage sab tough", req: ["dsa-arrays"], depth: "Strong foundation",
    objectives: ["Base case thinking", "Subsequence generation", "Backtracking templates"],
    concepts: ["Call stack", "Subsets/permutations", "Pruning", "Classic backtracking problems"],
    resources: [["Primary", "Striver Recursion", "https://takeuforward.org/recursion/"], ["Practice", "LeetCode Recursion", "https://leetcode.com/tag/recursion/"]],
    practice: ["Subsets, permutations, N-queens attempts"],
    build: "Recursion visualizer (small)", apply: "Trees/DP prep",
    verify: "Ek problem dry-run karke explain karo",
    project: "Interview prep", next: ["dsa-trees"] },
  { id: "dsa-trees", name: "DSA — Trees & BST", why: "Interview rounds ka staple", problem: "Hierarchical data samajhna zaroori", req: ["dsa-recursion"], depth: "Independent solving",
    objectives: ["Traversals, views, BST properties implement karna"],
    concepts: ["DFS/BFS traversals", "Height/diameter", "BST operations", "Tree DP intro"],
    resources: [["Primary", "Striver Trees", "https://takeuforward.org/binary-tree/"], ["Practice", "LeetCode Trees", "https://leetcode.com/tag/tree/"]],
    practice: ["15 tree problems"],
    build: "Tree visualizer/serializer", apply: "Interview rounds",
    verify: "3 problems bina hints + complexity proofs", project: "Interview prep", next: ["dsa-graphs"] },
  { id: "dsa-graphs", name: "DSA — Graphs", why: "Top companies ka favourite — aur real systems ka base", problem: "BFS/DFS patterns na aayein toh hard lagega", req: ["dsa-recursion"], depth: "Interview + applied",
    objectives: ["BFS/DFS, cycles, shortest paths, topological sort"],
    concepts: ["Representations", "BFS/DFS", "Cycle detection", "Dijkstra/topo sort", "DSU intro"],
    resources: [["Primary", "Striver Graph", "https://takeuforward.org/graph/"], ["Practice", "LeetCode Graph", "https://leetcode.com/tag/graph/"]],
    practice: ["20 graph problems"],
    build: "Pathfinding visualizer", apply: "EcoRoute jaisi problems",
    verify: "Patterns explain + implement karo", project: "EcoRoute", next: ["dsa-dp"] },
  { id: "dsa-dp", name: "DSA — Dynamic Programming", why: "Interview difficulty ceiling — patterns seekhna zaroori", problem: "Recursion se optimization tak ka raasta", req: ["dsa-recursion"], depth: "Pattern-based",
    objectives: ["Recursion → memoization → tabulation", "Classic patterns recognize karna"],
    concepts: ["1D DP", "Knapsack family", "LIS", "Grid DP", "DP on strings"],
    resources: [["Primary", "Striver DP", "https://takeuforward.org/dynamic-programming/"], ["Practice", "LeetCode DP", "https://leetcode.com/tag/dynamic-programming/"]],
    practice: ["20 DP problems — patterns ke hisaab se"],
    build: "DP pattern notebook", apply: "Contests + interviews",
    verify: "Har pattern ka ek problem bina hints", project: "Interview prep", next: [] },
  { id: "sql-basics", name: "SQL & DBMS foundations", why: "Har interview + har backend mein lagta hai", problem: "Data without query language = useless", req: [], depth: "Interview level",
    objectives: ["Queries likhna", "Normalization samajhna", "Transactions/ACID explain karna"],
    concepts: ["SELECT/WHERE/GROUP BY/ORDER BY", "Joins + subqueries", "Normalization", "Indexing", "Transactions & ACID"],
    resources: [["Primary", "SQLBolt", "https://sqlbolt.com/"], ["Supporting", "Postgres tutorial", "https://www.postgresqltutorial.com/"]],
    practice: ["50 SQL problems (LeetCode SQL / SQLZoo)"],
    build: "Apni practice DB + queries repo", apply: "PeerPrep ka data layer",
    verify: "Joins + normalization interview-style explain",
    project: "PeerPrep", next: ["fastapi-basics"] },
  { id: "fastapi-basics", name: "Python FastAPI backend", why: "Python ecosystem ka modern backend — ML deploy ke liye best", problem: "Frontend se zyada asli engineering backend mein hoti hai", req: ["py-oop", "sql-basics"], depth: "Build-ready",
    objectives: ["REST API design", "Validation", "DB integration", "Auth basics", "Testing"],
    concepts: ["Routing", "Pydantic validation", "CRUD + DB", "Auth (JWT basics)", "API testing"],
    resources: [["Primary", "FastAPI docs", "https://fastapi.tiangolo.com/tutorial/"], ["Practice", "FastAPI best practices", "https://github.com/zhanymkanov/fastapi-best-practices"]],
    practice: ["Ek CRUD API khud likho"],
    build: "PeerPrep API (auth + trackers + notes)", apply: "ML models deploy karo",
    verify: "API ko Postman/curl se test + edge cases handle",
    project: "PeerPrep", next: ["ml-numpy"] },
  { id: "react-basics", name: "React fundamentals", why: "Modern frontend + hackathon speed", problem: "Vanilla JS se bada UI manage nahi hota", req: [], depth: "Build-ready",
    objectives: ["Components, props, state, forms, routing, API data"],
    concepts: ["JSX & components", "Props/state", "Events & forms", "useEffect + fetch", "Routing"],
    resources: [["Primary", "React official docs", "https://react.dev/learn"], ["Practice", "React challenges", "https://react-challenges.vercel.app/"]],
    practice: ["Todo + dashboard UI banao"],
    build: "PeerPrep frontend", apply: "Hackathon projects",
    verify: "Bina tutorial ke ek page complete", project: "PeerPrep", next: ["ml-numpy"] },
  { id: "ml-numpy", name: "Data science stack (NumPy/Pandas/EDA)", why: "ML ka 80% kaam data samajhne mein hai", problem: "Bina data understanding ke models garbage dete hain", req: [], depth: "Practical",
    objectives: ["Data clean/visualize/insights nikalna"],
    concepts: ["NumPy arrays", "Pandas DataFrames", "Cleaning missing values", "EDA", "Feature engineering intro"],
    resources: [["Primary", "Pandas docs", "https://pandas.pydata.org/docs/user_guide/"], ["Supporting", "Kaggle Pandas course", "https://www.kaggle.com/learn/pandas"]],
    practice: ["Ek dataset pe full EDA notebook"],
    build: "EDA notebook + insights report", apply: "ML projects ke liye data prep",
    verify: "Bina guide ke dataset explore + 5 insights do",
    project: "ML project", next: ["ml-supervised"] },
  { id: "ml-supervised", name: "Machine learning fundamentals", why: "AI/ML direction ki bunyaad — aur SDE roles mein bhi poochte hain", problem: "Algorithms bina intuition ke black boxes hain", req: ["ml-numpy"], depth: "Conceptual + applied",
    objectives: ["Regression/classification implement + evaluate", "Overfitting/underfitting handle", "Metrics choose karna"],
    concepts: ["Train/val/test split", "Linear/logistic regression", "Trees/forests", "SVM/KNN/NB", "Metrics (precision/recall/F1)", "Cross-validation & tuning"],
    resources: [["Primary", "Scikit-learn docs", "https://scikit-learn.org/stable/user_guide.html"], ["Supporting", "Andrew Ng ML course", "https://www.coursera.org/learn/machine-learning"]],
    practice: ["3 datasets pe models compare karo"],
    build: "Ek end-to-end ML project (spam classifier type)", apply: "PlagScan-Lite ka core",
    verify: "Model choice + metrics justify karo",
    project: "PlagScan-Lite", next: [] },
  { id: "gsoc-workflow", name: "Open source & GSoC workflow", why: "Real engineering experience + GSoC 2027 opportunity", problem: "Team codebases samajhna ek alag skill hai", req: [], depth: "Participation-ready",
    objectives: ["Repo/issue/PR workflow", "Maintainer communication", "Proposal writing"],
    concepts: ["Contribution guidelines", "Issue selection", "Docs/testing/bugfix PRs", "Code review etiquette", "Proposal structure"],
    resources: [["Primary", "GSoC FAQ", "https://developers.google.com/open-source/gsoc/faq"], ["Supporting", "First Contributions", "https://github.com/firstcontributions/first-contributions"]],
    practice: ["Vacanza Holidays explore: issues padho, ek docs PR try karo"],
    build: "Apna contribution log", apply: "GSoC 2027 proposal",
    verify: "Ek genuine PR attempt + feedback documented",
    project: "Vacanza Holidays contributions", next: [] },
  { id: "research-methods", name: "Research methodology", why: "Cattle facial recognition direction ke liye zaroori — aur research internships ke liye", problem: "Bina method ke experiments meaningless hote hain", req: ["ml-supervised"], depth: "Foundational",
    objectives: ["Literature review karna", "Gap identify karna", "Experiment design + evaluation"],
    concepts: ["Paper reading", "Research gap", "Baselines", "Experimental design", "Metrics + ablation", "Reproducibility", "Citations"],
    resources: [["Primary", "Google research writing guide", "https://research.google/pubs/pub43233/"], ["Supporting", "Papers With Code", "https://paperswithcode.com/"]],
    practice: ["3 papers ka structured summary likho"],
    build: "Literature review document", apply: "Cattle recognition research",
    verify: "Gap statement + experiment plan likho (honest — fabricated claims nahi)",
    project: "Research Lab", next: [] }
];

/* ===== REBUILD v2 — the roadmap (spec §6): connected progression Jan 2027 -> 2029 ===== */
DATA.roadmap = [
  { id: "sem4", title: "Semester 4", when: "Jan – May 2027", phase: "The Foundation Phase",
    goal: "Strong programming, problem-solving aur software engineering foundations",
    objectives: ["DSA foundation (arrays → trees)", "Python/OOP/testing/SQL/API basics", "CS fundamentals first pass", "ML math + first models", "Git workflows + first contributions", "One NEW flagship project"],
    milestones: [
      { id: "m1", name: "DSA: arrays → trees covered (A2Z old sheet)", next: "m2" },
      { id: "m2", name: "Python OOP + unit testing demonstrated", next: "m3" },
      { id: "m3", name: "CS fundamentals first pass (OOP/DBMS/OS/CN)", next: "m4" },
      { id: "m4", name: "ML foundations: EDA + first supervised models", next: "m5" },
      { id: "m5", name: "First genuine open-source contribution", next: "m6" },
      { id: "m6", name: "Semester 4 flagship project shipped", next: null }
    ],
    dsa: "Arrays, binary search, strings/hashing, recursion/backtracking, linked lists, stacks/queues, trees + patterns (A2Z old sheet — 455, source of truth)",
    learn: "Python, OOP, file handling, exceptions, modules, Git, debugging, unit testing, clean code, SQL, API + backend fundamentals",
    cs: "OOP · DBMS · Operating Systems · Computer Networks",
    ml: "Math for ML, NumPy, Pandas, preprocessing, visualization, supervised + unsupervised basics, evaluation, scikit-learn",
    oss: "Git/GitHub workflows, repo exploration, contribution guidelines, issues/PRs, testing & docs — GSoC 2027 where timelines permit",
    opportunities: "GSoC 2027 exploration, college hackathons, summer internship discovery",
    deliverables: ["Semester 4 flagship project (new — not recycled)", "Research: cattle facial recognition organized (literature/method/prep)"],
    note: "Do NOT replace the A2Z old sheet. GSoC: verify timelines officially — no guarantees." },
  { id: "summer27", title: "Summer 2027", when: "Jun – Jul 2027", phase: "Application & Experience",
    goal: "Open-source + internship applications + backend depth + deployment",
    objectives: ["Open-source contributions", "Internship applications", "Backend development + deployment", "Hackathons + collaborative engineering", "Portfolio improvement"],
    milestones: [
      { id: "s1", name: "Project deployed + documented", next: "s2" },
      { id: "s2", name: "Consistent OSS contributions logged", next: "s3" },
      { id: "s3", name: "Internship applications active", next: null }
    ],
    dsa: "Consistent practice + weak-topic revision",
    learn: "Backend engineering: FastAPI, PostgreSQL, auth, deployment, testing",
    cs: "Interview-oriented revision",
    ml: "Practical ML implementation continue",
    oss: "GSoC participation if selected; else continued contributions",
    opportunities: "Summer internships (SDE/ML), hackathons",
    deliverables: ["Deployed engineering product", "Portfolio updated"],
    note: "Internship mile toh uske around schedule adapt karo." },
  { id: "sem5", title: "Semester 5", when: "Aug – Dec 2027", phase: "The Practical ML Phase",
    goal: "ML workflows + backend engineering + research implementation",
    objectives: ["DSA strengthened", "Advanced Python + backend engineering", "ML workflows: feature engineering, model selection, evaluation", "Practical ML deployment", "Research implementation continues", "NEW flagship project"],
    milestones: [
      { id: "t1", name: "DSA: graphs/DP patterns started", next: "t2" },
      { id: "t2", name: "End-to-end ML pipeline with honest evaluation", next: "t3" },
      { id: "t3", name: "Research: experiment #1 completed (documented)", next: "t4" },
      { id: "t4", name: "Semester 5 flagship shipped", next: null }
    ],
    dsa: "Advanced topics + mixed timed practice + revision discipline",
    learn: "Advanced Python, advanced SQL, backend architecture, ML pipelines, feature engineering, model selection, cross-validation, error analysis, ML deployment",
    cs: "Advanced DBMS + LLD basics",
    ml: "ML workflows in depth",
    oss: "Contribution continuity",
    opportunities: "Winter internships, research internships, programs",
    deliverables: ["Flagship #2 (new)", "Research experiments documented"],
    note: "Similarity ≠ plagiarism detection (project evaluation honest rakhna)." },
  { id: "sem6", title: "Semester 6", when: "Jan – May 2028", phase: "The AI Engineering Phase",
    goal: "Deep learning + computer vision + research experimentation",
    objectives: ["Deep learning (CNNs, transformers, attention)", "PyTorch + model optimization + deployment", "Computer vision depth", "Research experimentation", "NEW flagship project"],
    milestones: [
      { id: "u1", name: "PyTorch model trained + tracked experiments", next: "u2" },
      { id: "u2", name: "CV project with transfer learning + metrics", next: "u3" },
      { id: "u3", name: "Research: controlled experiments + honest results", next: "u4" },
      { id: "u4", name: "Semester 6 flagship shipped", next: null }
    ],
    dsa: "Interview-level practice + timed sessions",
    learn: "Neural nets, CNNs, transformers, attention, PyTorch, optimization, deployment, APIs, architecture",
    cs: "System design foundations",
    ml: "Deep learning + computer vision",
    oss: "Relevant contributions",
    opportunities: "Summer internship 2028 (early applications), research internships",
    deliverables: ["Flagship #3 (new)", "Research: reproducible experiments"],
    note: "Research results kabhi fabricate nahi." },
  { id: "sem7", title: "Semester 7", when: "Aug 2028 – 2029", phase: "The Advanced Specialization",
    goal: "GenAI + Agentic AI + system design + placement preparation",
    objectives: ["GenAI: LLMs, embeddings, vector DBs, RAG, evaluation", "Agentic AI: tools, orchestration, memory, multi-agent", "System design + LLD", "Production deployment", "Internship/PPO prep", "Advanced flagship project"],
    milestones: [
      { id: "v1", name: "RAG application with evaluation", next: "v2" },
      { id: "v2", name: "Agent workflow with guardrails", next: "v3" },
      { id: "v3", name: "System design: 5+ designs explained", next: "v4" },
      { id: "v4", name: "Placement prep active (resume + mocks)", next: "v5" },
      { id: "v5", name: "Advanced flagship shipped", next: null }
    ],
    dsa: "Revision mode + assessments",
    learn: "NLP, embeddings, transformers, LLM architecture, prompt engineering, fine-tuning, RAG, LLM eval, agents, orchestration, multi-agent, system design, LLD, production deployment",
    cs: "System design + CS interview revision",
    ml: "GenAI/Agentic depth",
    oss: "Selective, high-quality",
    opportunities: "Placements begin (on + off campus), PPO conversion",
    deliverables: ["Flagship #4 (new, advanced)", "Interview-ready resume(s)"],
    note: "Prompt engineering as ENGINEERING discipline — not tricks." },
  { id: "sem8", title: "Semester 8", when: "2029", phase: "The Professional Transition",
    goal: "Placement + graduation readiness",
    objectives: ["Placement preparation + interviews", "DSA + CS + system design revision", "Resume optimization + portfolio finalization", "Referrals + networking", "Final project + full-time opportunities"],
    milestones: [
      { id: "w1", name: "Resume + portfolio finalized", next: "w2" },
      { id: "w2", name: "Interview loop completed (real experience)", next: "w3" },
      { id: "w3", name: "Final project + graduation portfolio complete", next: null }
    ],
    dsa: "Revision + advanced problem solving",
    learn: "Interview-specific depth",
    cs: "Full revision",
    ml: "AI/ML interview prep",
    oss: "Maintain only",
    opportunities: "Full-time roles, referrals, networking",
    deliverables: ["Graduation portfolio", "Offer decision made on evidence"],
    note: "Offer na mile toh: analysis → gaps → plan. Ek season se career decide nahi hota." }
];

/* ===== REAL opportunities — verified Dec 2026. Never invent; always source + verify date. ===== */
DATA.opportunities = {
  verified: "2026-12-16",
  hackathons: [
    { name: "HACK2027 (SIMATS Engineering)", org: "SIMATS Chennai", when: "Finale 18-19 Feb 2027 (24-hr offline)", deadline: "20 Jan 2027", mode: "Hybrid (online screening + offline finale)", team: "2-4", prize: "Free entry", eligible: true, status: "Open",
      source: "https://hack2027.devfolio.co", skills: ["team build", "rapid prototyping", "pitching"], note: "Round 1: online idea + PPT screening (top 75 teams). Verified on organiser page." },
    { name: "CODEATHON '27", org: "Sri Eshwar College of Engineering (SECE)", when: "Offline round 28 Jan 2027", deadline: "3 Jan 2027", mode: "Online submission + offline round", team: "4-6", prize: "₹35K pool", eligible: true, status: "Open",
      source: "https://techsnap.in/hackathons/codeathon-27-innovate-build-transform-feb9cf9a", skills: ["AI projects", "teamwork", "presentation"], note: "Unstop listing — organiser page pe dates confirm karo." },
    { name: "Aurelion 2.0 — AI Innovation Camp & Hackathon", org: "Karunya Institute", when: "Feb 2027", deadline: "10 Feb 2027", mode: "On-campus", team: "TBA", prize: "TBA", eligible: true, status: "Open",
      source: "https://techsnap.in/hackathons/hack2027-c7799a1a", skills: ["AI/ML", "innovation"], note: "Techsnap listing — official page se verify karo." },
    { name: "Microsoft Imagine Cup 2027", org: "Microsoft", when: "Season through 2027", deadline: "28 Feb 2027", mode: "Online (startup competition)", team: "Flexible", prize: "$250K champion + credits", eligible: true, status: "Open",
      source: "https://imaginecup.microsoft.com", skills: ["product thinking", "AI/ML", "pitch"], note: "Student startup category hai — business verification maang sakte hain." },
    { name: "Google Solution Challenge 2027", org: "Google Developer Groups", when: "Pattern: registration ~March, finale ~June", deadline: "Not announced — watch GDG On Campus", mode: "Online + virtual finale", team: "Up to 4", prize: "₹10L pool (2026 season)", eligible: true, status: "Upcoming",
      source: "https://developers.google.com/community/solution-challenge", skills: ["SDGs projects", "Google tech", "demo video"], note: "RECURRING pattern (2026: reg Mar-Apr). Official 2027 announcement ka wait karo." },
    { name: "Smart India Hackathon 2027", org: "Govt. of India (via college)", when: "Pattern: problem statements ~Aug, nominations ~Sep-Oct", deadline: "Not announced — college internal round se hota hai", mode: "On-campus finale", team: "6", prize: "₹1.5L winning team (per category)", eligible: true, status: "Upcoming",
      source: "https://sih.gov.in", skills: ["real problem statements", "team delivery"], note: "RECURRING pattern (SIH 2026 closed Oct 2026). College ke through hi jaata hai — placement cell se jud ke raho." },
    { name: "MLH Season Events / Global Hack Weeks", org: "Major League Hacking", when: "Saal bhar (season list live)", deadline: "Event-wise", mode: "Online + offline", team: "Flexible", prize: "Event-wise", eligible: true, status: "Recurring",
      source: "https://mlh.io", skills: ["rapid building", "community"], note: "India events bhi aate hain (NMIT Hacks, HackPrix). Global Hack Weeks online = low-stakes practice." }
  ],
  internships: [
    { name: "Microsoft Explore (India)", org: "Microsoft", when: "Summer 2027 · 8 weeks (India)", deadline: "Applications ~Oct-Dec for next summer", mode: "Internship", eligible: true, status: "WATCH NOW",
      source: "https://careers.microsoft.com/v2/global/en/students.html", skills: ["intro CS", "calculus", "OOP"], note: "1st/2nd year ke liye DESIGN — tumhare liye best fit. India = apna region. Apply ek hi posting pe karo. Positions 5 din khule rehte hain — alerts lagao." },
    { name: "Amazon SDE Intern — Summer 2027", org: "Amazon", when: "12 weeks · summer 2027", deadline: "Ongoing review (Oct 2026 se live)", mode: "Internship (US posting; India postings separately)", eligible: true, status: "Open",
      source: "https://amazon.jobs", skills: ["DSA", "OOP", "AI-assisted dev tools", "projects"], note: "Degree conferral Oct 2027-Sep 2029 → 2029 batch ELIGIBLE. 90-min OA (coding + work style). India roles ke liye amazon.jobs pe location filter karo." },
    { name: "Microsoft University Intern (India)", org: "Microsoft", when: "Summer · 12 weeks", deadline: "Rolling — roles filled tak open", mode: "Internship", eligible: false, status: "Later (pre-final year)",
      source: "https://careers.microsoft.com/v2/global/en/students.html", skills: ["DSA", "projects", "system design basics"], note: "Pre-final year (3rd year) ke liye — tumhare liye Summer 2028. Tab tak DSA + projects strong karo." },
    { name: "Google SWE Intern (India)", org: "Google", when: "Summer · 10-12 weeks", deadline: "Summer 2027: closed (June 2026 window). Summer 2028: ~June 2028 expect karo", mode: "Internship (Bengaluru/Hyderabad/Pune)", eligible: false, status: "Watch June 2028",
      source: "https://careers.google.com", skills: ["DSA (graphs/DP)", "CS fundamentals", "projects"], note: "Penultimate year (2028 grads) ke liye — tum Summer 2028 mein penultimate ho. Transcript + resume ready rakho." },
    { name: "Google STEP", org: "Google", when: "—", deadline: "—", mode: "—", eligible: false, status: "DISCONTINUED",
      source: "https://buildyourfuture.withgoogle.com", skills: [], note: "March 2025 se program nahi aaya — koi STEP 2027 posting nahi. General SWE intern posting pe apply karo. (Ye important honesty check hai — purani info mislead karti hai.)" },
    { name: "Goldman Sachs Summer Analyst (India)", org: "Goldman Sachs", when: "8-10 weeks · summer", deadline: "2028 internships: ~1 Jul 2027 se khulte hain", mode: "Internship (Engineering division)", eligible: false, status: "Watch 2027",
      source: "https://www.goldmansachs.com/careers/students", skills: ["DSA", "CS fundamentals", "communication"], note: "2027 summer = 2028 grads ke liye; 2028 summer = 2029 grads — TUM. July 2027 se India page watch karo." },
    { name: "Amazon ML Challenge / HackOn With Amazon", org: "Amazon", when: "Annual (Sep / May windows)", deadline: "Event-wise", mode: "Hackathon → PPI pipeline", eligible: false, status: "Eligibility check",
      source: "https://unstop.com", skills: ["ML", "DSA", "GenAI MCQs"], note: "2027/2028 grads ke liye tha — 2029 ke liye next edition dekhna. PPI = Applied Scientist Intern tak ka raasta." }
  ]
};
