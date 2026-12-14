/**
 * BITS Pilani WILP M.Tech AI/ML — Final Comprehensive Exam Mock Tests & Practice Bank
 * Dedicated Final Theory Preparation (Completely Separate from Practical Prep):
 * 4 Core Subjects × 5 Mock Tests Each = 20 Distinct Mock Tests (200 Unique Balanced MCQs)
 */
import { f112Mcqs, f111Mcqs } from './finalExamMcqDataPart1.js';
import { f113Mcqs, f114Mcqs } from './finalExamMcqDataPart2.js';

export const finalExamSubjects = [
  {
    code: 'BITS F112',
    shortName: 'Mathematical Foundations',
    title: 'Mathematical Foundations for Machine Learning',
    faculty: 'Dr. A. Sen',
    examDate: '16 Dec 2026 (Wed)',
    mocks: [
      { mockNumber: 1, title: 'Mock Test 1: Linear Algebra, Rank-Nullity & Subspaces', durationMinutes: 20, focus: 'Vector Spaces, QR, Projections' },
      { mockNumber: 2, title: 'Mock Test 2: Eigenvalues, Spectral Theorem & SVD', durationMinutes: 20, focus: 'Eckart-Young, Pseudoinverse, PCA' },
      { mockNumber: 3, title: 'Mock Test 3: Calculus, Jacobians & Quadratic Forms', durationMinutes: 20, focus: 'Hessians, Sylvester, Matrix Diff' },
      { mockNumber: 4, title: 'Mock Test 4: Convex Optimization & KKT Duality', durationMinutes: 20, focus: 'Slater, Weak/Strong Duality, L-Smooth' },
      { mockNumber: 5, title: 'Mock Test 5: High-Yield Hard Comprehensive Drill', durationMinutes: 20, focus: 'Schur, Water-Filling, Subgradients' }
    ]
  },
  {
    code: 'BITS F111',
    shortName: 'Statistical Methods',
    title: 'Introduction to Statistical Methods',
    faculty: 'Prof. R. Sharma',
    examDate: '19 Dec 2026 (Sat)',
    mocks: [
      { mockNumber: 1, title: 'Mock Test 1: Probability, Distributions & Moments', durationMinutes: 20, focus: 'Bayes, Poisson, MGFs, Total Variance' },
      { mockNumber: 2, title: 'Mock Test 2: Sampling Theory, MLE & CRLB Bounds', durationMinutes: 20, focus: 'Fisher Info, Sufficiency, CLT, Pivots' },
      { mockNumber: 3, title: 'Mock Test 3: Hypothesis Testing, Chi-Square & ANOVA', durationMinutes: 20, focus: 'F-Tests, Power, Bonferroni, Non-Parametric' },
      { mockNumber: 4, title: 'Mock Test 4: OLS Diagnostics, VIF & Multicollinearity', durationMinutes: 20, focus: 'Gauss-Markov, Cook’s D, Prediction Int.' },
      { mockNumber: 5, title: 'Mock Test 5: Advanced Statistical Inference Sprint', durationMinutes: 20, focus: 'Rao-Blackwell, AIC/BIC, KL, Slutsky' }
    ]
  },
  {
    code: 'BITS F113',
    shortName: 'Machine Learning',
    title: 'Machine Learning Algorithms & Theory',
    faculty: 'Dr. K. Patel',
    examDate: '22 Dec 2026 (Tue)',
    mocks: [
      { mockNumber: 1, title: 'Mock Test 1: Regression, Ridge/Lasso & Bias-Variance', durationMinutes: 20, focus: 'ElasticNet, Overfitting, Eff. DF, CV' },
      { mockNumber: 2, title: 'Mock Test 2: Classification, Logistic & Naive Bayes', durationMinutes: 20, focus: 'Cross-Entropy, ROC-AUC, k-NN Curse' },
      { mockNumber: 3, title: 'Mock Test 3: Support Vector Machines & Kernel Trick', durationMinutes: 20, focus: 'Wolfe Dual, Mercer Kernels, Hinge Loss' },
      { mockNumber: 4, title: 'Mock Test 4: Decision Trees, Random Forests & XGBoost', durationMinutes: 20, focus: 'Gini/Entropy, OOB, 2nd-Order Gain' },
      { mockNumber: 5, title: 'Mock Test 5: EM, PCA, Spectral Clustering & Deep Nets', durationMinutes: 20, focus: 'ELBO, BatchNorm, AdamW, Self-Attention' }
    ]
  },
  {
    code: 'BITS F114',
    shortName: 'Artificial Intelligence',
    title: 'Artificial and Computational Intelligence',
    faculty: 'Prof. S. Das',
    examDate: '26 Dec 2026 (Sat)',
    mocks: [
      { mockNumber: 1, title: 'Mock Test 1: State-Space Search & Heuristics (A*, IDA*)', durationMinutes: 20, focus: 'Consistency, Dominance, Sim. Annealing' },
      { mockNumber: 2, title: 'Mock Test 2: Game Trees, Alpha-Beta & CSPs (AC-3)', durationMinutes: 20, focus: 'Cutoffs, MCTS UCT, MRV/LCV, Cutset' },
      { mockNumber: 3, title: 'Mock Test 3: FOL Unification, Skolemization & Planning', durationMinutes: 20, focus: 'MGU, Resolution, Horn Clauses, PDDL' },
      { mockNumber: 4, title: 'Mock Test 4: Bayesian Networks, D-Separation & HMMs', durationMinutes: 20, focus: 'Viterbi, Markov Blanket, Var. Elim, Gibbs' },
      { mockNumber: 5, title: 'Mock Test 5: MDPs, Bellman & Reinforcement Learning', durationMinutes: 20, focus: 'Value/Policy Iter, DQN, REINFORCE, Triad' }
    ]
  }
];

