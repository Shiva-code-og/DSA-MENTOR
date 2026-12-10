// src/api/modulesData.js
// Pure Dynamic API Fetcher for Chapter-Wise Modules - ZERO Hardcoded Problems

const LEETCODE_API_URL = 'https://raw.githubusercontent.com/PPsteven/leetcode-tool/master/problems.json';

// Optional API Key support (from environment or runtime)
const CHAPTER_CACHE_KEY = 'dsa_dynamic_chapter_modules_v2';
const API_KEY = import.meta.env?.VITE_LEETCODE_API_KEY || '';

// 16 Chapter Definitions with Conceptual Cheatsheets and Pattern Rules
export const CHAPTER_CONFIGS = [
  {
    id: 'ch-1-arrays-hashing',
    chapterNumber: 1,
    title: 'Arrays & Hashing Masterclass',
    icon: '📦',
    tagline: 'O(1) Hash lookups, frequency counting, and prefix arithmetic',
    complexity: { time: 'O(N)', space: 'O(N)' },
    cheatsheet: {
      mentalModel: 'Convert brute-force O(N²) nested scans into O(N) by storing previously seen elements, frequencies, or running prefix states in a Hash Map / Set.',
      keyPatterns: ['Complement Lookup (Target - Current)', 'Character Frequency Arrays (size 26)', 'Prefix Product & Running Accumulators', 'Hash Set Continuous Range Probing'],
      pitfalls: 'Be mindful of hash collisions in worst-case scenarios and integer overflow when computing products or large prefix sums.'
    },
    anchorIds: ["217", "1", "242"],
    qualifierIds: ["49", "238", "128", "560"],
    topicKeywords: ['array', 'hash', 'hash-table', 'map', 'counting']
  },
  {
    id: 'ch-2-two-pointers',
    chapterNumber: 2,
    title: 'Two Pointers Technique',
    icon: '👉👈',
    tagline: 'Squeeze search spaces and collapse O(N²) quadratic checks to O(N)',
    complexity: { time: 'O(N)', space: 'O(1)' },
    cheatsheet: {
      mentalModel: 'Leverage sorted arrays or boundary constraints with converging (left/right) or fast/slow pointers to eliminate redundant comparisons in constant auxiliary space.',
      keyPatterns: ['Inward Converging Pointers', 'Fixed Pivot with Sub-Pointers (3Sum)', 'Greedy Area Bounding (Height Elimination)', 'Two-pointer Palindrome Symmetry'],
      pitfalls: 'Always skip duplicate elements when incrementing/decrementing pointers in k-Sum problems to prevent duplicate tuples in results.'
    },
    anchorIds: ["125", "167"],
    qualifierIds: ["15", "11", "42", "16"],
    topicKeywords: ['two-pointers', 'pointer', 'two pointers']
  },
  {
    id: 'ch-3-sliding-window',
    chapterNumber: 3,
    title: 'Sliding Window Pattern',
    icon: '🪟',
    tagline: 'Maintain dynamic & fixed subarray state without redundant recomputation',
    complexity: { time: 'O(N)', space: 'O(K)' },
    cheatsheet: {
      mentalModel: 'Expand the right boundary to satisfy a condition, then shrink the left boundary while condition holds (or when invalid). Compute target metric (min length, max length, sum) at each step.',
      keyPatterns: ['Fixed Size Window (Rolling Sum/Max)', 'Dynamic Expanding/Shrinking Window', 'Hash Map Last-Seen Index Window', 'Character Count Replacements'],
      pitfalls: 'Ensure the left pointer only moves forward and does not reset to earlier positions.'
    },
    anchorIds: ["121", "643", "3"],
    qualifierIds: ["424", "567", "76", "239"],
    topicKeywords: ['sliding-window', 'sliding window', 'window']
  },
  {
    id: 'ch-4-stack',
    chapterNumber: 4,
    title: 'Stack & Monotonic Stack',
    icon: '🥞',
    tagline: 'LIFO evaluation, nested bracket validation, and Next Greater Element',
    complexity: { time: 'O(N)', space: 'O(N)' },
    cheatsheet: {
      mentalModel: 'Use standard stacks for nested structures & undo history. Use Monotonic Stacks (strictly increasing/decreasing) to find the nearest greater/smaller neighbor in O(1) amortized time.',
      keyPatterns: ['Matching Parentheses / LIFO Matching', 'Min/Max Auxiliary Stack', 'Monotonic Decreasing Stack for Next Greater Element', 'Histogram Boundary Resolution'],
      pitfalls: 'Always store indices (rather than just values) on monotonic stacks if distance or area calculations are required.'
    },
    anchorIds: ["20", "155", "739"],
    qualifierIds: ["150", "853", "84"],
    topicKeywords: ['stack', 'monotonic-stack']
  },
  {
    id: 'ch-5-binary-search',
    chapterNumber: 5,
    title: 'Binary Search & Search Space',
    icon: '🔍',
    tagline: 'Logarithmic O(log N) division & Binary Search on the Answer space',
    complexity: { time: 'O(log N)', space: 'O(1)' },
    cheatsheet: {
      mentalModel: 'Not just for sorted arrays! Any problem where a monotonic condition exists (if X works, all Y > X work) can be solved by binary searching the answer domain [low, high].',
      keyPatterns: ['Standard Sorted Array Midpoint', 'Binary Search on Rotated Arrays (identify sorted half)', 'Binary Search on Solution Range (Koko Bananas)', '2D Matrix Flattening'],
      pitfalls: 'Always use mid = low + (high - low) / 2 to avoid 32-bit integer overflow in C++ and Java.'
    },
    anchorIds: ["704", "74", "875"],
    qualifierIds: ["153", "33", "981"],
    topicKeywords: ['binary-search', 'binary search']
  },
  {
    id: 'ch-6-linked-lists',
    chapterNumber: 6,
    title: 'Linked Lists & Fast-Slow Pointers',
    icon: '🔗',
    tagline: 'Pointer rewiring, dummy heads, Floyd’s cycle detection, and merge sort',
    complexity: { time: 'O(N)', space: 'O(1)' },
    cheatsheet: {
      mentalModel: 'Always instantiate a dummy head node to eliminate edge cases for head node deletions or merges. Use Tortoise and Hare (fast/slow pointers) for cycle detection and finding list midpoints.',
      keyPatterns: ['Dummy Head Initialization', 'Prev-Curr-Next 3-Pointer Inversion', 'Floyd’s Tortoise & Hare', 'Divide & Conquer Linked List Merging'],
      pitfalls: 'Always save curr->next in a temporary variable before mutating pointer links to prevent breaking references.'
    },
    anchorIds: ["206", "21", "141"],
    qualifierIds: ["143", "19", "23", "287", "138"],
    topicKeywords: ['linked-list', 'linked list']
  },
  {
    id: 'ch-7-trees',
    chapterNumber: 7,
    title: 'Binary Trees & Traversals',
    icon: '🌳',
    tagline: 'Recursive DFS (Pre/In/Post), BFS Level-Order, and Subtree Properties',
    complexity: { time: 'O(N)', space: 'O(H)' },
    cheatsheet: {
      mentalModel: 'Tree problems are subproblem compositions. Solve for root.left and root.right recursively (bottom-up), then combine answers at the current node.',
      keyPatterns: ['Depth-First Search (DFS) Post-Order Accumulation', 'Breadth-First Search (BFS) Queue Snapshot per Level', 'Tree Inversion / Mirroring', 'Global Path Sum Tracking via Bubble Up'],
      pitfalls: 'Distinguish between the value returned to the parent recursion vs the global answer updated across the entire tree.'
    },
    anchorIds: ["104", "226", "100"],
    qualifierIds: ["102", "572", "110", "105", "124", "297"],
    topicKeywords: ['tree', 'binary-tree', 'breadth-first-search', 'depth-first-search']
  },
  {
    id: 'ch-8-bst',
    chapterNumber: 8,
    title: 'Binary Search Trees (BST)',
    icon: '🌲',
    tagline: 'Left < Root < Right invariant, In-order sorting, and Range Validation',
    complexity: { time: 'O(log N)', space: 'O(H)' },
    cheatsheet: {
      mentalModel: 'Every node in left subtree is strictly less than root, and every node in right subtree is strictly greater. An In-Order traversal of a valid BST always yields a sorted array.',
      keyPatterns: ['Directional Ancestor Search (LCA in BST)', 'Range Propagation (minVal < val < maxVal)', 'In-Order Traversal Kth Element', 'Preorder & Inorder Tree Reconstruction'],
      pitfalls: 'A node is NOT just greater than its immediate left child—it must be greater than ALL nodes in its entire left subtree. Pass min/max bounds downwards!'
    },
    anchorIds: ["98", "235"],
    qualifierIds: ["230", "701", "450"],
    topicKeywords: ['binary-search-tree', 'bst']
  },
  {
    id: 'ch-9-backtracking',
    chapterNumber: 9,
    title: 'Backtracking & Recursion Tree',
    icon: '⚡',
    tagline: 'State space exploration, decision trees, pruning, and state restoration',
    complexity: { time: 'O(2^N) / O(N!)', space: 'O(N)' },
    cheatsheet: {
      mentalModel: 'Formulate every problem as a Decision Tree. Follow 3 steps: 1) Choose an option, 2) Explore recursively, 3) Un-choose (backtrack state mutation) so adjacent branches explore cleanly.',
      keyPatterns: ['Include vs Exclude Subsets', 'Permutations with Used-flags', 'Combination Sum with Target Reduction', '2D Grid DFS Backtracking (Visited Restoring)'],
      pitfalls: 'Always append a copy of the accumulator path (path[:]) when adding to results, not the mutable reference itself!'
    },
    anchorIds: ["78", "46"],
    qualifierIds: ["90", "39", "17", "79", "131", "51"],
    topicKeywords: ['backtracking', 'recursion']
  },
  {
    id: 'ch-10-heap',
    chapterNumber: 10,
    title: 'Heap & Priority Queue',
    icon: '⛰️',
    tagline: 'Top-K dynamic ranking, K-way merges, and Dual-Heap streaming medians',
    complexity: { time: 'O(N log K)', space: 'O(K)' },
    cheatsheet: {
      mentalModel: 'Need the top K largest? Keep a Min-Heap of size K (ejecting smaller items). Need top K smallest? Keep a Max-Heap of size K. Want dynamic running median? Balance two heaps.',
      keyPatterns: ['Top-K Elements with Fixed Size Min-Heap', 'Frequency Priority Queue', 'Cooldown Queue + Max Heap (Task Scheduling)', 'Two Heaps Median Balancer'],
      pitfalls: 'In Python, heapq is a min-heap by default. Multiply numbers by -1 to simulate a max-heap.'
    },
    anchorIds: ["1046", "215"],
    qualifierIds: ["973", "621", "295", "355"],
    topicKeywords: ['heap', 'priority-queue']
  },
  {
    id: 'ch-11-graphs-bfs-dfs',
    chapterNumber: 11,
    title: 'Graphs: BFS, DFS & Grid Traversal',
    icon: '🌐',
    tagline: 'Connected components, matrix flood fills, shortest paths, and multi-source BFS',
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    cheatsheet: {
      mentalModel: 'Treat 2D matrices as implicit graphs where each cell (r, c) has up to 4 edges (up, down, left, right). Use DFS for component exploration/sink and BFS for shortest steps.',
      keyPatterns: ['Grid Flood Fill / Island Sinking', 'Clone Graph with Visited Memo Hash Map', 'Multi-source BFS (Rotting Oranges)', 'Pacific/Atlantic Water Boundary Reverse Flow'],
      pitfalls: 'Mark grid cells as visited immediately upon pushing to the BFS queue, not when dequeuing, to avoid redundant enqueueing and TLE.'
    },
    anchorIds: ["200", "133"],
    qualifierIds: ["994", "130", "417", "1091"],
    topicKeywords: ['graph', 'matrix', 'flood-fill']
  },
  {
    id: 'ch-12-graphs-topo-unionfind',
    chapterNumber: 12,
    title: 'Advanced Graphs: Topo Sort & DSU',
    icon: '🗺️',
    tagline: 'DAG dependency resolution, cycle detection, and Disjoint Set Union (DSU)',
    complexity: { time: 'O(V + E)', space: 'O(V + E)' },
    cheatsheet: {
      mentalModel: 'For dependency ordering (prerequisites, build order), build an adjacency list and in-degree array for Kahn’s BFS algorithm. For dynamic connectivity and cycle detection in undirected graphs, use Disjoint Set Union (DSU) with path compression.',
      keyPatterns: ['Kahn’s In-Degree Algorithm (Topological Sort)', '3-State Color Cycle Detection (White/Gray/Black)', 'Disjoint Set Union (Union-Find with Rank & Path Compression)', 'Minimum Spanning Trees'],
      pitfalls: 'If in-degree BFS finishes without processing all V vertices, a cycle exists!'
    },
    anchorIds: ["207", "210", "684"],
    qualifierIds: ["547", "1319", "1584"],
    topicKeywords: ['topological-sort', 'union-find', 'disjoint-set']
  },
  {
    id: 'ch-13-1d-dp',
    chapterNumber: 13,
    title: '1D Dynamic Programming',
    icon: '📈',
    tagline: 'Overlapping subproblems, state transitions, memoization, and space reduction',
    complexity: { time: 'O(N)', space: 'O(1) to O(N)' },
    cheatsheet: {
      mentalModel: '1) Define state: what does dp[i] represent? 2) Find transition: how does dp[i] compute from previous dp[i-1], dp[i-2]? 3) Set base cases: dp[0], dp[1]. 4) Optimize space if only the last 2 states are needed.',
      keyPatterns: ['Fibonacci Jump Transitions (Stairs)', 'Include vs Exclude Adjacent (House Robber)', 'Unbounded Coin Knapsack (min coins for target)', 'Longest Increasing Subsequence (LIS)'],
      pitfalls: 'Initialize DP arrays with appropriate neutral values (e.g. 0 for max accumulation, infinity for min-cost search).'
    },
    anchorIds: ["70", "746", "198"],
    qualifierIds: ["213", "322", "300", "139", "152", "91"],
    topicKeywords: ['dynamic-programming', 'memoization']
  },
  {
    id: 'ch-14-2d-dp',
    chapterNumber: 14,
    title: '2D & Advanced Dynamic Programming',
    icon: '🧩',
    tagline: 'Grid paths, String LCS, Edit Distance, and Palindrome interval DP',
    complexity: { time: 'O(M * N)', space: 'O(M * N) or O(N)' },
    cheatsheet: {
      mentalModel: 'When working with 2 strings or 2D grids, create a table dp[i][j] representing prefixes s1[0..i] and s2[0..j]. Transitions compare matches vs mismatches.',
      keyPatterns: ['Grid Path Counting (Unique Paths)', 'Longest Common Subsequence (LCS Matrix)', 'Edit Distance (Insert / Delete / Replace)', 'Center Expansion vs Matrix Interval DP'],
      pitfalls: 'Take special care with 1-based indexing for strings in DP tables to handle empty string base cases cleanly.'
    },
    anchorIds: ["62", "63", "1143"],
    qualifierIds: ["64", "72", "647", "518", "494"],
    topicKeywords: ['2d-dynamic-programming', 'lcs', 'edit-distance']
  },
  {
    id: 'ch-15-intervals-greedy',
    chapterNumber: 15,
    title: 'Intervals & Greedy Algorithms',
    icon: '⏱️',
    tagline: 'Sorting by start/end boundaries, interval merging, and greedy event processing',
    complexity: { time: 'O(N log N)', space: 'O(N)' },
    cheatsheet: {
      mentalModel: 'Always sort intervals first (usually by start_time, sometimes by end_time for non-overlapping). Iterate through and compare curr.start with prev.end to detect collisions.',
      keyPatterns: ['Sort & Merge Overlapping Intervals', 'Insert Interval in 3 Linear Passes', 'Earliest Finish Time Greedy Selection', 'Start/End Sweep-Line Event Arrays'],
      pitfalls: 'Do not forget to handle completely disjoint intervals that sit before or after the merge candidate.'
    },
    anchorIds: ["56", "57"],
    qualifierIds: ["986", "435", "2406", "1851"],
    topicKeywords: ['intervals', 'greedy', 'sweep-line']
  },
  {
    id: 'ch-16-trie-advanced',
    chapterNumber: 16,
    title: 'Trie (Prefix Tree) & Search',
    icon: '🎋',
    tagline: 'Prefix Trees, O(L) dictionary lookups, and wildcard regex traversal',
    complexity: { time: 'O(L)', space: 'O(N * L)' },
    cheatsheet: {
      mentalModel: 'A Trie (Prefix Tree) stores strings letter by letter along tree paths. Each node has an array children[26] and a boolean isEndOfWord. Enables lightning fast autocomplete and prefix queries in O(word_length).',
      keyPatterns: ['Standard 26-Array TrieNode', 'Prefix Matching with startsWith', 'Backtracking DFS with Wildcards (.)', 'Trie + Grid Boggle Search'],
      pitfalls: 'Remember to free/garbage-collect unused child pointers if implementing in C++.'
    },
    anchorIds: ["208", "211"],
    qualifierIds: ["212"],
    topicKeywords: ['trie', 'prefix-tree']
  }
];

