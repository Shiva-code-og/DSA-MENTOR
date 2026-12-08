<div align="center">

# ⚡ DSA MENTOR
### *Master Data Structures & Algorithms with Socratic AI & 16-Chapter Conceptual Clarity*

[![React](https://img.shields.io/badge/React-18.x-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.x-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-18.x+-339933?style=for-the-badge&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.x-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Monaco Editor](https://img.shields.io/badge/Monaco_Editor-VSCode-007ACC?style=for-the-badge&logo=visual-studio-code&logoColor=white)](https://microsoft.github.io/monaco-editor/)

<p align="center">
  <b>No more mindless rote memorization.</b><br/>
  Build indestructible mental models on <i>Must-Do Conceptual Anchors</i> and conquer FAANG <i>Interview Qualifiers</i> with real-time AI mentoring.
</p>

</div>

---

## 🌟 Key Features

- 🎯 **16 Sequential Chapter Masterclasses**:
  - Arrays & Hashing, Two Pointers, Sliding Window, Monotonic Stack, Binary Search, Linked Lists, Trees, BST, Backtracking, Heaps, Graphs (BFS/DFS, Topological Sort, DSU), 1D & 2D Dynamic Programming, Intervals, and Tries.
- 🔑 **Dual Problem Curriculum**:
  - **Must-Do Conceptual Anchors**: Foundational sums that cement invariant patterns and recurrence relations.
  - **Future Interview Qualifiers**: High-frequency variations tested in top-tier technical interviews.
- ⚡ **Zero Hardcoded Data / Dynamic API Integration**:
  - Live fetching from dynamic LeetCode endpoints with API Key support (`VITE_LEETCODE_API_KEY`).
  - Automatic problem lookup, starter code hydration, and test suite synthesis.
- 🧠 **Socratic AI Pair Programmer**:
  - Multi-tier progressive hints that guide your thinking rather than spoiling the answer.
  - Real-time Big-O time and space complexity audits.
- 💻 **Monaco Code Editor & Live Judge**:
  - In-browser code evaluation for Python and C++ with custom test case execution.
- 🎨 **Aesthetic Japanese Editorial UI**:
  - Built with clean Swiss typography (`Syne` + `Outfit` + `Plus Jakarta Sans`), warm yellow/graphite tones, and custom vector icons.

---

## 🏗️ Project Architecture

```
dsa-mentor/
├── backend/
│   ├── middleware/        # JWT Authentication & Request Guards
│   ├── models/            # Mongoose Schemas (User, Submission, CustomSubmission)
│   ├── routes/            # Auth, Problems & Submission Endpoints
│   ├── services/          # Gemini AI Mentor, Complexity Analyzer & Judge
│   └── server.js          # Express API Entrypoint (Port 5001)
│
└── frontend/
    ├── public/images/     # High-Resolution Storybook Artwork
    ├── src/
    │   ├── api/           # modulesData.js (16-Chapter Curriculum Fetcher) & axios.js
    │   ├── components/    # Icons.jsx & Bespoke Vector SVGs
    │   ├── context/       # AuthContext.jsx (Resilient Session Management)
    │   ├── pages/         # Landing (Hero), ProblemList, ProblemDetail, CustomProblem, Profile, Login, Signup
    │   ├── App.jsx        # Routing & Navigation
    │   └── index.css      # Design System Tokens & Typography
    └── vite.config.js     # Vite Configuration (Port 3000)
```

---

## 🚀 Quick Start Guide

### Prerequisites
- **Node.js**: `v18.0.0` or higher
- **MongoDB**: Local MongoDB instance or MongoDB Atlas URI

---

### 1. Clone the Repository
```bash
git clone https://github.com/Shiva-code-og/DSA-MENTOR.git
cd DSA-MENTOR
```

---

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory:
```env
PORT=5001
MONGO_URI=mongodb://localhost:27017/dsa-mentor
GROQ_API_KEY=your_groq_api_key
# DEEPSEEK_API_KEY=your_optional_deepseek_api_key
JWT_SECRET=your_super_secret_jwt_key
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the backend server:
```bash
npm run dev
# Server running at http://localhost:5001
```

---

### 3. Frontend Setup
```bash
cd ../frontend
npm install
```

*(Optional)* Create a `.env` file in the `frontend/` directory for custom LeetCode API headers:
```env
VITE_LEETCODE_API_KEY=your_optional_api_key
# If hosting the frontend and backend separately, set VITE_API_URL to the backend URL ending in /api.
```

Start the frontend development server:
```bash
npm run dev
# App running at http://localhost:3000
```

---

## 📖 The 16 Algorithmic Chapters

| Chapter | Topic | Key Pattern & Mental Model | Target Complexity |
| :--- | :--- | :--- | :--- |
| **01** | **Arrays & Hashing** | Hash map complements, prefix products, frequency tables | $O(N)$ Time • $O(N)$ Space |
| **02** | **Two Pointers** | Inward converging bounds, partition pivots | $O(N)$ Time • $O(1)$ Space |
| **03** | **Sliding Window** | Dynamic range expansion & contraction bounds | $O(N)$ Time • $O(K)$ Space |
| **04** | **Monotonic Stack** | Next greater element, histogram area bounding | $O(N)$ Time • $O(N)$ Space |
| **05** | **Binary Search** | Monotonic predicate domain reduction | $O(\log N)$ Time • $O(1)$ Space |
| **06** | **Linked Lists** | Fast & slow runner, in-place pointer reversal | $O(N)$ Time • $O(1)$ Space |
| **07** | **Binary Trees** | Recursive post-order subtree state synthesis | $O(N)$ Time • $O(H)$ Space |
| **08** | **Binary Search Trees** | Inorder sorted traversal, BST search pruning | $O(H)$ Time • $O(1)$ Space |
| **09** | **Backtracking** | State-space tree generation, pass-by-reference prune | $O(2^N)$ / $O(N!)$ Time |
| **10** | **Heap / Priority Queue** | K-way merge, dynamic median tracking | $O(N \log K)$ Time |
| **11** | **Graphs (BFS & DFS)** | Multi-source wave propagation, cycle coloring | $O(V + E)$ Time |
| **12** | **Advanced Graphs** | Kahn's In-degree Topo sort, Disjoint Set Union (DSU) | $O(V + E)$ / $O(\alpha(N))$ |
| **13** | **1D Dynamic Programming** | Optimal substructure, space-optimized step states | $O(N)$ Time • $O(1)$ Space |
| **14** | **2D Dynamic Programming** | Grid paths, LCS matrix transitions, Knapsack | $O(M \times N)$ Time |
| **15** | **Intervals & Greedy** | Sweep-line sorting, earliest deadline first | $O(N \log N)$ Time |
| **16** | **Trie (Prefix Trees)** | 26-way prefix branching, bitwise XOR trie | $O(L)$ Time • $O(N \times L)$ Space |

---

## 🛠️ Tech Stack

- **Frontend**: React 18, Vite, React Router v6, Monaco Editor, Lucide & Bespoke SVGs
- **Backend**: Node.js, Express, Mongoose, JSON Web Tokens (JWT), Bcrypt
- **AI & Evaluation Engine**: Google Gemini API, AST Complexity Analyzer
- **Design System**: Vanilla CSS with HSL design tokens, Syne & Outfit typography

---

## 📄 License
This project is licensed under the **MIT License**.

---

<div align="center">
  <sub>Built with ❤️ by <a href="https://github.com/Shiva-code-og">Shiva</a></sub>
</div>