export const finalExamMcqBank = [...f112Mcqs, ...f111Mcqs, ...f113Mcqs, ...f114Mcqs];

export const finalTheoryPracticeBank = [
  {
    id: 'THEORY-PRAC-1',
    subjectCode: 'BITS F112',
    marks: 15,
    topic: 'SVD Rank-k Approximation & Moore–Penrose Least Squares',
    question:
      'Given A = [[3, 0], [0, −2], [4, 0]] and b = [1, 2, 3]ᵀ:\n(a) Compute singular values σ₁, σ₂ and best rank-1 approximation A₁.\n(b) Compute least-squares minimizer x* = A⁺ b.',
    steps: [
      'AᵀA = [[25, 0], [0, 4]] ⇒ σ₁ = 5, σ₂ = 2; right singular vectors V = I₂.',
      'u₁ = (1/5)Av₁ = [3/5, 0, 4/5]ᵀ; u₂ = (1/2)Av₂ = [0, −1, 0]ᵀ.',
      'A₁ = σ₁ u₁ v₁ᵀ = [[3, 0], [0, 0], [4, 0]] with Frobenius error σ₂ = 2.',
      'A⁺ = V Σ⁺ Uᵀ = [[3/25, 0, 4/25], [0, −1/2, 0]] ⇒ x* = A⁺[1, 2, 3]ᵀ = [0.6, −1.0]ᵀ.'
    ],
    finalAnswer: 'σ₁ = 5, σ₂ = 2; A₁ = [[3,0],[0,0],[4,0]]; x* = [0.6, −1.0]ᵀ'
  },
  {
    id: 'THEORY-PRAC-2',
    subjectCode: 'BITS F112',
    marks: 10,
    topic: 'KKT Constrained Convex Optimization',
    question:
      'Minimize f(x₁, x₂) = (x₁ − 4)² + (x₂ − 5)² subject to x₁ + x₂ ≤ 6 and x₁, x₂ ≥ 0.',
    steps: [
      'Unconstrained minimum (4, 5) has 4 + 5 = 9 > 6 (infeasible), so x₁ + x₂ = 6 is strictly active (λ > 0).',
      'Stationarity: 2(x₁ − 4) + λ = 0 and 2(x₂ − 5) + λ = 0 ⇒ x₁ = 4 − λ/2, x₂ = 5 − λ/2.',
      'Substitute into x₁ + x₂ = 6: 9 − λ = 6 ⇒ λ* = 3 > 0 ⇒ x₁* = 2.5, x₂* = 3.5.'
    ],
    finalAnswer: 'x* = (2.5, 3.5), Dual λ* = 3, Optimal f* = 4.5'
  },
  {
    id: 'THEORY-PRAC-3',
    subjectCode: 'BITS F111',
    marks: 12,
    topic: 'One-Way ANOVA F-Test & Post-Hoc Evaluation',
    question:
      'Three batch runs (n = 5 each, N = 15) yield means [88, 92, 84] and within-group sum of squares SSW = 60. Construct SSB, MSB, MSW, and test against F_crit(2, 12) = 3.89.',
    steps: [
      'Grand mean x̄ = 88. SSB = 5[(88−88)² + (92−88)² + (84−88)²] = 5(0 + 16 + 16) = 160.',
      'df₁ = 3 − 1 = 2, df₂ = 15 − 3 = 12 ⇒ MSB = 160/2 = 80, MSW = 60/12 = 5.',
      'F = MSB / MSW = 80 / 5 = 16.0 > 3.89 ⇒ Reject H₀.'
    ],
    finalAnswer: 'SSB = 160, MSB = 80, MSW = 5, F = 16.0 > 3.89 ⇒ Reject H₀.'
  },
  {
    id: 'THEORY-PRAC-4',
    subjectCode: 'BITS F111',
    marks: 10,
    topic: 'Conjugate Beta–Binomial Bayes & CRLB',
    question:
      'Given Beta(2, 8) prior and k = 4 defects out of n = 20 samples, determine Posterior, Bayes MMSE Mean, and MAP Mode.',
    steps: [
      'Conjugate update: α_post = 2 + 4 = 6, β_post = 8 + 16 = 24 ⇒ Beta(6, 24).',
      'MMSE Mean = 6 / (6 + 24) = 0.200; MAP Mode = (6 − 1) / (6 + 24 − 2) = 5 / 28 ≈ 0.1786.'
    ],
    finalAnswer: 'Beta(6, 24) • Mean = 0.200 • MAP = 0.1786'
  },
  {
    id: 'THEORY-PRAC-5',
    subjectCode: 'BITS F113',
    marks: 10,
    topic: 'XGBoost Second-Order Split Gain & Leaf Weight',
    question:
      'Node (G = −8, H = 12) splits into Left (G_L = −6, H_L = 5) and Right (G_R = −2, H_R = 7) with λ = 2, γ = 0.6. Evaluate Gain and optimal weights.',
    steps: [
      'Weights: w_L = 6/7 ≈ 0.857, w_R = 2/9 ≈ 0.222.',
      'Score L = 36/7 = 5.143; Score R = 4/9 = 0.444; Parent P = 64/14 = 4.571.',
      'Gain = 0.5(5.143 + 0.444 − 4.571) − 0.6 = 0.508 − 0.600 = −0.092 < 0 ⇒ Reject split!'
    ],
    finalAnswer: 'Gain = −0.092 < 0 ⇒ Prune split.'
  },
  {
    id: 'THEORY-PRAC-6',
    subjectCode: 'BITS F113',
    marks: 10,
    topic: 'SVM Maximum Margin Hyperplane',
    question:
      'Positive support point x₊ = [2, 2]ᵀ and negative support point x₋ = [0, 0]ᵀ define linearly separable data. Find w*, b*, and margin γ.',
    steps: [
      'w ∝ [1, 1]ᵀ ⇒ w = c[1, 1]ᵀ. At x₋ = [0,0], wᵀx₋ + b = −1 ⇒ b = −1.',
      'At x₊ = [2,2], 4c − 1 = +1 ⇒ c = 0.5 ⇒ w* = [0.5, 0.5]ᵀ.',
      'Margin γ = 1 / ||w*|| = 1 / √0.5 = √2 ≈ 1.414.'
    ],
    finalAnswer: '0.5x₁ + 0.5x₂ − 1 = 0; γ = √2'
  },
  {
    id: 'THEORY-PRAC-7',
    subjectCode: 'BITS F114',
    marks: 12,
    topic: 'A* Graph Search Trace & Path Optimality',
    question:
      'Edges S→A(2), S→B(3), A→C(4), B→C(1), A→G(7), C→G(2); heuristics h(S)=6, h(A)=4, h(B)=4, h(C)=2, h(G)=0. Trace A* priority queue pops.',
    steps: [
      'Pop S(f=6) → Open: A(2+4=6), B(3+4=7).',
      'Pop A(f=6) → discovers C(6+2=8), G(9+0=9). Open: B(7), C(8), G(9).',
      'Pop B(f=7) → updates C via B with better g=4, f=4+2=6 ⇒ Open: C(6), G(9).',
      'Pop C(f=6) → updates G via C with g=4+2=6, f=6 ⇒ Pop G(6)!'
    ],
    finalAnswer: 'Optimal Path: S → B → C → G (Cost = 6)'
  },
  {
    id: 'THEORY-PRAC-8',
    subjectCode: 'BITS F114',
    marks: 10,
    topic: 'Bayesian Network Variable Elimination',
    question:
      'In Cloud(C)→Sprinkler(S), C→Rain(R), S→Wet(W)←R with P(C=T)=0.5, P(S=T|C=T)=0.1, P(S=T|C=F)=0.5, P(R=T|C=T)=0.8, P(R=T|C=F)=0.2, compute P(R=T | S=T).',
    steps: [
      'Barren leaf W sums out to 1.',
      'Sum out C for R=T: 0.5(0.1)(0.8) + 0.5(0.5)(0.2) = 0.04 + 0.05 = 0.09.',
      'Sum out C for R=F: 0.5(0.1)(0.2) + 0.5(0.5)(0.8) = 0.01 + 0.20 = 0.21.',
      'Normalize: P(R=T | S=T) = 0.09 / (0.09 + 0.21) = 0.30.'
    ],
    finalAnswer: 'P(R=T | S=T) = 0.30 (30%)'
  }
];