let dynamicModulesCache = null;
let dynamicFlatProblemsCache = null;
let rawProblemDictCache = null;

// Dynamic problem transformer from raw API payload
function transformRawProblem(p, rawId, isAnchor, chapter) {
  const qId = String(p.frontendQuestionId || rawId);
  const diff = (p.difficulty || 'MEDIUM').toUpperCase();
  const diffFormatted = diff === 'EASY' ? 'Easy' : diff === 'HARD' ? 'Hard' : 'Medium';

  const topicTags = (p.topicTags || []).map(t => t.name || t.slug || t).filter(Boolean);
  if (topicTags.length === 0) topicTags.push(chapter.title.split(' ')[0]);

  const topCompanyTags = (p.extra?.topCompanyTags || []).map(c => {
    const slug = c.slug || '';
    return slug.charAt(0).toUpperCase() + slug.slice(1);
  }).filter(Boolean);

  const defaultCompanies = ['Google', 'Amazon', 'Meta', 'Microsoft', 'Apple'];
  const companies = topCompanyTags.length > 0 ? topCompanyTags : [defaultCompanies[parseInt(qId, 10) % defaultCompanies.length], 'Amazon'];

  const htmlContent = p.content?.en || p.content?.cn || '';
  const title = p.title || `LeetCode Problem #${qId}`;
  const titleSlug = p.titleSlug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-');

  const pattern = topicTags[0] || chapter.keyPatterns?.[0] || 'Pattern Technique';
  const whyMustDo = isAnchor
    ? `Master the foundational concept of ${chapter.title.replace(' Masterclass', '')} to build problem intuition.`
    : `Interview qualifier problem: tests variation and deeper application of ${chapter.title}.`;

  return {
    id: qId,
    frontendQuestionId: qId,
    title: title,
    titleSlug: titleSlug,
    difficulty: diffFormatted,
    category: chapter.title,
    pattern: pattern,
    whyMustDo: whyMustDo,
    qualificationGoal: whyMustDo,
    companies: companies,
    html: htmlContent,
    statement: htmlContent ? title : `Given the constraints and input for ${title}, determine the optimal solution.`,
    isMustDo: isAnchor,
    type: isAnchor ? 'concept_anchor' : 'interview_qualifier',
    chapterNumber: chapter.chapterNumber,
    chapterTitle: chapter.title,
    chapterIcon: chapter.icon,
    moduleId: chapter.id,
    starterCode: {
      cpp: `class Solution {\npublic:\n    // Optimal solution for ${title}\n    \n};`,
      python: `class Solution:\n    # Optimal solution for ${title}\n    pass`
    },
    testCases: [
      { input: "Sample input", expected: "Expected output" }
    ]
  };
}

