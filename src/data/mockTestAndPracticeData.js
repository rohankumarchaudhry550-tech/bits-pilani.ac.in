/**
 * BITS Pilani WILP M.Tech AI/ML — Exam Preparation Hub (14 & 15 Dec 2026)
 * 40 Objective MCQs (10 per core subject) + 12 Practice Numericals/Subjective Problems
 */

export const mockTestPresets = [
  {
    id: 'day1_14dec',
    title: 'Day 1 Prep Mock (14 Dec — Today)',
    subtitle: 'Maths (BITS F112) + Machine Learning (BITS F113) • Objective + Practical Concepts',
    dayTag: '14 Dec',
    durationMinutes: 30,
    subjectFilter: ['BITS F112', 'BITS F113']
  },
  {
    id: 'day2_15dec',
    title: 'Day 2 Prep Mock (15 Dec — Tomorrow)',
    subtitle: 'Statistics (BITS F111) + Artificial Intelligence (BITS F114) • Full Objective Drill',
    dayTag: '15 Dec',
    durationMinutes: 30,
    subjectFilter: ['BITS F111', 'BITS F114']
  },
  {
    id: 'grand_mock',
    title: 'Full Syllabus Grand Mock Test (All 4 Subjects)',
    subtitle: 'Complete 40-Question Timed Objective Mock • Comprehensive Prep Blueprint',
    dayTag: '14–15 Dec Combined',
    durationMinutes: 60,
    subjectFilter: ['BITS F112', 'BITS F111', 'BITS F113', 'BITS F114']
  },
  {
    id: 'mock_f112',
    title: 'BITS F112 Timed Mock (Mathematical Foundations)',
    subtitle: '10 Objective MCQs • Linear Algebra, SVD, Calculus & KKT Optimization',
    dayTag: 'Subject Test',
    durationMinutes: 20,
    subjectFilter: ['BITS F112']
  },
  {
    id: 'mock_f111',
    title: 'BITS F111 Timed Mock (Statistical Methods)',
    subtitle: '10 Objective MCQs • Probability, MLE/CRLB, Hypothesis Testing & ANOVA',
    dayTag: 'Subject Test',
    durationMinutes: 20,
    subjectFilter: ['BITS F111']
  },
  {
    id: 'mock_f113',
    title: 'BITS F113 Timed Mock (Machine Learning)',
    subtitle: '10 Objective MCQs • Ridge/Lasso, SVM Dual, Trees, Boosting & Generalization',
    dayTag: 'Subject Test',
    durationMinutes: 20,
    subjectFilter: ['BITS F113']
  },
  {
    id: 'mock_f114',
    title: 'BITS F114 Timed Mock (Artificial Intelligence)',
    subtitle: '10 Objective MCQs • A*, Alpha-Beta, Bayes Nets, MDP Bellman & Q-Learning',
    dayTag: 'Subject Test',
    durationMinutes: 20,
    subjectFilter: ['BITS F114']
  }
];

