/**
 * BITS Pilani — Multi-Year University Solved Question & Answer Archive (2018 – 2025)
 * All 4 First Semester Courses (BITS F112, F111, F113, F114)
 * Written for Full Handwritten Notebook Rendering Inside Notes Portal
 */

export const pastYearsList = ['ALL', '2025', '2024', '2023', '2022', '2021', '2020', '2019', '2018'];

export const handwrittenPastYearsQa = [
  // ===================== 2025 =====================
  {
    id: 'QA-2025-F112-1',
    year: '2025',
    semester: 'Sem I (2025-26)',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for Machine Learning',
    marks: 15,
    topic: 'SVD Rank-k Approximation, Pseudoinverse & Least Squares',
    frequencyTag: 'Asked 2025, 2023, 2021',
    question:
      'Given A = [[3, 0], [0, -2], [4, 0]]: (a) Compute full SVD A = U Σ Vᵀ and spectral norm ||A||₂. (b) Using Eckart–Young–Mirsky theorem, write the best rank-1 approximation A₁ and exact Frobenius error ||A − A₁||_F. (c) Find the Moore–Penrose pseudoinverse A⁺ and minimum-norm least-squares solution to Ax = [1, 2, 3]ᵀ.',
    handwrittenSteps: [
      'Step 1 (Compute AᵀA): AᵀA = [[25, 0], [0, 4]]. Eigenvalues λ₁ = 25, λ₂ = 4 ⇒ Singular values σ₁ = √25 = 5, σ₂ = √4 = 2.',
      'Step 2 (Right singular vectors V): Since AᵀA is diagonal, v₁ = [1, 0]ᵀ, v₂ = [0, 1]ᵀ, so V = I₂ and ||A||₂ = σ₁ = 5.',
      'Step 3 (Left singular vectors U): u₁ = (1/σ₁)Av₁ = [3/5, 0, 4/5]ᵀ; u₂ = (1/σ₂)Av₂ = [0, -1, 0]ᵀ. Pick unit vector u₃ ⊥ u₁, u₂: u₃ = [-4/5, 0, 3/5]ᵀ.',
      'Step 4 (Eckart–Young Rank-1 Approximation): A₁ = σ₁ u₁ v₁ᵀ = 5 · [3/5, 0, 4/5]ᵀ [1, 0] = [[3, 0], [0, 0], [4, 0]]. Error ||A − A₁||_F = σ₂ = 2.',
      'Step 5 (Pseudoinverse & Least Squares): A⁺ = V Σ⁺ Uᵀ = [[3/25, 0, 4/25], [0, -1/2, 0]]. Thus x* = A⁺ [1, 2, 3]ᵀ = [(3 + 12)/25, -2/2]ᵀ = [0.6, -1.0]ᵀ.'
    ],
    finalAnswer: 'σ₁ = 5, σ₂ = 2; A₁ = [[3,0],[0,0],[4,0]]; ||A − A₁||_F = 2; x* = [0.6, −1.0]ᵀ',
    keyTrick: 'Diagonal AᵀA instantly gives V = I; non-zero singular values invert as 1/σᵢ in Σ⁺.'
  },
  {
    id: 'QA-2025-F113-1',
    year: '2025',
    semester: 'Sem I (2025-26)',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    marks: 15,
    topic: 'Soft-Margin SVM Primal/Dual KKT & Support Vectors',
    frequencyTag: 'Asked 2025, 2024, 2022',
    question:
      'Derive the Wolfe dual of soft-margin SVM: min (1/2)||w||² + C Σ ξᵢ s.t. yᵢ(wᵀxᵢ + b) ≥ 1 − ξᵢ, ξᵢ ≥ 0. Show exact box constraints 0 ≤ αᵢ ≤ C via KKT conditions and identify which points are unbounded support vectors vs margin violations.',
    handwrittenSteps: [
      'Step 1 (Lagrangian): L(w, b, ξ, α, μ) = (1/2)||w||² + C Σξᵢ − Σαᵢ[yᵢ(wᵀxᵢ + b) − 1 + ξᵢ] − Σμᵢξᵢ with αᵢ ≥ 0, μᵢ ≥ 0.',
      'Step 2 (Stationarity Conditions): ∂L/∂w = 0 ⇒ w* = Σαᵢ yᵢ xᵢ; ∂L/∂b = 0 ⇒ Σαᵢ yᵢ = 0; ∂L/∂ξᵢ = 0 ⇒ C − αᵢ − μᵢ = 0.',
      'Step 3 (Box Constraint Derivation): Since μᵢ ≥ 0 and μᵢ = C − αᵢ, we strictly obtain 0 ≤ αᵢ ≤ C for every training point i.',
      'Step 4 (Wolfe Dual Objective): Substituting w*, Σαᵢyᵢ = 0, and C − αᵢ − μᵢ = 0 simplifies L to max_α Σαᵢ − (1/2) Σᵢ Σⱼ αᵢ αⱼ yᵢ yⱼ K(xᵢ, xⱼ) subject to 0 ≤ αᵢ ≤ C, Σαᵢ yᵢ = 0.',
      'Step 5 (3-Region Classification): (i) αᵢ = 0 ⇒ ξᵢ = 0, point safely outside margin; (ii) 0 < αᵢ < C ⇒ μᵢ > 0 ⇒ ξᵢ = 0 and yᵢ(wᵀxᵢ + b) = 1 (exact margin support vectors); (iii) αᵢ = C ⇒ point on/inside margin with ξᵢ ≥ 0.'
    ],
    finalAnswer: 'w* = Σαᵢyᵢxᵢ; 0 ≤ αᵢ ≤ C; Free support vectors satisfy 0 < αᵢ < C with yᵢ(wᵀxᵢ + b) = 1.',
    keyTrick: 'Only points with 0 < αᵢ < C give the exact bias threshold b = yᵢ − w*ᵀxᵢ.'
  },
  {
    id: 'QA-2025-F114-1',
    year: '2025',
    semester: 'Sem I (2025-26)',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    marks: 15,
    topic: 'Bellman Value Iteration & Q-Learning TD Update',
    frequencyTag: 'Asked 2025, 2023',
    question:
      'In a 2-state MDP {S₁, S₂} with γ = 0.8: from S₁, Stay gives R = 0 to S₁ (p=1), Move gives R = −1 to S₂ (p=0.8) and S₁ (p=0.2). From S₂, every action earns R = +10 and transitions equally (0.5/0.5) to {S₁, S₂}. Run two synchronous Bellman Value Iterations from V₀ = [0, 0] and execute one Q-learning step for (S₁, Move, r=−1, S₂) with Q(S₁,Move)=6, max Q(S₂,a)=24, α=0.25.',
    handwrittenSteps: [
      'Step 1 (Iteration k = 1 from V₀ = [0, 0]): Q₁(S₁, Stay) = 0; Q₁(S₁, Move) = −1 + 0.8(0.8·0 + 0.2·0) = −1 ⇒ V₁(S₁) = max(0, −1) = 0.',
      'Step 2 (S₂ at k = 1): V₁(S₂) = 10 + 0.8(0.5·0 + 0.5·0) = 10. Hence V₁ = [0, 10]ᵀ.',
      'Step 3 (Iteration k = 2 from V₁ = [0, 10]): Q₂(S₁, Stay) = 0 + 0.8(0) = 0; Q₂(S₁, Move) = −1 + 0.8(0.8·10 + 0.2·0) = −1 + 6.4 = 5.4 ⇒ V₂(S₁) = 5.4.',
      'Step 4 (S₂ at k = 2): V₂(S₂) = 10 + 0.8(0.5·0 + 0.5·10) = 10 + 4.0 = 14.0. Hence V₂ = [5.4, 14.0]ᵀ.',
      'Step 5 (Model-Free Q-Learning): Target y = r + γ max_a Q(S₂, a) = −1 + 0.8(24) = 18.2. New Q(S₁, Move) ← 6.0 + 0.25(18.2 − 6.0) = 6.0 + 3.05 = 9.05.'
    ],
    finalAnswer: 'V₁ = [0, 10]ᵀ, V₂ = [5.4, 14.0]ᵀ; Updated Q(S₁, Move) = 9.05.',
    keyTrick: 'Bellman optimality update is a γ-contraction in L∞ norm, guaranteeing unique V* convergence.'
  },

  // ===================== 2024 =====================
  {
    id: 'QA-2024-F112-1',
    year: '2024',
    semester: 'Sem I (2024-25)',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for Machine Learning',
    marks: 15,
    topic: 'Convexity, Lagrange Duality & Water-Filling KKT Solution',
    frequencyTag: 'Asked 2024, 2022, 2020',
    question:
      'Minimize f(x) = Σᵢ₌₁³ −ln(αᵢ + xᵢ) subject to Σxᵢ = 1, xᵢ ≥ 0 for α = [0.2, 0.5, 0.8]. Derive the KKT conditions and compute exact optimal allocation x* via water-filling.',
    handwrittenSteps: [
      'Step 1 (Convexity Verification): fᵢ(xᵢ) = −ln(αᵢ + xᵢ) has fᵢ"(xᵢ) = 1/(αᵢ + xᵢ)² > 0, and constraints are affine ⇒ Slater condition holds & KKT is necessary + sufficient.',
      'Step 2 (Lagrangian): L(x, ν, λ) = −Σ ln(αᵢ + xᵢ) + ν(Σxᵢ − 1) − Σλᵢxᵢ with λᵢ ≥ 0.',
      'Step 3 (Stationarity & Complementary Slackness): −1/(αᵢ + xᵢ) + ν − λᵢ = 0 and λᵢ xᵢ = 0. So xᵢ* = max(0, 1/ν − αᵢ).',
      'Step 4 (Solve Water Level 1/ν): Try all 3 active (w > 0.8): (w − 0.2) + (w − 0.5) + (w − 0.8) = 1 ⇒ 3w − 1.5 = 1 ⇒ 3w = 2.5 ⇒ w = 0.8333 > 0.8 (valid!).',
      'Step 5 (Substitute x*): x₁* = 0.8333 − 0.2 = 0.6333, x₂* = 0.8333 − 0.5 = 0.3333, x₃* = 0.8333 − 0.8 = 0.0333. Check sum = 1.0000.'
    ],
    finalAnswer: 'Water level w = 1/ν* = 5/6 ≈ 0.8333; x* = [0.6333, 0.3333, 0.0333]ᵀ.',
    keyTrick: 'Sort αᵢ first; test active count k downward whenever w = (1 + Σαᵢ)/k falls below largest α.'
  },
  {
    id: 'QA-2024-F111-1',
    year: '2024',
    semester: 'Sem I (2024-25)',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    marks: 15,
    topic: 'Maximum Likelihood Estimator, Fisher Information & Cramér–Rao Lower Bound',
    frequencyTag: 'Asked 2024, 2023, 2021',
    question:
      'Let X₁, …, Xₙ i.i.d. ~ Exp(λ) with PDF f(x; λ) = λ e^(−λx) for x ≥ 0. Derive the MLE λ̂, prove whether it achieves Cramér–Rao Lower Bound for θ = 1/λ, and construct an exact 95% confidence interval using Gamma/Chi-square pivot when n = 20, Σxᵢ = 50.',
    handwrittenSteps: [
      'Step 1 (Log-Likelihood & MLE): ℓ(λ) = n ln λ − λ Σxᵢ. Setting ∂ℓ/∂λ = n/λ − Σxᵢ = 0 gives λ̂_MLE = n / Σxᵢ = 1 / X̄. Check ∂²ℓ/∂λ² = −n/λ² < 0 (global max).',
      'Step 2 (Cramér–Rao Lower Bound for θ = 1/λ): E[X] = θ, log f(x;θ) = −ln θ − x/θ ⇒ ∂/∂θ log f = (x − θ)/θ². E[−∂²/∂θ² log f] = 1/θ² ⇒ Iₙ(θ) = n/θ².',
      'Step 3 (CRLB Attainment): θ̂ = X̄ is unbiased (E[X̄] = θ) with Var(X̄) = θ²/n = 1/Iₙ(θ) — strictly achieves CRLB (MVUE)!',
      'Step 4 (Exact Pivot Distribution): Since Xᵢ ~ Exp(λ), 2λ ΣXᵢ ~ χ²(2n). Here 2n = 40, χ²₀.₀₂₅,₄₀ = 24.433 and χ²₀.₉₇₅,₄₀ = 59.342.',
      'Step 5 (95% Confidence Interval for λ): P(24.433 ≤ 2λ(50) ≤ 59.342) = 0.95 ⇒ 0.2443 ≤ λ ≤ 0.5934.'
    ],
    finalAnswer: 'λ̂ = 20/50 = 0.40; θ̂ = X̄ achieves CRLB = θ²/n; Exact 95% CI for λ is [0.2443, 0.5934].',
    keyTrick: 'Inverse rate X̄ = 1/λ̂ is unbiased for mean θ, whereas λ̂ has E[λ̂] = nλ/(n−1).'
  },

  // ===================== 2023 =====================
  {
    id: 'QA-2023-F111-1',
    year: '2023',
    semester: 'Sem I (2023-24)',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    marks: 12,
    topic: 'One-Way ANOVA F-Test & Post-Hoc Comparison',
    frequencyTag: 'Asked 2023, 2021, 2019',
    question:
      'Three ML optimizer configs A, B, C (n = 5 runs each, N = 15) yield group means x̄_A = 88, x̄_B = 92, x̄_C = 84 with grand mean x̄ = 88 and within-group sum of squares SSW = 60. Construct the complete ANOVA table and test at α = 0.05 (F_crit(2, 12) = 3.89).',
    handwrittenSteps: [
      'Step 1 (Between-Groups Sum of Squares SSB): SSB = Σ nⱼ(x̄ⱼ − x̄)² = 5(88−88)² + 5(92−88)² + 5(84−88)² = 0 + 80 + 80 = 160.',
      'Step 2 (Degrees of Freedom): df_between = k − 1 = 3 − 1 = 2; df_within = N − k = 15 − 3 = 12; df_total = 14.',
      'Step 3 (Mean Squares): MSB = SSB / df_between = 160 / 2 = 80. MSW = SSW / df_within = 60 / 12 = 5.',
      'Step 4 (Test Statistic F): F = MSB / MSW = 80 / 5 = 16.0.',
      'Step 5 (Hypothesis Decision): Since F_obs = 16.0 > F_crit(2, 12) = 3.89 (p < 0.001), reject H₀: at least one optimizer has a statistically different mean accuracy.'
    ],
    finalAnswer: 'SSB = 160, MSB = 80, MSW = 5, F = 16.0 > 3.89 ⇒ Reject H₀.',
    keyTrick: 'Total SST = SSB + SSW = 160 + 60 = 220 always checks arithmetic consistency.'
  },
  {
    id: 'QA-2023-F113-1',
    year: '2023',
    semester: 'Sem I (2023-24)',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    marks: 15,
    topic: 'Bias–Variance Tradeoff Decomposition & Ridge Regularization Shrinkage',
    frequencyTag: 'Asked 2023, 2022, 2019',
    question:
      'Derive the exact Bias² + Variance + Irreducible Noise decomposition of expected squared test error E[(Y − f̂(x₀))²] where Y = f(x₀) + ε, E[ε]=0, Var(ε)=σ². Show how Ridge regression θ_λ = (XᵀX + λI)⁻¹ Xᵀy reduces variance at the cost of controlled bias.',
    handwrittenSteps: [
      'Step 1 (Expand E[(f(x₀) + ε − f̂(x₀))²]): Split into E[(f(x₀) − f̂(x₀))²] + E[ε²] + 2 E[ε(f(x₀) − f̂(x₀))]. Cross term = 0 since noise ε at test point x₀ is independent of training f̂.',
      'Step 2 (Decompose MSE of Estimator): Let μ = E[f̂(x₀)]. Write (f − f̂)² = (f − μ + μ − f̂)² = (f − μ)² + (f̂ − μ)² + 2(f − μ)(μ − f̂). Taking expectation cancels cross term since E[μ − f̂] = 0.',
      'Step 3 (Exact Identity): E[(Y − f̂(x₀))²] = [E[f̂(x₀)] − f(x₀)]² (Bias²) + E[(f̂(x₀) − E[f̂(x₀)])²] (Variance) + σ² (Bayes Irreducible Error).',
      'Step 4 (Ridge Singular-Value Shrinkage): In orthonormal basis X = U Σ Vᵀ, Ridge weight j shrinks σⱼ² / (σⱼ² + λ) ∈ (0, 1). As λ ↑, variance Var(θ_λ) = σ² Σ [σⱼ² / (σⱼ² + λ)²] strictly decreases!',
      'Step 5 (Bias-Variance Sweet Spot): Since ∂(MSE)/∂λ|_{λ=0} < 0 whenever Var(ε) > 0, there strictly exists λ* > 0 giving strictly lower test MSE than OLS.'
    ],
    finalAnswer: 'Test MSE = Bias² + Variance + σ²; Ridge shrinks component j by σⱼ²/(σⱼ² + λ), strictly beating OLS for small λ > 0.',
    keyTrick: 'High variance directions have tiny singular values σⱼ; Ridge damps small σⱼ most heavily.'
  },

  // ===================== 2022 =====================
  {
    id: 'QA-2022-F112-1',
    year: '2022',
    semester: 'Sem I (2022-23)',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for Machine Learning',
    marks: 12,
    topic: 'Sylvester Criterion, Hessian Classification & Saddle Points',
    frequencyTag: 'Asked 2022, 2020, 2018',
    question:
      'Analyze all stationary points of f(x, y) = x³ + y³ − 3xy using the Hessian matrix and Sylvester’s Criterion.',
    handwrittenSteps: [
      'Step 1 (First-Order Condition ∇f = 0): ∂f/∂x = 3x² − 3y = 0 ⇒ y = x²; ∂f/∂y = 3y² − 3x = 0 ⇒ x⁴ − x = 0 ⇒ x(x³ − 1) = 0.',
      'Step 2 (Stationary Points): P₁ = (0, 0) and P₂ = (1, 1).',
      'Step 3 (Hessian Matrix): H(x, y) = [[6x, −3], [−3, 6y]].',
      'Step 4 (Evaluate at P₁ = (0, 0)): H(0, 0) = [[0, −3], [−3, 0]], det = −9 < 0 (eigenvalues ±3) ⇒ Saddle Point.',
      'Step 5 (Evaluate at P₂ = (1, 1)): H(1, 1) = [[6, −3], [−3, 6]]. Leading minor Δ₁ = 6 > 0, Δ₂ = 36 − 9 = 27 > 0 ⇒ Positive Definite (Strict Local Minimum, f(1, 1) = −1).'
    ],
    finalAnswer: '(0, 0) is a Saddle Point (det H = −9); (1, 1) is a Strict Local Minimum (Δ₁=6, Δ₂=27 > 0).',
    keyTrick: 'A negative determinant det(H₂ₓ₂) < 0 immediately guarantees opposite-sign eigenvalues (saddle).'
  },
  {
    id: 'QA-2022-F114-1',
    year: '2022',
    semester: 'Sem I (2022-23)',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    marks: 10,
    topic: 'A* Consistency, Monotonicity & Alpha–Beta Pruning',
    frequencyTag: 'Asked 2022, 2024',
    question:
      'Prove by induction that consistent heuristic h(n) ≤ c(n, a, n′) + h(n′) implies admissibility h(n) ≤ h*(n). Also trace Alpha–Beta pruning on a depth-3 MAX–MIN–MAX tree with leaves [4, 7, 2, 9, 1, 8, 5, 3].',
    handwrittenSteps: [
      'Step 1 (Base Case Induction on Optimal Path Steps k): For k = 0 (at goal G), h(G) = 0 = h*(G).',
      'Step 2 (Inductive Step): Suppose h(n′) ≤ h*(n′) for any node k steps from goal. If n is k + 1 steps from goal via optimal next node n′, then h(n) ≤ c(n, a, n′) + h(n′) ≤ c(n, a, n′) + h*(n′) = h*(n). Hence consistent ⇒ admissible.',
      'Step 3 (Alpha–Beta Left Subtree under Root MAX): MIN₁ sees [MAX(4,7)=7, MAX(2,9)=9] ⇒ MIN₁ = 7, updating Root α = 7.',
      'Step 4 (Alpha–Beta Right Subtree MIN₂): Under MIN₂, first MAX child evaluates [1, 8] = 8 (no prune since β = ∞). Second MAX child sees 5 (< α=7), needs second leaf 3 ⇒ max(5,3) = 5 ⇒ MIN₂ = min(8, 5) = 5.',
      'Step 5 (Final Root Value): Root MAX picks max(7, 5) = 7 (left branch optimal).'
    ],
    finalAnswer: 'Consistent h is admissible by path induction; Game tree minimax value = 7 (MIN₁=7 vs MIN₂=5).',
    keyTrick: 'Alpha cutoff (prune) happens inside a MIN node when its running β ≤ parent α.'
  },

  // ===================== 2021 =====================
  {
    id: 'QA-2021-F113-1',
    year: '2021',
    semester: 'Sem I (2021-22)',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    marks: 12,
    topic: 'EM Algorithm & Gaussian Mixture Model (GMM) Responsibilities',
    frequencyTag: 'Asked 2021, 2024',
    question:
      'Derive E-step responsibilities γ(zₙₖ) and M-step updates (μₖ, Σₖ, πₖ) for a K-component Gaussian Mixture Model using Jensen’s Inequality on log-likelihood ℓ(θ) = Σₙ ln Σₖ πₖ N(xₙ | μₖ, Σₖ).',
    handwrittenSteps: [
      'Step 1 (Jensen Lower Bound / ELBO): ℓ(θ) = Σₙ ln Σₖ q(zₙ=k) [πₖ N(xₙ|μₖ,Σₖ) / q(zₙ=k)] ≥ Σₙ Σₖ q(zₙ=k) ln[πₖ N / q].',
      'Step 2 (E-Step Exact Posterior): Bound becomes tight (equality) when q(zₙ=k) equals true posterior γ(zₙₖ) = [πₖ N(xₙ | μₖ, Σₖ)] / [Σⱼ πⱼ N(xₙ | μⱼ, Σⱼ)].',
      'Step 3 (M-Step Effective Count): Define Nₖ = Σₙ γ(zₙₖ) (total responsibility mass assigned to cluster k).',
      'Step 4 (M-Step Mean & Covariance): ∂Q/∂μₖ = 0 ⇒ μₖ_new = (1/Nₖ) Σₙ γ(zₙₖ) xₙ; Σₖ_new = (1/Nₖ) Σₙ γ(zₙₖ)(xₙ − μₖ_new)(xₙ − μₖ_new)ᵀ.',
      'Step 5 (M-Step Mixing Weight): Using Lagrange multiplier for Σπₖ = 1 gives πₖ_new = Nₖ / N.'
    ],
    finalAnswer: 'γ(zₙₖ) = posterior weight; μₖ = Σ γ xₙ / Nₖ; Σₖ = Σ γ(xₙ−μₖ)(xₙ−μₖ)ᵀ / Nₖ; πₖ = Nₖ/N.',
    keyTrick: 'EM monotonically guarantees ℓ(θ^(t+1)) ≥ ℓ(θ^(t)) every single iteration.'
  },

  // ===================== 2020 =====================
  {
    id: 'QA-2020-F112-1',
    year: '2020',
    semester: 'Sem I (2020-21)',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for Machine Learning',
    marks: 10,
    topic: 'Gram–Schmidt Orthonormalization & QR Factorization',
    frequencyTag: 'Asked 2020, 2022, 2025',
    question:
      'Apply Modified Gram–Schmidt to columns of A = [[1, 1], [1, 0], [0, 1]] to compute thin QR factorization A = Q R, and project y = [2, 1, 3]ᵀ onto Col(A).',
    handwrittenSteps: [
      'Step 1 (First Orthonormal Column q₁): a₁ = [1, 1, 0]ᵀ, ||a₁|| = √2 ⇒ r₁₁ = √2, q₁ = [1/√2, 1/√2, 0]ᵀ.',
      'Step 2 (Project a₂ onto q₁): r₁₂ = q₁ᵀ a₂ = (1/√2)(1) + (1/√2)(0) + 0 = 1/√2.',
      'Step 3 (Orthogonal Residual v₂): v₂ = a₂ − r₁₂ q₁ = [1, 0, 1]ᵀ − [1/2, 1/2, 0]ᵀ = [1/2, −1/2, 1]ᵀ.',
      'Step 4 (Normalize q₂): r₂₂ = ||v₂|| = √(1/4 + 1/4 + 1) = √(3/2). Thus q₂ = [1/√6, −1/√6, 2/√6]ᵀ, R = [[√2, 1/√2], [0, √(3/2)]].',
      'Step 5 (Projection p = Q Qᵀ y): Qᵀy = [3/√2, 7/√6]ᵀ ⇒ p = (3/2)[1,1,0]ᵀ + (7/6)[1,−1,2]ᵀ = [8/3, 1/3, 7/3]ᵀ.'
    ],
    finalAnswer: 'Q = [[1/√2, 1/√6], [1/√2, −1/√6], [0, 2/√6]], R = [[√2, 1/√2], [0, √(3/2)]]; proj(y) = [8/3, 1/3, 7/3]ᵀ.',
    keyTrick: 'Verify orthogonality q₁ᵀ q₂ = 0 and Aᵀ(y − p) = 0 cleanly in seconds.'
  },
  {
    id: 'QA-2020-F114-1',
    year: '2020',
    semester: 'Sem I (2020-21)',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    marks: 10,
    topic: 'Bayesian Network D-Separation & Variable Elimination',
    frequencyTag: 'Asked 2020, 2023, 2025',
    question:
      'In DAG C → S, C → R, S → W ← R with P(C=T)=0.5, P(S=T|C=T)=0.1, P(S=T|C=F)=0.5, P(R=T|C=T)=0.8, P(R=T|C=F)=0.2: (a) Check independence S ⊥ R | {C} and S ⊥ R | {C, W}. (b) Compute P(R=T | S=T) using Variable Elimination.',
    handwrittenSteps: [
      'Step 1 (Conditional Independence via Triads): (i) S ← C → R is a common-cause fork blocked when C is observed ⇒ S ⊥ R | {C} holds TRUE. (ii) Given W observed as well, S → W ← R collider opens ⇒ S ⊥ R | {C, W} is FALSE.',
      'Step 2 (Joint Factors Eliminating W): Since W is unobserved leaf, summing over W gives 1 identically (barren variable elimination!).',
      'Step 3 (Eliminate Cloud C): f(S=T, R) = Σ_c P(c) P(S=T|c) P(R|c).',
      'Step 4 (Compute Unnormalized Values): For R=T: 0.5(0.1)(0.8) + 0.5(0.5)(0.2) = 0.04 + 0.05 = 0.09. For R=F: 0.5(0.1)(0.2) + 0.5(0.5)(0.8) = 0.01 + 0.20 = 0.21.',
      'Step 5 (Normalize by P(S=T) = 0.09 + 0.21 = 0.30): P(R=T | S=T) = 0.09 / 0.30 = 0.30 (30%).'
    ],
    finalAnswer: 'S ⊥ R | {C} is TRUE; S ⊥ R | {C, W} is FALSE; P(R=T | S=T) = 0.30.',
    keyTrick: 'Unobserved child leaves (like W here) marginalize out to 1 automatically.'
  },

  // ===================== 2019 =====================
  {
    id: 'QA-2019-F111-1',
    year: '2019',
    semester: 'Sem I (2019-20)',
    subjectCode: 'BITS F111',
    subjectName: 'Introduction to Statistical Methods',
    marks: 10,
    topic: 'Bayesian Posterior Conjugate Beta–Binomial Update',
    frequencyTag: 'Asked 2019, 2022, 2024',
    question:
      'Defect probability p of an edge sensor follows a Beta(2, 8) prior. Out of n = 20 tested sensors, k = 4 fail. Derive the exact posterior distribution p | X, compute posterior mean (Bayes MMSE estimate), MAP estimate, and compare with frequentist MLE.',
    handwrittenSteps: [
      'Step 1 (Conjugacy Likelihood × Prior): Prior ∝ p^(α−1)(1−p)^(β−1) with α=2, β=8. Binomial likelihood ∝ p⁴(1−p)¹⁶.',
      'Step 2 (Posterior Hyperparameters): α_post = α + k = 2 + 4 = 6; β_post = β + (n − k) = 8 + 16 = 24 ⇒ p | X ~ Beta(6, 24).',
      'Step 3 (Posterior Mean / MMSE Estimator): E[p | X] = α_post / (α_post + β_post) = 6 / 30 = 0.200.',
      'Step 4 (MAP Estimator / Posterior Mode): p_MAP = (α_post − 1) / (α_post + β_post − 2) = 5 / 28 ≈ 0.1786.',
      'Step 5 (Frequentist MLE Comparison): p_MLE = k / n = 4 / 20 = 0.200 (matches Bayes posterior mean here since prior mean α/(α+β) = 2/10 = 0.20 coincidentally!).'
    ],
    finalAnswer: 'Posterior ~ Beta(6, 24); Bayes Mean = 0.200; MAP = 0.1786; MLE = 0.200.',
    keyTrick: 'Beta prior acts as pseudo-counts (α−1 successes, β−1 failures) added directly to sample counts.'
  },
  {
    id: 'QA-2019-F113-1',
    year: '2019',
    semester: 'Sem I (2019-20)',
    subjectCode: 'BITS F113',
    subjectName: 'Machine Learning',
    marks: 10,
    topic: 'XGBoost Second-Order Split Gain & Leaf Weight',
    frequencyTag: 'Asked 2019, 2021, 2023, 2025',
    question:
      'Using 2nd-order Taylor expansion of loss L + γT + (λ/2)Σ wⱼ², derive optimal leaf weight wⱼ* and exact XGBoost split Gain formula. Evaluate split decision if parent (G = −6, H = 10) splits into Left (−5, 4) and Right (−1, 6) with λ = 1, γ = 0.5.',
    handwrittenSteps: [
      'Step 1 (Quadratic Objective in Leaf j): Obj_j = G_j w_j + (1/2)(H_j + λ) w_j² + γ, where G_j = Σ gᵢ and H_j = Σ hᵢ.',
      'Step 2 (Optimal Leaf Weight & Loss Reduction): Differentiate w.r.t. w_j: w_j* = −G_j / (H_j + λ), giving minimal leaf score −(1/2) G_j² / (H_j + λ).',
      'Step 3 (Split Gain Formula): Gain = (1/2) [ G_L²/(H_L + λ) + G_R²/(H_R + λ) − (G_L + G_R)²/(H_L + H_R + λ) ] − γ.',
      'Step 4 (Substitute Numbers): L term = 25/5 = 5.0; R term = 1/7 ≈ 0.1429; Parent term = 36/11 ≈ 3.2727.',
      'Step 5 (Split Decision): Gain = (1/2)(5.0 + 0.1429 − 3.2727) − 0.5 = 0.9351 − 0.5 = +0.4351 > 0 ⇒ Accept Split!'
    ],
    finalAnswer: 'w_j* = −G_j/(H_j + λ); Split Gain = +0.4351 > 0 ⇒ Split Accepted.',
    keyTrick: 'Complexity penalty γ acts as minimum gain threshold against overfitting shallow branches.'
  },

  // ===================== 2018 =====================
  {
    id: 'QA-2018-F112-1',
    year: '2018',
    semester: 'Sem I (2018-19)',
    subjectCode: 'BITS F112',
    subjectName: 'Mathematical Foundations for Machine Learning',
    marks: 10,
    topic: 'Cayley–Hamilton Theorem, Matrix Powers & Rayleigh Quotient',
    frequencyTag: 'Asked 2018, 2020, 2023',
    question:
      'For A = [[4, 2], [1, 3]], find eigenvalues and eigenvectors, verify Cayley–Hamilton theorem to compute A⁻¹, and find max Rayleigh quotient xᵀ A x / xᵀ x if A were symmetrized via (A + Aᵀ)/2.',
    handwrittenSteps: [
      'Step 1 (Characteristic Polynomial): det(A − λI) = (4−λ)(3−λ) − 2 = λ² − 7λ + 10 = (λ − 5)(λ − 2) = 0 ⇒ λ₁ = 5, λ₂ = 2.',
      'Step 2 (Eigenvectors): For λ₁ = 5: [[−1, 2], [1, −2]]v = 0 ⇒ v₁ = [2, 1]ᵀ. For λ₂ = 2: [[2, 2], [1, 1]]v = 0 ⇒ v₂ = [1, −1]ᵀ.',
      'Step 3 (Cayley–Hamilton Verification): A² − 7A + 10I = [[18, 14], [7, 11]] − [[28, 14], [7, 21]] + [[10, 0], [0, 10]] = 0 (Verified!).',
      'Step 4 (Compute A⁻¹ via CH): Multiply by A⁻¹: A − 7I + 10A⁻¹ = 0 ⇒ A⁻¹ = (7I − A)/10 = (1/10)[[3, −2], [−1, 4]].',
      'Step 5 (Symmetrized Rayleigh Bound): A_sym = [[4, 1.5], [1.5, 3]], det = 9.75, tr = 7 ⇒ λ_max = (7 + √(1² + 3²))/2 = (7 + √10)/2 ≈ 5.081.'
    ],
    finalAnswer: 'λ = {5, 2}; A⁻¹ = (1/10)[[3, −2], [−1, 4]]; Max Rayleigh Quotient of A_sym ≈ 5.081.',
    keyTrick: 'Cayley–Hamilton expresses A⁻¹ purely as a linear polynomial in A without cofactor inversion.'
  },
  {
    id: 'QA-2018-F114-1',
    year: '2018',
    semester: 'Sem I (2018-19)',
    subjectCode: 'BITS F114',
    subjectName: 'Artificial and Computational Intelligence',
    marks: 10,
    topic: 'First-Order Logic Unification, Skolemization & Resolution Refutation',
    frequencyTag: 'Asked 2018, 2021, 2024',
    question:
      'Convert the FOL sentences to Conjunctive Normal Form (CNF) and prove by Resolution Refutation that "Marcus is not loyal to Caesar" given: ∀x (Pompeian(x) → Roman(x)), ∀x (Roman(x) → (Loyal(x, Caesar) ∨ Hate(x, Caesar))), Pompeian(Marcus), ∀x ∀y (Hate(x, y) → ¬TryAssassinate(x, y) is false; specifically ∀x ∀y (Roman(x) ∧ Ruler(y) ∧ TryAssassinate(x, y) → ¬Loyal(x, y))), TryAssassinate(Marcus, Caesar), Ruler(Caesar).',
    handwrittenSteps: [
      'Step 1 (Clausal CNF Conversion): C₁: ¬Pompeian(x₁) ∨ Roman(x₁); C₂: Pompeian(Marcus); C₃: ¬Roman(x₂) ∨ ¬Ruler(y₂) ∨ ¬TryAssassinate(x₂, y₂) ∨ ¬Loyal(x₂, y₂); C₄: Ruler(Caesar); C₅: TryAssassinate(Marcus, Caesar).',
      'Step 2 (Negate Goal to Refute): Goal ¬Loyal(Marcus, Caesar) negated ⇒ C₆: Loyal(Marcus, Caesar).',
      'Step 3 (Unify C₁ & C₂ with {x₁ / Marcus}): Resolvent R₁: Roman(Marcus).',
      'Step 4 (Unify C₃, C₄, C₅ & R₁ with {x₂/Marcus, y₂/Caesar}): Resolvent R₂: ¬Loyal(Marcus, Caesar).',
      'Step 5 (Final Resolution R₂ & C₆): ¬Loyal(Marcus, Caesar) ∨ Loyal(Marcus, Caesar) resolves to Empty Clause □ (Contradiction!). Q.E.D.'
    ],
    finalAnswer: 'Derived Empty Clause □ with MGU {x₁/Marcus, x₂/Marcus, y₂/Caesar} ⇒ ¬Loyal(Marcus, Caesar) proved.',
    keyTrick: 'Always standardize variable names apart across clauses BEFORE applying Most General Unifier (MGU).'
  }
];
