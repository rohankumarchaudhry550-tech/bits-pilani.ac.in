/**
 * BITS Pilani — Last 5 Years (2021–2025) Combined & Important Question Papers
 * Consolidated across First/Second Semester Comprehensive Question Papers (2021–2025)
 * All 4 Core Subjects • Pattern: Part A (25 Marks) + Part B (45 Marks) = 70 Marks Total
 */

export const pyqSubjectsOrder = ['BITS F112', 'BITS F111', 'BITS F113', 'BITS F114'];

export const pyqCombinedPapers = {
  'BITS F112': {
    code: 'BITS F112',
    title: 'Mathematical Foundations for Machine Learning',
    instructor: 'Dr. A. Sen',
    examDate: '16 December 2026 (Wed) • 06:00 PM – 09:00 PM IST',
    totalMarks: 70,
    pyqYearsSpan: '2021 – 2025 (Last 5 Years Combined)',
    highYieldSummary:
      'Across 2021–2025 BITS Comprehensive papers, SVD/Pseudoinverse (15M), KKT Convex Optimization (15M), Gram-Schmidt/Projections (10M), and Eigen/Quadratic Forms (15M) consistently contributed 55+ out of 70 marks.',
    topicWeightage: [
      { topic: 'SVD, Eckart-Young Rank-k & Moore-Penrose Pseudoinverse', repeatCount: '5 / 5 Years', avgMarks: '15–18 M', sharePct: 95 },
      { topic: 'Lagrange Duality, Convexity & KKT Conditions', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 92 },
      { topic: 'Quadratic Forms, Sylvester Definiteness & Rayleigh Quotient', repeatCount: '4 / 5 Years', avgMarks: '12–15 M', sharePct: 84 },
      { topic: 'Gram-Schmidt Orthonormalization & Orthogonal Projections', repeatCount: '4 / 5 Years', avgMarks: '8–10 M', sharePct: 80 },
      { topic: 'Four Fundamental Subspaces, Jordan Form & Cayley-Hamilton', repeatCount: '4 / 5 Years', avgMarks: '7–10 M', sharePct: 75 }
    ],
    questions: [
      // PART A: 5 Short × 2M (10M) + 3 Medium × 5M (15M) = 25 Marks
      {
        id: 'PYQ-F112-1',
        number: 1,
        section: 'Part A • Closed Book',
        marks: 2,
        topic: 'Four Fundamental Subspaces & Rank-Nullity',
        pyqYears: ['2021', '2023', '2024', '2025'],
        repeatScore: 4,
        frequencyTag: 'Repeated 4/5 Years',
        question:
          'Let A ∈ ℝ^(6×9) satisfy rank(A) = 4. Determine the exact dimensions of Row(A), Col(A), Null(A), and Left Nullspace Null(A^T), and state the orthogonality pairing between them.',
        solutionOutline:
          'dim Row(A) = dim Col(A) = 4. dim Null(A) = n − r = 9 − 4 = 5 (orthogonal complement to Row(A) in ℝ^9). dim Null(A^T) = m − r = 6 − 4 = 2 (orthogonal complement to Col(A) in ℝ^6).'
      },
      {
        id: 'PYQ-F112-2',
        number: 2,
        section: 'Part A • Closed Book',
        marks: 2,
        topic: 'Projection Matrix Traces & Idempotence',
        pyqYears: ['2022', '2023', '2024', '2025'],
        repeatScore: 4,
        frequencyTag: 'Repeated 4/5 Years',
        question:
          'Prove that every orthogonal projection matrix P = Q Q^T onto a k-dimensional subspace of ℝ^n satisfies P² = P, P^T = P, and Trace(P) = k. Hence evaluate Trace(I₈ − P) when k = 3.',
        solutionOutline:
          'Since Q^T Q = I_k, P² = Q(Q^T Q)Q^T = Q Q^T = P and P^T = (Q Q^T)^T = Q Q^T = P. Eigenvalues of P are k ones and (n − k) zeros, so Trace(P) = k. Therefore Trace(I₈ − P) = 8 − 3 = 5.'
      },
      {
        id: 'PYQ-F112-3',
        number: 3,
        section: 'Part A • Closed Book',
        marks: 2,
        topic: 'Matrix Calculus Gradients & Hessians',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'],
        repeatScore: 5,
        frequencyTag: '5/5 Years • Every Paper',
        question:
          'Compute the exact gradient ∇ₓ f(x) and Hessian ∇²ₓ f(x) of the Tikhonov regularized objective f(x) = ||Ax − b||₂² + λ||x||₂², and state the closed-form unique global minimizer for λ > 0.',
        solutionOutline:
          '∇ₓ f(x) = 2A^T(Ax − b) + 2λx = 2(A^T A + λI)x − 2A^T b. Hessian H = 2(A^T A + λI) ≻ 0 strictly positive definite for all λ > 0. Setting gradient to zero gives x* = (A^T A + λI)⁻¹ A^T b.'
      },
      {
        id: 'PYQ-F112-4',
        number: 4,
        section: 'Part A • Closed Book',
        marks: 2,
        topic: 'Lipschitz Smoothness & Step Size Bound',
        pyqYears: ['2022', '2024', '2025'],
        repeatScore: 3,
        frequencyTag: 'Important • 3/5 Years',
        question:
          'For an L-smooth convex function f(x) = (1/2) x^T H x with λ_max(H) = 12 and λ_min(H) = 2, determine the Lipschitz gradient constant L, optimal gradient descent step size η = 1/L, and condition number κ(H).',
        solutionOutline:
          'Gradient is Hx, so L = ||H||₂ = λ_max(H) = 12. Optimal conservative step size η = 1/L = 1/12 (stable up to 2/L = 1/6). Condition number κ₂(H) = λ_max / λ_min = 12 / 2 = 6.'
      },
      {
        id: 'PYQ-F112-5',
        number: 5,
        section: 'Part A • Closed Book',
        marks: 2,
        topic: 'SVD Spectral & Frobenius Norm Identities',
        pyqYears: ['2021', '2022', '2024', '2025'],
        repeatScore: 4,
        frequencyTag: 'Repeated 4/5 Years',
        question:
          'A matrix M ∈ ℝ^(5×4) has singular values {7, 4, 2, 0}. Find ||M||₂, ||M||_F², rank(M), and the Frobenius norm error ||M − M₂||_F of its optimal rank-2 approximation M₂.',
        solutionOutline:
          '||M||₂ = σ₁ = 7. ||M||_F² = 7² + 4² + 2² = 49 + 16 + 4 = 69. rank(M) = 3 (three non-zero singular values). By Eckart-Young, ||M − M₂||_F = σ₃ = 2.'
      },
      {
        id: 'PYQ-F112-6',
        number: 6,
        section: 'Part A • Closed Book',
        marks: 5,
        topic: 'Gram-Schmidt Orthonormalization & Least Squares',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'],
        repeatScore: 5,
        frequencyTag: '5/5 Years • Guaranteed 5M',
        question:
          'Using Gram-Schmidt orthogonalization, construct an orthonormal basis {q₁, q₂} for the column space of A = [[1, 1], [1, 0], [0, 1]], factor A = QR explicitly, and project b = [3, 1, 2]^T onto Col(A).',
        solutionOutline:
          'q₁ = [1/√2, 1/√2, 0]^T. v₂ − (v₂·q₁)q₁ = [1,0,1]^T − (1/2)[1,1,0]^T = [1/2, -1/2, 1]^T; norm = √(3/2), so q₂ = [1/√6, -1/√6, 2/√6]^T. Projection p = Q(Q^T b) = (2√2)q₁ + (√6)q₂ = [3, 1, 2]^T (note b lies directly in Col(A), R = [[√2, 1/√2],[0, √(3/2)]]).'
      },
      {
        id: 'PYQ-F112-7',
        number: 7,
        section: 'Part A • Closed Book',
        marks: 5,
        topic: 'Cayley-Hamilton Theorem & Matrix Powers',
        pyqYears: ['2021', '2023', '2024', '2025'],
        repeatScore: 4,
        frequencyTag: 'Repeated 4/5 Years',
        question:
          'Using the Cayley-Hamilton Theorem for A = [[3, 1], [2, 2]], find its characteristic polynomial, compute A⁻¹ via A² − 5A + 4I = 0, and evaluate A⁴ − 5A³ + 4A² + 3A − 2I.',
        solutionOutline:
          'Trace = 5, Det = 6 − 2 = 4 => p(λ) = λ² − 5λ + 4 = 0. So A⁻¹ = (1/4)(5I − A) = [[1/2, -1/4], [-1/2, 3/4]]. Note A⁴ − 5A³ + 4A² = A²(A² − 5A + 4I) = 0, leaving 3A − 2I = [[7, 3], [6, 4]].'
      },
      {
        id: 'PYQ-F112-8',
        number: 8,
        section: 'Part A • Closed Book',
        marks: 5,
        topic: 'Sylvester Criterion & Critical Point Classification',
        pyqYears: ['2021', '2022', '2024', '2025'],
        repeatScore: 4,
        frequencyTag: 'Repeated 4/5 Years',
        question:
          'Find all stationary points of f(x, y) = x³ + y³ − 3xy and classify each as a local minimum, local maximum, or saddle point using the Hessian matrix and leading principal minors.',
        solutionOutline:
          '∇f = [3x² − 3y, 3y² − 3x]^T = 0 => y = x² and x⁴ = x => (0, 0) and (1, 1). H = [[6x, -3], [-3, 6y]]. At (0, 0): Δ₁ = 0, Δ₂ = -9 < 0 => Saddle Point. At (1, 1): Δ₁ = 6 > 0, Δ₂ = 36 − 9 = 27 > 0 => Strict Local Minimum.'
      },
      // PART B: 3 Long × 15M = 45 Marks
      {
        id: 'PYQ-F112-9',
        number: 9,
        section: 'Part B • Open Book',
        marks: 15,
        topic: 'Full SVD, Pseudoinverse & Minimum-Norm Solution',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'],
        repeatScore: 5,
        frequencyTag: '5/5 Years • #1 Most Important 15M',
        question:
          'Let X = [[3, 2, 2], [2, 3, -2]].\n(a) Compute eigenvalues and unit eigenvectors of X X^T to build U and singular values σ₁, σ₂. [5 Marks]\n(b) Compute right singular vectors v₁, v₂ and nullspace vector v₃ to assemble full X = U Σ V^T. [5 Marks]\n(c) Construct Moore-Penrose Pseudoinverse X⁺ = V Σ⁺ U^T and solve minimum-norm least-squares X w = [5, 3]^T. [5 Marks]',
        solutionOutline:
          'X X^T = [[17, 8], [8, 17]] => λ₁ = 25 (σ₁ = 5), u₁ = [1/√2, 1/√2]^T; λ₂ = 9 (σ₂ = 3), u₂ = [1/√2, -1/√2]^T. v₁ = X^T u₁ / 5 = [1/√2, 1/√2, 0]^T; v₂ = X^T u₂ / 3 = [1/(3√2), -1/(3√2), 4/(3√2)]^T; v₃ = [2/3, -2/3, -1/3]^T. w* = X⁺ [5, 3]^T = [4/9, 10/9, 4/9]^T (check X w* = [5, 3]^T with minimum ||w*||₂).'
      },
      {
        id: 'PYQ-F112-10',
        number: 10,
        section: 'Part B • Open Book',
        marks: 15,
        topic: 'Spectral Reduction, Rayleigh Quotient & Matrix Exponential',
        pyqYears: ['2021', '2022', '2023', '2025'],
        repeatScore: 4,
        frequencyTag: 'Repeated 4/5 Years',
        question:
          '(a) Orthogonally diagonalize symmetric matrix A = [[3, 0, 1], [0, 2, 0], [1, 0, 3]] via P ∈ O(3), reduce Q(x) = x^T A x to canonical form, and state exact min/max of Rayleigh Quotient (x^T A x)/(x^T x). [8 Marks]\n(b) For Jordan defective matrix J = [[4, 1], [0, 4]], derive exact closed-form e^(Jt) and solve dx/dt = Jx with x(0) = [1, 2]^T. [7 Marks]',
        solutionOutline:
          'Eigenvalues of A: {4, 2, 2} => strictly Positive Definite (min Rayleigh = 2, max Rayleigh = 4). Orthogonal eigenvectors yield canonical Q(y) = 4y₁² + 2y₂² + 2y₃². For Jordan block J = 4I + N (N² = 0), e^(Jt) = e^(4t)(I + t N) = e^(4t)[[1, t], [0, 1]], so x(t) = e^(4t)[1 + 2t, 2]^T.'
      },
      {
        id: 'PYQ-F112-11',
        number: 11,
        section: 'Part B • Open Book',
        marks: 15,
        topic: 'Convex Optimization, Lagrange Dual & KKT Solution',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'],
        repeatScore: 5,
        frequencyTag: '5/5 Years • Top Exam Question',
        question:
          'Consider minimize (1/2)||w||₂² + C(ξ₁ + ξ₂) subject to yᵢ(w^T xᵢ + b) ≥ 1 − ξᵢ, ξᵢ ≥ 0 with x₁ = [2, 0]^T (y₁ = +1), x₂ = [0, 2]^T (y₂ = −1), C = 1.0:\n(a) Write complete Lagrangian and derive KKT stationarity conditions for w, b, ξ₁, ξ₂. [5 Marks]\n(b) Formulate the Wolfe Lagrange Dual maximization problem over α₁, α₂ and explain Slater’s Condition. [5 Marks]\n(c) Solve analytically for optimal multipliers α*, hyperplane w*, bias b*, and margin width. [5 Marks]',
        solutionOutline:
          'Stationarity gives w = α₁y₁x₁ + α₂y₂x₂, ∑ αᵢyᵢ = 0 (=> α₁ = α₂ = α), and 0 ≤ αᵢ ≤ C = 1. Dual max 2α − (1/2)α²||x₁ − x₂||² = 2α − 4α² => ∂/∂α = 2 − 8α = 0 => α* = 0.25 (< C=1, so ξ₁ = ξ₂ = 0). Optimal w* = 0.25([2,0] − [0,2]) = [0.5, -0.5]^T, b* = 0, margin γ = 1/||w*|| = √2.'
      }
    ]
  },

  'BITS F111': {
    code: 'BITS F111',
    title: 'Introduction to Statistical Methods',
    instructor: 'Prof. R. Sharma',
    examDate: '19 December 2026 (Saturday) • 06:00 PM – 09:00 PM IST',
    totalMarks: 70,
    pyqYearsSpan: '2021 – 2025 (Last 5 Years Combined)',
    highYieldSummary:
      'In last 5 years (2021–2025), Two-Way ANOVA tables (15M), Multiple Regression Matrix Inference + Cook’s Distance (15M), Cramér-Rao Bound / MLE + LRT (10M), and Power / Bayesian / Bootstrap problems (15M) formed 80%+ of all final papers.',
    topicWeightage: [
      { topic: 'Two-Way ANOVA Table, Interactions & Tukey HSD', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 96 },
      { topic: 'Multiple Regression Matrix Inference, VIF & Cook’s D', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 94 },
      { topic: 'MLE, Cramér-Rao Lower Bound & Wilks LRT', repeatCount: '4 / 5 Years', avgMarks: '10 M', sharePct: 86 },
      { topic: 'Sample Size, Power Analysis & Non-Parametric Bootstrap', repeatCount: '4 / 5 Years', avgMarks: '12–15 M', sharePct: 82 },
      { topic: 'Bayes Posterior, Conjugate Beta & Poisson/Exponential', repeatCount: '5 / 5 Years', avgMarks: '6–8 M', sharePct: 78 }
    ],
    questions: [
      {
        id: 'PYQ-F111-1', number: 1, section: 'Part A • Closed Book', marks: 2,
        topic: 'Bayes Theorem & Base Rate Fallacy',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Always Asked',
        question: 'A diagnostic model has Sensitivity = 95% and False Positive Rate = 4%. If true defect prevalence is 2%, compute P(Defect | Positive Test) using Bayes’ rule.',
        solutionOutline: 'P(D|+) = (0.95 × 0.02) / (0.95 × 0.02 + 0.04 × 0.98) = 0.019 / (0.019 + 0.0392) = 0.019 / 0.0582 ≈ 0.3265 (32.6%).'
      },
      {
        id: 'PYQ-F111-2', number: 2, section: 'Part A • Closed Book', marks: 2,
        topic: 'Poisson Arrival & Memoryless Exponential Wait Time',
        pyqYears: ['2021', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'API calls arrive via a Poisson process at λ = 6 requests/minute. Find the probability that the inter-arrival time exceeds 20 seconds.',
        solutionOutline: 't = 20 sec = 1/3 min. Wait time T ~ Exp(λ = 6/min). P(T > 1/3) = e^(−6 × 1/3) = e⁻² ≈ 0.1353.'
      },
      {
        id: 'PYQ-F111-3', number: 3, section: 'Part A • Closed Book', marks: 2,
        topic: 'Beta-Binomial Conjugate Posterior',
        pyqYears: ['2022', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'For prior θ ~ Beta(3, 5) and observed 7 successes in 10 Binomial trials, find the exact posterior distribution and posterior mean E[θ | X].',
        solutionOutline: 'Posterior is Beta(α + x, β + n − x) = Beta(3 + 7, 5 + 3) = Beta(10, 8). Posterior mean = 10 / (10 + 8) = 0.556.'
      },
      {
        id: 'PYQ-F111-4', number: 4, section: 'Part A • Closed Book', marks: 2,
        topic: 'Gauss-Markov BLUE & Hat Matrix Leverage',
        pyqYears: ['2021', '2022', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'State the 4 Gauss-Markov assumptions for BLUE optimality, and compute Trace(H) and average leverage h̄ for an OLS model with p = 6 parameters (incl. intercept) and n = 60.',
        solutionOutline: 'Assumptions: Linearity, Strict Exogeneity E[ε|X]=0, Homoscedasticity σ²I, No Multicollinearity. Trace(H) = rank(X) = p = 6; average leverage h̄ = p / n = 6 / 60 = 0.10.'
      },
      {
        id: 'PYQ-F111-5', number: 5, section: 'Part A • Closed Book', marks: 2,
        topic: 'Multicollinearity VIF & FDR Control',
        pyqYears: ['2022', '2024', '2025'], repeatScore: 3, frequencyTag: 'Important • 3/5 Years',
        question: 'If R₃² = 0.90 when predicting X₃ from other covariates, compute VIF₃ and explain how Benjamini-Hochberg differs from Bonferroni under m = 40 tests.',
        solutionOutline: 'VIF₃ = 1 / (1 − 0.90) = 10.0 (severe collinearity threshold). Bonferroni controls FWER at α/m (overly conservative), while Benjamini-Hochberg controls expected False Discovery Rate E[V/R] with step-up rank cutoffs (i/m)q.'
      },
      {
        id: 'PYQ-F111-6', number: 6, section: 'Part A • Closed Book', marks: 5,
        topic: 'Maximum Likelihood & Cramér-Rao Lower Bound (CRLB)',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Guaranteed 5M',
        question: 'For i.i.d. X₁,…,Xₙ ~ Exp(θ) with PDF f(x; θ) = θ e^(−θx), derive θ̂_MLE, compute Fisher Information I(θ) = −E[∂²ln L/∂θ²], and find the Cramér-Rao Lower Bound for unbiased θ estimators.',
        solutionOutline: 'ln L = n ln θ − θ∑xᵢ => θ̂_MLE = n / ∑xᵢ = 1 / X̄. ∂²ln f/∂θ² = −1/θ², so Iₙ(θ) = n / θ². CRLB = 1 / Iₙ(θ) = θ² / n.'
      },
      {
        id: 'PYQ-F111-7', number: 7, section: 'Part A • Closed Book', marks: 5,
        topic: 'Wilks Likelihood Ratio Test (LRT)',
        pyqYears: ['2021', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'A full logistic model (p=7) yields ℓ_full = −142.30; dropping 3 interaction terms yields ℓ_red = −148.80. Compute LRT statistic −2 ln Λ and test joint significance against χ²₃,₀.₀₅ = 7.815.',
        solutionOutline: '−2 ln Λ = 2(ℓ_full − ℓ_red) = 2(−142.30 − (−148.80)) = 2(6.50) = 13.0 > 7.815 (df = 3). Reject H₀: interaction terms are jointly significant.'
      },
      {
        id: 'PYQ-F111-8', number: 8, section: 'Part A • Closed Book', marks: 5,
        topic: 'Poisson GLM Canonical Link & Deviance',
        pyqYears: ['2022', '2023', '2025'], repeatScore: 3, frequencyTag: 'High-Yield • 3/5 Years',
        question: 'Write Poisson PMF in exponential dispersion form exp((yθ − b(θ))/φ + c(y, φ)), identify canonical link θ = ln μ, and prove E[Y] = b\'(θ) and Var(Y) = b\'\'(θ).',
        solutionOutline: 'P(Y=y) = exp(y ln λ − λ − ln y!). Thus θ = ln λ, b(θ) = e^θ, φ = 1. b\'(θ) = e^θ = λ = E[Y], and b\'\'(θ) = e^θ = λ = Var(Y) (equidispersion).'
      },
      {
        id: 'PYQ-F111-9', number: 9, section: 'Part B • Open Book', marks: 15,
        topic: 'Two-Way ANOVA with Interaction & Tukey HSD',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • #1 Repeated 15M',
        question:
          'A balanced 2 × 3 factorial experiment (Optimizers A/B × 3 Learning Rates, r = 4 replicates/cell, N = 24) reports SS_Total = 312, SS_Opt = 84, SS_LR = 110, SS_Int = 46.\n(a) Build the full ANOVA table (SS, df, MS, F-ratios). [7 Marks]\n(b) Test interaction & main effects at α = 0.05 (F_crit(1,18)=4.41, F_crit(2,18)=3.55). [4 Marks]\n(c) Formulate Tukey HSD critical distance when interaction is significant. [4 Marks]',
        solutionOutline:
          'SS_Error = 312 − (84 + 110 + 46) = 72; df_E = 24 − 6 = 18 => MS_E = 72/18 = 4.0. Opt: df=1, MS=84, F=21.0; LR: df=2, MS=55, F=13.75; Int: df=2, MS=23, F=5.75 > 3.55 (significant!). Compare simple cell effects via Tukey HSD = q_{0.05, 6, 18} · √(4.0 / 4) = q · 1.0.'
      },
      {
        id: 'PYQ-F111-10', number: 10, section: 'Part B • Open Book', marks: 15,
        topic: 'Multiple OLS Inference, Cook’s Distance & Autocorrelation',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Top 15M Problem',
        question:
          'Given n = 50, p = 4 (incl. intercept), diag(X^T X)⁻¹ = [0.04, 0.12, 0.25, 0.08], β̂ = [12.0, 2.4, -1.8, 0.9]^T, RSS = 184:\n(a) Compute σ̂², SE(β̂ⱼ), and 95% t-tests (t_crit = 2.013). [6 Marks]\n(b) Compute Cook’s Distance Dᵢ for point i with eᵢ = 4.0, hᵢᵢ = 0.20 against threshold 4/n. [5 Marks]\n(c) Diagnose Durbin-Watson d = 0.72 and contrast HAC vs GLS fixes. [4 Marks]',
        solutionOutline:
          'σ̂² = 184 / (50 − 4) = 4.0 (σ̂ = 2.0). SEs = 2√diag = [0.40, 0.693, 1.00, 0.566]. t-stats = [30.0, 3.46, -1.80, 1.59] (only β₀, β₁ significant). Cook’s Dᵢ = (eᵢ² / (p·σ̂²))·(hᵢᵢ / (1−hᵢᵢ)²) = (16/16)·(0.20/0.64) = 0.3125 > 4/50 = 0.08 (highly influential!). DW ≈ 0.72 < 2 indicates positive AR(1) ρ ≈ 1 − 0.72/2 = 0.64.'
      },
      {
        id: 'PYQ-F111-11', number: 11, section: 'Part B • Open Book', marks: 15,
        topic: 'Sample Size, Power Calculation & Non-Parametric Bootstrap',
        pyqYears: ['2021', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question:
          '(a) Given σ = 16 ms, find minimum sample size n for 95% CI half-width ≤ ±2.0 ms (z = 1.96), and compute two-sided power at α = 0.05 to detect Δ = μ₁ − μ₀ = 4 ms under n = 64. [8 Marks]\n(b) For skewed small latency data [12, 15, 14, 18, 92, 16], write exact BCa Bootstrap median algorithm vs Mann-Whitney U rationale. [7 Marks]',
        solutionOutline:
          'n ≥ (1.96 × 16 / 2)² = (15.68)² = 245.86 => n = 246. At n = 64, SE = 16/8 = 2.0; non-centrality Δ/SE = 4/2 = 2.0 => Power = Φ(2.0 − 1.96) + Φ(−2.0 − 1.96) ≈ Φ(0.04) ≈ 51.6%.'
      }
    ]
  },

  'BITS F113': {
    code: 'BITS F113',
    title: 'Machine Learning',
    instructor: 'Dr. K. Patel',
    examDate: '22 December 2026 (Tuesday) • 06:00 PM – 09:00 PM IST',
    totalMarks: 70,
    pyqYearsSpan: '2021 – 2025 (Last 5 Years Combined)',
    highYieldSummary:
      'All 5 recent BITS cycles (2021–2025) heavily tested MLP Backpropagation traces (15M), GMM EM algorithm derivation + numeric step (15M), Soft-Margin SVM / Mercer Kernels + Shapley values (15M), XGBoost split gain (5M), and L1/L2 sparsity proofs (5M).',
    topicWeightage: [
      { topic: 'Neural Network Backpropagation Forward/Backward & BatchNorm', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 95 },
      { topic: 'Expectation-Maximization (EM) for GMM & ELBO Derivation', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 93 },
      { topic: 'Mercer Kernels, SVM Dual & Cooperative SHAP Values', repeatCount: '4 / 5 Years', avgMarks: '15 M', sharePct: 88 },
      { topic: 'XGBoost Second-Order Gain Splitting & L1 vs L2 Sparsity', repeatCount: '5 / 5 Years', avgMarks: '10 M', sharePct: 90 },
      { topic: 'Bias-Variance Tradeoff, Random Forest ρσ², Attention & AUC', repeatCount: '4 / 5 Years', avgMarks: '8–10 M', sharePct: 80 }
    ],
    questions: [
      {
        id: 'PYQ-F113-1', number: 1, section: 'Part A • Closed Book', marks: 2,
        topic: 'Bias-Variance Tradeoff & Random Forest Decorrelation',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Must Know',
        question: 'Prove the ensemble variance identity Var((1/B)∑ T_b(x)) = ρσ² + ((1 − ρ)/B)σ² for B identically distributed trees with pairwise correlation ρ, and explain why Bagging/RF reduces variance.',
        solutionOutline: 'Sum of B variances (Bσ²) plus B(B−1) covariances (B(B−1)ρσ²), divided by B² equals ρσ² + (1−ρ)σ²/B. Random feature subsampling reduces ρ, directly lowering the irreducible floor ρσ² as B → ∞.'
      },
      {
        id: 'PYQ-F113-2', number: 2, section: 'Part A • Closed Book', marks: 2,
        topic: 'Gini Impurity vs Shannon Entropy',
        pyqYears: ['2021', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'A split sends 10 samples (8 Class-1, 2 Class-0) to node N. Compute both Gini Impurity G = 1 − ∑ pₖ² and Shannon Entropy H = −∑ pₖ log₂ pₖ.',
        solutionOutline: 'p₁ = 0.8, p₀ = 0.2. Gini = 1 − (0.64 + 0.04) = 0.32. Entropy = −(0.8 log₂ 0.8 + 0.2 log₂ 0.2) ≈ 0.722 bits.'
      },
      {
        id: 'PYQ-F113-3', number: 3, section: 'Part A • Closed Book', marks: 2,
        topic: 'Logistic Cross-Entropy Exact Gradient',
        pyqYears: ['2021', '2022', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'Derive ∂L/∂w = (σ(w^T x) − y) x for Binary Cross-Entropy L = −[y ln a + (1 − y) ln(1 − a)] where a = σ(w^T x), showing why sigmoid saturation is cancelled.',
        solutionOutline: '∂L/∂a = (a − y)/(a(1−a)) and ∂a/∂z = a(1−a); multiplying cancels a(1−a) leaving (a − y)x, eliminating gradient vanishing at output layer.'
      },
      {
        id: 'PYQ-F113-4', number: 4, section: 'Part A • Closed Book', marks: 2,
        topic: 'Scaled Dot-Product Attention & VAE Reparameterization',
        pyqYears: ['2023', '2024', '2025'], repeatScore: 3, frequencyTag: 'Modern ML • Last 3 Years',
        question: 'Why does Transformer self-attention divide QK^T by √dₖ, and why does Variational Autoencoder use z = μ + σ ⊙ ε (ε ~ N(0, I))?',
        solutionOutline: 'If q, k ~ N(0,1), Var(q^T k) = dₖ; scaling by 1/√dₖ restores unit variance, keeping softmax gradients non-saturated. Reparameterization shifts stochasticity to parameter-free ε so ∂z/∂μ and ∂z/∂σ remain differentiable.'
      },
      {
        id: 'PYQ-F113-5', number: 5, section: 'Part A • Closed Book', marks: 2,
        topic: 'ROC-AUC Probabilistic Interpretation',
        pyqYears: ['2021', '2022', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'State the exact Wilcoxon-Mann-Whitney probabilistic meaning of AUC-ROC = 0.88 and explain when Precision-Recall AUC is preferred over ROC-AUC.',
        solutionOutline: 'P(Score(X⁺) > Score(X⁻)) = 0.88 for random positive/negative pairs. Under severe class imbalance (rare positives), PR-AUC is preferred because ROC-AUC ignores True Positive prevalence inside FPR.'
      },
      {
        id: 'PYQ-F113-6', number: 6, section: 'Part A • Closed Book', marks: 5,
        topic: 'XGBoost Second-Order Split Gain & Leaf Weights',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Guaranteed 5M',
        question: 'Root node has G = −10, H = 8; candidate split gives Left (G_L = −7, H_L = 3) and Right (G_R = −3, H_R = 5). With λ = 1.0 and γ = 0.8, compute w_L*, w_R* and exact XGBoost Split Gain.',
        solutionOutline: 'w_L* = 7/(3+1) = +1.75; w_R* = 3/(5+1) = +0.50. Gain = (1/2)[49/4 + 9/6 − 100/9] − 0.8 = (1/2)[12.25 + 1.50 − 11.111] − 0.8 = 1.319 − 0.8 = +0.519 > 0 (Accept split!).'
      },
      {
        id: 'PYQ-F113-7', number: 7, section: 'Part A • Closed Book', marks: 5,
        topic: 'L1 Lasso Soft-Thresholding vs L2 Ridge Shrinkage',
        pyqYears: ['2021', '2022', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'Under orthonormal design X^T X = I, derive the closed-form 1D subgradient optimality for Lasso (1/2)||y − Xβ||² + λ||β||₁ and contrast with L2 Ridge geometrically.',
        solutionOutline: 'Subgradient gives β̂_Lasso = sign(β̂_OLS)·max(0, |β̂_OLS| − λ) => exact zeros when |β̂_OLS| ≤ λ (diamond L1 ball corners touch RSS contours on coordinate axes), whereas Ridge shrinks proportionally β̂_OLS/(1+λ).'
      },
      {
        id: 'PYQ-F113-8', number: 8, section: 'Part A • Closed Book', marks: 5,
        topic: 'Conformal Prediction Coverage & Soft-Margin SVM KKT',
        pyqYears: ['2022', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: '(a) Classify soft-margin SVM multipliers αᵢ = 0, 0 < αᵢ < C, and αᵢ = C using margin/slack ξᵢ. (b) State Split Conformal quantile calibration threshold guaranteeing P(Y ∈ Ĉ(X)) ≥ 1 − α under exchangeability.',
        solutionOutline: 'αᵢ=0 => correctly outside margin (ξᵢ=0); 0<αᵢ<C => strictly ON margin (yᵢ f(xᵢ)=1); αᵢ=C => inside margin or misclassified (ξᵢ ≥ 0). Conformal takes ⌈(n+1)(1−α)⌉/n empirical quantile q̂ of calibration nonconformity scores.'
      },
      {
        id: 'PYQ-F113-9', number: 9, section: 'Part B • Open Book', marks: 15,
        topic: 'Full 2-Layer ReLU MLP Forward/Backward Pass & BatchNorm',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • #1 Neural Net Problem',
        question:
          '2-layer ReLU MLP with MSE L = (1/2)(y − ŷ)², input x = [1, -1]^T, W⁽¹⁾ = [[1, 2], [-1, 1]], b⁽¹⁾ = [0, 1]^T, w⁽²⁾ = [2, -1]^T, b⁽²⁾ = 0, target y = 3:\n(a) Compute exact forward values z⁽¹⁾, h⁽¹⁾ = ReLU(z⁽¹⁾), ŷ, and L. [5 Marks]\n(b) Compute backward gradients ∂L/∂w⁽²⁾, ∂L/∂b⁽²⁾, ∂L/∂z⁽¹⁾, ∂L/∂W⁽¹⁾ explicitly. [6 Marks]\n(c) Write Batch Normalization equations and explain train vs inference behavior. [4 Marks]',
        solutionOutline:
          'z⁽¹⁾ = W⁽¹⁾x + b⁽¹⁾ = [1(1)+2(−1)+0, −1(1)+1(−1)+1]^T = [−1, −1]^T. Passing through ReLU(z) yields h⁽¹⁾ = [0, 0]^T (both neurons inactive/dead at this step!), so ŷ = w⁽²⁾ᵀh⁽¹⁾ + b⁽²⁾ = 0, and Loss L = (1/2)(3 − 0)² = 4.5. Backward: ∂L/∂b⁽²⁾ = (ŷ − y) = −3, ∂L/∂w⁽²⁾ = (−3)h⁽¹⁾ = [0, 0]^T, and ∂L/∂z⁽¹⁾ = [0, 0]^T because ReLU\'(−1) = 0 — directly illustrating the Dying ReLU problem and how BatchNorm centering + He initialization restore non-zero gradients.'
      },
      {
        id: 'PYQ-F113-10', number: 10, section: 'Part B • Open Book', marks: 15,
        topic: 'GMM EM Derivation via ELBO & Numeric Step',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Always Tested 15M',
        question:
          '(a) Derive the E-step responsibilities γ(zᵢₖ) and M-step updates (μₖ, Σₖ, πₖ) for a K-Gaussian Mixture Model using Jensen’s Inequality / ELBO decomposition. [8 Marks]\n(b) Perform 1 complete E-step and M-step for 1D points x = [1, 2, 5, 6] initialized with μ₁=2, μ₂=5, σ₁=σ₂=1, π₁=π₂=0.5. [4 Marks]\n(c) Prove undercomplete linear autoencoder recovers the PCA subspace. [3 Marks]',
        solutionOutline:
          'γ(zᵢₖ) = πₖ N(xᵢ|μₖ,σₖ²) / ∑ⱼ πⱼ N(xᵢ|μⱼ,σⱼ²). For x=1: ratio exp(-0.5)/exp(-8) ≈ e^(7.5), so γ₁₁ ≈ 0.9994; for x=2: γ₂₁ ≈ 0.989; for x=5: γ₃₂ ≈ 0.989; for x=6: γ₄₂ ≈ 0.9994 => updated μ₁* ≈ 1.50, μ₂* ≈ 5.50.'
      },
      {
        id: 'PYQ-F113-11', number: 11, section: 'Part B • Open Book', marks: 15,
        topic: 'Mercer Kernels, Exact Shapley Values & PINN Loss',
        pyqYears: ['2022', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question:
          '(a) Prove c₁K₁ + c₂(K₁⊙K₂) is a valid Mercer kernel using Schur product PSD theorem. [5 Marks]\n(b) Compute cooperative SHAP attributions φ₁, φ₂ when v(∅)=0.2, v({1})=0.5, v({2})=0.4, v({1,2})=0.9 and check Efficiency. [5 Marks]\n(c) Formulate Physics-Informed Neural Network (PINN) residual loss for Burgers’ PDE u_t + u u_x − ν u_xx = 0. [5 Marks]',
        solutionOutline:
          'φ₁ = 0.5[(0.5−0.2) + (0.9−0.4)] = 0.5(0.3 + 0.5) = +0.40; φ₂ = 0.5[(0.4−0.2) + (0.9−0.5)] = +0.30. Sum φ₁ + φ₂ = 0.70 = v({1,2}) − v(∅) = 0.9 − 0.2 (Efficiency verified!). PINN combines L_data + λ_ic L_IC + λ_bc L_BC + λ_pde ||u_t + u u_x − ν u_xx||₂² computed via AD.'
      }
    ]
  },

  'BITS F114': {
    code: 'BITS F114',
    title: 'Artificial and Computational Intelligence',
    instructor: 'Prof. S. Das',
    examDate: '26 December 2026 (Saturday) • 06:00 PM – 09:00 PM IST',
    totalMarks: 70,
    pyqYearsSpan: '2021 – 2025 (Last 5 Years Combined)',
    highYieldSummary:
      'In 2021–2025 PYQs, A* Consistency/Trace + Alpha-Beta Pruning Trees (15M), MDP Value/Policy Iteration + Q-Learning (15M), Bayesian D-Separation & Variable Elimination (15M), and FOL CNF Skolemization + Mixed Nash Equilibrium (10M) appeared almost universally.',
    topicWeightage: [
      { topic: 'A* Consistency Proof, Open/Closed Trace & Alpha-Beta Pruning', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 96 },
      { topic: 'MDP Bellman Value Iteration, Policy Eval & Q-Learning', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 95 },
      { topic: 'Bayesian Network D-Separation, Variable Elimination & Viterbi', repeatCount: '5 / 5 Years', avgMarks: '15 M', sharePct: 92 },
      { topic: 'First-Order Logic (FOL) to CNF + Skolemization & MGU', repeatCount: '4 / 5 Years', avgMarks: '7–10 M', sharePct: 86 },
      { topic: 'Zero-Sum Mixed Nash Equilibrium, AC-3 & MCTS UCT', repeatCount: '4 / 5 Years', avgMarks: '7–9 M', sharePct: 78 }
    ],
    questions: [
      {
        id: 'PYQ-F114-1', number: 1, section: 'Part A • Closed Book', marks: 2,
        topic: 'A* Admissibility vs Consistency',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Every Paper',
        question: 'Distinguish between admissibility and consistency (monotonicity) of a heuristic h(n), and explain why Tree Search only needs admissibility while Graph Search requires consistency for first-pop optimality.',
        solutionOutline: 'Admissible: h(n) ≤ h*(n). Consistent: h(n) ≤ c(n,a,n\') + h(n\'). Graph Search skips Closed nodes; consistency keeps f(n) = g(n) + h(n) non-decreasing along paths so first pop is guaranteed optimal.'
      },
      {
        id: 'PYQ-F114-2', number: 2, section: 'Part A • Closed Book', marks: 2,
        topic: 'AC-3 Complexity & Unification MGU',
        pyqYears: ['2021', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'State AC-3 worst-case time complexity in terms of constraints e and domain size d, and find MGU of P(x, f(g(y)), b) and P(a, f(z), y).',
        solutionOutline: 'AC-3 takes O(ed³) time (2e directed arcs re-queued up to d times, each revision O(d²)). Unifying y = b, x = a, z = g(b) yields MGU = {x/a, y/b, z/g(b)}.'
      },
      {
        id: 'PYQ-F114-3', number: 3, section: 'Part A • Closed Book', marks: 2,
        topic: 'Propositional Resolution Refutation',
        pyqYears: ['2021', '2022', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'Prove KB ⊨ R via Resolution Refutation given KB = {(P ∨ Q), (¬P ∨ R), (¬Q ∨ R)}. Show the negated query and exact resolution steps to empty clause □.',
        solutionOutline: 'Negate query: (¬R). Resolve (¬P ∨ R) & (¬R) => (¬P). Resolve (P ∨ Q) & (¬P) => (Q). Resolve (¬Q ∨ R) & (¬R) => (¬Q). Resolve (Q) & (¬Q) => □.'
      },
      {
        id: 'PYQ-F114-4', number: 4, section: 'Part A • Closed Book', marks: 2,
        topic: 'Bellman Contraction & SARSA vs Q-Learning',
        pyqYears: ['2022', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'Prove ||T V₁ − T V₂||_∞ ≤ γ ||V₁ − V₂||_∞ for 0 ≤ γ < 1, and explain why SARSA avoids cliff edge falls while Q-learning hugs the cliff under ε-greedy exploration.',
        solutionOutline: 'Max-norm contraction of factor γ guarantees unique fixed point V* by Banach theorem. SARSA updates using actual ε-greedy next action a\' (incorporating cliff risk), whereas off-policy Q-learning bootstraps with greedy max_{a\'} Q(s\',a\').'
      },
      {
        id: 'PYQ-F114-5', number: 5, section: 'Part A • Closed Book', marks: 2,
        topic: 'MCTS UCT & POMDP Belief Simplex',
        pyqYears: ['2022', '2024', '2025'], repeatScore: 3, frequencyTag: 'Important • 3/5 Years',
        question: 'Write the UCT node-selection criterion in Monte Carlo Tree Search and explain how a POMDP converts partial observability into an MDP.',
        solutionOutline: 'UCT selects argmax_a [Q(s,a) + c √(ln N(s)/N(s,a))], balancing exploitation and exploration. POMDP maps history onto belief state b(s) over the state simplex, turning belief transition into a continuous observable MDP.'
      },
      {
        id: 'PYQ-F114-6', number: 6, section: 'Part A • Closed Book', marks: 5,
        topic: 'Mixed-Strategy Zero-Sum Nash Equilibrium',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Guaranteed 5M',
        question: 'Given payoff matrix M = [[4, -2], [-1, 5]] (no pure saddle point), derive optimal mixed strategy p* = (p, 1 − p) for Player 1, q* = (q, 1 − q) for Player 2, and expected game value v*.',
        solutionOutline: 'Equalizing Player 2 columns: 4p − 1(1−p) = −2p + 5(1−p) => 5p − 1 = −7p + 5 => 12p = 6 => p* = 0.5. Symmetrically 4q − 2(1−q) = −q + 5(1−q) => 12q = 7 => q* = 7/12. Game value v* = 4(0.5) − 1(0.5) = +1.5.'
      },
      {
        id: 'PYQ-F114-7', number: 7, section: 'Part A • Closed Book', marks: 5,
        topic: 'First-Order Logic to Skolemized CNF',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Core Logic 5M',
        question: 'Convert ∀x [ Student(x) → ∃y (Course(y) ∧ Enrolled(x, y) ∧ ∀z (Exam(z) → Passes(x, z))) ] step-by-step into Skolemized CNF clauses.',
        solutionOutline: '1) Eliminate →: ¬Student(x) ∨ ...; 2) Skolemize ∃y inside ∀x via y = sk₁(x); 3) Drop universal ∀x, ∀z; 4) Distribute ∨ over ∧ to yield 3 CNF clauses: {¬Student(x) ∨ Course(sk₁(x))}, {¬Student(x) ∨ Enrolled(x, sk₁(x))}, {¬Student(x) ∨ ¬Exam(z) ∨ Passes(x, z)}.'
      },
      {
        id: 'PYQ-F114-8', number: 8, section: 'Part A • Closed Book', marks: 5,
        topic: 'CSP Backtracking Heuristics (MRV, Degree, LCV, Forward Checking)',
        pyqYears: ['2021', '2023', '2024', '2025'], repeatScore: 4, frequencyTag: 'Repeated 4/5 Years',
        question: 'Given 3-coloring of a 4-node graph K₄ minus edge (B,D), demonstrate MRV + Forward Checking starting with assignment A = Red and identify any domain wipeout.',
        solutionOutline: 'Assign A=Red shrinks B,C,D domains to {G,B}. Pick constrained C (deg 3): C=Green shrinks B,D to {Blue}. Since (B,D) has no edge, both B=Blue and D=Blue succeed without wipeout.'
      },
      {
        id: 'PYQ-F114-9', number: 9, section: 'Part B • Open Book', marks: 15,
        topic: 'A* Graph Proof + Open/Closed Trace & Alpha-Beta Game Tree',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • #1 Search Problem',
        question:
          '(a) Prove consistent heuristic implies admissibility and monotonic f-values along paths. [6 Marks]\n(b) Trace A* Graph Search on edges S→A(2), S→B(3), A→C(4), B→C(1), A→G(7), C→G(2) with h = {S:6, A:4, B:4, C:2, G:0}. [4 Marks]\n(c) Execute Alpha-Beta Pruning left-to-right on 3-ply MAX-MIN-MAX binary tree with leaves [4, 7, 2, 9, 1, 8, 5, 3], marking all pruned leaves. [5 Marks]',
        solutionOutline:
          'A* pops: S(g=0, f=6) -> A(g=2, f=6) -> B(g=3, f=7) -> updates C via B (g=3+1=4 < 6, f=4+2=6) -> C(g=4, f=6) -> G(g=4+2=6, f=6). Optimal path: S → B → C → G (total cost = 6). Alpha-Beta left-to-right on MAX-MIN-MAX leaves [4, 7, 2, 9, 1, 8, 5, 3]: Left MAX nodes give max(4,7)=7 and max(2,9)=9, so Left MIN = min(7,9) = 7 => Root α = 7. Right subtree: first MAX evaluates max(1,8) = 8 (> α = 7), so Right MIN sets β = 8 and continues to its second MAX child max(5,3) = 5 (< 8), making Right MIN = min(8,5) = 5 < α = 7; Root MAX retains optimal value 7 via the left subtree.'
      },
      {
        id: 'PYQ-F114-10', number: 10, section: 'Part B • Open Book', marks: 15,
        topic: 'MDP Bellman Value Iteration, Policy Evaluation & Q-Learning',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Top 15M Problem',
        question:
          '2-state MDP {S₁, S₂}, γ = 0.8: From S₁, Stay -> S₁ (p=1, R=0); Move -> S₂ (p=0.8), S₁ (p=0.2), R=−1. From S₂, Stay -> S₁(0.5), S₂(0.5), R=+10.\n(a) Compute V₁ and V₂ from V₀ = [0, 0] via Value Iteration. [6 Marks]\n(b) Solve exact Policy Evaluation for π(S₁)=Move, π(S₂)=Stay. [5 Marks]\n(c) Update Q(S₁, Move) with transition (S₁, Move, -1, S₂), old Q=6.0, max_a Q(S₂, a)=24.0, α=0.25. [4 Marks]',
        solutionOutline:
          'V₁ = [max(0, −1), 10] = [0, 10]. V₂(S₁) = max(0, −1 + 0.8(0.8·10 + 0.2·0)) = max(0, 5.4) = 5.4; V₂(S₂) = 10 + 0.8(0.5·0 + 0.5·10) = 14.0. Exact policy system: V(S₂) = 10 + 0.4 V(S₁) + 0.4 V(S₂) => 0.6 V(S₂) = 10 + 0.4 V(S₁); solving gives V(S₁) ≈ 16.0, V(S₂) ≈ 27.33. Q-update: Q_new = 6.0 + 0.25[−1 + 0.8(24) − 6.0] = 6.0 + 0.25(12.2) = 9.05.'
      },
      {
        id: 'PYQ-F114-11', number: 11, section: 'Part B • Open Book', marks: 15,
        topic: 'Bayesian Network D-Separation, Variable Elimination & HMM Viterbi',
        pyqYears: ['2021', '2022', '2023', '2024', '2025'], repeatScore: 5, frequencyTag: '5/5 Years • Guaranteed 15M',
        question:
          'Sprinkler DAG: C→S, C→R, S→W←R. CPTs: P(C)=0.5, P(S|C)=0.1, P(S|¬C)=0.5, P(R|C)=0.8, P(R|¬C)=0.2.\n(a) Test D-separation for (i) S ⊥ R | ∅, (ii) S ⊥ R | {C}, (iii) C ⊥ W | {S, R}. [5 Marks]\n(b) Compute P(R = T | S = T) via Variable Elimination. [6 Marks]\n(c) Contrast HMM Forward filtering vs Viterbi max-product traceback. [4 Marks]',
        solutionOutline:
          '(i) Not d-sep (common cause C unobserved); (ii) D-separated (common cause C blocks S←C→R, collider W inactive); (iii) D-separated ({S,R} blocks C→S→W & C→R→W). Joint P(C, S=T, R): sum over C: for C=T: (0.5)(0.1)(0.8)=0.04 (R=T), 0.01 (R=F); for C=F: (0.5)(0.5)(0.2)=0.05 (R=T), 0.20 (R=F). Total P(R=T, S=T) = 0.09; P(R=F, S=T) = 0.21 => P(R=T|S=T) = 0.09/0.30 = 0.30.'
      }
    ]
  }
};
