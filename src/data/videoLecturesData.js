/**
 * BITS Pilani WILP - Topic-Wise Video Lectures Repository
 * Program: M.Tech in Artificial Intelligence & Machine Learning
 * Semester: First Semester 2026-27 (17 Aug 2026 – 04 Dec 2026)
 * Faculty: Dr. A. Sen, Prof. R. Sharma, Dr. K. Patel, Prof. S. Das
 */
import { extendedVideoEmbedMapping, extendedVideoLectures } from './extendedVideosNovDec';

export const videoEmbedMapping = {
  // BITS F112: Mathematics for Machine Learning
  'vid-mfml-01': 'fNk_zzaMoSs', // MIT 18.06 Lec 1 - Vector Spaces & Linear Equations
  'vid-mfml-02': 'BaM1uiAqDc8', // MIT 18.06 Lec 2 - Basis & Dimension
  'vid-mfml-03': 'Y_Ac6KiQ1t0', // MIT 18.06 Lec 9 - Independence, Basis, and Dimension
  'vid-mfml-04': 'TRkRk1rU9wU', // MIT 18.06 Lec 17 - Orthogonal Matrices & Gram-Schmidt
  'vid-mfml-05': 'nHlEAP3hmB8', // MIT 18.06 Lec 10 - The Four Fundamental Subspaces
  'vid-mfml-06': 'PFDu9oVAE-g', // 3Blue1Brown - Eigenvectors and eigenvalues
  'vid-mfml-07': '8F03282N_wE', // MIT 18.06 Lec 25 - Symmetric Matrices and Positive Definiteness
  'vid-mfml-08': 'mBcLRGuAFUk', // Steve Brunton - Singular Value Decomposition (SVD)
  'vid-mfml-09': 'gXbThCXjZFM', // Steve Brunton - Truncated SVD & Eckart-Young Theorem
  'vid-mfml-10': 'TrcCbdWwCBc', // 3Blue1Brown - The Gradient and Directional Derivatives
  'vid-mfml-11': '3d6DsjIBzJ4', // 3Blue1Brown - The Hessian Matrix & Taylor Approximations
  'vid-mfml-12': 'sDv4f4s2SB8', // StatQuest - Gradient Descent, Step-by-Step
  'vid-mfml-13': '9gJq8dE_l3I', // Stanford EE364A - Convex Optimization, Convex Sets & Jensen
  'vid-mfml-14': 'hQ4UCg22vA4', // Khan Academy - Lagrange Multipliers and Constrained Optimization
  'vid-mfml-15': 'Wz_0fVkWZ28', // Stanford - KKT Conditions and Duality in Optimization

  // BITS F111: Introduction to Statistical Methods
  'vid-stats-01': 'HZGCoVF3YvM', // 3Blue1Brown - Bayes theorem, the geometry of changing beliefs
  'vid-stats-02': '8idr1WZ1A7Q', // StatQuest - The Binomial and Poisson Distributions
  'vid-stats-03': 'rzFX5NWojp0', // StatQuest - The Normal Distribution & Probability Density
  'vid-stats-04': 'K8K0X3-pWzI', // StatQuest - Expected Value, Variance and Covariance
  'vid-stats-05': 'CByC8v0R8G0', // Khan Academy - Chi-Square, t-distribution, and F-distribution
  'vid-stats-06': 'XepXtk9677k', // StatQuest - Maximum Likelihood Estimation (MLE)
  'vid-stats-07': 'TqOeMYtOc1w', // StatQuest - Confidence Intervals clearly explained
  'vid-stats-08': 'vemZtEM63GY', // StatQuest - Hypothesis Testing and p-Values
  'vid-stats-09': 'NF5_btOaFDU', // StatQuest - Student's t-test: Paired vs Two-sample
  'vid-stats-10': 'ITf4vHhyGpc', // StatQuest - ANOVA: Analysis of Variance
  'vid-stats-11': 'zPG4NjIkCjc', // StatQuest - Ordinary Least Squares (OLS) Regression
  'vid-stats-12': 'xZ_z8KWkhXE', // StatQuest - Multiple Regression in Matrix Notation
  'vid-stats-13': '0qY7y70sC_c', // StatQuest - Multicollinearity, VIF and Ridge Remedy
  'vid-stats-14': '8A5n_H1Yp4k', // StatQuest - Residual Diagnostics and Q-Q Plots
  'vid-stats-15': 'k_P_Zc0Z8kY', // StatQuest - Prior, Likelihood & Posterior: Conjugate Priors

  // BITS F113: Machine Learning
  'vid-ml-01': 'ukzFI9rgwfU', // StatQuest - Machine Learning Fundamentals & Loss Functions
  'vid-ml-02': 'PaFPbb-WD4k', // StatQuest - Linear Regression and Batch vs Stochastic Gradient Descent
  'vid-ml-03': 'EuBBz3bI-aA', // StatQuest - Bias and Variance Tradeoff & Regularization
  'vid-ml-04': 'yIYKR4sgzI8', // StatQuest - Logistic Regression and Cross-Entropy Loss
  'vid-ml-05': '4jRBRDbJemM', // StatQuest - ROC and AUC, Clearly Explained!
  'vid-ml-06': '_L39rN6gz7Y', // StatQuest - Decision Trees: Entropy, Information Gain, Gini
  'vid-ml-07': 'J4Wdy0Wc_xQ', // StatQuest - Random Forests and Out-of-Bag Error
  'vid-ml-08': 'LsK-xG1cLYA', // StatQuest - AdaBoost, Clearly Explained!
  'vid-ml-09': '3CC4N4z3GJc', // StatQuest - Gradient Boost & XGBoost
  'vid-ml-10': 'efR1C6CvhmE', // StatQuest - Support Vector Machines (SVM), Clearly Explained
  'vid-ml-11': '7Pnq8ApxbH0', // StatQuest - Soft Margin SVM and Slack Variables
  'vid-ml-12': 'Toet3EiSFcM', // StatQuest - Support Vector Machines Part 2: The Polynomial & RBF Kernel
  'vid-ml-13': '4b5d3muPQmA', // StatQuest - K-means Clustering & Elbow Method
  'vid-ml-14': 'FgakZw6K1QQ', // StatQuest - Principal Component Analysis (PCA) Step-by-Step
  'vid-ml-15': 'aircAruvnKk', // 3Blue1Brown - But what is a neural network? Deep learning, chapter 1
  'vid-ml-16': 'Ilg3gGewQ5U', // 3Blue1Brown - What is backpropagation really doing? Deep learning, chapter 3

  // BITS F114: Artificial and Computational Intelligence
  'vid-ai-01': 'J8Eh7RqggAk', // MIT 6.034 - Introduction to Artificial Intelligence & Intelligent Agents
  'vid-ai-02': 'c8gI4Y157xM', // CS50 AI - Search: Breadth-First, Depth-First, Uniform Cost Search
  'vid-ai-03': 'aKYlikFAV4k', // CS50 AI - Informed Search: Greedy Best-First and A* Search
  'vid-ai-04': 'p7v3b5zJ8gM', // UC Berkeley CS188 - A* Heuristics: Admissibility and Consistency
  'vid-ai-05': 'g_R4e6F5Qk4', // UC Berkeley CS188 - Iterative Deepening and Memory-Bounded Search
  'vid-ai-06': 'l-hh51ncgDI', // CS50 AI - Adversarial Search and the Minimax Algorithm
  'vid-ai-07': 'd14UG8cu5y0', // CS50 AI - Alpha-Beta Pruning Optimization for Games
  'vid-ai-08': 'lCrHYT_Eh2M', // CS50 AI - Constraint Satisfaction Problems (CSP) & MRV Heuristic
  'vid-ai-09': 'x2Q1V6_lZ70', // UC Berkeley CS188 - Constraint Propagation and the AC-3 Algorithm
  'vid-ai-10': 'iJ3F5pW0kLk', // CS50 AI - Knowledge and Propositional Logic Resolution
  'vid-ai-11': '2pZ8pZzF3-g', // MIT 6.034 - First-Order Logic, Quantifiers, and Unification
  'vid-ai-12': '4N1rFp_lW90', // CS50 AI - Classical Planning, STRIPS and State Search
  'vid-ai-13': '14BfO5lMiuk', // UC Berkeley CS188 - Markov Decision Processes & Bellman Equations
  'vid-ai-14': 'rP7m-oP5y_M', // UC Berkeley CS188 - Value Iteration and Policy Iteration
  'vid-ai-15': 'SaBMen_S3cM',  // CS50 AI - Bayesian Networks, D-Separation & Probabilistic Inference
  ...extendedVideoEmbedMapping
};

export const videoSubjectMeta = {
  'BITS F112': {
    code: 'BITS F112',
    name: 'Mathematical Foundations for Machine Learning',
    instructor: 'Dr. A. Sen',
    department: 'Department of Mathematics & Data Science',
    totalHours: '30.5 Hours',
    badgeColor: '#1e3a8a',
    accentBg: '#eff6ff',
    totalLectures: 22
  },
  'BITS F111': {
    code: 'BITS F111',
    name: 'Introduction to Statistical Methods',
    instructor: 'Prof. R. Sharma',
    department: 'Department of Statistics & Applied Mathematics',
    totalHours: '26.5 Hours',
    badgeColor: '#047857',
    accentBg: '#ecfdf5',
    totalLectures: 20
  },
  'BITS F113': {
    code: 'BITS F113',
    name: 'Machine Learning',
    instructor: 'Dr. K. Patel',
    department: 'Department of Computer Science & Information Systems',
    totalHours: '32.0 Hours',
    badgeColor: '#b45309',
    accentBg: '#fffbeb',
    totalLectures: 23
  },
  'BITS F114': {
    code: 'BITS F114',
    name: 'Artificial and Computational Intelligence',
    instructor: 'Prof. S. Das',
    department: 'Department of Computer Science & AI Systems',
    totalHours: '27.5 Hours',
    badgeColor: '#6d28d9',
    accentBg: '#f5f3ff',
    totalLectures: 20
  }
};