export const objectiveMcqBank = [
  // ===================== BITS F112 (Day 1 - 14 Dec Priority) =====================
  {
    id: 'MCQ-F112-1',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2024 • Rank-Nullity',
    marks: 2,
    question:
      'Let A ∈ ℝ^(6×10) satisfy dim(Col(A)) = 4. What are dim(Null(A)) and dim(Null(Aᵀ)) respectively?',
    options: [
      'dim(Null(A)) = 6 and dim(Null(Aᵀ)) = 2',
      'dim(Null(A)) = 4 and dim(Null(Aᵀ)) = 6',
      'dim(Null(A)) = 2 and dim(Null(Aᵀ)) = 6',
      'dim(Null(A)) = 6 and dim(Null(Aᵀ)) = 4'
    ],
    correctIndex: 0,
    explanation:
      'By Rank-Nullity Theorem, dim(Null(A)) = n − r = 10 − 4 = 6, and left nullspace dim(Null(Aᵀ)) = m − r = 6 − 4 = 2.'
  },
  {
    id: 'MCQ-F112-2',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2025 • Eckart-Young SVD',
    marks: 2,
    question:
      'Matrix M ∈ ℝ^(4×4) has singular values {8, 4, 2, 1}. If M₂ is its best rank-2 approximation, what is ||M − M₂||_F (Frobenius error)?',
    options: ['√5', '5', '√21', '3'],
    correctIndex: 0,
    explanation:
      'By Eckart–Young–Mirsky theorem, ||M − M₂||_F = √(σ₃² + σ₄²) = √(2² + 1²) = √5.'
  },
  {
    id: 'MCQ-F112-3',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2023 • Projection Matrices',
    marks: 2,
    question:
      'If P = U Uᵀ projects orthogonally onto a 3-dimensional subspace of ℝ⁷, what is the trace of (2I₇ − 3P)?',
    options: ['5', '11', '8', '14'],
    correctIndex: 0,
    explanation:
      'Trace(I₇) = 7 and Trace(P) = rank(P) = 3. Hence Trace(2I₇ − 3P) = 2(7) − 3(3) = 14 − 9 = 5.'
  },
  {
    id: 'MCQ-F112-4',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2022 • Sylvester Criterion',
    marks: 2,
    question:
      'A real symmetric 3×3 matrix S has leading principal minors Δ₁ = −2, Δ₂ = +4, Δ₃ = −8. How is quadratic form xᵀ S x classified?',
    options: [
      'Strictly Negative Definite',
      'Strictly Positive Definite',
      'Indefinite',
      'Positive Semidefinite'
    ],
    correctIndex: 0,
    explanation:
      'Leading principal minors alternate strictly in sign starting negative (−, +, −) ⇒ −S is Positive Definite ⇒ S is strictly Negative Definite.'
  },
  {
    id: 'MCQ-F112-5',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2025 • Matrix Calculus',
    marks: 2,
    question:
      'For symmetric A and scalar loss L(w) = (1/2) wᵀ A w − cᵀ w + ||w||₂², what is the exact gradient ∇_w L(w)?',
    options: [
      '(A + 2I)w − c',
      'Aw − c + w',
      '2Aw − c + 2w',
      '(Aᵀ − A)w − c'
    ],
    correctIndex: 0,
    explanation:
      'Since A is symmetric, ∇_w[(1/2)wᵀAw] = Aw, ∇_w(−cᵀw) = −c, and ∇_w(||w||₂²) = 2w. Sum = (A + 2I)w − c.'
  },
  {
    id: 'MCQ-F112-6',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'High-Yield • Condition Number',
    marks: 2,
    question:
      'Which statement is ALWAYS true for a non-singular square matrix B ∈ ℝ^(n×n)?',
    options: [
      'κ₂(Bᵀ B) = [κ₂(B)]²',
      'κ₂(Bᵀ B) = √κ₂(B)',
      'κ₂(B) < 1 whenever det(B) < 1',
      'Singular values of Bᵀ B equal √σᵢ(B)'
    ],
    correctIndex: 0,
    explanation:
      'Singular values of Bᵀ B are σᵢ²(B), so κ₂(Bᵀ B) = σ_max² / σ_min² = [κ₂(B)]², which is why normal equations square the condition number.'
  },
  {
    id: 'MCQ-F112-7',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2024 • KKT Conditions',
    marks: 2,
    question:
      'In convex minimization min f(x) s.t. gᵢ(x) ≤ 0, if dual multiplier λᵢ* > 0 at optimum x*, what does complementary slackness guarantee?',
    options: [
      'Constraint gᵢ(x*) = 0 (strictly active)',
      'Constraint gᵢ(x*) < 0 (strictly slack)',
      'Objective gradient ∇f(x*) = 0 unconditionally',
      'Hessian ∇²f(x*) must be singular'
    ],
    correctIndex: 0,
    explanation:
      'Complementary slackness λᵢ* · gᵢ(x*) = 0 combined with λᵢ* > 0 strictly forces gᵢ(x*) = 0.'
  },
  {
    id: 'MCQ-F112-8',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Easy',
    pyqTag: 'Eigenvalues & Trace',
    marks: 2,
    question:
      'Matrix A has eigenvalues {2, −3, 4}. What is det(A² + 2I) ?',
    options: ['6 × 11 × 18 = 1188', '4 × 9 × 16 = 576', '2 × (−3) × 4 = −24', '6 × (−7) × 18 = −756'],
    correctIndex: 0,
    explanation:
      'Eigenvalues of p(A) = A² + 2I are λ² + 2 = {2²+2=6, (−3)²+2=11, 4²+2=18}. Determinant is product = 6 × 11 × 18 = 1188.'
  },
  {
    id: 'MCQ-F112-9',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'Convex Optimization',
    marks: 2,
    question:
      'If f is L-smooth and μ-strongly convex (κ = L/μ), how many gradient descent iterations does it take to reach accuracy ε?',
    options: ['O(κ log(1/ε))', 'O(1 / √ε)', 'O(L / ε²)', 'O(κ² / ε)'],
    correctIndex: 0,
    explanation:
      'Under L-smoothness and μ-strong convexity, GD achieves linear convergence rate (1 − μ/L)^t, requiring O(κ log(1/ε)) iterations.'
  },
  {
    id: 'MCQ-F112-10',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for ML',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'Rayleigh Quotient',
    marks: 2,
    question:
      'For any non-zero vector x ∈ ℝⁿ and symmetric A with eigenvalues λ₁ ≥ λ₂ ≥ … ≥ λₙ, the Rayleigh quotient xᵀ A x / xᵀ x is bounded by:',
    options: ['[λₙ, λ₁]', '[0, λ₁]', '[λ₁ − λₙ, λ₁ + λₙ]', '[det(A), Trace(A)]'],
    correctIndex: 0,
    explanation:
      'By Courant–Fischer min-max theorem, Rayleigh quotient attains minimum λₙ and maximum λ₁ across ℝⁿ \\ {0}.'
  },

  // ===================== BITS F113 (Day 1 - 14 Dec Priority) =====================
  {
    id: 'MCQ-F113-1',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2025 • Regularization',
    marks: 2,
    question:
      'Why does L1 (Lasso) regularization encourage exact zero coefficients compared to L2 (Ridge) when features are uncorrelated?',
    options: [
      'The L1 constraint ball has sharp corners on coordinate axes where level contours touch first',
      'L1 has higher curvature Hessian everywhere than L2',
      'L1 uses a closed-form matrix inversion without eigenvalues',
      'L2 pushes weights exponentially to ±∞'
    ],
    correctIndex: 0,
    explanation:
      'In 2D/nD, ||w||₁ ≤ t is a diamond/cross-polytope whose vertices lie cleanly on sparse coordinate axes.'
  },
  {
    id: 'MCQ-F113-2',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2024 • SVM Dual & Kernels',
    marks: 2,
    question:
      'In hard-margin linear SVM with geometric margin γ, if all training vectors are scaled by factor k = 3 without moving the hyperplane direction, how does optimal dual ||w*|| change?',
    options: [
      'Scales by 1/3 (since margin increases 3×)',
      'Scales by 3',
      'Remains invariant',
      'Scales by 9'
    ],
    correctIndex: 0,
    explanation:
      'Geometric margin γ = 1 / ||w*|| scales by 3×, therefore ||w*|| scales by 1/3.'
  },
  {
    id: 'MCQ-F113-3',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'Decision Trees • Gini vs Entropy',
    marks: 2,
    question:
      'At a binary node with class proportions p = 0.5 and 1 − p = 0.5, what are exact Entropy H(p) and Gini Impurity G(p)?',
    options: [
      'Entropy = 1.0, Gini = 0.5',
      'Entropy = 0.5, Gini = 1.0',
      'Entropy = 0.693, Gini = 0.25',
      'Entropy = 0, Gini = 0'
    ],
    correctIndex: 0,
    explanation:
      'H(0.5) = −2(0.5 log₂ 0.5) = 1.0 bit; Gini G(0.5) = 1 − (0.5² + 0.5²) = 1 − 0.5 = 0.5.'
  },
  {
    id: 'MCQ-F113-4',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2023 • Bias-Variance',
    marks: 2,
    question:
      'Suppose bagging averages B identically distributed decision trees each with variance σ² and pairwise correlation ρ ∈ [0, 1]. As B → ∞, what does ensemble variance converge to?',
    options: ['ρ σ²', 'σ² / ρ', '0 always', '(1 − ρ) σ²'],
    correctIndex: 0,
    explanation:
      'Var(avg) = ρ σ² + [(1 − ρ)/B] σ². As B → ∞, the second term vanishes leaving irreducible correlation floor ρ σ² (which Random Forest reduces via feature subsampling!).'
  },
  {
    id: 'MCQ-F113-5',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'XGBoost Split Gain',
    marks: 2,
    question:
      'In XGBoost with λ = 0, what are the first- and second-order gradients (gᵢ, hᵢ) of squared loss L = (1/2)(y − ŷ)²?',
    options: [
      'gᵢ = ŷᵢ − yᵢ, hᵢ = 1',
      'gᵢ = yᵢ − ŷᵢ, hᵢ = 0',
      'gᵢ = 2(ŷᵢ − yᵢ), hᵢ = yᵢ',
      'gᵢ = pᵢ − yᵢ, hᵢ = pᵢ(1 − pᵢ)'
    ],
    correctIndex: 0,
    explanation:
      '∂L/∂ŷ = (ŷ − y) and ∂²L/∂ŷ² = 1 identically (whereas pᵢ(1 − pᵢ) belongs to logistic cross-entropy!).'
  },
  {
    id: 'MCQ-F113-6',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Easy',
    pyqTag: 'Evaluation Metrics',
    marks: 2,
    question:
      'On an imbalanced dataset with 99% negatives and 1% positives, a trivial classifier always predicting Negative achieves:',
    options: [
      '99% Accuracy and 0.0 Recall / F1 on Positive class',
      '99% ROC-AUC and 99% F1',
      '50% Precision and 100% Recall',
      '1.0 PR-AUC'
    ],
    correctIndex: 0,
    explanation:
      'TP = 0, so Precision is 0/0, Recall = 0, F1 = 0, and ROC-AUC = 0.5 despite 99% Accuracy.'
  },
  {
    id: 'MCQ-F113-7',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'Kernel Trick & Mercer',
    marks: 2,
    question:
      'Which condition characterizes a valid positive semidefinite Mercer Kernel K(x, z)?',
    options: [
      'For any finite sample set {x₁,…,x_m}, Gram matrix Gᵢⱼ = K(xᵢ, xⱼ) is symmetric PSD',
      'Every entry K(xᵢ, xⱼ) must lie strictly in [0, 1]',
      'Kernel must be a linear dot product xᵀ z only',
      'Determinant of Gram matrix must always be strictly zero'
    ],
    correctIndex: 0,
    explanation:
      'Mercer theorem requires K(x, z) = ⟨φ(x), φ(z)⟩ iff all finite Gram matrices G ≽ 0 (symmetric positive semidefinite).'
  },
  {
    id: 'MCQ-F113-8',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Moderate',
    pyqTag: 'GMM & EM',
    marks: 2,
    question:
      'Why is K-Means considered a special limiting case of Gaussian Mixture Model EM?',
    options: [
      'Assuming isotropic covariance Σₖ = ε I and letting ε → 0 converts soft posteriors to hard nearest-centroid assignments',
      'K-Means maximizes mutual information directly over full covariances',
      'EM cannot handle Euclidean distance clusters',
      'K-Means requires diagonal Fisher Information matrices'
    ],
    correctIndex: 0,
    explanation:
      'With Σₖ = ε I as ε → 0⁺, softmax responsibility γ(zₙₖ) approaches 1 for closest μₖ and 0 elsewhere.'
  },
  {
    id: 'MCQ-F113-9',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Hard',
    pyqTag: 'Practical ML • PINN / GNN',
    marks: 2,
    question:
      'In a Physics-Informed Neural Network (PINN) + Graph Attention model, what prevents stiff PDE residual loss gradients from destabilizing supervised MSE training?',
    options: [
      'Dynamic gradient-norm inverse weighting λ_phys ∝ ||∇L_data|| / ||∇L_PDE|| (EMA)',
      'Removing activation derivatives during backpropagation',
      'Training without any activation functions',
      'Dropping batch size to 1 without learning rate scaling'
    ],
    correctIndex: 0,
    explanation:
      'Inverse gradient-norm balancing equalizes the scale of supervised data gradients and higher-order PDE autograd gradients.'
  },
  {
    id: 'MCQ-F113-10',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    dayTag: '14 Dec (Today)',
    difficulty: 'Easy',
    pyqTag: 'Logistic Regression',
    marks: 2,
    question:
      'For binary logistic sigmoid σ(z) = 1 / (1 + e^(−z)), what is its exact derivative σ′(z)?',
    options: ['σ(z)(1 − σ(z))', '1 − σ(z)²', 'e^(−z) σ(z)', 'z(1 − z)'],
    correctIndex: 0,
    explanation:
      'Differentiating (1 + e^(−z))⁻¹ yields e^(−z)/(1+e^(−z))² = σ(z)(1 − σ(z)), attaining max 0.25 at z = 0.'
  },

  // ===================== BITS F111 (Day 2 - 15 Dec Priority) =====================
  {
    id: 'MCQ-F111-1',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2024 • Poisson Distribution',
    marks: 2,
    question:
      'Server error requests arrive via a Poisson process at mean rate λ = 3 per hour. What is P(X ≥ 1 error in 1 hour)?',
    options: ['1 − e⁻³', '3 e⁻³', 'e⁻³', '1 − 3 e⁻³'],
    correctIndex: 0,
    explanation:
      'P(X ≥ 1) = 1 − P(X = 0) = 1 − (3⁰ e⁻³ / 0!) = 1 − e⁻³ ≈ 0.9502.'
  },
  {
    id: 'MCQ-F111-2',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2024 • CRLB & MLE',
    marks: 2,
    question:
      'For X₁,…,Xₙ i.i.d. ~ Bernoulli(p), what is the Cramér–Rao Lower Bound (CRLB) for any unbiased estimator of p?',
    options: ['p(1 − p) / n', 'n / [p(1 − p)]', 'p² / n', '1 / (n p)'],
    correctIndex: 0,
    explanation:
      'Fisher information per Bernoulli trial is I(p) = 1 / [p(1 − p)], so CRLB = 1 / [n I(p)] = p(1 − p) / n (attained by X̄).'
  },
  {
    id: 'MCQ-F111-3',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'Bayes Conjugacy',
    marks: 2,
    question:
      'Given Beta(3, 7) prior on conversion probability p and observing 5 conversions in 15 trials, the posterior mean E[p | X] equals:',
    options: ['8 / 25 = 0.32', '5 / 15 = 0.333', '7 / 24 = 0.292', '8 / 17 = 0.47'],
    correctIndex: 0,
    explanation:
      'Posterior is Beta(3+5, 7+10) = Beta(8, 17). Posterior mean = α_post / (α_post + β_post) = 8 / 25 = 0.32.'
  },
  {
    id: 'MCQ-F111-4',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2023 • One-Way ANOVA',
    marks: 2,
    question:
      'In a One-Way ANOVA comparing k = 4 models with n = 6 observations each (N = 24), what are the F-distribution degrees of freedom (df₁, df₂)?',
    options: ['(3, 20)', '(4, 24)', '(3, 23)', '(5, 20)'],
    correctIndex: 0,
    explanation:
      'df₁ (between) = k − 1 = 3; df₂ (within) = N − k = 24 − 4 = 20.'
  },
  {
    id: 'MCQ-F111-5',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Easy',
    pyqTag: 'Central Limit Theorem',
    marks: 2,
    question:
      'If population variance σ² = 64, what is the standard error of sample mean X̄ for random sample size n = 100?',
    options: ['0.8', '0.64', '8.0', '6.4'],
    correctIndex: 0,
    explanation:
      'Standard Error SE = σ / √n = 8 / √100 = 8 / 10 = 0.8.'
  },
  {
    id: 'MCQ-F111-6',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Hard',
    pyqTag: 'Hypothesis Testing Power',
    marks: 2,
    question:
      'Keeping sample size n fixed, decreasing significance level α from 0.05 to 0.01 will directly:',
    options: [
      'Increase Type-II error probability β and reduce Statistical Power (1 − β)',
      'Decrease Type-II error probability β and raise Statistical Power',
      'Leave β unchanged since α and β are independent',
      'Eliminate sampling variance entirely'
    ],
    correctIndex: 0,
    explanation:
      'Tightening the rejection threshold α makes it harder to reject H₀, increasing false negatives β and lowering Power = 1 − β.'
  },
  {
    id: 'MCQ-F111-7',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'Chi-Square Test',
    marks: 2,
    question:
      'A Chi-square test of independence is conducted on a 3 × 4 contingency table. What are the degrees of freedom?',
    options: ['6', '12', '7', '11'],
    correctIndex: 0,
    explanation:
      'df = (rows − 1)(cols − 1) = (3 − 1)(4 − 1) = 2 × 3 = 6.'
  },
  {
    id: 'MCQ-F111-8',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Hard',
    pyqTag: 'Gauss-Markov OLS',
    marks: 2,
    question:
      'When two predictors x₁ and x₂ are highly collinear, what happens to the Variance Inflation Factor VIF_j = 1 / (1 − R_j²) and OLS standard errors?',
    options: [
      'VIF grows very large, inflating OLS coefficient variance without biasing coefficients',
      'VIF approaches 0 and bias explodes',
      'R² of the regression drops to 0',
      'Residuals become correlated with fitted values ŷ'
    ],
    correctIndex: 0,
    explanation:
      'Multicollinearity keeps OLS unbiased (BLUE) while VIF = 1/(1−R_j²) inflates estimator variances Var(β̂_j) sharply.'
  },
  {
    id: 'MCQ-F111-9',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'Exponential Memoryless',
    marks: 2,
    question:
      'An industrial bearing lifetime T ~ Exp(λ). Given it has already survived 500 hours, P(T > 700 | T > 500) equals:',
    options: ['P(T > 200)', 'P(T > 700) / 500', '1 − P(T ≤ 200)²', 'P(T ≤ 500)'],
    correctIndex: 0,
    explanation:
      'Exponential distribution satisfies the unique continuous memoryless property: P(T > s + t | T > s) = P(T > t).'
  },
  {
    id: 'MCQ-F111-10',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Easy',
    pyqTag: 'Regression Variance Explained',
    marks: 2,
    question:
      'In simple linear regression with SST = 250 and SSE = 45, what is coefficient of determination R²?',
    options: ['0.82', '0.18', '0.78', '0.91'],
    correctIndex: 0,
    explanation:
      'R² = 1 − (SSE / SST) = 1 − (45 / 250) = 1 − 0.18 = 0.82 (82% variance explained).'
  },

  // ===================== BITS F114 (Day 2 - 15 Dec Priority) =====================
  {
    id: 'MCQ-F114-1',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2024 • Heuristic Search',
    marks: 2,
    question:
      'If two admissible heuristics satisfy h₂(n) ≥ h₁(n) for every state n, then compared to A* with h₁, A* with h₂:',
    options: [
      'Expands at most as many nodes (h₂ dominates h₁) while staying optimal',
      'May miss the optimal path on weighted graphs',
      'Always expands strictly more nodes than BFS',
      'Loses consistency automatically'
    ],
    correctIndex: 0,
    explanation:
      'Any non-goal node expanded by h₂ satisfies g(n) + h₂(n) < C*, hence g(n) + h₁(n) ≤ g(n) + h₂(n) < C*, so h₁ must also expand it.'
  },
  {
    id: 'MCQ-F114-2',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2022 • Alpha-Beta Pruning',
    marks: 2,
    question:
      'With branching factor b and depth m under optimal move ordering, Alpha–Beta pruning reduces effective time complexity from O(b^m) down to:',
    options: ['O(b^(m/2))', 'O(m log b)', 'O(b^2)', 'O(2^(b m))'],
    correctIndex: 0,
    explanation:
      'Perfect move ordering cuts effective branching factor from b to √b, giving time complexity O(b^(m/2)) — doubling searchable lookahead depth.'
  },
  {
    id: 'MCQ-F114-3',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Hard',
    pyqTag: 'PYQ 2025 • D-Separation',
    marks: 2,
    question:
      'In a V-structure (collider) Bayes Net triad X → Z ← Y, when is path X − Z − Y ACTIVE (unblocked)?',
    options: [
      'When Z or any descendant of Z is observed (in the evidence set)',
      'Only when Z and all descendants of Z are strictly unobserved',
      'Always active regardless of evidence',
      'Never active in any DAG'
    ],
    correctIndex: 0,
    explanation:
      'Explaining-away effect: a collider X → Z ← Y is blocked by default when unobserved, and becomes UNBLOCKED once Z (or its descendant) is observed.'
  },
  {
    id: 'MCQ-F114-4',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'PYQ 2025 • MDP Bellman',
    marks: 2,
    question:
      'In Markov Decision Processes with discount γ = 0.9, if ||V₁ − V₂||_∞ = 10, after applying Bellman optimality backup T once, max difference ||T V₁ − T V₂||_∞ is bounded by:',
    options: ['9.0', '10.0', '1.0', '0.9'],
    correctIndex: 0,
    explanation:
      'Bellman backup operator T is a γ-contraction in L∞ norm: ||T V₁ − T V₂||_∞ ≤ γ ||V₁ − V₂||_∞ = 0.9 × 10 = 9.0.'
  },
  {
    id: 'MCQ-F114-5',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'Q-Learning Off-Policy',
    marks: 2,
    question:
      'Why is Q-Learning classified as an off-policy TD control algorithm while SARSA is on-policy?',
    options: [
      'Q-Learning updates Q(s, a) toward r + γ max_{a′} Q(s′, a′) greedy target regardless of behavioral exploration action a′',
      'Q-Learning requires full environment transition probabilities P(s′|s,a)',
      'SARSA never uses ε-greedy action selection',
      'Q-Learning cannot converge under tabular representations'
    ],
    correctIndex: 0,
    explanation:
      'Q-learning uses max_{a′} in its TD target (optimal greedy policy) even while following an ε-greedy exploratory policy.'
  },
  {
    id: 'MCQ-F114-6',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Easy',
    pyqTag: 'Search Algorithms',
    marks: 2,
    question:
      'Which uninformed search guarantees shortest-cost optimal path on weighted graphs with arbitrary positive step costs c(n, a, n′) > 0?',
    options: [
      'Uniform Cost Search (UCS)',
      'Depth-First Search (DFS)',
      'Iterative Deepening DFS (IDDFS)',
      'Greedy Best-First Search'
    ],
    correctIndex: 0,
    explanation:
      'IDDFS is optimal only for unit step costs; Uniform Cost Search (Dijkstra) expands minimum path-cost g(n) first and is optimal for positive weights.'
  },
  {
    id: 'MCQ-F114-7',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'CSP Arc Consistency',
    marks: 2,
    question:
      'What is the worst-case time complexity of the AC-3 algorithm on a binary CSP with n variables, e arcs, and max domain size d?',
    options: ['O(e d³)', 'O(d^n)', 'O(n d)', 'O(e² d)'],
    correctIndex: 0,
    explanation:
      'Each of the 2e directed arcs enters the queue at most d times, and Revise checks at most d² pairs ⇒ O(e d³).'
  },
  {
    id: 'MCQ-F114-8',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Hard',
    pyqTag: 'HMM Algorithms',
    marks: 2,
    question:
      'To find the single most likely sequence of hidden states x₁:T given observations e₁:T in an HMM, which algorithm is used?',
    options: [
      'Viterbi Algorithm (Dynamic Programming max-product)',
      'Forward Filtering alone',
      'Gibbs MCMC marginalization',
      'Bellman Policy Iteration'
    ],
    correctIndex: 0,
    explanation:
      'Forward-Backward finds pointwise marginals P(X_t | e₁:T), whereas Viterbi uses max instead of Σ to find argmax_{x₁:T} P(x₁:T | e₁:T).'
  },
  {
    id: 'MCQ-F114-9',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Moderate',
    pyqTag: 'FOL Resolution',
    marks: 2,
    question:
      'In First-Order Logic Resolution, what is the primary purpose of Skolemization?',
    options: [
      'Replace existentially quantified variables (∃) with constants or functions of enclosing universal variables (∀)',
      'Convert implications A → B into A ∧ B',
      'Merge two distinct predicates into equality',
      'Force propositional tautologies into empty clauses'
    ],
    correctIndex: 0,
    explanation:
      'Skolemization eliminates ∃ quantifiers (preserving satisfiability) using Skolem constants/functions before dropping ∀ prefixes into CNF.'
  },
  {
    id: 'MCQ-F114-10',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    dayTag: '15 Dec (Tomorrow)',
    difficulty: 'Easy',
    pyqTag: 'IDA* Memory',
    marks: 2,
    question:
      'Why does IDA* replace standard A* in memory-constrained AI domains?',
    options: [
      'IDA* uses O(b d) linear space while retaining admissibility & optimality',
      'IDA* reduces worst-case nodes expanded below A*',
      'IDA* does not require any heuristic function h(n)',
      'IDA* eliminates cycles automatically without graph tracking'
    ],
    correctIndex: 0,
    explanation:
      'Standard A* stores all generated nodes in O(b^d) RAM; IDA* performs iterative f-cost contour DFS using only O(b d) stack space.'
  }
];