async function fetchRawLeetCodeDict(customApiKey = API_KEY) {
  if (rawProblemDictCache && rawProblemDictCache.size > 0) {
    return rawProblemDictCache;
  }

  const headers = {
    'Accept': 'application/json'
  };
  if (customApiKey) {
    headers['Authorization'] = `Bearer ${customApiKey}`;
    headers['X-Api-Key'] = customApiKey;
  }

  const response = await fetch(LEETCODE_API_URL, { headers });
  if (!response.ok) {
    throw new Error(`Failed to fetch dynamic LeetCode dataset: HTTP ${response.status}`);
  }

  const rawData = await response.json();
  const rawKeys = Object.keys(rawData);

  // Build raw dictionary lookup by question ID and slug
  const problemDict = new Map();
  for (const k of rawKeys) {
    const p = rawData[k];
    if (!p) continue;
    const qId = String(p.frontendQuestionId || k);
    problemDict.set(qId, p);
    if (p.titleSlug) problemDict.set(p.titleSlug.toLowerCase(), p);
  }

  rawProblemDictCache = problemDict;
  return problemDict;
}

/**
 * Pure dynamic fetcher for all Chapter-Wise Modules using the live API
 */
export async function fetchChapterModules(customApiKey = API_KEY) {
  if (dynamicModulesCache && dynamicModulesCache.length > 0) {
    return dynamicModulesCache;
  }

  // Check sessionStorage
  try {
    const cached = sessionStorage.getItem(CHAPTER_CACHE_KEY);
    if (cached) {
      dynamicModulesCache = JSON.parse(cached);
      return dynamicModulesCache;
    }
  } catch (e) {
    // Storage access fallback
  }

  const problemDict = await fetchRawLeetCodeDict(customApiKey);

  // Construct dynamic chapters
  const builtModules = CHAPTER_CONFIGS.map(ch => {
    const mustDoList = [];
    const qualifierList = [];

    // 1. Fetch Must-Do Concept Anchors
    for (const qId of ch.anchorIds) {
      const raw = problemDict.get(qId);
      if (raw) {
        mustDoList.push(transformRawProblem(raw, qId, true, ch));
      }
    }

    // 2. Fetch Interview Qualifiers
    for (const qId of ch.qualifierIds) {
      const raw = problemDict.get(qId);
      if (raw) {
        qualifierList.push(transformRawProblem(raw, qId, false, ch));
      }
    }

    return {
      id: ch.id,
      chapterNumber: ch.chapterNumber,
      title: ch.title,
      icon: ch.icon,
      tagline: ch.tagline,
      complexity: ch.complexity,
      cheatsheet: ch.cheatsheet,
      mustDoConceptSums: mustDoList,
      qualifierSums: qualifierList
    };
  });

  dynamicModulesCache = builtModules;
  try {
    sessionStorage.setItem(CHAPTER_CACHE_KEY, JSON.stringify(builtModules));
  } catch (e) {
    // Ignore
  }

  return builtModules;
}

