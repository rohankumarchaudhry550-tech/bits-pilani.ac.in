// Extended Video Lectures Repository (Nov 2026 - 04 Dec 2026 | 24 New HD Sessions)
export const extendedVideoEmbedMapping = {
  'vid-mfml-16': 'mBcLRGuAFUk',
  'vid-mfml-17': '8F03282N_wE',
  'vid-mfml-18': 'PFDu9oVAE-g',
  'vid-mfml-19': 'BaM1uiAqDc8',
  'vid-mfml-20': 'nHlEAP3hmB8',
  'vid-mfml-21': 'TRkRk1rU9wU',
  'vid-mfml-22': 'Wz_0fVkWZ28',

  'vid-stats-16': 'vemZtEM63GY',
  'vid-stats-17': 'yIYKR4sgzI8',
  'vid-stats-18': '8A5n_H1Yp4k',
  'vid-stats-19': 'ITf4vHhyGpc',
  'vid-stats-20': 'XepXtk9677k',

  'vid-ml-17': '4b5d3muPQmA',
  'vid-ml-18': 'aircAruvnKk',
  'vid-ml-19': 'Ilg3gGewQ5U',
  'vid-ml-20': 'Toet3EiSFcM',
  'vid-ml-21': '3CC4N4z3GJc',
  'vid-ml-22': 'EuBBz3bI-aA',
  'vid-ml-23': 'FgakZw6K1QQ',

  'vid-ai-16': 'SaBMen_S3cM',
  'vid-ai-17': 'rP7m-oP5y_M',
  'vid-ai-18': 'l-hh51ncgDI',
  'vid-ai-19': '14BfO5lMiuk',
  'vid-ai-20': 'p7v3b5zJ8gM'
};