export const practiceQuestionsBank = [
  // ===================== DAY 1 (14 DEC - TODAY) PRACTICE SET =====================
  {
    id: 'PRAC-SET-1',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F112',
    marks: 10,
    topic: 'Singular Value Decomposition & Moore–Penrose Least Squares',
    question:
      'Given A = [[3, 0], [0, −2], [4, 0]] and vector b = [1, 2, 3]ᵀ:\n(a) Compute singular values σ₁, σ₂ and best rank-1 matrix A₁.\n(b) Compute the least-squares minimizer x* = A⁺ b.',
    steps: [
      'Compute AᵀA = [[3²+4², 0], [0, (−2)²]] = [[25, 0], [0, 4]]. Thus σ₁ = 5, σ₂ = 2; V = I₂.',
      'Left singular vectors: u₁ = (1/5)Av₁ = [3/5, 0, 4/5]ᵀ; u₂ = (1/2)Av₂ = [0, −1, 0]ᵀ.',
      'Best rank-1 approximation A₁ = σ₁ u₁ v₁ᵀ = [[3, 0], [0, 0], [4, 0]] with Frobenius error σ₂ = 2.',
      'Pseudoinverse A⁺ = [[3/25, 0, 4/25], [0, −1/2, 0]] ⇒ x* = A⁺ [1, 2, 3]ᵀ = [15/25, −1]ᵀ = [0.6, −1.0]ᵀ.'
    ],
    finalAnswer: 'σ₁ = 5, σ₂ = 2; A₁ = [[3,0],[0,0],[4,0]]; x* = [0.6, −1.0]ᵀ'
  },
  {
    id: 'PRAC-SET-2',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F112',
    marks: 10,
    topic: 'KKT Convex Constrained Optimization',
    question:
      'Minimize f(x₁, x₂) = (x₁ − 4)² + (x₂ − 5)² subject to x₁ + x₂ ≤ 6 and x₁, x₂ ≥ 0 using KKT optimality conditions.',
    steps: [
      'Check unconstrained minimum (4, 5): 4 + 5 = 9 > 6 (infeasible!), so constraint x₁ + x₂ = 6 MUST be strictly active (λ > 0).',
      'Lagrangian L = (x₁ − 4)² + (x₂ − 5)² + λ(x₁ + x₂ − 6).',
      'Stationarity: 2(x₁ − 4) + λ = 0 ⇒ x₁ = 4 − λ/2; 2(x₂ − 5) + λ = 0 ⇒ x₂ = 5 − λ/2.',
      'Enforce active constraint: (4 − λ/2) + (5 − λ/2) = 6 ⇒ 9 − λ = 6 ⇒ λ* = 3 > 0 (dual feasible!).',
      'Substitute λ* = 3: x₁* = 4 − 1.5 = 2.5, x₂* = 5 − 1.5 = 3.5.'
    ],
    finalAnswer: 'x* = (2.5, 3.5), Dual λ* = 3, Optimal Objective f* = 4.5'
  },
  {
    id: 'PRAC-SET-3',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F113',
    marks: 10,
    topic: 'XGBoost Second-Order Gain Calculation',
    question:
      'A tree node has total gradient G = −8 and Hessian H = 12 (λ = 2, γ = 0.6). Evaluate a split creating Left (G_L = −6, H_L = 5) and Right (G_R = −2, H_R = 7). Compute leaf weights and decide whether to split.',
    steps: [
      'Leaf weight formula w* = −G / (H + λ): w_L = 6 / 7 ≈ +0.857; w_R = 2 / 9 ≈ +0.222.',
      'Score terms: L = (−6)² / (5 + 2) = 36/7 ≈ 5.143; R = (−2)² / (7 + 2) = 4/9 ≈ 0.444.',
      'Parent term: P = (−8)² / (12 + 2) = 64/14 ≈ 4.571.',
      'Split Gain = (1/2)(5.143 + 0.444 − 4.571) − 0.6 = 0.508 − 0.600 = −0.092 < 0 ⇒ PRUNE (do not split!).'
    ],
    finalAnswer: 'Gain = −0.092 < 0 ⇒ Reject & Prune Split!'
  },
  {
    id: 'PRAC-SET-4',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F113',
    marks: 10,
    topic: 'Ridge Regression vs OLS Variance Reduction',
    question:
      'Orthonormal design matrix X has singular values σ₁ = 4, σ₂ = 1, noise variance σ² = 2. Compute total variance Tr(Cov(θ̂)) for OLS vs Ridge with λ = 1.',
    steps: [
      'OLS Variance = σ² Σ (1 / σᵢ²) = 2 · (1/16 + 1/1) = 2 × 1.0625 = 2.125.',
      'Ridge Variance = σ² Σ [σᵢ² / (σᵢ² + λ)²]. For σ₁=4, λ=1: 16/17² = 16/289 ≈ 0.0554. For σ₂=1, λ=1: 1/2² = 0.25.',
      'Total Ridge Variance = 2 × (0.0554 + 0.25) = 0.6108 (over 71% variance reduction!).'
    ],
    finalAnswer: 'OLS Variance = 2.125 vs Ridge (λ=1) Variance = 0.611 (−71.2% reduction).'
  },
  {
    id: 'PRAC-SET-5',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F112',
    marks: 8,
    topic: 'Modified Gram–Schmidt Orthonormalization',
    question:
      'Orthonormalize v₁ = [1, 1, 0]ᵀ and v₂ = [1, 0, 1]ᵀ to obtain thin Q matrix of ℝ^(3×2).',
    steps: [
      'q₁ = v₁ / ||v₁|| = [1/√2, 1/√2, 0]ᵀ.',
      'Projection of v₂ on q₁: r₁₂ = q₁ᵀ v₂ = 1/√2 ⇒ u₂ = [1, 0, 1]ᵀ − (1/2)[1, 1, 0]ᵀ = [1/2, −1/2, 1]ᵀ.',
      '||u₂|| = √(1/4 + 1/4 + 1) = √(3/2) ⇒ q₂ = [1/√6, −1/√6, 2/√6]ᵀ.'
    ],
    finalAnswer: 'q₁ = [1/√2, 1/√2, 0]ᵀ, q₂ = [1/√6, −1/√6, 2/√6]ᵀ (q₁ᵀ q₂ = 0 verified).'
  },
  {
    id: 'PRAC-SET-6',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F113',
    marks: 10,
    topic: 'Support Vector Machine Hyperplane & Margin Calculation',
    question:
      'Positive point x₊ = [2, 2]ᵀ and negative point x₋ = [0, 0]ᵀ are closest support vectors in linearly separable data. Find exact optimal weight vector w*, bias b*, and margin γ.',
    steps: [
      'Optimal hyperplane is perpendicular bisector of segment connecting x₋=(0,0) to x₊=(2,2). Midpoint m = (1, 1).',
      'Direction d = x₊ − x₋ = [2, 2]ᵀ ⇒ w ∝ [1, 1]ᵀ. Let w = c[1, 1]ᵀ.',
      'Boundary condition wᵀx₊ + b = +1 and wᵀx₋ + b = −1 ⇒ b = −1 and c(2 + 2) − 1 = +1 ⇒ 4c = 2 ⇒ c = 0.5.',
      'Hence w* = [0.5, 0.5]ᵀ, b* = −1. Margin γ = 1 / ||w*|| = 1 / √(0.25 + 0.25) = √2 ≈ 1.414.'
    ],
    finalAnswer: 'Decision Boundary: 0.5x₁ + 0.5x₂ − 1 = 0 (i.e. x₁ + x₂ = 2); Margin γ = √2.'
  },

  // ===================== DAY 2 (15 DEC - TOMORROW) PRACTICE SET =====================
  {
    id: 'PRAC-SET-7',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F111',
    marks: 10,
    topic: 'Maximum Likelihood Estimation & Exact Pivotal Confidence Interval',
    question:
      'Random sample n = 16 from N(μ, σ² = 16) gives sample mean x̄ = 74.2. Test H₀: μ = 72 vs H₁: μ > 72 at α = 0.05 (z_crit = 1.645) and compute p-value range.',
    steps: [
      'Known σ = √16 = 4. Standard Error SE = 4 / √16 = 1.0.',
      'Z-statistic = (x̄ − μ₀) / SE = (74.2 − 72.0) / 1.0 = +2.20.',
      'Decision: Z_obs = 2.20 > Z_0.05 = 1.645 (one-tailed p ≈ 0.0139 < 0.05) ⇒ Reject H₀.'
    ],
    finalAnswer: 'Z = +2.20 > 1.645 (p = 0.0139) ⇒ Reject H₀ cleanly at 5% level.'
  },
  {
    id: 'PRAC-SET-8',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F111',
    marks: 12,
    topic: 'One-Way ANOVA F-Statistic Computation',
    question:
      'Three batch models (n = 5 runs each, N = 15) yield means [88, 92, 84] with within-group SSW = 60. Compute SSB, MSB, MSW, and F-statistic (F_crit = 3.89).',
    steps: [
      'Grand mean x̄ = (88 + 92 + 84)/3 = 88.',
      'SSB = 5[(88−88)² + (92−88)² + (84−88)²] = 5(0 + 16 + 16) = 160.',
      'MSB = 160 / (3 − 1) = 80; MSW = 60 / (15 − 3) = 5.',
      'F = 80 / 5 = 16.0 > 3.89 ⇒ Reject H₀ (significant accuracy difference).'
    ],
    finalAnswer: 'F = 16.0 > 3.89 ⇒ Models differ significantly!'
  },
  {
    id: 'PRAC-SET-9',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F111',
    marks: 10,
    topic: 'Beta–Binomial Bayesian Posterior Update',
    question:
      'Prior defect probability p ~ Beta(2, 8). In n = 20 inspections, 4 defects occur. Find Posterior distribution, Bayes Mean estimator, and MAP estimator.',
    steps: [
      'Posterior hyperparameters: α_post = 2 + 4 = 6; β_post = 8 + (20 − 4) = 24 ⇒ p | X ~ Beta(6, 24).',
      'Bayes MMSE (Posterior Mean) = 6 / (6 + 24) = 0.200.',
      'MAP Mode = (6 − 1) / (6 + 24 − 2) = 5 / 28 ≈ 0.1786.'
    ],
    finalAnswer: 'Beta(6, 24) • Posterior Mean = 0.200 • MAP = 0.1786.'
  },
  {
    id: 'PRAC-SET-10',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F114',
    marks: 12,
    topic: 'A* Graph Search Trace & Admissibility',
    question:
      'Start S, Goal G; edges S→A(2), S→B(3), A→C(4), B→C(1), A→G(7), C→G(2); heuristics h(S)=6, h(A)=4, h(B)=4, h(C)=2, h(G)=0. Trace A* expansion order and optimal path.',
    steps: [
      'Init Open = {S(0+6=6)}. Pop S → expand A(g=2, f=6), B(g=3, f=7).',
      'Pop A(f=6) → expand G(g=9, f=9), C(g=6, f=8). Open = {B(7), C(8), G(9)}.',
      'Pop B(f=7) → update C via B with better cost g(B)+1 = 4 ⇒ C(g=4, f=6)!! Open = {C(6), G(9)}.',
      'Pop C(f=6) → update G(g=4+2=6, f=6). Open = {G(6)}. Pop G → Optimal Path S → B → C → G (Total cost 6).'
    ],
    finalAnswer: 'Pop order: S → A → B → C → G; Optimal Path: S → B → C → G (Cost = 6).'
  },
  {
    id: 'PRAC-SET-11',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F114',
    marks: 10,
    topic: 'Alpha–Beta Pruning on 3-Ply MAX-MIN-MAX Tree',
    question:
      'Evaluate root MAX with MIN children M₁, M₂ having leaf values [4, 7, 2, 9] under M₁ and [1, 8, 5, 3] under M₂ left-to-right.',
    steps: [
      'Under M₁: Left MAX = max(4,7)=7; Right MAX = max(2,9)=9 ⇒ M₁ = min(7,9) = 7. Root MAX sets α = 7.',
      'Under M₂ (inherits α=7, β=∞): First MAX = max(1,8) = 8 ⇒ M₂ updates β = 8 (no prune yet since 8 > 7).',
      'Second MAX evaluates leaf 5 (< 7) and leaf 3 ⇒ max(5,3) = 5 ⇒ M₂ = min(8, 5) = 5.',
      'Root MAX selects max(7, 5) = 7 (M₁ branch).'
    ],
    finalAnswer: 'Root Value = 7 (M₁ = 7, M₂ = 5).'
  },
  {
    id: 'PRAC-SET-12',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F114',
    marks: 10,
    topic: 'Bayesian Network Variable Elimination',
    question:
      'In Cloud(C)→Sprinkler(S), C→Rain(R), S→Wet(W)←R with P(C=T)=0.5, P(S=T|C=T)=0.1, P(S=T|C=F)=0.5, P(R=T|C=T)=0.8, P(R=T|C=F)=0.2, find P(R=T | S=T).',
    steps: [
      'Unobserved leaf W marginalizes out: Σ_w P(w | s, r) = 1.',
      'Sum over Cloud C: f(R=T, S=T) = 0.5(0.1)(0.8) + 0.5(0.5)(0.2) = 0.04 + 0.05 = 0.09.',
      'For R=F: f(R=F, S=T) = 0.5(0.1)(0.2) + 0.5(0.5)(0.8) = 0.01 + 0.20 = 0.21.',
      'Normalize: P(R=T | S=T) = 0.09 / (0.09 + 0.21) = 0.09 / 0.30 = 0.30.'
    ],
    finalAnswer: 'P(R=T | S=T) = 0.30 (30%).'
  }
];
