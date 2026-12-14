/**
 * BITS Pilani — Comprehensive Final Examination Question Papers (70 Marks Each)
 * Strictly Time-Gated to Exact Exam Date & Time Window (06:00 PM – 09:00 PM IST)
 * Part A (Closed Book: 25 Marks) + Part B (Open Book: 45 Marks) = 70 Marks Total
 */

export const finalExamPapers = {
  'BITS F112': {
    code: 'BITS F112',
    title: 'Mathematical Foundations for Machine Learning',
    instructor: 'Dr. A. Sen',
    examDateDisplay: '16 December 2026 (Wednesday)',
    timeDisplay: '06:00 PM – 09:00 PM IST',
    startIso: '2026-12-16T18:00:00+05:30',
    endIso: '2026-12-16T21:00:00+05:30',
    hall: 'HYD-LTC-101 • Desk #42 (Proctored Mode)',
    totalMarks: 70,
    durationMinutes: 180,
    instructions: [
      'Total Maximum Marks: 70 (Part A: Closed Book 25 Marks | Part B: Open Book 45 Marks).',
      'Live Camera, Microphone, and Fullscreen Tab-Lock Proctoring remain continuously active.',
      'Exiting Fullscreen or switching browser tabs logs an automated proctoring violation.',
      'Your responses are auto-saved locally every change and finalized upon clicking Submit Examination.'
    ],
    questions: [
      // PART A: 10 MCQs x 1.5 = 15 Marks
      {
        id: 'F112-Q1',
        number: 1,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Rank-Nullity & Fundamental Subspaces',
        text: 'Let A be a 5 × 8 matrix whose row space has dimension 3. What is the dimension of the nullspace of A (Null(A)) and the dimension of the left nullspace (Null(A^T)) respectively?',
        options: [
          'dim Null(A) = 5, dim Null(A^T) = 2',
          'dim Null(A) = 2, dim Null(A^T) = 5',
          'dim Null(A) = 3, dim Null(A^T) = 3',
          'dim Null(A) = 5, dim Null(A^T) = 5'
        ]
      },
      {
        id: 'F112-Q2',
        number: 2,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Matrix Definiteness & Sylvester Criterion',
        text: 'A real symmetric 3 × 3 matrix A has leading principal minors Δ₁ = 4, Δ₂ = 7, and det(A) = 0. Which classification is guaranteed for the quadratic form x^T A x?',
        options: [
          'Strictly Positive Definite',
          'Positive Semidefinite (with at least one zero eigenvalue)',
          'Indefinite',
          'Negative Semidefinite'
        ]
      },
      {
        id: 'F112-Q3',
        number: 3,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Singular Value Decomposition',
        text: 'If a matrix M ∈ ℝ^(4×3) has non-zero singular values σ₁ = 6 and σ₂ = 2, what is the exact spectral norm ||M||₂ and squared Frobenius norm ||M||_F²?',
        options: [
          '||M||₂ = 6, ||M||_F² = 40',
          '||M||₂ = 8, ||M||_F² = 36',
          '||M||₂ = 6, ||M||_F² = 36',
          '||M||₂ = √40, ||M||_F² = 40'
        ]
      },
      {
        id: 'F112-Q4',
        number: 4,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Projection Matrices',
        text: 'Let P = A(A^T A)⁻¹A^T be an orthogonal projection matrix onto a 4-dimensional subspace of ℝ^9. What is the Trace of (I₉ − P)?',
        options: ['4', '5', '9', '0']
      },
      {
        id: 'F112-Q5',
        number: 5,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Eigenvalues & Matrix Polynomials',
        text: 'A 3 × 3 matrix has eigenvalues {1, -2, 3}. What is the determinant of B = A² + I₃?',
        options: ['2 × 5 × 10 = 100', '1 × 4 × 9 = 36', '2 × (-3) × 10 = -60', '0']
      },
      {
        id: 'F112-Q6',
        number: 6,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Vector Calculus & Jacobians',
        text: 'For a symmetric positive definite matrix Q, what is the gradient ∇ₓ (x^T Q x − b^T x) with respect to vector x?',
        options: [
          '2Qx − b',
          'Qx − b',
          '(Q − Q^T)x − b',
          '2x^T Q − b^T'
        ]
      },
      {
        id: 'F112-Q7',
        number: 7,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Convexity & Optimization',
        text: 'For gradient descent on an L-smooth convex function (||∇f(x) − ∇f(y)|| ≤ L||x − y||), what is the largest constant step size η that guarantees monotonic objective decrease?',
        options: [
          'η ≤ 1 / L (and stable up to 2 / L)',
          'η ≥ 2L',
          'η = L²',
          'η > 1 / L'
        ]
      },
      {
        id: 'F112-Q8',
        number: 8,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Condition Number',
        text: 'If a non-singular square matrix A has condition number κ₂(A) = 10⁵, adding Ridge damping λI (λ > 0) to (A^T A) shifts the singular values σᵢ to:',
        options: [
          '√(σᵢ² + λ), reducing the condition number bound',
          'σᵢ − λ, increasing numerical instability',
          'σᵢ / λ, keeping rank unchanged only for invertible A',
          'λ · σᵢ, leaving κ₂ invariant'
        ]
      },
      {
        id: 'F112-Q9',
        number: 9,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'KKT Complementary Slackness',
        text: 'In constrained minimization min f(x) s.t. g(x) ≤ 0, if the optimal dual variable satisfies λ* > 0, KKT complementary slackness λ* g(x*) = 0 implies:',
        options: [
          'g(x*) = 0 (the inequality constraint is strictly active)',
          'g(x*) < 0 (the solution lies strictly in the interior)',
          '∇f(x*) = 0 unconditionally',
          'The problem lacks strong duality'
        ]
      },
      {
        id: 'F112-Q10',
        number: 10,
        part: 'Part A • Closed Book',
        type: 'mcq',
        marks: 1.5,
        topic: 'Jordan Canonical Form',
        text: 'An eigenvalue λ = 3 of a 4 × 4 matrix B has algebraic multiplicity 4 and geometric multiplicity 2. Which of the following CANNOT be the Jordan block structure of B?',
        options: [
          'Four 1 × 1 Jordan blocks (diagonal matrix)',
          'Two 2 × 2 Jordan blocks',
          'One 3 × 3 block and one 1 × 1 block',
          'Exactly two Jordan blocks total'
        ]
      },
      // PART A: 2 Short Subjective x 5 = 10 Marks
      {
        id: 'F112-Q11',
        number: 11,
        part: 'Part A • Closed Book',
        type: 'subjective',
        marks: 5,
        topic: 'Gram-Schmidt & Orthogonal Projection',
        text: 'Given linearly independent vectors v₁ = [1, 1, 0]^T and v₂ = [1, 0, 1]^T in ℝ³, apply Gram-Schmidt orthogonalization to construct an orthonormal basis {q₁, q₂} for span(v₁, v₂), and compute the orthogonal projection of b = [3, 1, 2]^T onto this subspace. [3 + 2 = 5 Marks]'
      },
      {
        id: 'F112-Q12',
        number: 12,
        part: 'Part A • Closed Book',
        type: 'subjective',
        marks: 5,
        topic: 'Cayley-Hamilton Matrix Reduction',
        text: 'A 2 × 2 matrix M has Trace(M) = 5 and Det(M) = 6. Using the Cayley-Hamilton Theorem, express M³ − 4M² + 2M + 7I strictly as a linear combination αM + βI without knowing the entries of M. [5 Marks]'
      },
      // PART B: 3 Long Problems x 15 = 45 Marks
      {
        id: 'F112-Q13',
        number: 13,
        part: 'Part B • Open Book',
        type: 'subjective',
        marks: 15,
        topic: 'SVD, Moore-Penrose Pseudoinverse & Eckart-Young Approximation',
        text: 'Consider the rectangular data matrix X = [[3, 2, 2], [2, 3, -2]].\n(a) Compute the full Singular Value Decomposition X = U Σ V^T, showing explicit orthonormal columns of U and V (including the nullspace vector v₃). [7 Marks]\n(b) Derive the Moore-Penrose pseudoinverse X⁺ = V Σ⁺ U^T and use it to obtain the minimum-norm least-squares solution to X w = [5, 3]^T. [5 Marks]\n(c) Compute the optimal rank-1 approximation X₁ and verify its exact Frobenius norm error ||X − X₁||_F via Eckart-Young-Mirsky. [3 Marks]'
      },
      {
        id: 'F112-Q14',
        number: 14,
        part: 'Part B • Open Book',
        type: 'subjective',
        marks: 15,
        topic: 'Quadratic Forms, Rayleigh Quotient & Jordan Chain Dynamics',
        text: '(a) Reduce the coupled quadratic form Q(x) = 3x₁² + 2x₂² + 3x₃² + 2x₁x₃ to canonical sum-of-squares via an orthogonal matrix Q ∈ O(3), determine its min/max Rayleigh Quotient bounds on the unit sphere ||x||₂ = 1, and classify definiteness using Sylvester minors. [8 Marks]\n(b) For the defective matrix B = [[2, 1, 1], [-1, 4, 1], [0, 0, 3]], construct a generalized eigenvector chain and compute e^(Bt) in closed form. [7 Marks]'
      },
      {
        id: 'F112-Q15',
        number: 15,
        part: 'Part B • Open Book',
        type: 'subjective',
        marks: 15,
        topic: 'Convex Optimization, Lagrange Duality & KKT Conditions',
        text: 'Consider the regularized soft-margin quadratic optimization problem:\n  minimize_{w ∈ ℝ², b}  (1/2)||w||₂² + C (ξ₁ + ξ₂)\n  subject to  yᵢ(w^T xᵢ + b) ≥ 1 − ξᵢ,  ξᵢ ≥ 0  for i = 1, 2.\nGiven two points x₁ = [2, 0]^T (y₁ = +1) and x₂ = [0, 2]^T (y₂ = -1) with C = 1.0:\n(a) Formulate the complete Lagrangian L(w, b, ξ, α, μ) and derive the stationarity KKT gradients. [5 Marks]\n(b) Derive the Wolfe Lagrange Dual problem over multipliers α₁, α₂ and justify strong duality via Slater’s Constraint Qualification. [5 Marks]\n(c) Solve analytically for optimal α*, weight vector w*, bias b*, and verify complementary slackness. [5 Marks]'
      }
    ]
  },

  'BITS F111': {
    code: 'BITS F111',
    title: 'Introduction to Statistical Methods',
    instructor: 'Prof. R. Sharma',
    examDateDisplay: '19 December 2026 (Saturday)',
    timeDisplay: '06:00 PM – 09:00 PM IST',
    startIso: '2026-12-19T18:00:00+05:30',
    endIso: '2026-12-19T21:00:00+05:30',
    hall: 'HYD-LTC-102 • Desk #42 (Proctored Mode)',
    totalMarks: 70,
    durationMinutes: 180,
    instructions: [
      'Total Maximum Marks: 70 (Part A: Closed Book 25 Marks | Part B: Open Book 45 Marks).',
      'Live Camera, Microphone, and Fullscreen Tab-Lock Proctoring remain continuously active.',
      'Standard normal Z, Student-t, Chi-square, and F critical quantiles may be referenced in Part B.',
      'Answers auto-save continuously; submit before 09:00 PM IST.'
    ],
    questions: [
      {
        id: 'F111-Q1', number: 1, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Bayes Theorem & Likelihood Ratio',
        text: 'A defect detector has sensitivity 95% and false-positive rate 4%. If true defect prevalence is 2%, what is the posterior probability P(Defect | Positive)?',
        options: ['~32.6%', '~52.4%', '~95.0%', '~18.1%']
      },
      {
        id: 'F111-Q2', number: 2, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Poisson & Exponential Link',
        text: 'Server requests follow a Poisson process at rate λ = 6 requests/minute. What is the probability that the time between two consecutive arrivals exceeds 20 seconds?',
        options: ['e⁻²', '1 − e⁻²', '2e⁻²', 'e⁻⁶']
      },
      {
        id: 'F111-Q3', number: 3, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Sampling Distributions',
        text: 'If Z₁, Z₂, ..., Zₖ are i.i.d. N(0, 1) random variables, what distribution does Y = Z₁² / [(Z₂² + Z₃² + Z₄²)/3] follow?',
        options: ['F(1, 3) distribution', 'Chi-square(4) distribution', 'Student-t(3) distribution', 'F(3, 1) distribution']
      },
      {
        id: 'F111-Q4', number: 4, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Gauss-Markov Theorem',
        text: 'Under classical OLS assumptions (linearity, exogeneity, homoscedasticity, no autocorrelation), Gauss-Markov guarantees β̂_OLS is:',
        options: [
          'Best Linear Unbiased Estimator (BLUE)',
          'Minimum MSE among all biased estimators',
          'Always normally distributed regardless of error shape for n=5',
          'Invariant to collinearity without variance inflation'
        ]
      },
      {
        id: 'F111-Q5', number: 5, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Type I/II Error & Power',
        text: 'Decreasing significance level α from 0.05 to 0.01 while holding sample size n and effect size fixed results in:',
        options: [
          'Increased Type II error β and decreased statistical power (1 − β)',
          'Decreased Type II error β and increased power',
          'Zero change in confidence interval width',
          'Reduced critical z-threshold'
        ]
      },
      {
        id: 'F111-Q6', number: 6, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Conjugate Bayesian Updating',
        text: 'A Binomial success parameter θ has conjugate prior Beta(α=3, β=5). After observing 7 successes in 10 trials, the posterior mean E[θ | Data] equals:',
        options: ['10 / 18 = 0.556', '7 / 10 = 0.700', '9 / 16 = 0.563', '3 / 8 = 0.375']
      },
      {
        id: 'F111-Q7', number: 7, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Multicollinearity VIF',
        text: 'If regressing predictor X₃ against all other covariates yields R₃² = 0.90, what is its Variance Inflation Factor (VIF₃)?',
        options: ['10.0', '1.11', '9.0', '100.0']
      },
      {
        id: 'F111-Q8', number: 8, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Multiple Testing Control',
        text: 'When running m = 40 simultaneous hypothesis tests, Benjamini-Hochberg controls:',
        options: [
          'Expected False Discovery Rate (FDR = E[V / max(R,1)])',
          'Strictly Family-Wise Error Rate only at α/m',
          'Durbin-Watson autocorrelation lag 1',
          'Variance Inflation Factor across predictors'
        ]
      },
      {
        id: 'F111-Q9', number: 9, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'GLM Exponential Family',
        text: 'For the canonical Poisson GLM log-link η = log(μ), the cumulant variance function Var(Y) = b\'\'(θ) equals:',
        options: ['μ (= e^θ)', 'μ(1 − μ)', 'Constant σ²', 'μ²']
      },
      {
        id: 'F111-Q10', number: 10, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Hat Matrix Leverage',
        text: 'In multiple OLS with p = 6 parameters (including intercept) and n = 60 observations, what is the exact trace of the Hat matrix H = X(X^T X)⁻¹X^T?',
        options: ['6', '54', '60', '0.10']
      },
      {
        id: 'F111-Q11', number: 11, part: 'Part A • Closed Book', type: 'subjective', marks: 5,
        topic: 'Cramér-Rao Lower Bound & MLE',
        text: 'Let X₁, ..., Xₙ be i.i.d. Exponential(rate = θ) random variables with PDF f(x; θ) = θ e^(−θx) for x > 0. Derive the Maximum Likelihood Estimator θ̂_MLE and compute the exact Cramér-Rao Lower Bound (CRLB) for unbiased estimation of θ. [2.5 + 2.5 = 5 Marks]'
      },
      {
        id: 'F111-Q12', number: 12, part: 'Part A • Closed Book', type: 'subjective', marks: 5,
        topic: 'Wilks Likelihood Ratio Test',
        text: 'A full logistic regression model with p = 7 covariates yields log-likelihood ℓ_full = −142.30. Dropping 3 interaction covariates yields ℓ_reduced = −148.80. Compute the Wilks Likelihood Ratio Test statistic (−2 ln Λ), state its asymptotic null distribution, and test significance at α = 0.05 (χ²₃,₀.₀₅ = 7.815). [5 Marks]'
      },
      {
        id: 'F111-Q13', number: 13, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Two-Way ANOVA with Interaction & Post-Hoc Tukey HSD',
        text: 'An ML hyperparameter study tests 2 Optimizers (A: AdamW, B: SGD-M) across 3 Learning Rates (L1, L2, L3) with r = 4 independent runs per cell (N = 24 total runs). Given SS_Total = 312.0, SS_Optimizer = 84.0, SS_LR = 110.0, and SS_Interaction = 46.0:\n(a) Construct the complete Two-Way ANOVA table (Sources, SS, df, MS, F-ratios). [7 Marks]\n(b) Test significance of interaction and main effects at α = 0.05 (F_crit(1,18)=4.41, F_crit(2,18)=3.55). [4 Marks]\n(c) Explain why Tukey HSD post-hoc comparison uses q_α · √(MS_E / n_cell) and check whether main-effect margins are trustworthy when interaction is significant. [4 Marks]'
      },
      {
        id: 'F111-Q14', number: 14, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Multiple Regression Matrix Inference & Diagnostics',
        text: 'For dataset X ∈ ℝ^(50×4) (including intercept) with (X^T X)⁻¹ diagonal entries [0.04, 0.12, 0.25, 0.08], OLS coefficients β̂ = [12.0, 2.4, -1.8, 0.9]^T, and RSS = 184.0:\n(a) Compute unbiased error variance σ̂², standard errors SE(β̂ⱼ), and 95% t-statistics for each coefficient (t₀.₀₂₅,₄₆ ≈ 2.013). [6 Marks]\n(b) For observation i with residual eᵢ = 4.0 and leverage hᵢᵢ = 0.20, compute its Cook’s Distance Dᵢ and check against the 4/n threshold. [5 Marks]\n(c) If Durbin-Watson d = 0.72 is observed on residual series, diagnose the violation and explain Newey-West HAC vs GLS remedies. [4 Marks]'
      },
      {
        id: 'F111-Q15', number: 15, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Central Limit Theorem, Power Calculation & Bootstrap CIs',
        text: '(a) A batch inference server averages n = 64 latency observations known to have population σ = 16 ms. Compute the minimum sample size needed to reduce a 95% confidence interval half-width from its current value down to ±2.0 ms, and derive the statistical power to detect a true shift from μ₀ = 50 ms to μ₁ = 54 ms at α = 0.05 (two-sided). [8 Marks]\n(b) Given 6 small non-normal latency values [12, 15, 14, 18, 92, 16], explain why parametric Student-t fails and write the exact steps to compute Mann-Whitney U and a 10,000-replicate BCa Bootstrap confidence interval for the median. [7 Marks]'
      }
    ]
  },

  'BITS F113': {
    code: 'BITS F113',
    title: 'Machine Learning',
    instructor: 'Dr. K. Patel',
    examDateDisplay: '22 December 2026 (Tuesday)',
    timeDisplay: '06:00 PM – 09:00 PM IST',
    startIso: '2026-12-22T18:00:00+05:30',
    endIso: '2026-12-22T21:00:00+05:30',
    hall: 'HYD-LTC-101 • Desk #42 (Proctored Mode)',
    totalMarks: 70,
    durationMinutes: 180,
    instructions: [
      'Total Maximum Marks: 70 (Part A: Closed Book 25 Marks | Part B: Open Book 45 Marks).',
      'Live Camera, Microphone, and Fullscreen Tab-Lock Proctoring remain continuously active.',
      'Clearly write mathematical derivations, loss functions, and algorithmic complexities.',
      'Responses auto-save continuously; finalize submission before 09:00 PM IST.'
    ],
    questions: [
      {
        id: 'F113-Q1', number: 1, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Bias-Variance Tradeoff',
        text: 'Increasing the L2 Ridge penalty λ in linear regression from 0 toward ∞ causes:',
        options: [
          'Squared Bias to increase monotonically and Variance to decrease monotonically',
          'Both Bias and Variance to decrease to zero',
          'Exact sparse feature selection with zeroed coefficients (like L1)',
          'Variance to increase monotonically'
        ]
      },
      {
        id: 'F113-Q2', number: 2, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Decision Tree Impurity',
        text: 'A tree node contains 8 Class-1 and 2 Class-0 samples. What is its exact Gini Impurity index G = 1 − ∑ pₖ²?',
        options: ['0.32', '0.50', '0.72', '0.18']
      },
      {
        id: 'F113-Q3', number: 3, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Random Forest Variance',
        text: 'In a Random Forest of B trees each having variance σ² and pairwise correlation ρ, as B → ∞ the ensemble variance approaches:',
        options: ['ρ σ²', 'σ² / B', '0', '(1 − ρ) σ²']
      },
      {
        id: 'F113-Q4', number: 4, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Soft-Margin SVM KKT',
        text: 'In dual Soft-Margin SVM with box constraint 0 ≤ αᵢ ≤ C, a training point strictly violating the margin (0 < ξᵢ) MUST satisfy:',
        options: ['αᵢ = C', 'αᵢ = 0', '0 < αᵢ < C', 'yᵢ(w^T xᵢ + b) > 1']
      },
      {
        id: 'F113-Q5', number: 5, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Cross-Entropy & Logistic Gradient',
        text: 'For logistic activation a = σ(w^T x) and Binary Cross-Entropy loss L = −[y ln a + (1 − y) ln(1 − a)], the gradient ∂L/∂w simplifies to:',
        options: ['(a − y) x', '(y − a) a(1 − a) x', '2(a − y) σ\'(z) x', '−y ln(a) x']
      },
      {
        id: 'F113-Q6', number: 6, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'ROC-AUC Interpretation',
        text: 'An AUC-ROC score of 0.88 on an imbalanced binary test set strictly means:',
        options: [
          'A randomly chosen positive instance ranks above a randomly chosen negative instance with probability 0.88',
          'Classification accuracy at threshold 0.5 equals 88%',
          'Precision and Recall both equal 0.88',
          'False Positive Rate equals 0.12 at every threshold'
        ]
      },
      {
        id: 'F113-Q7', number: 7, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'K-Means Objective',
        text: 'Which statement holds true for Lloyd’s K-Means clustering algorithm?',
        options: [
          'It monotonically decreases within-cluster sum-of-squares inertia and converges to a local optimum in finite steps',
          'It always finds the global optimum independent of centroid initialization',
          'It natively models elliptical clusters with arbitrary full covariance matrices',
          'Adding clusters K always increases inertia'
        ]
      },
      {
        id: 'F113-Q8', number: 8, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Variational Autoencoders',
        text: 'The reparameterization trick z = μ + σ ⊙ ε (ε ~ N(0, I)) in VAEs is mathematically necessary to:',
        options: [
          'Allow gradients to backpropagate through stochastic sampling into encoder weights μ and σ',
          'Eliminate the KL divergence term from ELBO',
          'Force latent codes to be discrete one-hot vectors',
          'Guarantee orthogonality of decoder weights like PCA'
        ]
      },
      {
        id: 'F113-Q9', number: 9, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Transformers Attention Scaling',
        text: 'In Scaled Dot-Product Attention softmax(QK^T / √dₖ) V, dividing by √dₖ prevents:',
        options: [
          'Large dot-product variance pushing softmax into saturated vanishing-gradient regimes',
          'Self-attention from becoming permutation equivariant',
          'Quadratic O(n²) memory complexity',
          'Value matrix V from multiplying attention weights'
        ]
      },
      {
        id: 'F113-Q10', number: 10, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Conformal Prediction',
        text: 'Split Conformal Prediction guarantees finite-sample marginal coverage P(Y_test ∈ Ĉ(X_test)) ≥ 1 − α under only which assumption?',
        options: [
          'Exchangeability of calibration and test samples (no parametric normality needed)',
          'Strict Gaussian residual errors',
          'Convexity of underlying neural network loss',
          'Zero covariance shift even under arbitrary adversarial attack'
        ]
      },
      {
        id: 'F113-Q11', number: 11, part: 'Part A • Closed Book', type: 'subjective', marks: 5,
        topic: 'XGBoost Second-Order Gain Splitting',
        text: 'In XGBoost, a root node has gradient sum G = −10 and Hessian sum H = 8. A candidate split yields Left (G_L = −7, H_L = 3) and Right (G_R = −3, H_R = 5). With L2 leaf penalty λ = 1.0 and complexity cost γ = 0.8, compute the optimal leaf weights w_L*, w_R* and the net Split Gain. State whether the split is accepted. [5 Marks]'
      },
      {
        id: 'F113-Q12', number: 12, part: 'Part A • Closed Book', type: 'subjective', marks: 5,
        topic: 'L1 Lasso vs L2 Ridge Shrinkage',
        text: 'Show geometrically and algebraically (in 1D orthonormal setting where X^T X = I) why L1 Lasso yields exact soft-thresholding sparsity for |β̂_OLS| ≤ λ/2 while L2 Ridge only scales coefficients smoothly by 1/(1 + λ). [5 Marks]'
      },
      {
        id: 'F113-Q13', number: 13, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Backpropagation, BatchNorm & Neural Optimization',
        text: 'Consider a 2-layer MLP with hidden ReLU activation and scalar MSE output loss L = (1/2)(y − ŷ)².\nGiven input x = [1, -1]^T, W⁽¹⁾ = [[1, 2], [-1, 1]], b⁽¹⁾ = [0, 1]^T, output weights w⁽²⁾ = [2, -1]^T, b⁽²⁾ = 0, and target y = 3:\n(a) Execute the complete forward pass computing z⁽¹⁾, h⁽¹⁾ = ReLU(z⁽¹⁾), ŷ, and loss L. [5 Marks]\n(b) Derive and compute all backward gradients ∂L/∂w⁽²⁾, ∂L/∂b⁽²⁾, ∂L/∂z⁽¹⁾, and ∂L/∂W⁽¹⁾ explicitly. [6 Marks]\n(c) Explain how Batch Normalization stabilizes deep training and derive why train vs eval inference behavior differs. [4 Marks]'
      },
      {
        id: 'F113-Q14', number: 14, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Expectation-Maximization (EM) for GMM & PCA Connection',
        text: '(a) Derive the E-step posterior responsibilities γ(zᵢₖ) and M-step parameter updates (μₖ, Σₖ, πₖ) for a K-component Gaussian Mixture Model via Evidence Lower Bound (ELBO) maximization using Jensen’s Inequality. [8 Marks]\n(b) Compute one full E-step and M-step update for a 1D 2-Gaussian mixture with points x = [1, 2, 5, 6] initialized at μ₁ = 2, μ₂ = 5, σ₁ = σ₂ = 1, π₁ = π₂ = 0.5. [4 Marks]\n(c) Explain how linear undercomplete autoencoders span the same subspace as PCA via SVD. [3 Marks]'
      },
      {
        id: 'F113-Q15', number: 15, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Physics-Informed ML, Kernel Validity & SHAP Attribution',
        text: '(a) Let K₁(x, z) and K₂(x, z) be valid Mercer kernels. Prove that K(x, z) = c₁ K₁(x, z) + c₂ K₁(x, z) K₂(x, z) (c₁, c₂ > 0) is also a valid Mercer kernel using Gram matrix positive semidefiniteness. [5 Marks]\n(b) Compute exact cooperative Shapley values φ₁, φ₂ for a 2-feature classifier with coalition values v(∅) = 0.2, v({1}) = 0.5, v({2}) = 0.4, v({1,2}) = 0.9, and verify the Efficiency axiom. [5 Marks]\n(c) Formulate a Physics-Informed Neural Network (PINN) loss enforcing u_t + u u_x − ν u_xx = 0 with Dirichlet boundary conditions and split conformal uncertainty bands. [5 Marks]'
      }
    ]
  },

  'BITS F114': {
    code: 'BITS F114',
    title: 'Artificial and Computational Intelligence',
    instructor: 'Prof. S. Das',
    examDateDisplay: '26 December 2026 (Saturday)',
    timeDisplay: '06:00 PM – 09:00 PM IST',
    startIso: '2026-12-26T18:00:00+05:30',
    endIso: '2026-12-26T21:00:00+05:30',
    hall: 'HYD-LTC-103 • Desk #42 (Proctored Mode)',
    totalMarks: 70,
    durationMinutes: 180,
    instructions: [
      'Total Maximum Marks: 70 (Part A: Closed Book 25 Marks | Part B: Open Book 45 Marks).',
      'Live Camera, Microphone, and Fullscreen Tab-Lock Proctoring remain continuously active.',
      'Show full search trees, alpha-beta prunings, CNF conversions, and Bellman tables clearly.',
      'Submissions lock automatically at 09:00 PM IST.'
    ],
    questions: [
      {
        id: 'F114-Q1', number: 1, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'A* Heuristic Optimality',
        text: 'In Graph Search (with an Explored / Closed set), which heuristic property guarantees A* finds the optimal path on its very first goal expansion without reopening nodes?',
        options: [
          'Consistency (monotonicity): h(n) ≤ c(n, a, n\') + h(n\')',
          'Overestimation bias: h(n) > h*(n)',
          'Depth-first LIFO tie breaking only',
          'Non-negative zero-cost cycles'
        ]
      },
      {
        id: 'F114-Q2', number: 2, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Alpha-Beta Pruning Complexity',
        text: 'Under optimal move ordering in a game tree of branching factor b = 9 and depth d = 6, Alpha-Beta reduces time complexity from O(b^d) down to:',
        options: ['O(b^(d/2)) ≈ O(9³)', 'O(b · d)', 'O(log b · d)', 'O(b^(d−1))']
      },
      {
        id: 'F114-Q3', number: 3, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Constraint Propagation AC-3',
        text: 'What is the worst-case time complexity of the AC-3 Arc Consistency algorithm with e binary constraints and maximum domain size d?',
        options: ['O(e d³)', 'O(d^e)', 'O(e² d)', 'O(e + d)']
      },
      {
        id: 'F114-Q4', number: 4, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'First-Order Unification',
        text: 'What is the Most General Unifier (MGU) of P(x, f(g(y)), b) and P(a, f(z), y)?',
        options: [
          '{x/a, y/b, z/g(b)}',
          'Fails occurs check',
          '{x/a, z/y, y/b}',
          '{x/b, y/a, z/g(a)}'
        ]
      },
      {
        id: 'F114-Q5', number: 5, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Propositional Resolution',
        text: 'Resolution refutation proves KB ⊨ α by showing that:',
        options: [
          'KB ∧ ¬α derives the empty clause □ (unsatisfiability)',
          'KB ∨ α is a tautology in DNF',
          'All Horn clauses have at least two positive literals',
          'Modus Ponens reduces exponential clauses linearly'
        ]
      },
      {
        id: 'F114-Q6', number: 6, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'Bayesian D-Separation',
        text: 'In a collider / V-structure motif Burglary → Alarm ← Earthquake, observing Alarm (or any descendant of Alarm) causes Burglary and Earthquake to become:',
        options: [
          'Conditionally dependent ("explaining away")',
          'Conditionally independent',
          'Deterministically equal',
          'Marginally dependent'
        ]
      },
      {
        id: 'F114-Q7', number: 7, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'MDP Bellman Contraction',
        text: 'Why is Value Iteration guaranteed to converge to a unique fixed point V* for discount factor 0 ≤ γ < 1?',
        options: [
          'The Bellman optimality operator is a γ-contraction in the L_∞ max-norm',
          'Transition matrices are always symmetric positive definite',
          'Discount factor γ > 1 accelerates eigenvalues',
          'Rewards are always strictly positive'
        ]
      },
      {
        id: 'F114-Q8', number: 8, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'SARSA vs Q-Learning',
        text: 'In the cliff-walking gridworld with ε-greedy exploration, Q-learning learns the shortest cliff-edge path while SARSA learns the safer inland path because:',
        options: [
          'SARSA is on-policy and accounts for exploratory ε-random cliff falls in Q(s\', a\')',
          'Q-learning uses discount factor γ = 0',
          'SARSA ignores negative rewards during backups',
          'Q-learning requires knowledge of exact transition matrix P(s\'|s,a)'
        ]
      },
      {
        id: 'F114-Q9', number: 9, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'MCTS UCT Formula',
        text: 'In Monte Carlo Tree Search, the Upper Confidence Bound for Trees (UCT) exploration bonus c √(ln N(s) / N(s, a)) ensures:',
        options: [
          'Rarely visited actions receive higher exploration bonus while balancing empirical value Q(s, a)',
          'Greedy action with zero visits is pruned permanently',
          'All leaf nodes expand breadth-first before any simulation',
          'Terminal win ratios remain strictly monotonic'
        ]
      },
      {
        id: 'F114-Q10', number: 10, part: 'Part A • Closed Book', type: 'mcq', marks: 1.5,
        topic: 'POMDP Belief State',
        text: 'A Partially Observable MDP (POMDP) converts sequential reasoning under noisy observations into a fully observable MDP defined over:',
        options: [
          'The continuous probability simplex of belief states b(s)',
          'Deterministic STRIPS delete/add lists',
          'Single maximum-likelihood Viterbi state paths only',
          'Minimax zero-sum payoff matrices'
        ]
      },
      {
        id: 'F114-Q11', number: 11, part: 'Part A • Closed Book', type: 'subjective', marks: 5,
        topic: 'Mixed-Strategy Nash Equilibrium',
        text: 'In a two-player zero-sum game with payoff matrix M = [[4, -2], [-1, 5]] (rows = Player 1), compute the optimal mixed strategy p* = (p, 1 − p) for Player 1, q* = (q, 1 − q) for Player 2, and the minimax expected value v* of the game. [5 Marks]'
      },
      {
        id: 'F114-Q12', number: 12, part: 'Part A • Closed Book', type: 'subjective', marks: 5,
        topic: 'First-Order Logic to CNF & Skolemization',
        text: 'Convert the First-Order Logic statement ∀x [ Student(x) → ∃y (Course(y) ∧ Enrolled(x, y) ∧ ∀z (Exam(z) → Passes(x, z))) ] step-by-step into Skolemized Conjunctive Normal Form (CNF), clearly explaining implication elimination, Skolem function replacement, and quantifier dropping. [5 Marks]'
      },
      {
        id: 'F114-Q13', number: 13, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Heuristic A* Proof, Trace & Alpha-Beta Game Tree',
        text: '(a) Prove by induction that every consistent heuristic h(n) ≤ c(n, a, n\') + h(n\') with h(G) = 0 is necessarily admissible, and prove that f-values are monotonically non-decreasing along paths. [6 Marks]\n(b) Trace A* Graph Search on edges S→A (2), S→B (3), A→C (4), B→C (1), A→G (7), C→G (2) with heuristics h(S)=6, h(A)=4, h(B)=4, h(C)=2, h(G)=0, showing Open and Closed sets at each pop. [4 Marks]\n(c) On a 3-ply MAX-MIN-MAX tree with leaf values left-to-right [4, 7, 2, 9, 1, 8, 5, 3] (branching factor 2), trace Alpha-Beta pruning values (α, β) at every node and specify exact pruned branches. [5 Marks]'
      },
      {
        id: 'F114-Q14', number: 14, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'MDP Value Iteration, Policy Iteration & Q-Learning',
        text: 'Consider a 2-state robot navigation MDP {S₁ (Safe), S₂ (Goal)}: from S₁, Action Stay gives R=0 and stays in S₁ (p=1); Action Move gives R=−1 transitioning to S₂ with p=0.8 and remaining in S₁ with p=0.2. From S₂, every action earns R=+10 and transitions to S₁ with p=0.5 or stays in S₂ with p=0.5. Discount factor γ = 0.8.\n(a) Starting from V₀ = [0, 0], execute two full synchronous iterations of Bellman Value Iteration (V₁, V₂). [6 Marks]\n(b) Solve the exact linear system for Policy Evaluation of policy π(S₁) = Move, π(S₂) = Stay and check via Policy Improvement whether π is optimal. [5 Marks]\n(c) Execute one model-free Q-learning update after observing (S₁, Move, r = −1, S₂) given Q(S₁, Move) = 6.0, max_a Q(S₂, a) = 24.0, α = 0.25. [4 Marks]'
      },
      {
        id: 'F114-Q15', number: 15, part: 'Part B • Open Book', type: 'subjective', marks: 15,
        topic: 'Bayesian Networks, Variable Elimination & HMM Viterbi',
        text: 'Given a 4-node DAG: Cloud(C) → Sprinkler(S), Cloud(C) → Rain(R), and both S → WetGrass(W) ← R:\n(a) Determine D-separation for (i) S ⊥ R | ∅, (ii) S ⊥ R | {C}, and (iii) C ⊥ W | {S, R}, justifying each via active/blocked triads. [5 Marks]\n(b) Using CPTs P(C=T)=0.5, P(S=T|C=T)=0.1, P(S=T|C=F)=0.5, P(R=T|C=T)=0.8, P(R=T|C=F)=0.2, compute the marginal distribution P(R=T | S=T) via Variable Elimination. [6 Marks]\n(c) Explain how the Viterbi algorithm modifies Forward filtering to recover the optimal hidden state sequence in an HMM. [4 Marks]'
      }
    ]
  }
};