export const extendedVideoLectures = [
  {
    id: 'vid-mfml-16',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for Machine Learning',
    module: 'Module 2: Generalized Inverses & SVD',
    topic: 'Moore-Penrose Pseudoinverse A+',
    title: 'Lecture 16: Moore-Penrose Pseudoinverse A+ & Minimum-Norm Least Squares',
    instructor: 'Dr. A. Sen',
    duration: '58:20',
    durationMinutes: 58,
    dateRecorded: '13 Nov 2026',
    views: 196,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-43',
    description: 'Constructing A+ directly via compact SVD, proving the 4 Moore-Penrose axioms, and computing minimum-norm solutions to underdetermined systems.',
    keyTimestamps: [
      { time: '00:00', title: 'Why Rank-Deficient Matrices Need Pseudoinverses' },
      { time: '16:40', title: 'The Four Moore-Penrose Uniqueness Conditions' },
      { time: '34:15', title: 'SVD Construction: A+ = V Sigma+ U^T' },
      { time: '48:10', title: 'Worked Numerical Example on 2x3 Matrix' }
    ],
    keyConcepts: [
      'Invert non-zero singular values sigma_i -> 1/sigma_i',
      'Always yields unique minimum Euclidean norm least-squares vector',
      'Foundation of ridge limit as regularization lambda -> 0+'
    ],
    slidesPdf: 'Lecture16_MoorePenrose_Pseudoinverse.pdf'
  },
  {
    id: 'vid-mfml-17',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for Machine Learning',
    module: 'Module 2: Quadratic Forms & Definiteness',
    topic: 'Sylvester Criterion & Rayleigh Quotient',
    title: 'Lecture 17: Quadratic Forms, Sylvester’s Criterion & Rayleigh Bounds',
    instructor: 'Dr. A. Sen',
    duration: '62:10',
    durationMinutes: 62,
    dateRecorded: '16 Nov 2026',
    views: 218,
    rating: 5.0,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-55',
    description: 'Orthogonal diagonalization of coupled quadratic forms Q(x) = x^T A x, leading principal minors test, and spectral Rayleigh extrema.',
    keyTimestamps: [
      { time: '00:00', title: 'Mapping Symmetric Forms to Eigenvalues' },
      { time: '19:30', title: 'Sylvester Leading Principal Minors Proof' },
      { time: '41:00', title: 'Orthogonal Matrix Q Diagonalization Trace' },
      { time: '53:20', title: 'Rayleigh Quotient Constrained Optimization' }
    ],
    keyConcepts: [
      'Positive definite iff all eigenvalues > 0 and all Delta_k > 0',
      'Rayleigh quotient bounded tightly between lambda_min and lambda_max',
      'Core engine behind Hessian convexity verification in ML'
    ],
    slidesPdf: 'Lecture17_QuadraticForms_Sylvester.pdf'
  },
  {
    id: 'vid-mfml-18',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for Machine Learning',
    module: 'Module 2: Matrix Polynomials',
    topic: 'Cayley-Hamilton & Minimal Polynomial',
    title: 'Lecture 18: Cayley-Hamilton Theorem, Matrix Polynomial Reduction & Inverses',
    instructor: 'Dr. A. Sen',
    duration: '55:45',
    durationMinutes: 56,
    dateRecorded: '20 Nov 2026',
    views: 204,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-59',
    description: 'Proving every square matrix annihilates its characteristic polynomial, collapsing quartic expressions A^4 - 6A^3 + 9A^2 - 4A + 3I, and inverting via minimal polynomials.',
    keyTimestamps: [
      { time: '00:00', title: 'Characteristic vs Minimal Polynomials' },
      { time: '18:10', title: 'Adjugate Matrix Proof of Cayley-Hamilton' },
      { time: '36:50', title: 'Reducing High-Order Powers in Seconds' },
      { time: '47:30', title: 'Computing A^{-1} from Polynomial Identity' }
    ],
    keyConcepts: [
      'Repeated diagonalizable eigenvalues reduce minimal degree',
      'Quartic polynomials simplify cleanly to constant multiples of I',
      'Avoids costly O(n^3) matrix multiplications'
    ],
    slidesPdf: 'Lecture18_CayleyHamilton_Reductions.pdf'
  },
  {
    id: 'vid-mfml-19',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for Machine Learning',
    module: 'Module 2: Canonical Matrix Theory',
    topic: 'Jordan Canonical Form & Chains',
    title: 'Lecture 19: Defective Matrices, Generalized Eigenvectors & Matrix Exponentials',
    instructor: 'Dr. A. Sen',
    duration: '68:15',
    durationMinutes: 68,
    dateRecorded: '23 Nov 2026',
    views: 242,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-61',
    description: 'Solving coupled non-diagonalizable 3x3 systems using Jordan chains (B - lambda I)v_2 = v_1, constructing similarity transform P, and evaluating exp(Bt).',
    keyTimestamps: [
      { time: '00:00', title: 'Algebraic vs Geometric Multiplicity Gap' },
      { time: '22:00', title: 'Picking Chain Anchor v1 in Col(B-lI) intersect Null(B-lI)' },
      { time: '42:15', title: 'Verifying P^{-1} B P = J' },
      { time: '55:40', title: 'Exact Closed Form for e^{Bt} = P e^{Jt} P^{-1}' }
    ],
    keyConcepts: [
      'Jordan blocks arise whenever geometric multiplicity < algebraic',
      'Nilpotent split J = lambda I + N terminates series cleanly',
      'Essential for continuous dynamical systems & ODEs'
    ],
    slidesPdf: 'Lecture19_JordanCanonicalForm.pdf'
  },
  {
    id: 'vid-mfml-20',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for Machine Learning',
    module: 'Class Test (30 Marks) Walkthrough',
    topic: 'Complicated Algebra Solutions (Q1–Q3)',
    title: 'Class Test Tutorial (27 Nov): Complicated Algebra Q1–Q3 Step-by-Step Solutions',
    instructor: 'Dr. A. Sen',
    duration: '74:00',
    durationMinutes: 74,
    dateRecorded: '27 Nov 2026',
    views: 312,
    rating: 5.0,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-89',
    description: 'Official Faculty walkthrough of Q1 (Cayley-Hamilton), Q2 (Defective Jordan Chain), and Q3 (Rank-Deficient 2x3 SVD & Pseudoinverse) from the 30-Mark Maths Class Test.',
    keyTimestamps: [
      { time: '00:00', title: 'Class Test Rubric & Common Student Pitfalls' },
      { time: '14:20', title: 'Q1 Full Solution: A^4 - 6A^3 + 9A^2 - 4A + 3I = 3I' },
      { time: '36:40', title: 'Q2 Full Solution: Jordan Chain P^{-1}BP for l=3' },
      { time: '56:10', title: 'Q3 Full Solution: Exact Singular Values 5 & 3, M+' }
    ],
    keyConcepts: [
      'Direct sign alignment check u_i = (1/sigma_i) M v_i',
      'Full credit rubric breakdown across 5 marks per question',
      'Highlighted Topper solution structure (Rohan 29/30)'
    ],
    slidesPdf: 'ClassTest30_Algebra_Solutions_Part1.pdf'
  },
  {
    id: 'vid-mfml-21',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for Machine Learning',
    module: 'Module 1-2: Abstract Function Spaces',
    topic: 'Self-Adjoint Operators & Legendre Basis',
    title: 'Lecture 20: Orthogonal Projections, Four Subspaces & Self-Adjoint Operators',
    instructor: 'Dr. A. Sen',
    duration: '64:30',
    durationMinutes: 65,
    dateRecorded: '30 Nov 2026',
    views: 256,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-73',
    description: 'Complete solution review of Q4–Q6: Quadratic Rayleigh extrema, Idempotent Projection P=A(A^TA)^{-1}A^T, and Legendre Self-Adjoint Operator on P2(R).',
    keyTimestamps: [
      { time: '00:00', title: 'Q4: Coupled Quadratic Reduction & Sylvester Minors' },
      { time: '21:15', title: 'Q5: Pythagoras Proof on Col(A) + Null(A^T)' },
      { time: '44:10', title: 'Q6: Integration by Parts & Boundary Vanishing Proof' },
      { time: '56:00', title: 'Legendre Eigenvalues {0, -2, -6} Matrix Representation' }
    ],
    keyConcepts: [
      'Boundary term [(1-x^2)(p\'q - pq\')] vanishes identically at +/-1',
      'Projection spectrum strictly binary {0, 1}',
      'Rank-nullity isomorphism between ker(T) and Im(T)'
    ],
    slidesPdf: 'Lecture20_SelfAdjoint_Projections.pdf'
  },
  {
    id: 'vid-mfml-22',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for Machine Learning',
    module: 'Comprehensive Final Masterclass',
    topic: '04 Dec Live Doubt Session & Algebra Synthesis',
    title: 'Exam Masterclass (04 Dec Today): Complete BITS F112 Final Review & Algebra Solutions',
    instructor: 'Dr. A. Sen',
    duration: '82:15',
    durationMinutes: 82,
    dateRecorded: '04 Dec 2026',
    views: 289,
    rating: 5.0,
    type: 'Exam Masterclass',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-95',
    description: 'Latest comprehensive revision masterclass recorded 04 Dec 2026: tying together KKT Strong Duality, Jordan Forms, Complicated Algebra Q1–Q6, and 16 Dec Final Exam strategy.',
    keyTimestamps: [
      { time: '00:00', title: '16 Dec Final Paper Format (Part A Closed + Part B Open)' },
      { time: '24:30', title: 'Live Review of All 45 Students’ Class Test Performance' },
      { time: '49:00', title: 'Coupled Optimization + Hessian Positivity Exam Problems' },
      { time: '68:20', title: 'Rapid Cheat-Sheet Checklist & Formula Drill' }
    ],
    keyConcepts: [
      'Zero duality gap under Slater strict feasibility',
      'Avoiding missing boundary evaluations in operator adjoint proofs',
      'End-to-end readiness for 16 December Comprehensive Final'
    ],
    slidesPdf: 'Masterclass_04Dec_F112_FinalSynthesis.pdf'
  },
  // BITS F111 (Statistics)
  {
    id: 'vid-stats-16',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Non-Parametric & Resampling',
    topic: 'Mann-Whitney U & Efron Bootstrap',
    title: 'Lecture 16: Distribution-Free Rank Tests & Bootstrap Confidence Intervals',
    instructor: 'Prof. R. Sharma',
    duration: '54:20',
    durationMinutes: 54,
    dateRecorded: '14 Nov 2026',
    views: 175,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-53',
    description: 'Handling skewed non-Gaussian data via Mann-Whitney U, Wilcoxon signed-rank tests, and BCa Bootstrap resampling in SciPy.',
    keyTimestamps: [
      { time: '00:00', title: 'Limitations of Parametric Normality Assumptions' },
      { time: '18:00', title: 'Mann-Whitney U-Statistic Derivation' },
      { time: '37:10', title: 'Efron Empirical Bootstrap Algorithm' }
    ],
    keyConcepts: [
      'Rank transformation insulates tests against extreme outliers',
      'Bootstrap estimates standard error without analytic formulas',
      'Exact tie-correction formulas for rank sums'
    ],
    slidesPdf: 'Lecture16_NonParametric_Bootstrap.pdf'
  },
  {
    id: 'vid-stats-17',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Generalized Linear Models',
    topic: 'Exponential Family & Canonical Links',
    title: 'Lecture 17: Generalized Linear Models (GLM), Deviance & IRLS Solver',
    instructor: 'Prof. R. Sharma',
    duration: '60:40',
    durationMinutes: 61,
    dateRecorded: '18 Nov 2026',
    views: 184,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-56',
    description: 'Unifying Normal, Binomial, and Poisson regressions under the exponential family cumulant function b(theta) and IRLS.',
    keyTimestamps: [
      { time: '00:00', title: 'Exponential Dispersion Family Structure' },
      { time: '22:15', title: 'Cumulant Derivatives: Mean b\'(theta) & Variance' },
      { time: '44:30', title: 'Fisher Scoring / Iteratively Reweighted Least Squares' }
    ],
    keyConcepts: [
      'Canonical link equates linear predictor eta directly to theta',
      'Deviance generalizes Residual Sum of Squares via Likelihood Ratio',
      'Guaranteed convexity under canonical link functions'
    ],
    slidesPdf: 'Lecture17_GLM_ExponentialFamily.pdf'
  },
  {
    id: 'vid-stats-18',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Serial Dependence & FDR',
    topic: 'Durbin-Watson & Benjamini-Hochberg',
    title: 'Lecture 18: Autocorrelation Diagnostics & Benjamini-Hochberg FDR Control',
    instructor: 'Prof. R. Sharma',
    duration: '57:10',
    durationMinutes: 57,
    dateRecorded: '24 Nov 2026',
    views: 192,
    rating: 4.9,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-62',
    description: 'Detecting serial correlation via Durbin-Watson d-statistic, HAC standard errors, and multiple-testing False Discovery Rate thresholds.',
    keyTimestamps: [
      { time: '00:00', title: 'Why Serial Correlation Breaks OLS Standard Errors' },
      { time: '24:00', title: 'Durbin-Watson d = 2(1 - rho_1) Interpretation' },
      { time: '41:45', title: 'Step-Up Benjamini-Hochberg Worked Calculation' }
    ],
    keyConcepts: [
      'FDR controls expected proportion of false rejections among discoveries',
      'BH procedure strictly more powerful than conservative Bonferroni',
      'Durbin-Watson near 0 flags strong positive residual lag correlation'
    ],
    slidesPdf: 'Lecture18_DurbinWatson_FDR.pdf'
  },
  {
    id: 'vid-stats-19',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Class Test (30 Marks) Walkthrough',
    topic: 'Stats Class Test & Two-Way ANOVA Solutions',
    title: 'Class Test Tutorial (28 Nov): BITS F111 Class Test (30 Marks) Complete Solutions',
    instructor: 'Prof. R. Sharma',
    duration: '66:20',
    durationMinutes: 66,
    dateRecorded: '28 Nov 2026',
    views: 245,
    rating: 5.0,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-86',
    description: 'Step-by-step worked solutions for all problems in the 30-Mark Statistics Class Test: Two-Way ANOVA partitioning, Wilks LRT, and Conjugate Beta updating.',
    keyTimestamps: [
      { time: '00:00', title: 'Stats Class Test Marks Distribution (Rohan Topper 28.5/30)' },
      { time: '18:30', title: 'Two-Way ANOVA SS_A, SS_B, SS_AB Computation' },
      { time: '45:10', title: 'Likelihood Ratio Test & Power Curve Derivation' }
    ],
    keyConcepts: [
      'Interaction terms must be tested before interpreting main effects',
      'Exact degrees of freedom verification across balanced replicates',
      'Wilks Chi-square asymptotic critical cutoffs'
    ],
    slidesPdf: 'ClassTest30_Stats_Solutions.pdf'
  },
  {
    id: 'vid-stats-20',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Comprehensive Final Masterclass',
    topic: '01 Dec Final Inference & Regression Marathon',
    title: 'Exam Masterclass (01 Dec): Complete BITS F111 Comprehensive Final Revision',
    instructor: 'Prof. R. Sharma',
    duration: '79:00',
    durationMinutes: 79,
    dateRecorded: '01 Dec 2026',
    views: 274,
    rating: 5.0,
    type: 'Exam Masterclass',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-92',
    description: 'Full marathon synthesis for the 19 Dec Comprehensive Final: MLE/CRLB proofs, Partial F-tests in Regression, Q-Q residuals, and Bayesian inference.',
    keyTimestamps: [
      { time: '00:00', title: 'High-Yield Probability & MLE Blueprint' },
      { time: '28:15', title: 'Hypothesis Tests Decision Tree (Z, t, Chi2, F)' },
      { time: '56:40', title: 'Multiple Regression VIF & Partial F-Test Problems' }
    ],
    keyConcepts: [
      'Cramér-Rao lower bound achieves minimum estimator variance',
      'Partial F compares full vs nested reduced regression RSS',
      'Complete readiness checklist for 19 December exam'
    ],
    slidesPdf: 'Masterclass_01Dec_F111_FinalReview.pdf'
  },
  // BITS F113 (Machine Learning)
  {
    id: 'vid-ml-17',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Generative Clustering',
    topic: 'GMM & Expectation-Maximization',
    title: 'Lecture 17: Gaussian Mixture Models (GMM) & Expectation-Maximization Proof',
    instructor: 'Dr. K. Patel',
    duration: '63:45',
    durationMinutes: 64,
    dateRecorded: '15 Nov 2026',
    views: 221,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-57',
    description: 'Soft probabilistic clustering with full covariance ellipsoids, Jensen inequality ELBO derivation, and closed-form E-step / M-step equations.',
    keyTimestamps: [
      { time: '00:00', title: 'Why K-Means Fails on Anisotropic Clusters' },
      { time: '21:10', title: 'Latent Variable Likelihood & Jensen ELBO' },
      { time: '44:20', title: 'Closed-Form E-Step Responsibilities & M-Step Updates' }
    ],
    keyConcepts: [
      'Responsibilities measure soft posterior membership probability',
      'EM monotonically increases marginal log-likelihood every step',
      'Singular covariance collapse avoided via diagonal floor epsilon'
    ],
    slidesPdf: 'Lecture17_GMM_EM_Derivation.pdf'
  },
  {
    id: 'vid-ml-18',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Deep Learning Architectures',
    topic: 'BatchNorm, Dropout & Convolutions',
    title: 'Lecture 18: Deep Regularization: BatchNorm, Inverted Dropout & CNN Dimensions',
    instructor: 'Dr. K. Patel',
    duration: '59:30',
    durationMinutes: 60,
    dateRecorded: '19 Nov 2026',
    views: 210,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-63',
    description: 'Stabilizing deep optimization via Batch Normalization learnable affine transforms, inverted dropout inference consistency, and receptive field arithmetic.',
    keyTimestamps: [
      { time: '00:00', title: 'Internal Covariate Shift & Smooth Loss Landscapes' },
      { time: '20:45', title: 'Train vs Eval Mode Running Statistics in BatchNorm' },
      { time: '42:10', title: 'CNN Padding, Stride & Parameter Count Calculations' }
    ],
    keyConcepts: [
      'Inverted dropout divides kept activations by (1-p) at train time',
      'Learnable gamma & beta allow network to undo normalization if needed',
      '3x3 stacked kernels achieve large receptive fields with fewer weights'
    ],
    slidesPdf: 'Lecture18_DeepReg_CNNs.pdf'
  },
  {
    id: 'vid-ml-19',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Latent Generative Models',
    topic: 'Variational Autoencoders (VAE)',
    title: 'Lecture 19: Undercomplete Autoencoders, PCA Link & Variational Autoencoders',
    instructor: 'Dr. K. Patel',
    duration: '61:15',
    durationMinutes: 61,
    dateRecorded: '21 Nov 2026',
    views: 198,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-69',
    description: 'Linear AE subspace equivalence to PCA, deriving VAE Evidence Lower Bound, closed-form Gaussian KL term, and the reparameterization trick.',
    keyTimestamps: [
      { time: '00:00', title: 'Linear Autoencoder Weights Span PCA Subspace' },
      { time: '24:00', title: 'VAE Reconstruction vs KL Regularization Balance' },
      { time: '46:30', title: 'Reparameterization Trick Enabling End-to-End Backprop' }
    ],
    keyConcepts: [
      'KL divergence pulls latent posterior toward smooth N(0, I) prior',
      'Sampling z = mu + sigma * epsilon preserves differentiable path',
      'Enables continuous manifold interpolation & generation'
    ],
    slidesPdf: 'Lecture19_VAE_Reparameterization.pdf'
  },
  {
    id: 'vid-ml-20',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Attention & Sequences',
    topic: 'Transformers & Scaled Dot-Product Attention',
    title: 'Lecture 20: Sequence Modeling, Self-Attention QKV & Transformer Scaling Math',
    instructor: 'Dr. K. Patel',
    duration: '67:00',
    durationMinutes: 67,
    dateRecorded: '25 Nov 2026',
    views: 254,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-87',
    description: 'Overcoming RNN sequential bottlenecks with parallel Self-Attention, Softmax temperature scaling sqrt(d_k), and Multi-Head subspaces.',
    keyTimestamps: [
      { time: '00:00', title: 'RNN Vanishing Gradients vs Attention Path Length O(1)' },
      { time: '25:10', title: 'Variance Proof for Dividing QK^T by sqrt(d_k)' },
      { time: '48:40', title: 'Worked Numerical Attention Matrix Walkthrough' }
    ],
    keyConcepts: [
      'Attention weights form dynamic data-dependent kernel smoother',
      'Positional encoding injects sequence order via Fourier sinusoids',
      'Multi-head projection attends jointly across multiple subspaces'
    ],
    slidesPdf: 'Lecture20_Transformers_SelfAttention.pdf'
  },
  {
    id: 'vid-ml-21',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Class Test (30 Marks) Walkthrough',
    topic: 'ML Class Test Solutions (XGBoost & SVM)',
    title: 'Class Test Tutorial (28 Nov): BITS F113 Class Test (30 Marks) Worked Solutions',
    instructor: 'Dr. K. Patel',
    duration: '65:10',
    durationMinutes: 65,
    dateRecorded: '28 Nov 2026',
    views: 263,
    rating: 5.0,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-75',
    description: 'Complete solution review of the 30-Mark ML Class Test: XGBoost 2nd-order leaf weight/gain derivation, RBF SVM dual KKT, and ROC-AUC.',
    keyTimestamps: [
      { time: '00:00', title: 'ML Class Test Leaderboard Overview (Rohan 29.5/30)' },
      { time: '21:00', title: 'XGBoost Second-Order Gain Splitting Numerical' },
      { time: '46:20', title: 'Soft-Margin Dual Multiplier Support Vector Identification' }
    ],
    keyConcepts: [
      'Optimal leaf weight w* = -sum(g_i) / (sum(h_i) + lambda)',
      'Bounded support vectors satisfy alpha_i = C with xi_i >= 0',
      'Bias-variance error budget tradeoff calculations'
    ],
    slidesPdf: 'ClassTest30_ML_Solutions.pdf'
  },
  {
    id: 'vid-ml-22',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Comprehensive Final Masterclass',
    topic: '02 Dec Complete ML Exam Marathon',
    title: 'Exam Masterclass (02 Dec): Complete BITS F113 Comprehensive Final Synthesis',
    instructor: 'Dr. K. Patel',
    duration: '80:40',
    durationMinutes: 81,
    dateRecorded: '02 Dec 2026',
    views: 277,
    rating: 5.0,
    type: 'Exam Masterclass',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-93',
    description: 'Full marathon review for 22 Dec Final Exam across Regression, Regularization, Decision Trees, Ensembles, Kernel SVMs, PCA, and Backprop.',
    keyTimestamps: [
      { time: '00:00', title: 'Bias-Variance & L1/L2 Geometry Recap' },
      { time: '29:15', title: 'Gini vs Entropy vs XGBoost Tree Derivation' },
      { time: '55:30', title: 'Backpropagation Chain Rule Numerical Check' }
    ],
    keyConcepts: [
      'Complete formula synthesis for Closed & Open Book parts',
      'Side-by-side comparison of Bagging vs Boosting variance/bias impact',
      'Kernel validity conditions via Positive Semidefinite Gram matrix'
    ],
    slidesPdf: 'Masterclass_02Dec_F113_FinalSynthesis.pdf'
  },
  {
    id: 'vid-ml-23',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Practical Capstone Lab',
    topic: 'PINNs & Conformal Prediction Demo',
    title: 'Capstone Lab (04 Dec Today): Physics-Informed Neural Nets & Conformal Intervals',
    instructor: 'Dr. K. Patel',
    duration: '71:30',
    durationMinutes: 72,
    dateRecorded: '04 Dec 2026',
    views: 295,
    rating: 5.0,
    type: 'Lab Hands-on Demo',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-84',
    description: 'Live PyTorch walkthrough of Rohan’s 99/100 Advanced ML Capstone Project combining PDE autograd physics residuals, Conformal uncertainty guarantees, and FastAPI telemetry.',
    keyTimestamps: [
      { time: '00:00', title: 'Capstone Architecture & 99/100 Grading Highlights' },
      { time: '22:10', title: 'Higher-Order PDE Residual Backprop in PyTorch' },
      { time: '48:45', title: 'Split Conformal Finite-Sample Coverage Guarantee' }
    ],
    keyConcepts: [
      'Physics loss enforces differential equations at collocation points',
      'Distribution-free conformal bounds require exchangeability only',
      'Production inference latency profiling & FastAPI integration'
    ],
    slidesPdf: 'CapstoneLab_04Dec_PINN_Conformal.pdf'
  },
  // BITS F114 (AI)
  {
    id: 'vid-ai-16',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 4: Temporal Probability',
    topic: 'Hidden Markov Models & Viterbi',
    title: 'Lecture 16: Hidden Markov Models (HMM), Forward Filtering & Viterbi Algorithm',
    instructor: 'Prof. S. Das',
    duration: '60:20',
    durationMinutes: 60,
    dateRecorded: '17 Nov 2026',
    views: 194,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-58',
    description: 'Exact filtering, prediction, smoothing (Forward-Backward), and Viterbi Dynamic Programming decoding over noisy observation sequences.',
    keyTimestamps: [
      { time: '00:00', title: 'Dynamic Bayesian Networks & Stationary Transitions' },
      { time: '20:30', title: 'Predict-Update Cycle in Forward Filtering' },
      { time: '43:15', title: 'Viterbi Max-Product Dynamic Programming' }
    ],
    keyConcepts: [
      'Filtering tracks posterior P(X_t | e_{1:t}) in O(|S|^2) per step',
      'Viterbi traces backpointers to recover single likeliest state path',
      'Stationary distribution pi satisfies pi * T = pi'
    ],
    slidesPdf: 'Lecture16_HMM_Viterbi.pdf'
  },
  {
    id: 'vid-ai-17',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 4: Deep Reinforcement Learning',
    topic: 'SARSA vs DQN & Replay Buffers',
    title: 'Lecture 17: On-Policy SARSA, Deep Q-Networks (DQN) & Target Networks',
    instructor: 'Prof. S. Das',
    duration: '62:50',
    durationMinutes: 63,
    dateRecorded: '22 Nov 2026',
    views: 205,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-64',
    description: 'Cliff-walking behavioral comparison of SARSA vs Q-Learning, deadly triad instability, and DQN stabilization via Experience Replay & Target Networks.',
    keyTimestamps: [
      { time: '00:00', title: 'Cliff-Walking Example: Safe vs Optimal Policies' },
      { time: '22:40', title: 'Function Approximation & The Deadly Triad' },
      { time: '44:15', title: 'Experience Replay Decorrelation & Frozen Targets' }
    ],
    keyConcepts: [
      'SARSA updates with actual exploratory next action Q(s\', a\')',
      'Replay buffer breaks sequential correlation & enables SGD',
      'Target network theta^- prevents moving-target divergence'
    ],
    slidesPdf: 'Lecture17_SARSA_DQN.pdf'
  },
  {
    id: 'vid-ai-18',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 4: Game Theory & POMDPs',
    topic: 'POMDPs & Mixed Nash Equilibrium',
    title: 'Lecture 18: Partially Observable MDPs (POMDP) & Mixed-Strategy Nash Equilibria',
    instructor: 'Prof. S. Das',
    duration: '64:10',
    durationMinutes: 64,
    dateRecorded: '26 Nov 2026',
    views: 199,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-70',
    description: 'Formulating Belief-MDPs under noisy state sensors and computing exact Minimax mixed strategies in zero-sum simultaneous games.',
    keyTimestamps: [
      { time: '00:00', title: 'Belief Simplex & Bayesian Belief State Updating' },
      { time: '25:15', title: 'Piecewise Linear Convex Value Functions' },
      { time: '45:00', title: 'Indifference Principle for Mixed-Strategy Nash' }
    ],
    keyConcepts: [
      'Belief b(s) summarizes entire past observation-action history',
      'Zero-sum minimax theorem guarantees unique game value v*',
      'Dominated strategy elimination before mixed LP solving'
    ],
    slidesPdf: 'Lecture18_POMDP_GameTheory.pdf'
  },
  {
    id: 'vid-ai-19',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Class Test (30 Marks) Walkthrough',
    topic: 'AI Class Test Solutions (MCTS, A* & FOL)',
    title: 'Class Test Tutorial (29 Nov): BITS F114 Class Test (30 Marks) Worked Solutions',
    instructor: 'Prof. S. Das',
    duration: '68:00',
    durationMinutes: 68,
    dateRecorded: '29 Nov 2026',
    views: 238,
    rating: 5.0,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-88',
    description: 'Complete worked solutions for the 30-Mark AI Class Test: AlphaZero MCTS UCT scores, FOL Skolemization, AC-3 propagation, and Bellman contraction.',
    keyTimestamps: [
      { time: '00:00', title: 'AI Class Test Standings (Rohan Topper 29.0/30)' },
      { time: '20:45', title: 'MCTS UCT Exploration vs Exploitation Trace' },
      { time: '47:15', title: 'First-Order Unification & Resolution Refutation' }
    ],
    keyConcepts: [
      'UCT formula balances empirical mean win rate with visit count',
      'Occurs check prevents cyclic recursive variable substitutions',
      'GridWorld Bellman Value Iteration convergence proof'
    ],
    slidesPdf: 'ClassTest30_AI_Solutions.pdf'
  },
  {
    id: 'vid-ai-20',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Comprehensive Final Masterclass',
    topic: '03 Dec Complete AI Exam Marathon',
    title: 'Exam Masterclass (03 Dec): Complete BITS F114 Comprehensive Final Synthesis',
    instructor: 'Prof. S. Das',
    duration: '78:30',
    durationMinutes: 79,
    dateRecorded: '03 Dec 2026',
    views: 268,
    rating: 5.0,
    type: 'Exam Masterclass',
    watched: true,
    progress: 100,
    linkedNoteId: 'lec-94',
    description: 'Comprehensive synthesis session for the 26 Dec Final Exam covering Heuristic Search, Alpha-Beta Trees, Classical Logic, Planning, BNs, and MDPs.',
    keyTimestamps: [
      { time: '00:00', title: 'Search Algorithms & Consistency vs Admissibility' },
      { time: '27:10', title: 'Alpha-Beta Game Tree Full Cutoffs Walkthrough' },
      { time: '54:20', title: 'Bayesian Variable Elimination & MDP Policy Extraction' }
    ],
    keyConcepts: [
      'Consistent heuristics guarantee never re-expanding closed nodes in A*',
      'D-separation collider rule flips independence on observation',
      'Discounted MDP geometric return bounds'
    ],
    slidesPdf: 'Masterclass_03Dec_F114_FinalSynthesis.pdf'
  }
];