export const topicVideoLectures = [
  // ==========================================
  // BITS F112: MATHEMATICAL FOUNDATIONS FOR ML
  // ==========================================
  {
    id: 'vid-mfml-01',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 1: Linear Algebra & Vector Spaces',
    topic: 'Vector Spaces, Subspaces & Linear Independence',
    title: 'Lecture 01: Rigorous Vector Spaces, Linear Combinations & Span',
    instructor: 'Dr. A. Sen',
    duration: '52:10',
    durationMinutes: 52,
    dateRecorded: '17 Aug 2026',
    views: 184,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D01',
    description: 'Detailed formal introduction to algebraic vector spaces over real fields, closure axioms, subspace verification tests, and linear independence proofs with Gaussian elimination.',
    keyTimestamps: [
      { time: '00:00', title: 'Course Roadmap & Axiomatic Vector Spaces' },
      { time: '14:20', title: 'Subspace Theorem & Verification Criteria' },
      { time: '28:45', title: 'Linear Span & Spanning Sets' },
      { time: '41:10', title: 'Linear Independence Proof via Rank of Matrix' }
    ],
    keyConcepts: [
      'Axiomatic definition of vector spaces over R',
      'Subspace criterion: Closure under addition & scalar multiplication',
      'Linear combinations, span, and basis dimensions'
    ],
    slidesPdf: 'Lecture01_VectorSpaces_Sen.pdf'
  },
  {
    id: 'vid-mfml-02',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 1: Linear Algebra & Vector Spaces',
    topic: 'Basis, Dimension & Coordinate Transformations',
    title: 'Lecture 02: Minimal Spanning Sets, Change of Basis & Transition Matrices',
    instructor: 'Dr. A. Sen',
    duration: '58:45',
    durationMinutes: 59,
    dateRecorded: '21 Aug 2026',
    views: 172,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D02',
    description: 'How to construct bases, Steinitz exchange lemma, transition matrices for change of basis, and geometric representation of linear transformations in R^n.',
    keyTimestamps: [
      { time: '00:00', title: 'Recap of Linear Independence' },
      { time: '12:30', title: 'Basis Definition & Steinitz Exchange Lemma' },
      { time: '31:15', title: 'Change of Basis: Transition Matrix P_{B->B_prime}' },
      { time: '47:00', title: 'Worked Numerical: Coordinate Vector Computation' }
    ],
    keyConcepts: [
      'Coordinate vectors relative to an ordered basis',
      'Transition matrix invertibility and similarity transforms',
      'Change of basis formula: [x]_B_prime = P * [x]_B'
    ],
    slidesPdf: 'Lecture02_Basis_Coordinates_Sen.pdf'
  },
  {
    id: 'vid-mfml-03',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 1: Linear Algebra & Vector Spaces',
    topic: 'Inner Product Spaces & Norms',
    title: 'Lecture 03: Inner Products, Induced Norms & Cauchy-Schwarz Inequality',
    instructor: 'Dr. A. Sen',
    duration: '54:30',
    durationMinutes: 55,
    dateRecorded: '24 Aug 2026',
    views: 165,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D03',
    description: 'Inner product axioms, angles between vectors, cosine similarity for word embeddings, Cauchy-Schwarz inequality, and triangle inequality proofs.',
    keyTimestamps: [
      { time: '00:00', title: 'Inner Product Axioms (Symmetry, Linearity, Positivity)' },
      { time: '16:40', title: 'Cauchy-Schwarz Inequality: Geometric & Algebraic Proof' },
      { time: '34:20', title: 'L1, L2, L_inf Norms in ML Regularization' },
      { time: '46:15', title: 'Cosine Similarity in High Dimensions' }
    ],
    keyConcepts: [
      'Cauchy-Schwarz: |<u,v>| <= ||u|| * ||v||',
      'Induced norm properties and L_p norm balls',
      'Application to distance metrics in k-NN and clustering'
    ],
    slidesPdf: 'Lecture03_InnerProducts_Sen.pdf'
  },
  {
    id: 'vid-mfml-04',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 1: Linear Algebra & Vector Spaces',
    topic: 'Orthogonality & Projections',
    title: 'Lecture 04: Orthogonal Complements, Projection Matrices & Gram-Schmidt',
    instructor: 'Dr. A. Sen',
    duration: '63:20',
    durationMinutes: 63,
    dateRecorded: '28 Aug 2026',
    views: 191,
    rating: 5.0,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D04',
    description: 'Orthogonal complement subspaces, least-squares projection operator P = A(A^T A)^(-1) A^T, and step-by-step Gram-Schmidt orthogonalization algorithm.',
    keyTimestamps: [
      { time: '00:00', title: 'Orthogonal Subspaces & Direct Sums' },
      { time: '18:50', title: 'Deriving the Projection Matrix P = A(A^T A)^-1 A^T' },
      { time: '37:10', title: 'Gram-Schmidt Algorithm: Step-by-Step Numerical' },
      { time: '52:40', title: 'QR Factorization Connection' }
    ],
    keyConcepts: [
      'Idempotent and symmetric projection matrices: P^2 = P, P^T = P',
      'Gram-Schmidt normalization formula: v_k - sum(proj_u_i(v_k))',
      'QR decomposition: A = Q * R'
    ],
    slidesPdf: 'Lecture04_Orthogonality_GramSchmidt.pdf'
  },
  {
    id: 'vid-mfml-05',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 1: Linear Algebra & Vector Spaces',
    topic: 'Fundamental Matrix Subspaces',
    title: 'Lecture 05: The Four Fundamental Subspaces & Rank-Nullity Theorem',
    instructor: 'Dr. A. Sen',
    duration: '56:15',
    durationMinutes: 56,
    dateRecorded: '31 Aug 2026',
    views: 158,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D05',
    description: 'Gilbert Strang’s big picture: Column Space C(A), Row Space C(A^T), Nullspace N(A), Left Nullspace N(A^T), and orthogonality relations.',
    keyTimestamps: [
      { time: '00:00', title: 'The Big Picture of Linear Algebra' },
      { time: '14:20', title: 'Row Space vs. Nullspace: N(A) = C(A^T)^perp' },
      { time: '29:40', title: 'Rank-Nullity Theorem: dim(C(A)) + dim(N(A)) = n' },
      { time: '44:10', title: 'Left Nullspace & Solvability of Ax = b' }
    ],
    keyConcepts: [
      'Fundamental Subspaces orthogonality theorem',
      'Rank-Nullity Theorem: rank(A) + nullity(A) = n',
      'Fredholm alternative for linear systems'
    ],
    slidesPdf: 'Lecture05_FourSubspaces_Sen.pdf'
  },
  {
    id: 'vid-mfml-06',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 2: Eigenvalues & Matrix Decompositions',
    topic: 'Eigenvalues & Diagonalization',
    title: 'Lecture 06: Characteristic Polynomials, Algebraic/Geometric Multiplicity & Diagonalization',
    instructor: 'Dr. A. Sen',
    duration: '61:40',
    durationMinutes: 62,
    dateRecorded: '04 Sep 2026',
    views: 198,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D06',
    description: 'Characteristic equation det(A - lambda*I) = 0, eigenspace dimensions, condition for diagonalizability A = P D P^(-1), and matrix powers.',
    keyTimestamps: [
      { time: '00:00', title: 'Eigenvalue Geometric Intuition' },
      { time: '15:10', title: 'Characteristic Polynomial & Trace/Determinant Properties' },
      { time: '32:45', title: 'Algebraic vs Geometric Multiplicity Defect' },
      { time: '48:30', title: 'Diagonalization A = P * Lambda * P^-1' }
    ],
    keyConcepts: [
      'Trace equals sum of eigenvalues; Determinant equals product',
      'Defective matrices (geometric multiplicity < algebraic multiplicity)',
      'Matrix exponentiation and Markov chain steady states'
    ],
    slidesPdf: 'Lecture06_Eigenvalues_Diagonalization.pdf'
  },
  {
    id: 'vid-mfml-07',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 2: Eigenvalues & Matrix Decompositions',
    topic: 'Symmetric Matrices & Spectral Theorem',
    title: 'Lecture 07: Real Spectral Theorem, Positive Semidefinite Matrices & Quadratic Forms',
    instructor: 'Dr. A. Sen',
    duration: '59:20',
    durationMinutes: 59,
    dateRecorded: '07 Sep 2026',
    views: 182,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D07',
    description: 'Why symmetric matrices have purely real eigenvalues and orthogonal eigenvectors; definition and tests of Positive Definite (PD/PSD) matrices via Sylvester’s criterion.',
    keyTimestamps: [
      { time: '00:00', title: 'Proof that Eigenvalues of Symmetric Real Matrices are Real' },
      { time: '18:40', title: 'Spectral Theorem: A = Q * Lambda * Q^T' },
      { time: '35:10', title: 'Quadratic Forms: x^T * A * x and Ellipsoids' },
      { time: '48:00', title: 'Sylvester’s Criterion: Leading Principal Minors' }
    ],
    keyConcepts: [
      'Orthogonal diagonalization of real symmetric matrices',
      'Positive Definiteness: x^T A x > 0 for all non-zero x',
      'Connection to covariance matrices in statistics and PCA'
    ],
    slidesPdf: 'Lecture07_SpectralTheorem_PSD.pdf'
  },
  {
    id: 'vid-mfml-08',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 2: Eigenvalues & Matrix Decompositions',
    topic: 'Singular Value Decomposition (SVD)',
    title: 'Lecture 08: SVD Construction A = U * Sigma * V^T & Geometric Meaning',
    instructor: 'Dr. A. Sen',
    duration: '66:15',
    durationMinutes: 66,
    dateRecorded: '11 Sep 2026',
    views: 215,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D08',
    description: 'Step-by-step derivation of SVD for arbitrary m x n rectangular matrices; singular values sigma_i = sqrt(lambda_i(A^T A)); geometric hyper-ellipsoid mapping.',
    keyTimestamps: [
      { time: '00:00', title: 'Why SVD Generalizes Diagonalization to Rectangular Matrices' },
      { time: '17:30', title: 'Derivation: A^T A and A A^T Eigendecompositions' },
      { time: '36:40', title: 'Right & Left Singular Vectors (V and U)' },
      { time: '53:10', title: 'Worked Numerical: Complete 3x2 Matrix SVD' }
    ],
    keyConcepts: [
      'Full SVD vs Compact/Economy SVD',
      'A = sum(sigma_i * u_i * v_i^T)',
      'Pseudo-inverse A^+ = V * Sigma^+ * U^T'
    ],
    slidesPdf: 'Lecture08_SVD_Foundations.pdf'
  },
  {
    id: 'vid-mfml-09',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 2: Eigenvalues & Matrix Decompositions',
    topic: 'Low-Rank Approximations & PCA',
    title: 'Lecture 09: Eckart-Young-Mirsky Theorem, Frobenius Norm & Truncated SVD',
    instructor: 'Dr. A. Sen',
    duration: '57:40',
    durationMinutes: 58,
    dateRecorded: '14 Sep 2026',
    views: 189,
    rating: 4.9,
    type: 'Lab Hands-on Demo',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D09',
    description: 'Eckart-Young Theorem proof: Truncated SVD yields the optimal rank-k approximation under spectral and Frobenius norms; image compression Python implementation.',
    keyTimestamps: [
      { time: '00:00', title: 'Matrix Norms: Spectral Norm vs Frobenius Norm' },
      { time: '15:20', title: 'Eckart-Young-Mirsky Theorem Formulation & Proof' },
      { time: '33:10', title: 'Energy Retention Ratio: sum(sigma_k^2) / sum(sigma_all^2)' },
      { time: '46:30', title: 'Python Demo: Grayscale Image Compression with NumPy' }
    ],
    keyConcepts: [
      'Rank-k approximation error: ||A - A_k||_2 = sigma_{k+1}',
      'Frobenius error: sqrt(sum_{i=k+1}^r sigma_i^2)',
      'Dimensionality reduction and latent semantic analysis'
    ],
    slidesPdf: 'Lecture09_EckartYoung_Compression.pdf'
  },
  {
    id: 'vid-mfml-10',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 3: Multivariate Calculus & Optimization',
    topic: 'Multivariate Calculus & Gradients',
    title: 'Lecture 10: Vector-Valued Calculus, Gradients, Jacobians & Directional Derivatives',
    instructor: 'Dr. A. Sen',
    duration: '54:15',
    durationMinutes: 54,
    dateRecorded: '18 Sep 2026',
    views: 177,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D10',
    description: 'Partial derivatives, gradient vector as direction of maximum ascent, Jacobian matrix of vector transformations, and chain rule in matrix calculus.',
    keyTimestamps: [
      { time: '00:00', title: 'Directional Derivatives & Formal Gradient Definition' },
      { time: '16:40', title: 'The Jacobian Matrix for Vector Functions f: R^n -> R^m' },
      { time: '31:10', title: 'Multivariate Chain Rule & Computational Graphs' },
      { time: '44:30', title: 'Matrix Calculus Identities: d(x^T A x)/dx = (A + A^T)x' }
    ],
    keyConcepts: [
      'Gradient direction: max D_v f(x) achieved when v = grad f / ||grad f||',
      'Jacobian matrix J_{ij} = df_i / dx_j',
      'Matrix calculus numerator layout conventions'
    ],
    slidesPdf: 'Lecture10_Gradients_Jacobians.pdf'
  },
  {
    id: 'vid-mfml-11',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 3: Multivariate Calculus & Optimization',
    topic: 'Hessian Matrix & Curvature',
    title: 'Lecture 11: The Hessian Matrix, Taylor Expansions & Second-Order Optimality',
    instructor: 'Dr. A. Sen',
    duration: '55:30',
    durationMinutes: 56,
    dateRecorded: '21 Sep 2026',
    views: 168,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D11',
    description: 'Multivariate Taylor series, symmetric Hessian matrix H(f), stationary points, local minima, local maxima, and saddle points via eigenvalue inspection.',
    keyTimestamps: [
      { time: '00:00', title: 'Second-Order Taylor Approximation' },
      { time: '14:20', title: 'Symmetry of Hessian (Schwarz Theorem)' },
      { time: '29:50', title: 'Classifying Critical Points: Positive Definite vs Saddle' },
      { time: '43:40', title: 'Ill-Conditioned Curvature & Condition Number of Hessian' }
    ],
    keyConcepts: [
      'f(x + delta) approx f(x) + grad^T delta + 1/2 delta^T H delta',
      'Stationary point classification: H > 0 (Local Min), H < 0 (Local Max), Indefinite (Saddle)',
      'Condition number kappa(H) = lambda_max / lambda_min'
    ],
    slidesPdf: 'Lecture11_Hessian_TaylorSeries.pdf'
  },
  {
    id: 'vid-mfml-12',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 4: Optimization Algorithms & Duality',
    topic: 'Gradient Descent & Convergence',
    title: 'Lecture 12: Gradient Descent Analysis, Lipschitz Smoothness & Learning Rate Bounds',
    instructor: 'Dr. A. Sen',
    duration: '62:00',
    durationMinutes: 62,
    dateRecorded: '25 Sep 2026',
    views: 204,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D12',
    description: 'Convergence rates for L-Lipschitz smooth and mu-strongly convex functions; step size upper bound eta < 2/L; Polyak momentum and Nesterov acceleration.',
    keyTimestamps: [
      { time: '00:00', title: 'Gradient Descent Iterative Update Rule' },
      { time: '17:15', title: 'L-Lipschitz Continuous Gradients' },
      { time: '34:40', title: 'Descent Lemma & Step Size Condition eta <= 1/L' },
      { time: '49:10', title: 'Momentum Mechanics: Damping Oscillations in Ravines' }
    ],
    keyConcepts: [
      'Descent Lemma: f(x_{t+1}) <= f(x_t) - eta(1 - L*eta/2) ||grad f||^2',
      'Linear convergence rate for strongly convex objectives',
      'Heavy-ball momentum update equations'
    ],
    slidesPdf: 'Lecture12_GradientDescent_Convergence.pdf'
  },
  {
    id: 'vid-mfml-13',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 4: Optimization Algorithms & Duality',
    topic: 'Convex Analysis & Jensen Inequality',
    title: 'Lecture 13: Convex Sets, Epigraphs, Subgradients & Jensen’s Inequality',
    instructor: 'Dr. A. Sen',
    duration: '58:10',
    durationMinutes: 58,
    dateRecorded: '28 Sep 2026',
    views: 173,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D13',
    description: 'Convex set operations, epigraph characterization, first-order and second-order convexity conditions, subgradients for non-smooth functions (L1 norm), and Jensen’s inequality.',
    keyTimestamps: [
      { time: '00:00', title: 'Convex Sets: Affine Sets, Cones & Hyperplanes' },
      { time: '16:30', title: 'First-Order Convexity: f(y) >= f(x) + grad f(x)^T (y - x)' },
      { time: '32:20', title: 'Jensen’s Inequality: f(E[X]) <= E[f(X)] with Proof' },
      { time: '46:00', title: 'Subgradient Calculus for Lasso L1-Penalty' }
    ],
    keyConcepts: [
      'Epigraph epi(f) is a convex set iff f is a convex function',
      'Jensen’s inequality application in EM algorithm and KL divergence',
      'Subdifferential of |x| at x=0 is the interval [-1, 1]'
    ],
    slidesPdf: 'Lecture13_ConvexAnalysis_Jensen.pdf'
  },
  {
    id: 'vid-mfml-14',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 4: Optimization Algorithms & Duality',
    topic: 'KKT Conditions & Constrained Optimization',
    title: 'Lecture 14: Karush-Kuhn-Tucker (KKT) Necessary & Sufficient Conditions',
    instructor: 'Dr. A. Sen',
    duration: '67:30',
    durationMinutes: 68,
    dateRecorded: '02 Oct 2026',
    views: 226,
    rating: 5.0,
    type: 'Exam Masterclass',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F112-D14',
    description: 'Lagrangian formulation L(x, lambda, nu); Primal feasibility, Dual feasibility, Complementary slackness, and Stationarity conditions; complete worked quadratic program.',
    keyTimestamps: [
      { time: '00:00', title: 'Equality Constraints: Lagrange Multipliers' },
      { time: '18:40', title: 'Inequality Constraints & The 4 KKT Conditions' },
      { time: '37:10', title: 'Complementary Slackness: lambda_i * g_i(x) = 0' },
      { time: '52:30', title: 'Complete Worked Numerical: Constrained QP Solution' }
    ],
    keyConcepts: [
      'Stationarity: grad L = grad f + sum(lambda_i grad g_i) + sum(nu_j grad h_j) = 0',
      'Dual feasibility: lambda_i >= 0',
      'Complementary slackness: active vs inactive constraints'
    ],
    slidesPdf: 'Lecture14_KKT_Conditions_Masterclass.pdf'
  },
  {
    id: 'vid-mfml-15',
    courseCode: 'BITS F112',
    courseName: 'Mathematical Foundations for ML',
    module: 'Module 4: Optimization Algorithms & Duality',
    topic: 'Lagrangian Duality & Slater Condition',
    title: 'Lecture 15: Strong Duality, Slater’s Constraint Qualification & SVM Dual',
    instructor: 'Dr. A. Sen',
    duration: '64:00',
    durationMinutes: 64,
    dateRecorded: '08 Nov 2026',
    views: 145,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 95,
    linkedNoteId: 'BITS-F112-D15',
    description: 'Lagrange dual function g(lambda, nu), weak duality, duality gap, Slater’s condition guaranteeing strong duality, and explicit derivation of the Support Vector Machine dual objective.',
    keyTimestamps: [
      { time: '00:00', title: 'Primal Minimax Problem vs Dual Maximin Problem' },
      { time: '19:20', title: 'Weak Duality: d* <= p* Always Holds' },
      { time: '34:50', title: 'Slater’s Condition for Zero Duality Gap' },
      { time: '49:30', title: 'Formulating the Hard-Margin SVM Dual Objective' }
    ],
    keyConcepts: [
      'Dual function g(lambda, nu) is always concave, regardless of primal convexity',
      'Slater’s condition: Strict interior point exists (g_i(x) < 0)',
      'Dual formulation enables the kernel trick in machine learning'
    ],
    slidesPdf: 'Lecture15_LagrangianDuality_Slater.pdf'
  },

  // ==========================================
  // BITS F111: INTRODUCTION TO STATISTICAL METHODS
  // ==========================================
  {
    id: 'vid-stats-01',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 1: Probability Theory & Distributions',
    topic: 'Axiomatic Probability & Bayes Rule',
    title: 'Lecture 01: Sample Spaces, Conditional Probability & Bayes’ Theorem Applications',
    instructor: 'Prof. R. Sharma',
    duration: '53:15',
    durationMinutes: 53,
    dateRecorded: '18 Aug 2026',
    views: 179,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D01',
    description: 'Kolmogorov axioms of probability, conditional probability P(A|B), law of total probability, and Bayes rule with medical diagnostic false positive paradox.',
    keyTimestamps: [
      { time: '00:00', title: 'Sample Spaces, Events & Kolmogorov Axioms' },
      { time: '15:10', title: 'Conditional Probability & Independent Events' },
      { time: '31:40', title: 'Law of Total Probability' },
      { time: '44:00', title: 'Bayes Theorem Numerical: Medical Diagnostic Testing' }
    ],
    keyConcepts: [
      'P(A|B) = P(A cap B) / P(B)',
      'Bayes Formula: P(H|E) = P(E|H) * P(H) / P(E)',
      'Base rate fallacy in Bayesian reasoning'
    ],
    slidesPdf: 'Lecture01_BayesTheorem_Sharma.pdf'
  },
  {
    id: 'vid-stats-02',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 1: Probability Theory & Distributions',
    topic: 'Discrete Random Variables',
    title: 'Lecture 02: Probability Mass Functions, Bernoulli, Binomial & Poisson Processes',
    instructor: 'Prof. R. Sharma',
    duration: '57:00',
    durationMinutes: 57,
    dateRecorded: '22 Aug 2026',
    views: 164,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D02',
    description: 'Definition of discrete random variables, PMF, expectation and variance properties, Binomial distribution derivation, and Poisson approximation for rare events.',
    keyTimestamps: [
      { time: '00:00', title: 'Random Variables: Mapping Outcomes to Numbers' },
      { time: '14:30', title: 'Expectation E[X] and Variance Var(X) Properties' },
      { time: '30:20', title: 'Binomial Distribution: B(n, p) Formula & Properties' },
      { time: '45:10', title: 'Poisson Distribution: Rare Event Rate Parameter lambda' }
    ],
    keyConcepts: [
      'Linearity of Expectation: E[aX + b] = aE[X] + b',
      'Binomial: E[X] = np, Var(X) = np(1-p)',
      'Poisson limit of Binomial as n -> inf, p -> 0, np = lambda'
    ],
    slidesPdf: 'Lecture02_DiscreteDistributions_Sharma.pdf'
  },
  {
    id: 'vid-stats-03',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 1: Probability Theory & Distributions',
    topic: 'Continuous Random Variables & Gaussian',
    title: 'Lecture 03: Probability Density Functions, Normal Distribution & CLT',
    instructor: 'Prof. R. Sharma',
    duration: '62:30',
    durationMinutes: 63,
    dateRecorded: '25 Aug 2026',
    views: 205,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D03',
    description: 'Continuous random variables, PDF integral constraints, Gaussian bell curve equation, Z-score standardization, and empirical 68-95-99.7 rule.',
    keyTimestamps: [
      { time: '00:00', title: 'PDF vs CDF for Continuous Variables' },
      { time: '18:40', title: 'Normal Distribution: Gaussian Integral & Parameters mu, sigma' },
      { time: '36:15', title: 'Standardization Z = (X - mu) / sigma' },
      { time: '49:50', title: 'Central Limit Theorem (CLT) Simulation' }
    ],
    keyConcepts: [
      'Normal PDF: 1/(sigma * sqrt(2pi)) * exp(-(x - mu)^2 / (2sigma^2))',
      'Central Limit Theorem: Sum of independent RVs converges to Gaussian',
      'Z-table probability lookups and tail integrals'
    ],
    slidesPdf: 'Lecture03_Normal_CLT_Sharma.pdf'
  },
  {
    id: 'vid-stats-04',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 1: Probability Theory & Distributions',
    topic: 'Joint Distributions & Covariance',
    title: 'Lecture 04: Joint, Marginal & Conditional Distributions, Covariance Matrix',
    instructor: 'Prof. R. Sharma',
    duration: '55:20',
    durationMinutes: 55,
    dateRecorded: '29 Aug 2026',
    views: 159,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D04',
    description: 'Multivariate distributions, marginalizing joint probabilities, conditional expectation, Pearson correlation coefficient rho, and constructing covariance matrices.',
    keyTimestamps: [
      { time: '00:00', title: 'Joint PDF f(x, y) & Double Integrals' },
      { time: '16:00', title: 'Marginalization: f_X(x) = int f(x, y) dy' },
      { time: '32:10', title: 'Covariance Cov(X, Y) = E[XY] - E[X]E[Y]' },
      { time: '44:40', title: 'Pearson Correlation Coefficient r in [-1, 1]' }
    ],
    keyConcepts: [
      'Independence implies Cov(X, Y) = 0, but zero covariance does not imply independence',
      'Covariance Matrix Sigma is symmetric and positive semi-definite',
      'Bivariate Gaussian distribution contour ellipses'
    ],
    slidesPdf: 'Lecture04_JointDistributions_Covariance.pdf'
  },
  {
    id: 'vid-stats-05',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 2: Sampling Distributions & Estimation',
    topic: 'Sampling Distributions: t, Chi-Square, F',
    title: 'Lecture 05: Chi-Square, Student’s t, and Snedecor’s F Distributions',
    instructor: 'Prof. R. Sharma',
    duration: '59:10',
    durationMinutes: 59,
    dateRecorded: '01 Sep 2026',
    views: 188,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D05',
    description: 'Degrees of freedom, sum of squared standard normals yielding Chi-Square, ratio of normal to chi-square yielding Student’s t, and ratio of chi-squares yielding F.',
    keyTimestamps: [
      { time: '00:00', title: 'Sample Statistics vs Population Parameters' },
      { time: '17:30', title: 'Chi-Square Distribution with k Degrees of Freedom' },
      { time: '33:45', title: 'Student’s t-Distribution: Heavy Tails & Small Samples' },
      { time: '47:20', title: 'Snedecor’s F-Distribution for Ratio of Variances' }
    ],
    keyConcepts: [
      'Sample variance distribution: (n - 1)S^2 / sigma^2 ~ ChiSq(n - 1)',
      't-statistic: t = (X_bar - mu) / (S / sqrt(n)) ~ t(n - 1)',
      'F-statistic: F = (S_1^2 / sigma_1^2) / (S_2^2 / sigma_2^2)'
    ],
    slidesPdf: 'Lecture05_SamplingDistributions.pdf'
  },
  {
    id: 'vid-stats-06',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 2: Sampling Distributions & Estimation',
    topic: 'Maximum Likelihood Estimation (MLE)',
    title: 'Lecture 06: Likelihood Functions, Log-Likelihood & Fisher Information',
    instructor: 'Prof. R. Sharma',
    duration: '64:45',
    durationMinutes: 65,
    dateRecorded: '05 Sep 2026',
    views: 212,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D06',
    description: 'Constructing likelihood L(theta|x) under i.i.d. assumptions, log-likelihood optimization, analytical MLE derivations for Bernoulli, Gaussian, and Poisson.',
    keyTimestamps: [
      { time: '00:00', title: 'Likelihood vs Probability: The Conceptual Shift' },
      { time: '18:15', title: 'Log-Likelihood Simplification of Products into Sums' },
      { time: '35:40', title: 'MLE for Gaussian mu and sigma^2 (Sample Variance Bias)' },
      { time: '51:00', title: 'Fisher Information Matrix & Cramer-Rao Lower Bound' }
    ],
    keyConcepts: [
      'Score function S(theta) = d/dtheta log L(theta)',
      'MLE invariance principle under monotonic transformations',
      'Unbiasedness of mu_MLE; asymptotic efficiency of MLE'
    ],
    slidesPdf: 'Lecture06_MLE_FisherInfo.pdf'
  },
  {
    id: 'vid-stats-07',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 2: Sampling Distributions & Estimation',
    topic: 'Confidence Intervals',
    title: 'Lecture 07: Confidence Intervals for Population Mean, Proportion & Difference of Means',
    instructor: 'Prof. R. Sharma',
    duration: '51:40',
    durationMinutes: 52,
    dateRecorded: '08 Sep 2026',
    views: 167,
    rating: 4.8,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D07',
    description: 'Frequentist interpretation of confidence intervals (1 - alpha), margin of error, Z-intervals vs t-intervals, and pooled standard errors for two populations.',
    keyTimestamps: [
      { time: '00:00', title: 'What a 95% Confidence Interval Really Means' },
      { time: '14:20', title: 'Known Variance (Z-interval) vs Unknown Variance (t-interval)' },
      { time: '29:40', title: 'Confidence Intervals for Population Proportion p' },
      { time: '41:10', title: 'Two-Sample Difference in Means CI' }
    ],
    keyConcepts: [
      'Margin of error E = z_{alpha/2} * (sigma / sqrt(n))',
      'Sample size determination for target margin of error',
      'Interpretation: 95% of constructed intervals contain true parameter'
    ],
    slidesPdf: 'Lecture07_ConfidenceIntervals.pdf'
  },
  {
    id: 'vid-stats-08',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 3: Hypothesis Testing & ANOVA',
    topic: 'Hypothesis Testing Framework',
    title: 'Lecture 08: Null/Alternative Hypotheses, Type I/II Errors, Power & p-Values',
    instructor: 'Prof. R. Sharma',
    duration: '60:15',
    durationMinutes: 60,
    dateRecorded: '12 Sep 2026',
    views: 195,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D08',
    description: 'Formal Neyman-Pearson hypothesis testing setup, alpha significance level, beta Type II error rate, test power (1 - beta), one-tailed vs two-tailed tests.',
    keyTimestamps: [
      { time: '00:00', title: 'Formulating H_0 and H_1 Correctly' },
      { time: '16:30', title: 'Type I Error (False Alarm) vs Type II Error (Miss)' },
      { time: '32:45', title: 'p-Value Definition & Decision Rules' },
      { time: '47:20', title: 'Worked Example: Z-test for Process Quality Control' }
    ],
    keyConcepts: [
      'p-value: Probability of observing data at least as extreme under H_0',
      'Decision rule: Reject H_0 if p-value <= alpha',
      'Tradeoff between significance level alpha and statistical power'
    ],
    slidesPdf: 'Lecture08_HypothesisTesting_Fundamentals.pdf'
  },
  {
    id: 'vid-stats-09',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 3: Hypothesis Testing & ANOVA',
    topic: 'Two-Sample Tests & Paired t-Test',
    title: 'Lecture 09: Independent Two-Sample t-Test vs. Paired t-Test with Python SciPy',
    instructor: 'Prof. R. Sharma',
    duration: '56:30',
    durationMinutes: 57,
    dateRecorded: '15 Sep 2026',
    views: 181,
    rating: 4.9,
    type: 'Lab Hands-on Demo',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D09',
    description: 'When to use paired vs unpaired tests; Welch’s t-test for unequal variances; Python scipy.stats.ttest_ind and ttest_rel implementations with data analysis.',
    keyTimestamps: [
      { time: '00:00', title: 'Independent Samples vs Paired / Repeated Measures' },
      { time: '17:10', title: 'Pooled Variance vs Welch’s Satterthwaite Approximation' },
      { time: '34:00', title: 'Paired t-Test: Reducing Variance via Differencing' },
      { time: '46:30', title: 'SciPy Code Walkthrough & Interpretation' }
    ],
    keyConcepts: [
      'Paired test converts 2-sample problem to 1-sample on differences d_i',
      'Welch t-test eliminates equal variance assumption',
      'Effect size reporting: Cohen’s d'
    ],
    slidesPdf: 'Lecture09_TwoSampleTests_SciPy.pdf'
  },
  {
    id: 'vid-stats-10',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 3: Hypothesis Testing & ANOVA',
    topic: 'Analysis of Variance (ANOVA)',
    title: 'Lecture 10: One-Way & Two-Way ANOVA, Sum of Squares Partitioning & F-Test',
    instructor: 'Prof. R. Sharma',
    duration: '65:10',
    durationMinutes: 65,
    dateRecorded: '19 Sep 2026',
    views: 202,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D10',
    description: 'Why repeated t-tests inflate family-wise error rate; total sum of squares decomposition SST = SSB + SSW; constructing the complete ANOVA summary table.',
    keyTimestamps: [
      { time: '00:00', title: 'Why Not Multiple t-Tests? Alpha Inflation: 1 - (1-alpha)^k' },
      { time: '18:20', title: 'SST = SS_Between + SS_Within Derivation' },
      { time: '37:45', title: 'Mean Squares MSB, MSW and the F-Ratio' },
      { time: '53:10', title: 'Post-hoc Tukey HSD Test for Pairwise Differences' }
    ],
    keyConcepts: [
      'F-statistic = MSB / MSW ~ F(k - 1, N - k)',
      'ANOVA assumptions: Normality, Homoskedasticity, Independence',
      'Interaction effects in Two-Way ANOVA'
    ],
    slidesPdf: 'Lecture10_ANOVA_Partitioning.pdf'
  },
  {
    id: 'vid-stats-11',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Regression Analysis & Diagnostics',
    topic: 'Simple Linear Regression (OLS)',
    title: 'Lecture 11: Ordinary Least Squares (OLS) Derivations, Gauss-Markov Theorem',
    instructor: 'Prof. R. Sharma',
    duration: '58:40',
    durationMinutes: 59,
    dateRecorded: '22 Sep 2026',
    views: 190,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D11',
    description: 'Simple linear regression model Y = beta_0 + beta_1*X + epsilon; minimizing residual sum of squares; derivation of beta_1 = Cov(X, Y) / Var(X); R-squared coefficient.',
    keyTimestamps: [
      { time: '00:00', title: 'The Regression Problem & OLS Objective' },
      { time: '16:45', title: 'Calculus Derivation of Normal Equations' },
      { time: '33:10', title: 'Gauss-Markov Theorem: BLUE Estimators' },
      { time: '46:30', title: 'Coefficient of Determination R^2 = SSR / SST' }
    ],
    keyConcepts: [
      'Slope beta_1 = sum((x_i - x_bar)(y_i - y_bar)) / sum((x_i - x_bar)^2)',
      'Residuals sum to zero: sum(e_i) = 0 and sum(x_i * e_i) = 0',
      'Gauss-Markov: OLS is Best Linear Unbiased Estimator'
    ],
    slidesPdf: 'Lecture11_SimpleLinearRegression_OLS.pdf'
  },
  {
    id: 'vid-stats-12',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Regression Analysis & Diagnostics',
    topic: 'Multiple Linear Regression & Matrix Form',
    title: 'Lecture 12: Multiple Linear Regression in Matrix Form beta_hat = (X^T X)^(-1) X^T Y',
    instructor: 'Prof. R. Sharma',
    duration: '63:25',
    durationMinutes: 63,
    dateRecorded: '26 Sep 2026',
    views: 218,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D12',
    description: 'Matrix formulation of multivariate regression; design matrix X; normal equations X^T X beta = X^T Y; covariance matrix of beta_hat = sigma^2 (X^T X)^(-1).',
    keyTimestamps: [
      { time: '00:00', title: 'General Linear Model Y = X * beta + epsilon' },
      { time: '18:50', title: 'Matrix Vector Calculus Derivation of beta_hat' },
      { time: '37:15', title: 'Sampling Distribution: beta_hat ~ N(beta, sigma^2 (X^T X)^-1)' },
      { time: '51:00', title: 'Adjusted R^2 Penalizing Additional Features' }
    ],
    keyConcepts: [
      'Hat matrix H = X(X^T X)^-1 X^T projects Y onto column space of X',
      'Residual vector e = (I - H) Y',
      'Adjusted R^2 formula: 1 - [(1 - R^2)(n - 1) / (n - p - 1)]'
    ],
    slidesPdf: 'Lecture12_MultipleRegression_Matrix.pdf'
  },
  {
    id: 'vid-stats-13',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Regression Analysis & Diagnostics',
    topic: 'Multicollinearity & VIF',
    title: 'Lecture 13: Multicollinearity Detection, Variance Inflation Factor (VIF) & Ridge Remedy',
    instructor: 'Prof. R. Sharma',
    duration: '54:50',
    durationMinutes: 55,
    dateRecorded: '29 Sep 2026',
    views: 174,
    rating: 4.8,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D13',
    description: 'Causes and symptoms of multicollinearity in regressions; Variance Inflation Factor VIF_j = 1 / (1 - R_j^2); condition number of correlation matrix; remedies.',
    keyTimestamps: [
      { time: '00:00', title: 'What is Multicollinearity & Why Does It Inflate Standard Errors?' },
      { time: '16:20', title: 'Mathematical Derivation of VIF_j = 1 / (1 - R_j^2)' },
      { time: '31:40', title: 'Diagnostic Thresholds: VIF > 5 or 10 Rule of Thumb' },
      { time: '44:10', title: 'Remedies: Feature Elimination, PCA & Ridge Regularization' }
    ],
    keyConcepts: [
      'Var(beta_j) = sigma^2 / (sum(x_ij - x_bar_j)^2) * VIF_j',
      'Near-singular X^T X matrix causes numerical instability',
      'High R^2 paired with non-significant individual t-tests is a hallmark sign'
    ],
    slidesPdf: 'Lecture13_Multicollinearity_VIF.pdf'
  },
  {
    id: 'vid-stats-14',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Regression Analysis & Diagnostics',
    topic: 'Residual Diagnostics & Heteroskedasticity',
    title: 'Lecture 14: Residual Diagnostic Plots, Breusch-Pagan Test & Q-Q Plots',
    instructor: 'Prof. R. Sharma',
    duration: '57:15',
    durationMinutes: 57,
    dateRecorded: '18 Oct 2026',
    views: 161,
    rating: 4.9,
    type: 'Lab Hands-on Demo',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F111-D14',
    description: 'Verifying regression assumptions via residuals vs fitted plots; Q-Q normality plots; Breusch-Pagan test for heteroskedasticity; Durbin-Watson autocorrelation test.',
    keyTimestamps: [
      { time: '00:00', title: 'The 4 Core Assumptions of Linear Regression (LINE)' },
      { time: '15:30', title: 'Residuals vs Fitted Values (Funnel Shape Detection)' },
      { time: '31:00', title: 'Quantile-Quantile (Q-Q) Plot Mechanics' },
      { time: '44:20', title: 'Breusch-Pagan Test & White Robust Standard Errors' }
    ],
    keyConcepts: [
      'Heteroskedasticity: non-constant error variance Var(epsilon_i) = sigma_i^2',
      'Cook’s distance and leverage points identification',
      'Box-Cox power transformations for stabilizing variance'
    ],
    slidesPdf: 'Lecture14_ResidualDiagnostics_BreuschPagan.pdf'
  },
  {
    id: 'vid-stats-15',
    courseCode: 'BITS F111',
    courseName: 'Introduction to Statistical Methods',
    module: 'Module 4: Regression Analysis & Diagnostics',
    topic: 'Bayesian Parameter Estimation',
    title: 'Lecture 15: Prior, Likelihood, Posterior & Conjugate Priors (Beta-Binomial & Normal)',
    instructor: 'Prof. R. Sharma',
    duration: '66:00',
    durationMinutes: 66,
    dateRecorded: '04 Nov 2026',
    views: 153,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 90,
    linkedNoteId: 'BITS-F111-D15',
    description: 'Bayesian paradigm: Treating parameters as random variables; conjugate prior families; Beta-Binomial updating formulas; Maximum A Posteriori (MAP) estimation.',
    keyTimestamps: [
      { time: '00:00', title: 'Frequentist vs Bayesian Philosophy' },
      { time: '18:30', title: 'Posterior propto Likelihood times Prior' },
      { time: '36:10', title: 'Conjugate Analysis: Beta Prior + Binomial Data = Beta Posterior' },
      { time: '52:00', title: 'MAP Estimation vs Bayesian Posterior Mean' }
    ],
    keyConcepts: [
      'Beta(alpha + k, beta + n - k) updating rule',
      'MAP estimator as regularized maximum likelihood',
      'Credible intervals vs frequentist confidence intervals'
    ],
    slidesPdf: 'Lecture15_BayesianInference_Conjugate.pdf'
  },

  // ==========================================
  // BITS F113: MACHINE LEARNING
  // ==========================================
  {
    id: 'vid-ml-01',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 1: Linear Models & Supervised Learning',
    topic: 'Introduction & Problem Formulation',
    title: 'Lecture 01: Machine Learning Taxonomy, Supervised Setup & Loss Functions',
    instructor: 'Dr. K. Patel',
    duration: '51:30',
    durationMinutes: 52,
    dateRecorded: '19 Aug 2026',
    views: 220,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D01',
    description: 'Tom Mitchell’s ML definition, features, labels, hypothesis spaces, empirical risk minimization (ERM), Mean Squared Error (MSE), and 0-1 loss vs convex surrogates.',
    keyTimestamps: [
      { time: '00:00', title: 'What is Learning? Task, Performance, Experience' },
      { time: '15:20', title: 'Supervised vs Unsupervised vs Reinforcement Learning' },
      { time: '29:40', title: 'Empirical Risk Minimization & Convex Loss Functions' },
      { time: '42:10', title: 'Train, Validation, Test Splits & Data Leakage Prevention' }
    ],
    keyConcepts: [
      'Empirical Risk: R_emp(h) = 1/n sum L(h(x_i), y_i)',
      'Convex surrogates enable efficient global optimization',
      'Cross-validation k-fold strategies'
    ],
    slidesPdf: 'Lecture01_ML_Taxonomy_Patel.pdf'
  },
  {
    id: 'vid-ml-02',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 1: Linear Models & Supervised Learning',
    topic: 'Linear Regression & Normal Equations',
    title: 'Lecture 02: Univariate & Multivariate Linear Regression, Batch vs SGD',
    instructor: 'Dr. K. Patel',
    duration: '58:20',
    durationMinutes: 58,
    dateRecorded: '22 Aug 2026',
    views: 196,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D02',
    description: 'Linear predictors, gradient descent on MSE cost function, comparison of Batch Gradient Descent, Mini-Batch, and Stochastic Gradient Descent (SGD).',
    keyTimestamps: [
      { time: '00:00', title: 'Hypothesis Function h_theta(x) = theta^T x' },
      { time: '17:10', title: 'Gradient Descent Vectorized Update Equations' },
      { time: '34:00', title: 'Batch vs Stochastic vs Mini-Batch GD Tradeoffs' },
      { time: '48:30', title: 'Feature Scaling: Min-Max vs Z-Score Normalization' }
    ],
    keyConcepts: [
      'Vectorized MSE: J(theta) = 1/(2m) ||X theta - y||^2',
      'SGD computational complexity O(1) per step vs Batch O(m)',
      'Feature scaling ensures circular cost function contours'
    ],
    slidesPdf: 'Lecture02_LinearRegression_SGD.pdf'
  },
  {
    id: 'vid-ml-03',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 1: Linear Models & Supervised Learning',
    topic: 'Regularization: Ridge & Lasso',
    title: 'Lecture 03: Bias-Variance Tradeoff, L2 Ridge, L1 Lasso & Sparsity Proof',
    instructor: 'Dr. K. Patel',
    duration: '64:10',
    durationMinutes: 64,
    dateRecorded: '26 Aug 2026',
    views: 235,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D03',
    description: 'Underfitting vs Overfitting; mathematical decomposition of generalization error into Bias^2 + Variance + Irreducible Error; geometric reason why L1 Lasso produces exact zero coefficients.',
    keyTimestamps: [
      { time: '00:00', title: 'Bias-Variance Mathematical Decomposition' },
      { time: '19:40', title: 'Ridge Regression: L2 Penalty & Analytical Solution (X^T X + lambda I)^-1' },
      { time: '38:15', title: 'Lasso Regression: L1 Penalty & Coordinate Descent' },
      { time: '51:30', title: 'Geometric Diamond vs Sphere Contour Proof of Sparsity' }
    ],
    keyConcepts: [
      'Expected test MSE = Bias^2(f_hat) + Var(f_hat) + sigma_epsilon^2',
      'Ridge shrinks weights toward zero but never sets them to exact zero',
      'Lasso diamond corner intersections produce sparse models'
    ],
    slidesPdf: 'Lecture03_Ridge_Lasso_Sparsity.pdf'
  },
  {
    id: 'vid-ml-04',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 1: Linear Models & Supervised Learning',
    topic: 'Logistic Regression & Classification',
    title: 'Lecture 04: Logistic Regression, Binary Cross-Entropy Loss & Decision Boundaries',
    instructor: 'Dr. K. Patel',
    duration: '60:45',
    durationMinutes: 61,
    dateRecorded: '29 Aug 2026',
    views: 208,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D04',
    description: 'Sigmoid activation function mapping real numbers to [0, 1]; log-odds logit transformation; derivation of Cross-Entropy loss from Bernoulli likelihood; gradient update rule.',
    keyTimestamps: [
      { time: '00:00', title: 'Why Linear Regression Fails on Classification' },
      { time: '16:20', title: 'The Sigmoid Function sigma(z) = 1 / (1 + e^-z)' },
      { time: '32:50', title: 'Binary Cross-Entropy (Log-Loss) Derivation via MLE' },
      { time: '47:30', title: 'Linear Decision Boundary Hyperplane theta^T x = 0' }
    ],
    keyConcepts: [
      'Log-odds log(p / (1 - p)) = theta^T x',
      'Cross-Entropy Loss: -[y log p + (1 - y) log(1 - p)]',
      'Gradient has identical form to linear regression: 1/m X^T (sigma(X theta) - y)'
    ],
    slidesPdf: 'Lecture04_LogisticRegression_Patel.pdf'
  },
  {
    id: 'vid-ml-05',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 1: Linear Models & Supervised Learning',
    topic: 'Classification Metrics & ROC-AUC',
    title: 'Lecture 05: Confusion Matrix, Precision-Recall, F1-Score & ROC-AUC Curves',
    instructor: 'Dr. K. Patel',
    duration: '56:00',
    durationMinutes: 56,
    dateRecorded: '02 Sep 2026',
    views: 187,
    rating: 4.9,
    type: 'Numerical Tutorial',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D05',
    description: 'Why accuracy is deceptive in imbalanced classes; Sensitivity (Recall), Specificity, Precision, F1-Score; plotting ROC curves and interpreting AUC as rank statistic.',
    keyTimestamps: [
      { time: '00:00', title: 'The Accuracy Paradox in Fraud / Cancer Detection' },
      { time: '15:10', title: 'Confusion Matrix: TP, FP, TN, FN Metrics' },
      { time: '30:30', title: 'Precision-Recall Tradeoff & Harmonic Mean F1' },
      { time: '44:00', title: 'ROC Curve (TPR vs FPR) & Area Under Curve (AUC)' }
    ],
    keyConcepts: [
      'Precision = TP / (TP + FP); Recall = TP / (TP + FN)',
      'F1 = 2 * (Precision * Recall) / (Precision + Recall)',
      'AUC = Probability that a random positive is ranked higher than a random negative'
    ],
    slidesPdf: 'Lecture05_ClassificationMetrics_ROCAUC.pdf'
  },
  {
    id: 'vid-ml-06',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 2: Tree-Based Models & Ensembles',
    topic: 'Decision Trees: ID3 & CART',
    title: 'Lecture 06: Decision Trees, Shannon Entropy, Information Gain & Gini Impurity',
    instructor: 'Dr. K. Patel',
    duration: '63:30',
    durationMinutes: 64,
    dateRecorded: '05 Sep 2026',
    views: 225,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D06',
    description: 'Recursive binary splitting in CART; Shannon entropy H(S); Information Gain IG(S, A); Gini impurity formula; cost complexity pruning with alpha penalty.',
    keyTimestamps: [
      { time: '00:00', title: 'Tree Induction via Recursive Greedy Splitting' },
      { time: '17:20', title: 'Shannon Entropy: H(S) = -sum p_i log_2(p_i)' },
      { time: '34:40', title: 'Information Gain & Gini Impurity: G = 1 - sum p_i^2' },
      { time: '50:10', title: 'Handling Continuous Features & Minimal Leaf Size Pruning' }
    ],
    keyConcepts: [
      'Gini impurity computation is faster (no logs required)',
      'Overfitting propensity of unpruned trees',
      'Cost Complexity Pruning: R_alpha(T) = R(T) + alpha * |T|'
    ],
    slidesPdf: 'Lecture06_DecisionTrees_CART.pdf'
  },
  {
    id: 'vid-ml-07',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 2: Tree-Based Models & Ensembles',
    topic: 'Ensemble Learning: Bagging & Random Forests',
    title: 'Lecture 07: Bootstrap Aggregation, Random Forests & Out-of-Bag (OOB) Evaluation',
    instructor: 'Dr. K. Patel',
    duration: '61:15',
    durationMinutes: 61,
    dateRecorded: '09 Sep 2026',
    views: 219,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D07',
    description: 'Wisdom of crowds; variance reduction via averaging B independent estimators: Var(X_bar) = sigma^2 / B; feature subsampling m = sqrt(p); OOB error estimation.',
    keyTimestamps: [
      { time: '00:00', title: 'Ensemble Philosophy: Condorcet Jury Theorem' },
      { time: '16:40', title: 'Bootstrap Sampling with Replacement (63.2% Unique)' },
      { time: '33:10', title: 'Random Forests: Decorrelating Trees via Random Subspaces' },
      { time: '48:30', title: 'Out-of-Bag (OOB) Validation as Built-in Cross-Validation' }
    ],
    keyConcepts: [
      'Tree correlation rho limits bagging variance reduction: rho * sigma^2 + (1 - rho)/B * sigma^2',
      'Feature subsampling m = floor(sqrt(p)) decorrelates individual trees',
      'Mean Decrease in Impurity (MDI) feature importance'
    ],
    slidesPdf: 'Lecture07_RandomForests_Bagging.pdf'
  },
  {
    id: 'vid-ml-08',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 2: Tree-Based Models & Ensembles',
    topic: 'Boosting: AdaBoost',
    title: 'Lecture 08: Adaptive Boosting (AdaBoost): Exponential Loss & Sample Weight Updating',
    instructor: 'Dr. K. Patel',
    duration: '59:40',
    durationMinutes: 60,
    dateRecorded: '12 Sep 2026',
    views: 194,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D08',
    description: 'Sequential ensemble paradigm; converting weak learners (decision stumps) into strong learners; exponential loss minimization; sample re-weighting mechanics.',
    keyTimestamps: [
      { time: '00:00', title: 'Bagging vs Boosting: Parallel vs Sequential Focus' },
      { time: '17:30', title: 'Weak Learner Error Rate epsilon_m & Learner Weight alpha_m' },
      { time: '35:20', title: 'Sample Weight Updating Rule: w_i * exp(alpha_m * I(y_i != h_m(x_i)))' },
      { time: '48:00', title: 'AdaBoost as Gradient Descent on Exponential Loss' }
    ],
    keyConcepts: [
      'Learner weight alpha_m = 1/2 ln((1 - epsilon_m) / epsilon_m)',
      'Exponential loss L(y, f(x)) = exp(-y f(x))',
      'Margin theory: AdaBoost continues to improve test error after 0 training error'
    ],
    slidesPdf: 'Lecture08_AdaBoost_Theory.pdf'
  },
  {
    id: 'vid-ml-09',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 2: Tree-Based Models & Ensembles',
    topic: 'Gradient Boosted Trees (GBDT) & XGBoost',
    title: 'Lecture 09: Gradient Boosting Machines, Second-Order Taylor Loss in XGBoost',
    instructor: 'Dr. K. Patel',
    duration: '68:00',
    durationMinutes: 68,
    dateRecorded: '16 Sep 2026',
    views: 242,
    rating: 5.0,
    type: 'Lab Hands-on Demo',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D09',
    description: 'Fitting trees to pseudo-residuals -grad L(y, f(x)); second-order Taylor expansion of arbitrary loss in XGBoost; tree complexity regularization gamma*T + 1/2 lambda*w^2.',
    keyTimestamps: [
      { time: '00:00', title: 'Functional Gradient Descent in Function Space' },
      { time: '19:40', title: 'Pseudo-Residuals for Arbitrary Differentiable Losses' },
      { time: '38:20', title: 'XGBoost Objective: First (g_i) and Second Order (h_i) Gradients' },
      { time: '55:10', title: 'Python XGBoost Tuning: learning_rate, max_depth, subsample' }
    ],
    keyConcepts: [
      'XGBoost optimal leaf weight: w_j* = -sum(g_i) / (sum(h_i) + lambda)',
      'Gain split metric: 1/2 [G_L^2/(H_L + lambda) + G_R^2/(H_R + lambda) - G^2/(H + lambda)] - gamma',
      'Shrinkage parameter eta prevents overfitting'
    ],
    slidesPdf: 'Lecture09_XGBoost_Architecture.pdf'
  },
  {
    id: 'vid-ml-10',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 3: Support Vector Machines & Kernels',
    topic: 'Support Vector Machines: Hard Margin',
    title: 'Lecture 10: Maximum Margin Hyperplane, Primal QP Formulation & Support Vectors',
    instructor: 'Dr. K. Patel',
    duration: '62:20',
    durationMinutes: 62,
    dateRecorded: '19 Sep 2026',
    views: 201,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D10',
    description: 'Geometric margin definition; canonical hyperplane constraint y_i(w^T x_i + b) >= 1; maximizing margin 2 / ||w|| via minimizing 1/2 ||w||^2; support vector sparsity.',
    keyTimestamps: [
      { time: '00:00', title: 'Geometric Margin of a Separating Hyperplane' },
      { time: '18:10', title: 'Formulating the Quadratic Program: min 1/2 ||w||^2 s.t. constraints' },
      { time: '35:45', title: 'Lagrangian Formulation & KKT Complementary Slackness' },
      { time: '49:30', title: 'Why Only Support Vectors (alpha_i > 0) Determine the Boundary' }
    ],
    keyConcepts: [
      'Margin distance gamma = 2 / ||w||',
      'Support vectors lie directly on margin boundaries: y_i(w^T x_i + b) = 1',
      'Robustness against non-support vector data perturbations'
    ],
    slidesPdf: 'Lecture10_SVM_HardMargin.pdf'
  },
  {
    id: 'vid-ml-11',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 3: Support Vector Machines & Kernels',
    topic: 'Soft Margin SVM & Slack Variables',
    title: 'Lecture 11: Soft Margin SVM, Slack Variables xi_i, C Parameter & Hinge Loss',
    instructor: 'Dr. K. Patel',
    duration: '57:50',
    durationMinutes: 58,
    dateRecorded: '23 Sep 2026',
    views: 185,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D11',
    description: 'Handling non-separable data with slack variables xi_i >= 0; cost parameter C balancing margin width vs margin violations; Hinge loss L(y, f(x)) = max(0, 1 - y*f(x)).',
    keyTimestamps: [
      { time: '00:00', title: 'Non-Separable Datasets & Outlier Sensitivity' },
      { time: '16:30', title: 'Introducing Slack Variables: y_i(w^T x_i + b) >= 1 - xi_i' },
      { time: '32:00', title: 'The Regularization Hyperparameter C: Bias-Variance Role' },
      { time: '45:15', title: 'SVM as Regularized Hinge Loss Minimization' }
    ],
    keyConcepts: [
      'Box constraints on dual multipliers: 0 <= alpha_i <= C',
      'Points with xi_i > 1 are misclassified; 0 < xi_i <= 1 are within margin',
      'Hinge loss flat region for y*f(x) >= 1 gives support vector sparsity'
    ],
    slidesPdf: 'Lecture11_SVM_SoftMargin_Hinge.pdf'
  },
  {
    id: 'vid-ml-12',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 3: Support Vector Machines & Kernels',
    topic: 'The Kernel Trick & Mercer Theorem',
    title: 'Lecture 12: Dual Formulation, Mercer Theorem, Polynomial & RBF Gaussian Kernels',
    instructor: 'Dr. K. Patel',
    duration: '66:40',
    durationMinutes: 67,
    dateRecorded: '25 Oct 2026',
    views: 228,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D12',
    description: 'Replacing inner products <x_i, x_j> with kernel function K(x_i, x_j); Mercer condition for valid positive semi-definite kernels; infinite-dimensional feature space of RBF kernel.',
    keyTimestamps: [
      { time: '00:00', title: 'The Curse of Dimensionality in Feature Mapping phi(x)' },
      { time: '19:10', title: 'The Kernel Trick: Computing <phi(x), phi(z)> Without Explicit Mapping' },
      { time: '37:40', title: 'Mercer’s Theorem & Gram Matrix Positive Definiteness' },
      { time: '52:15', title: 'Radial Basis Function (RBF) Kernel: K(x, z) = exp(-gamma ||x - z||^2)' }
    ],
    keyConcepts: [
      'RBF kernel corresponds to an infinite-dimensional polynomial expansion',
      'Gamma hyperparameter controls Gaussian bell radius and boundary curvature',
      'Gram matrix K_{ij} = K(x_i, x_j)'
    ],
    slidesPdf: 'Lecture12_KernelTrick_RBF.pdf'
  },
  {
    id: 'vid-ml-13',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Unsupervised Learning & Neural Networks',
    topic: 'K-Means & Hierarchical Clustering',
    title: 'Lecture 13: K-Means Lloyd’s Algorithm, Inertia, Elbow Method & Silhouette Scores',
    instructor: 'Dr. K. Patel',
    duration: '54:30',
    durationMinutes: 55,
    dateRecorded: '30 Sep 2026',
    views: 178,
    rating: 4.8,
    type: 'Lab Hands-on Demo',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D13',
    description: 'Unsupervised partitioning; K-Means objective (Within-Cluster Sum of Squares); Lloyd’s alternating minimization; K-Means++ initialization; Silhouette coefficient analysis.',
    keyTimestamps: [
      { time: '00:00', title: 'Unsupervised Cluster Discovery Paradigm' },
      { time: '15:20', title: 'Lloyd’s Algorithm: Assignment Step & Update Step' },
      { time: '30:45', title: 'K-Means++ Smart Initialization Proof' },
      { time: '43:10', title: 'Evaluating Clusters: Elbow Curve vs Silhouette Analysis' }
    ],
    keyConcepts: [
      'K-Means guaranteed to converge to local minimum of WCSS',
      'K-Means++ samples initial centroids with probability proportional to D(x)^2',
      'Silhouette coefficient s = (b - a) / max(a, b) in [-1, 1]'
    ],
    slidesPdf: 'Lecture13_KMeans_Clustering.pdf'
  },
  {
    id: 'vid-ml-14',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Unsupervised Learning & Neural Networks',
    topic: 'Principal Component Analysis (PCA)',
    title: 'Lecture 14: Principal Component Analysis: Derivation via Variance Maximization & Projection',
    instructor: 'Dr. K. Patel',
    duration: '62:15',
    durationMinutes: 62,
    dateRecorded: '11 Oct 2026',
    views: 210,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D14',
    description: 'Dimensionality reduction; finding projection vector u maximizing Var(u^T X) subject to u^T u = 1; Rayleigh quotient formulation leading to covariance matrix eigenvectors.',
    keyTimestamps: [
      { time: '00:00', title: 'Data Preprocessing: Centering and Standardization' },
      { time: '17:40', title: 'Deriving PCA via Constrained Variance Maximization' },
      { time: '35:20', title: 'Rayleigh Quotient & Covariance Eigendecomposition' },
      { time: '50:00', title: 'Scree Plot & Cumulative Explained Variance Ratio' }
    ],
    keyConcepts: [
      'First principal component is eigenvector of Sigma corresponding to largest eigenvalue',
      'Orthogonality of subsequent principal components',
      'Dual derivation: Minimizing reconstruction error gives identical components'
    ],
    slidesPdf: 'Lecture14_PCA_Derivation.pdf'
  },
  {
    id: 'vid-ml-15',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Unsupervised Learning & Neural Networks',
    topic: 'Neural Networks & Backpropagation',
    title: 'Lecture 15: Multi-Layer Perceptrons, Activation Functions & The Backprop Algorithm',
    instructor: 'Dr. K. Patel',
    duration: '69:40',
    durationMinutes: 70,
    dateRecorded: '27 Sep 2026',
    views: 248,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F113-D15',
    description: 'From Perceptron to Deep Networks; Activation functions (Sigmoid, Tanh, ReLU, LeakyReLU); Forward pass matrix multiplication; Backpropagation chain-rule derivation.',
    keyTimestamps: [
      { time: '00:00', title: 'XOR Problem & Need for Multi-Layer Non-Linearity' },
      { time: '18:20', title: 'Activation Functions & Vanishing Gradient Problem' },
      { time: '36:45', title: 'The Vectorized Forward Pass Z = W A + b' },
      { time: '53:10', title: 'Full Backpropagation Derivation: delta_l = (W_{l+1}^T delta_{l+1}) * sigma_prime' }
    ],
    keyConcepts: [
      'Universal Approximation Theorem for MLPs',
      'Error term propagation delta_l across computational graphs',
      'Weight update rule: W_l := W_l - eta * (delta_l * A_{l-1}^T)'
    ],
    slidesPdf: 'Lecture15_NeuralNetworks_Backprop.pdf'
  },
  {
    id: 'vid-ml-16',
    courseCode: 'BITS F113',
    courseName: 'Machine Learning',
    module: 'Module 4: Unsupervised Learning & Neural Networks',
    topic: 'Model Interpretability: SHAP & LIME',
    title: 'Lecture 16: Explainable AI: Shapley Values, Kernel SHAP & Local Interpretable Models',
    instructor: 'Dr. K. Patel',
    duration: '61:30',
    durationMinutes: 62,
    dateRecorded: '09 Nov 2026',
    views: 162,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 80,
    linkedNoteId: 'BITS-F113-D16',
    description: 'Black-box model interpretability; cooperative game theory Shapley values; efficiency, symmetry, dummy, and additivity axioms; LIME local linear approximations.',
    keyTimestamps: [
      { time: '00:00', title: 'The Need for Explainability in High-Stakes ML' },
      { time: '18:00', title: 'Shapley Values from Cooperative Game Theory' },
      { time: '36:20', title: 'The 4 Shapley Axioms (Efficiency, Symmetry, Dummy, Additivity)' },
      { time: '50:40', title: 'SHAP Waterfall Plots and Feature Attribution in Trees' }
    ],
    keyConcepts: [
      'Shapley value phi_i sums marginal contributions over all feature subsets S',
      'TreeSHAP computes exact polynomial time Shapley values for tree ensembles',
      'LIME fits interpretable surrogate model locally around the prediction'
    ],
    slidesPdf: 'Lecture16_SHAP_LIME_Interpretability.pdf'
  },

  // ==========================================
  // BITS F114: ARTIFICIAL & COMPUTATIONAL INTELLIGENCE
  // ==========================================
  {
    id: 'vid-ai-01',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 1: Search & Intelligent Agents',
    topic: 'Intelligent Agents & Environments',
    title: 'Lecture 01: Intelligent Agents, PEAS Framework & Environment Taxonomy',
    instructor: 'Prof. S. Das',
    duration: '52:45',
    durationMinutes: 53,
    dateRecorded: '20 Aug 2026',
    views: 185,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D01',
    description: 'Russell & Norvig agent architecture; Performance measure, Environment, Actuators, Sensors (PEAS); Fully observable vs partially observable; Deterministic vs stochastic.',
    keyTimestamps: [
      { time: '00:00', title: 'Definitions of AI: Thinking vs Acting Humanly / Rationally' },
      { time: '15:30', title: 'The PEAS Framework with Autonomous Driving Example' },
      { time: '31:00', title: '7 Environment Dimensions (Static/Dynamic, Discrete/Continuous)' },
      { time: '43:40', title: 'Agent Types: Simple Reflex to Utility-Based & Learning Agents' }
    ],
    keyConcepts: [
      'Rational agent chooses action maximizing expected performance measure',
      'PEAS: Performance, Environment, Actuators, Sensors',
      'State-space graph representation of environments'
    ],
    slidesPdf: 'Lecture01_IntelligentAgents_PEAS.pdf'
  },
  {
    id: 'vid-ai-02',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 1: Search & Intelligent Agents',
    topic: 'Uninformed Search Strategies',
    title: 'Lecture 02: Breadth-First, Depth-First, Depth-Limited & Uniform Cost Search',
    instructor: 'Prof. S. Das',
    duration: '60:10',
    durationMinutes: 60,
    dateRecorded: '23 Aug 2026',
    views: 176,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D02',
    description: 'Completeness, time complexity, space complexity, and optimality of classical uninformed search; Queue implementations (FIFO, LIFO, Priority Queue) for BFS, DFS, and UCS.',
    keyTimestamps: [
      { time: '00:00', title: 'Problem-Solving Agents & Formal State-Space Formulations' },
      { time: '17:20', title: 'Breadth-First Search: O(b^d) Exponential Space Bottleneck' },
      { time: '33:15', title: 'Depth-First Search: O(bm) Linear Space Efficiency' },
      { time: '47:00', title: 'Uniform Cost Search (Dijkstra) for General Step Costs' }
    ],
    keyConcepts: [
      'UCS is optimal for arbitrary non-negative step costs c(s, a, s_prime) >= epsilon > 0',
      'Iterative Deepening Search (IDS) combines BFS optimality with DFS space efficiency',
      'Cycle checking with explored sets (graph search vs tree search)'
    ],
    slidesPdf: 'Lecture02_UninformedSearch_Das.pdf'
  },
  {
    id: 'vid-ai-03',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 1: Search & Intelligent Agents',
    topic: 'Informed Heuristic Search: A* Algorithm',
    title: 'Lecture 03: Heuristic Evaluation Function, Greedy Best-First & The A* Algorithm',
    instructor: 'Prof. S. Das',
    duration: '65:30',
    durationMinutes: 66,
    dateRecorded: '27 Aug 2026',
    views: 228,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D03',
    description: 'Heuristic function h(n) estimating remaining path cost; Greedy Best-First evaluation f(n) = h(n); A* evaluation f(n) = g(n) + h(n); 8-puzzle and pathfinding examples.',
    keyTimestamps: [
      { time: '00:00', title: 'The Power of Domain Knowledge: Heuristic Functions h(n)' },
      { time: '18:10', title: 'Greedy Best-First Search: Pitfalls of Incompleteness' },
      { time: '35:40', title: 'The A* Evaluation Function: f(n) = g(n) + h(n)' },
      { time: '52:10', title: 'Worked Example: 8-Puzzle Manhattan vs Misplaced Tiles' }
    ],
    keyConcepts: [
      'A* balances cost so far g(n) with estimated remaining cost h(n)',
      'Relaxed problem formulation for inventing admissible heuristics',
      'Dominance: h_2 dominates h_1 if h_2(n) >= h_1(n) for all n'
    ],
    slidesPdf: 'Lecture03_AStar_HeuristicSearch.pdf'
  },
  {
    id: 'vid-ai-04',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 1: Search & Intelligent Agents',
    topic: 'Admissible & Consistent Heuristics',
    title: 'Lecture 04: Optimality Proofs of A* for Tree and Graph Search, Consistency',
    instructor: 'Prof. S. Das',
    duration: '59:20',
    durationMinutes: 59,
    dateRecorded: '30 Aug 2026',
    views: 197,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D04',
    description: 'Rigorous proof that admissible heuristics guarantee tree-search A* optimality; Triangle inequality consistency condition h(n) <= c(n, a, n_prime) + h(n_prime) for graph search.',
    keyTimestamps: [
      { time: '00:00', title: 'Definition of Admissibility: h(n) <= h*(n)' },
      { time: '17:40', title: 'Theorem: A* Tree-Search is Optimal with Admissible Heuristics' },
      { time: '36:15', title: 'Consistency (Monotonicity) Condition & Triangle Inequality' },
      { time: '49:00', title: 'Why Consistent Heuristics Guarantee Non-Decreasing f-values' }
    ],
    keyConcepts: [
      'Consistent heuristic guarantees that whenever A* selects a node, optimal path is found',
      'No node needs to be re-opened in graph search under consistency',
      'Admissibility is necessary; consistency is sufficient for optimal graph search'
    ],
    slidesPdf: 'Lecture04_HeuristicConsistency_Proofs.pdf'
  },
  {
    id: 'vid-ai-05',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 1: Search & Intelligent Agents',
    topic: 'Memory-Bounded Search: IDA* & RBFS',
    title: 'Lecture 05: Iterative Deepening A* (IDA*) & Recursive Best-First Search (RBFS)',
    instructor: 'Prof. S. Das',
    duration: '55:10',
    durationMinutes: 55,
    dateRecorded: '03 Sep 2026',
    views: 165,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D05',
    description: 'Overcoming the exponential memory consumption of standard A*; IDA* f-cost cutoff thresholds; Recursive Best-First Search linear space backtracking.',
    keyTimestamps: [
      { time: '00:00', title: 'Why Memory Runs Out Before Time in A* (O(b^d) Open List)' },
      { time: '16:00', title: 'IDA*: Setting f-Limits and Expanding Until Exceeded' },
      { time: '32:30', title: 'Next Threshold = Minimum Exceeded f-value' },
      { time: '45:10', title: 'Recursive Best-First Search (RBFS) Algorithm' }
    ],
    keyConcepts: [
      'IDA* space complexity is O(b*d), matching depth-first search',
      'Tradeoff: Repeated node expansions in exchange for tiny memory footprint',
      'Simplified Memory Bounded A* (SMA*) principles'
    ],
    slidesPdf: 'Lecture05_MemoryBoundedSearch.pdf'
  },
  {
    id: 'vid-ai-06',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 2: Adversarial Search & Games',
    topic: 'Adversarial Search & Minimax',
    title: 'Lecture 06: Zero-Sum Games, Game Trees & The Minimax Decision Algorithm',
    instructor: 'Prof. S. Das',
    duration: '58:00',
    durationMinutes: 58,
    dateRecorded: '06 Sep 2026',
    views: 192,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D06',
    description: 'Deterministic perfect-information 2-player zero-sum games (Chess, Tic-Tac-Toe); Minimax value definition; Recursive minimax tree evaluation; Terminal state utility values.',
    keyTimestamps: [
      { time: '00:00', title: 'Games as Formal Search Problems: MAX and MIN Players' },
      { time: '16:40', title: 'Minimax Recursive Value Equations' },
      { time: '33:10', title: 'Game Tree Traversal on Tic-Tac-Toe' },
      { time: '47:00', title: 'Evaluation Functions for Resource-Limited Search' }
    ],
    keyConcepts: [
      'Minimax(s) = max_a Minimax(Result(s, a)) for MAX',
      'Minimax(s) = min_a Minimax(Result(s, a)) for MIN',
      'Heuristic evaluation function e(s) estimates expected winning probability'
    ],
    slidesPdf: 'Lecture06_Minimax_AdversarialGames.pdf'
  },
  {
    id: 'vid-ai-07',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 2: Adversarial Search & Games',
    topic: 'Alpha-Beta Pruning',
    title: 'Lecture 07: Alpha-Beta Pruning Algorithm, Cutoff Conditions & Move Ordering',
    instructor: 'Prof. S. Das',
    duration: '66:10',
    durationMinutes: 66,
    dateRecorded: '10 Sep 2026',
    views: 236,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D07',
    description: 'Alpha bound (best already explored option for MAX); Beta bound (best for MIN); Pruning criteria alpha >= beta; Doubling search depth from O(b^d) to O(b^(d/2)) under optimal ordering.',
    keyTimestamps: [
      { time: '00:00', title: 'Why Search Branches That Opponent Will Never Allow?' },
      { time: '18:30', title: 'Alpha and Beta Parameter Bounds Defined' },
      { time: '37:00', title: 'Step-by-Step Numerical: Pruning a 4-Ply Game Tree' },
      { time: '52:45', title: 'Move Ordering Heuristics (Killer Moves, Transposition Tables)' }
    ],
    keyConcepts: [
      'Pruning condition: Prune subtree if v <= alpha (at MIN) or v >= beta (at MAX)',
      'Alpha is non-decreasing; Beta is non-increasing',
      'Optimal move ordering effectively squares searchable state depth'
    ],
    slidesPdf: 'Lecture07_AlphaBetaPruning.pdf'
  },
  {
    id: 'vid-ai-08',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 3: Constraint Satisfaction & Logic',
    topic: 'Constraint Satisfaction Problems (CSP)',
    title: 'Lecture 08: CSP Formulation, Constraint Graphs, Backtracking Search & MRV',
    instructor: 'Prof. S. Das',
    duration: '57:30',
    durationMinutes: 58,
    dateRecorded: '13 Sep 2026',
    views: 182,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D08',
    description: 'Variables, Domains, and Constraints (X, D, C); Map coloring and N-Queens as CSPs; Backtracking search; Minimum Remaining Values (MRV) and Least Constraining Value (LCV) heuristics.',
    keyTimestamps: [
      { time: '00:00', title: 'Constraint Satisfaction Paradigm vs Standard Search' },
      { time: '15:20', title: 'Variables, Domains, and Unary/Binary Constraints' },
      { time: '31:40', title: 'MRV (Fail-First) and Degree Heuristics for Variable Choice' },
      { time: '45:00', title: 'Least Constraining Value (Fail-Last) for Value Ordering' }
    ],
    keyConcepts: [
      'CSP solution is a complete and consistent assignment',
      'MRV selects variable with fewest legal values remaining',
      'LCV prefers value that rules out fewest choices in neighboring variables'
    ],
    slidesPdf: 'Lecture08_CSP_Backtracking.pdf'
  },
  {
    id: 'vid-ai-09',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 3: Constraint Satisfaction & Logic',
    topic: 'Arc Consistency & The AC-3 Algorithm',
    title: 'Lecture 09: Forward Checking, Arc Consistency & The AC-3 Constraint Propagation Algorithm',
    instructor: 'Prof. S. Das',
    duration: '62:00',
    durationMinutes: 62,
    dateRecorded: '17 Sep 2026',
    views: 209,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D09',
    description: 'Arc consistency definition: Directed arc (X_i, X_j) is consistent if for every x in D_i there is some y in D_j satisfying constraint; The AC-3 queue algorithm step-by-step.',
    keyTimestamps: [
      { time: '00:00', title: 'Constraint Propagation vs Chronological Backtracking' },
      { time: '17:15', title: 'Forward Checking: Looking One Step Ahead' },
      { time: '33:40', title: 'The AC-3 Algorithm: Worklist of Directed Arcs' },
      { time: '49:30', title: 'AC-3 Time Complexity Analysis: O(c * d^3)' }
    ],
    keyConcepts: [
      'Revise(C_ij): Deletes values from D_i that have no support in D_j',
      'If domain of any variable becomes empty, CSP has no solution',
      'K-consistency and tree-structured CSP linear time solution'
    ],
    slidesPdf: 'Lecture09_AC3_ConstraintPropagation.pdf'
  },
  {
    id: 'vid-ai-10',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 3: Constraint Satisfaction & Logic',
    topic: 'Propositional Logic & Inference',
    title: 'Lecture 10: Knowledge Bases, Propositional Logic, Entailment, Model Checking & Resolution',
    instructor: 'Prof. S. Das',
    duration: '59:15',
    durationMinutes: 59,
    dateRecorded: '20 Sep 2026',
    views: 173,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D10',
    description: 'Knowledge bases KB; Entailment KB |= alpha; Syntax and semantics of propositional connectives; Conjunctive Normal Form (CNF) conversion; Resolution inference rule.',
    keyTimestamps: [
      { time: '00:00', title: 'Knowledge-Based Agents & The Wumpus World' },
      { time: '16:00', title: 'Propositional Syntax, Semantics & Truth Tables' },
      { time: '32:30', title: 'Entailment: In all models where KB is true, alpha is true' },
      { time: '46:10', title: 'Resolution by Refutation: Proving KB and not alpha is unsatisfiable' }
    ],
    keyConcepts: [
      'Soundness: Derives only entailed sentences; Completeness: Derives all entailed sentences',
      'Resolution rule: (A or B) and (not B or C) implies (A or C)',
      'Horn clauses and linear-time forward/backward chaining'
    ],
    slidesPdf: 'Lecture10_PropositionalLogic_Resolution.pdf'
  },
  {
    id: 'vid-ai-11',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 3: Constraint Satisfaction & Logic',
    topic: 'First-Order Logic (FOL)',
    title: 'Lecture 11: First-Order Logic Syntax, Quantifiers, Skolemization & Unification Algorithm',
    instructor: 'Prof. S. Das',
    duration: '64:50',
    durationMinutes: 65,
    dateRecorded: '24 Sep 2026',
    views: 191,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D11',
    description: 'Expressive power of First-Order Logic; Constants, Variables, Predicates, Functions; Universal (forall) and Existential (exists) quantifiers; Skolem functions; Most General Unifier (MGU).',
    keyTimestamps: [
      { time: '00:00', title: 'Limitations of Propositional Logic: Need for Objects & Relations' },
      { time: '18:40', title: 'Universal and Existential Quantifiers & Scoping Rules' },
      { time: '36:10', title: 'Conversion to Clause Form: Eliminating Quantifiers & Skolemization' },
      { time: '51:00', title: 'The Unification Algorithm: Finding Substitutions theta = MGU(p, q)' }
    ],
    keyConcepts: [
      'Unification: theta replaces variables such that Subst(theta, p) = Subst(theta, q)',
      'Occurs check prevents infinite recursive terms',
      'Generalized Modus Ponens in First-Order Knowledge Bases'
    ],
    slidesPdf: 'Lecture11_FirstOrderLogic_Unification.pdf'
  },
  {
    id: 'vid-ai-12',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 4: Planning, Uncertainty & MDPs',
    topic: 'Classical Planning & STRIPS',
    title: 'Lecture 12: Classical Planning, STRIPS / PDDL Operators & Forward/Backward State Search',
    instructor: 'Prof. S. Das',
    duration: '56:40',
    durationMinutes: 57,
    dateRecorded: '27 Sep 2026',
    views: 168,
    rating: 4.8,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D12',
    description: 'Planning domain definition language (PDDL); Actions with Preconditions, Add lists, and Delete lists; Forward state-space search vs Backward regression planning.',
    keyTimestamps: [
      { time: '00:00', title: 'Planning vs Problem-Solving Search' },
      { time: '16:10', title: 'STRIPS Representation: Action Schemas & Preconditions' },
      { time: '31:45', title: 'Blocks World Domain Walkthrough' },
      { time: '44:20', title: 'Planning Graphs & The GraphPlan Algorithm' }
    ],
    keyConcepts: [
      'Action applicable in state s if Preconditions subset of s',
      'Result(s, a) = (s setminus Delete(a)) union Add(a)',
      'Heuristics extracted automatically from relaxed planning graphs'
    ],
    slidesPdf: 'Lecture12_ClassicalPlanning_STRIPS.pdf'
  },
  {
    id: 'vid-ai-13',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 4: Planning, Uncertainty & MDPs',
    topic: 'Markov Decision Processes (MDP)',
    title: 'Lecture 13: Sequential Decision Problems, Bellman Optimality Equation & Value Iteration',
    instructor: 'Prof. S. Das',
    duration: '67:20',
    durationMinutes: 67,
    dateRecorded: '01 Oct 2026',
    views: 231,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D13',
    description: 'Sequential decision making under uncertainty; Transition model P(s_prime|s, a); Discount factor gamma in (0, 1); Bellman optimality equation; Value iteration contraction proof.',
    keyTimestamps: [
      { time: '00:00', title: 'Stochastic Environments & The Markov Property' },
      { time: '19:10', title: 'Utility of State Sequences & Discount Factor gamma' },
      { time: '38:00', title: 'The Bellman Optimality Equation: V*(s) = max_a [R + gamma sum P V*]' },
      { time: '53:15', title: 'Value Iteration Algorithm & Contraction Mapping Theorem' }
    ],
    keyConcepts: [
      'Markov property: Future is conditionally independent of past given present',
      'Policy extraction: pi*(s) = argmax_a sum P(s_prime|s, a) V*(s_prime)',
      'Bellman operator is a gamma-contraction in max-norm, guaranteeing convergence'
    ],
    slidesPdf: 'Lecture13_MDP_BellmanEquations.pdf'
  },
  {
    id: 'vid-ai-14',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 4: Planning, Uncertainty & MDPs',
    topic: 'Policy Iteration & Q-Learning',
    title: 'Lecture 14: Policy Evaluation, Policy Iteration & Model-Free Q-Learning',
    instructor: 'Prof. S. Das',
    duration: '63:50',
    durationMinutes: 64,
    dateRecorded: '05 Oct 2026',
    views: 214,
    rating: 4.9,
    type: 'Core Lecture',
    watched: true,
    progress: 100,
    linkedNoteId: 'BITS-F114-D14',
    description: 'Howard’s Policy Iteration: Alternating between Policy Evaluation and Policy Improvement; Transition to Reinforcement Learning: Q-value function Q(s, a); Temporal Difference TD(0) update.',
    keyTimestamps: [
      { time: '00:00', title: 'Policy Evaluation: Solving Linear System of Equations' },
      { time: '18:20', title: 'Policy Improvement Theorem' },
      { time: '35:40', title: 'Model-Free RL: What if Transition P and Reward R are Unknown?' },
      { time: '50:10', title: 'Q-Learning Update Rule: Q(s, a) := Q(s, a) + alpha [R + gamma max Q - Q]' }
    ],
    keyConcepts: [
      'Policy Iteration converges in strictly fewer iterations than Value Iteration',
      'Temporal Difference Error: delta = R_{t+1} + gamma max_a Q(s_{t+1}, a) - Q(s_t, a_t)',
      'Epsilon-greedy exploration vs exploitation balance'
    ],
    slidesPdf: 'Lecture14_PolicyIteration_QLearning.pdf'
  },
  {
    id: 'vid-ai-15',
    courseCode: 'BITS F114',
    courseName: 'Artificial and Computational Intelligence',
    module: 'Module 4: Planning, Uncertainty & MDPs',
    topic: 'Bayesian Networks & D-Separation',
    title: 'Lecture 15: Probabilistic Graphical Models, D-Separation & Variable Elimination',
    instructor: 'Prof. S. Das',
    duration: '65:00',
    durationMinutes: 65,
    dateRecorded: '01 Nov 2026',
    views: 188,
    rating: 5.0,
    type: 'Core Lecture',
    watched: true,
    progress: 95,
    linkedNoteId: 'BITS-F114-D15',
    description: 'Directed Acyclic Graphs (DAG) representing joint distributions; Conditional probability tables (CPT); D-separation rules (Causal chain, Common cause, Common effect / V-structure); Variable Elimination algorithm.',
    keyTimestamps: [
      { time: '00:00', title: 'Factoring Joint Probabilities via DAGs: P(X_1...X_n) = prod P(X_i|Parents)' },
      { time: '19:40', title: 'The 3 Canonical Motifs: Chain, Fork & Collider (V-Structure)' },
      { time: '37:15', title: 'D-Separation Formal Algorithm & Active Paths' },
      { time: '51:40', title: 'Variable Elimination: Multiplying Factors & Summing Out Hidden Variables' }
    ],
    keyConcepts: [
      'Explaining away phenomenon at collider / v-structure nodes',
      'D-separation determines whether X is conditionally independent of Y given Z',
      'Variable elimination reduces exponential inference complexity'
    ],
    slidesPdf: 'Lecture15_BayesianNetworks_DSeparation.pdf'
  },
  ...extendedVideoLectures
];

// Attach YouTube video ID and embed URL to all lectures (85 total through 04 Dec 2026)
topicVideoLectures.forEach(video => {
  const yId = videoEmbedMapping[video.id] || 'fNk_zzaMoSs';
  video.youtubeId = yId;
  video.embedUrl = `https://www.youtube-nocookie.com/embed/${yId}`;
});

const totalMinutesSum = topicVideoLectures.reduce((acc, v) => acc + (v.durationMinutes || 55), 0);

export const videoStatistics = {
  totalLectures: topicVideoLectures.length,
  totalHours: `${(totalMinutesSum / 60).toFixed(1)} Hours`,
  totalCompleted: topicVideoLectures.filter(v => v.watched).length,
  percentWatched: Math.round((topicVideoLectures.filter(v => v.watched).length / topicVideoLectures.length) * 100),
  coursesCount: 4
};