export const practicalExamSessions = {
  '2026-12-14': {
    code: 'BITS F113-PR (Day 1)',
    title: 'Advanced Machine Learning & AI Practical Capstone Evaluation',
    instructor: 'Dr. K. Patel & Prof. S. Das',
    examDateDisplay: '14 December 2026 (Monday)',
    timeDisplay: '07:00 PM – 09:00 PM IST (2 Hours • Opens 06:45 PM)',
    visibleFromLabel: '05:45 PM IST',
    startIso: '2026-12-14T18:45:00+05:30',
    endIso: '2026-12-14T21:00:00+05:30',
    totalMarks: 100,
    durationMinutes: 120
  },
  '2026-12-15': {
    code: 'BITS F113-PR (Day 2)',
    title: 'Applied Deep Learning & Project Viva Practical Evaluation',
    instructor: 'Dr. K. Patel & Dr. A. Sen',
    examDateDisplay: '15 December 2026 (Tuesday)',
    timeDisplay: '07:00 PM – 09:00 PM IST (2 Hours • Opens 06:45 PM)',
    visibleFromLabel: '05:45 PM IST',
    startIso: '2026-12-15T18:45:00+05:30',
    endIso: '2026-12-15T21:00:00+05:30',
    totalMarks: 100,
    durationMinutes: 120
  }
};