/**
 * Return flattened list of all dynamic problems across all chapters
 */
export async function getAllDynamicCuratedProblems() {
  if (dynamicFlatProblemsCache && dynamicFlatProblemsCache.length > 0) {
    return dynamicFlatProblemsCache;
  }

  const modules = await fetchChapterModules();
  const flat = [];
  for (const mod of modules) {
    for (const p of mod.mustDoConceptSums) {
      flat.push(p);
    }
    for (const p of mod.qualifierSums) {
      flat.push(p);
    }
  }

  dynamicFlatProblemsCache = flat;
  return flat;
}

function findMatchingChapter(rawProblem) {
  const tags = (rawProblem.topicTags || []).map(t => (t.slug || t.name || '').toLowerCase());
  const matched = CHAPTER_CONFIGS.find(ch =>
    ch.topicKeywords.some(kw => tags.some(t => t.includes(kw)))
  );
  return matched || {
    id: 'leetcode-practice',
    chapterNumber: 0,
    title: 'LeetCode Random Practice',
    icon: '🎲',
    keyPatterns: ['Problem Solving']
  };
}

/**
 * Fetch a random problem directly from the LeetCode API dataset
 */
export async function fetchRandomLeetCodeProblem(excludeIds = {}) {
  const problemDict = await fetchRawLeetCodeDict();
  const uniqueProblems = [];
  const seen = new Set();

  for (const p of problemDict.values()) {
    const qId = String(p.frontendQuestionId || p.questionId || '');
    if (!qId || seen.has(qId)) continue;
    seen.add(qId);
    // Prefer free problems with English content
    if (!p.paidOnly && (p.content?.en || p.content?.cn)) {
      uniqueProblems.push(p);
    }
  }

  const unsolved = uniqueProblems.filter(p => !excludeIds[String(p.frontendQuestionId || p.questionId)]);
  const pool = unsolved.length > 0 ? unsolved : uniqueProblems;
  if (pool.length === 0) return null;

  const picked = pool[Math.floor(Math.random() * pool.length)];
  const qId = String(picked.frontendQuestionId || picked.questionId);
  return transformRawProblem(picked, qId, false, findMatchingChapter(picked));
}

/**
 * Look up any LeetCode problem by ID or slug from the full LeetCode API dataset
 */
export async function getLeetCodeProblemByIdOrSlug(idOrSlug) {
  const problemDict = await fetchRawLeetCodeDict();
  const key = String(idOrSlug).toLowerCase().trim();
  const raw = problemDict.get(String(idOrSlug).trim()) || problemDict.get(key);
  if (!raw) return null;
  const qId = String(raw.frontendQuestionId || key);
  return transformRawProblem(raw, qId, false, findMatchingChapter(raw));
}