export const examScheduleOrder = ['BITS F112', 'BITS F111', 'BITS F113', 'BITS F114'];

/** Returns YYYY-MM-DD in Asia/Kolkata IST for a given epoch ms */
export function getIstDateKey(ms = Date.now()) {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit'
  }).format(new Date(ms));
}

/** Returns current IST hour, minute, and total minutes since midnight */
export function getIstMinutesSinceMidnight(ms = Date.now()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata',
    hour: '2-digit',
    minute: '2-digit',
    hour12: false
  }).formatToParts(new Date(ms));
  const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? 0) % 24;
  const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? 0);
  return hour * 60 + minute;
}

/** Returns true when today (IST) is one of the 2 scheduled Practical Exam days (14 or 15 Dec 2026) */
export function isTodayPracticalDayIst(ms = Date.now()) {
  const todayKey = getIstDateKey(ms);
  return Boolean(practicalExamSessions[todayKey]);
}

/** Returns today's Practical session metadata if today is 14 or 15 Dec 2026 */
export function getTodayPracticalSessionIst(ms = Date.now()) {
  const todayKey = getIstDateKey(ms);
  return practicalExamSessions[todayKey] || practicalExamSessions['2026-12-14'];
}

/**
 * Returns true strictly on scheduled Exam Days (Practical: 14–15 Dec | Finals: 16, 19, 22, 26 Dec)
 * ONLY starting at 05:45 PM IST (17:45 = 1065 mins) so the portal button appears at 5:45 PM on exam day.
 */
export function isTodayAnExamDayIst(ms = Date.now()) {
  const todayKey = getIstDateKey(ms);
  const isPracticalDay = Boolean(practicalExamSessions[todayKey]);
  const isFinalTheoryDay = examScheduleOrder.some((code) => {
    const startKey = finalExamPapers[code]?.startIso?.slice(0, 10);
    return startKey === todayKey;
  });

  if (!isPracticalDay && !isFinalTheoryDay) {
    return false;
  }

  const minsIst = getIstMinutesSinceMidnight(ms);
  const visibilityStartMins = 17 * 60 + 45; // 05:45 PM IST
  const visibilityEndMins = 21 * 60 + 15; // Closes right after 09:00 PM IST end
  return minsIst >= visibilityStartMins && minsIst <= visibilityEndMins;
}
