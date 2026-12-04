/**
 * BITS Pilani WILP — Class Test Results (Out of 30) & Complicated Algebra Solutions
 * Covers all 4 subjects (Maths F112, Stats F111, ML F113, AI F114) and ALL 45 Students
 * Rohan Kumar Chaudhry (2026ML005831): 29.0 / 30 (Rank #1 Topper)
 * Strictly free of company names. Open access for all students.
 */

export const classTestSubjectsMeta = [
  {
    "code": "BITS F112",
    "shortName": "Maths Test (MFML)",
    "fullName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "testDate": "27 Nov 2026",
    "maxMarks": 30,
    "rohanMarks": 29,
    "classAvg": 21.4,
    "highest": 29
  },
  {
    "code": "BITS F111",
    "shortName": "Statistics (Stats)",
    "fullName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "testDate": "28 Nov 2026",
    "maxMarks": 30,
    "rohanMarks": 28.5,
    "classAvg": 21.2,
    "highest": 28.5
  },
  {
    "code": "BITS F113",
    "shortName": "Machine Learning",
    "fullName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "testDate": "28 Nov 2026",
    "maxMarks": 30,
    "rohanMarks": 29.5,
    "classAvg": 21.6,
    "highest": 29.5
  },
  {
    "code": "BITS F114",
    "shortName": "AI Systems",
    "fullName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "testDate": "29 Nov 2026",
    "maxMarks": 30,
    "rohanMarks": 29,
    "classAvg": 21.5,
    "highest": 29
  }
];

export const complicatedAlgebraQuestions = [
  {
    "id": "ALG-Q1",
    "number": 1,
    "maxMarks": 5,
    "difficulty": "Hard • Matrix Algebra",
    "topic": "Cayley-Hamilton Theorem & Minimal Polynomial Inversion",
    "question": "Consider the symmetric matrix A = [[2, -1, 1], [-1, 2, -1], [1, -1, 2]]. (a) Compute its characteristic polynomial and eigenvalues. (b) Using Cayley-Hamilton Theorem, evaluate the quartic matrix polynomial P(A) = A^4 - 6A^3 + 9A^2 - 4A + 3I without explicitly computing matrix powers. (c) Derive A^(-1) from the minimal polynomial of A.",
    "officialSteps": [
      "Step 1: Observe row sum of (A - I) = [[1,-1,1],[-1,1,-1],[1,-1,1]] has rank 1, so l = 1 is an eigenvalue with geometric multiplicity 2! Since Trace(A) = 2+2+2 = 6, the third eigenvalue is l = 6 - 1 - 1 = 4.",
      "Step 2: Characteristic polynomial: chi_A(l) = (l - 1)^2 (l - 4) = l^3 - 6l^2 + 9l - 4.",
      "Step 3: By Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0. Multiplying by A gives A^4 - 6A^3 + 9A^2 - 4A = 0. Therefore P(A) = 0 + 3I = 3I = diag(3, 3, 3).",
      "Step 4: Since A is real symmetric (diagonalizable), its minimal polynomial discards repeated roots: m_A(l) = (l - 1)(l - 4) = l^2 - 5l + 4.",
      "Step 5: Thus A^2 - 5A + 4I = 0 => A(5I - A) = 4I => A^(-1) = (1/4)(5I - A) = (1/4) [[3, 1, -1], [1, 3, 1], [-1, 1, 3]]."
    ],
    "finalAnswer": "Eigenvalues: {4, 1, 1}; P(A) = 3I; A^(-1) = [[0.75, 0.25, -0.25], [0.25, 0.75, 0.25], [-0.25, 0.25, 0.75]].",
    "markingRubric": [
      "2 Marks: Exact characteristic polynomial & eigenvalues",
      "1.5 Marks: Quartic reduction to 3I via Cayley-Hamilton",
      "1.5 Marks: Minimal polynomial inverse derivation"
    ]
  },
  {
    "id": "ALG-Q2",
    "number": 2,
    "maxMarks": 5,
    "difficulty": "Very Hard • Canonical Forms",
    "topic": "Defective Jordan Canonical Form & Matrix Exponential",
    "question": "Given the coupled upper-block matrix B = [[2, 1, 1], [-1, 4, 1], [0, 0, 3]]: (a) Show that B is defective (non-diagonalizable) by computing algebraic and geometric multiplicities. (b) Construct a generalized eigenvector chain and nonsingular matrix P such that P^(-1) B P = J (Jordan Canonical Form). (c) Compute the closed-form matrix exponential e^(Bt).",
    "officialSteps": [
      "Step 1: Expand det(B - lI) along row 3: (3 - l)[(2-l)(4-l) + 1] = -(l - 3)(l^2 - 6l + 9) = -(l - 3)^3. Eigenvalue l = 3 has Algebraic Multiplicity 3.",
      "Step 2: B - 3I = [[-1, 1, 1], [-1, 1, 1], [0, 0, 0]]. Its rank is 1 => Nullity (Geometric Multiplicity) = 3 - 1 = 2 < 3. Thus B is defective with one 2x2 Jordan block and one 1x1 block.",
      "Step 3: Choose chain anchor v1 in Col(B-3I) intersect Null(B-3I): Col(B-3I) = span([1,1,0]^T), and (-1+1+0)=0 confirms v1 = [1, 1, 0]^T lies in Null(B-3I).",
      "Step 4: Solve (B-3I)v2 = [1,1,0]^T => -x + y + z = 1 => choose v2 = [0, 1, 0]^T. Pick second independent eigenvector v3 = [1, 0, 1]^T in Null(B-3I).",
      "Step 5: P = [[1,0,1],[1,1,0],[0,0,1]] (det = 1), P^(-1) = [[1,0,-1],[-1,1,1],[0,0,1]], J = [[3,1,0],[0,3,0],[0,0,3]]. Compute e^(Bt) = P * e^(3t)[[1,t,0],[0,1,0],[0,0,1]] * P^(-1) = e^(3t)[[1-t, t, t], [-t, 1+t, t], [0, 0, 1]]."
    ],
    "finalAnswer": "J = diag(J_2(3), J_1(3)); P = [[1,0,1],[1,1,0],[0,0,1]]; e^(Bt) = e^(3t)[[1-t, t, t], [-t, 1+t, t], [0, 0, 1]].",
    "markingRubric": [
      "1.5 Marks: Multiplicity proof & Jordan block sizes",
      "2 Marks: Valid generalized eigenvector chain & P",
      "1.5 Marks: Exact matrix exponential e^(Bt)"
    ]
  },
  {
    "id": "ALG-Q3",
    "number": 3,
    "maxMarks": 5,
    "difficulty": "Hard • Matrix Decompositions",
    "topic": "Full Singular Value Decomposition (SVD) & Pseudoinverse",
    "question": "For the rectangular matrix M = [[3, 2, 2], [2, 3, -2]] (2x3): (a) Derive its full SVD M = U Sigma V^T, explicitly aligning singular vector signs and completing V to a 3x3 orthogonal matrix. (b) Compute the Moore-Penrose pseudoinverse M^+. (c) Find the Frobenius norm error ||M - M_1||_F of the optimal rank-1 approximation M_1.",
    "officialSteps": [
      "Step 1: Compute M * M^T = [[9+4+4, 6+6-4], [6+6-4, 4+9+4]] = [[17, 8], [8, 17]].",
      "Step 2: Eigenvalues of [[17,8],[8,17]] are 17+8 = 25 and 17-8 = 9 => Singular values sigma_1 = 5, sigma_2 = 3.",
      "Step 3: Left singular vectors (normalized): u1 = (1/sqrt(2))[1, 1]^T, u2 = (1/sqrt(2))[1, -1]^T.",
      "Step 4: Compute right singular vectors using v_i = (1/sigma_i) M^T u_i to guarantee sign match: v1 = [1/sqrt(2), 1/sqrt(2), 0]^T; v2 = [1/(3*sqrt(2)), -1/(3*sqrt(2)), 4/(3*sqrt(2))]^T. Nullspace vector orthogonal to v1, v2: v3 = [2/3, -2/3, -1/3]^T.",
      "Step 5: Pseudoinverse M^+ = V Sigma^+ U^T = (1/5)v1 u1^T + (1/3)v2 u2^T = (1/45)[[7, 2], [2, 7], [10, -10]]. By Eckart-Young-Mirsky, ||M - M_1||_F = sigma_2 = 3.0."
    ],
    "finalAnswer": "Singular values (5, 3); M^+ = (1/45)[[7,2],[2,7],[10,-10]]; Rank-1 Frobenius error = 3.0.",
    "markingRubric": [
      "2.5 Marks: Exact U, Sigma, V (including null vector v3)",
      "1.5 Marks: Moore-Penrose pseudoinverse M^+",
      "1 Mark: Eckart-Young rank-1 Frobenius error"
    ]
  },
  {
    "id": "ALG-Q4",
    "number": 4,
    "maxMarks": 5,
    "difficulty": "Hard • Quadratic Forms",
    "topic": "Quadratic Form Orthogonal Reduction, Sylvester Criterion & Rayleigh Quotient",
    "question": "Consider the coupled 3D quadratic form Q(x1, x2, x3) = 3x1^2 + 2x2^2 + 3x3^2 + 2x1*x3. (a) Verify definiteness via Sylvester’s Criterion (Leading Principal Minors). (b) Find an orthogonal transformation x = Q y (Q in O(3)) reducing Q to canonical sum-of-squares form. (c) Determine exact minimum and maximum of R(x) = Q(x) / ||x||_2^2 for x != 0.",
    "officialSteps": [
      "Step 1: Associated symmetric matrix A4 = [[3, 0, 1], [0, 2, 0], [1, 0, 3]].",
      "Step 2: Sylvester Leading Principal Minors: Delta_1 = 3 > 0; Delta_2 = det([[3,0],[0,2]]) = 6 > 0; Delta_3 = det(A4) = 2*(9 - 1) = 16 > 0 => Strictly Positive Definite.",
      "Step 3: Characteristic polynomial: (2 - l)[(3-l)^2 - 1] = (2 - l)(4 - l)(2 - l) = 0 => eigenvalues l1 = 4, l2 = 2, l3 = 2.",
      "Step 4: Orthonormal eigenbasis: q1 = [1/sqrt(2), 0, 1/sqrt(2)]^T (l=4); q2 = [0, 1, 0]^T (l=2); q3 = [1/sqrt(2), 0, -1/sqrt(2)]^T (l=2).",
      "Step 5: Canonical form: Q = 4y1^2 + 2y2^2 + 2y3^2. By Rayleigh-Ritz Theorem, min R(x) = lambda_min = 2 and max R(x) = lambda_max = 4."
    ],
    "finalAnswer": "Positive Definite (Minors 3, 6, 16); Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh range [2, 4].",
    "markingRubric": [
      "1.5 Marks: Symmetric matrix & Sylvester minors",
      "2 Marks: Orthonormal Q matrix & canonical form",
      "1.5 Marks: Rayleigh Quotient min/max bounds"
    ]
  },
  {
    "id": "ALG-Q5",
    "number": 5,
    "maxMarks": 5,
    "difficulty": "Hard • Subspace Projections",
    "topic": "Projection Matrix Spectrum, Four Fundamental Subspaces & Pythagoras",
    "question": "Let A = [[1, 0], [1, 1], [1, -1]] and P = A(A^T A)^(-1) A^T. (a) Prove algebraically that P is symmetric and idempotent (P^2 = P), and deduce its eigenvalues and rank(P). (b) Decompose vector b = [3, 4, 8]^T orthogonally into p in Col(A) and e in Null(A^T), and verify ||b||^2 = ||p||^2 + ||e||^2.",
    "officialSteps": [
      "Step 1: Symmetry: P^T = A ((A^T A)^(-1))^T A^T = A (A^T A)^(-1) A^T = P since A^T A is symmetric.",
      "Step 2: Idempotence: P^2 = A(A^T A)^(-1)(A^T A)(A^T A)^(-1)A^T = A(A^T A)^(-1)A^T = P. Any eigenvalue satisfies l^2 = l => l in {0, 1}. rank(P) = rank(A) = 2 => eigenvalues {1, 1, 0} and tr(P) = 2.",
      "Step 3: Compute A^T A = [[3, 0], [0, 2]], (A^T A)^(-1) = diag(1/3, 1/2).",
      "Step 4: Compute A^T b = [3+4+8, 4-8]^T = [15, -4]^T. Solve x_hat = (A^T A)^(-1) A^T b = [5, -2]^T.",
      "Step 5: p = A x_hat = [5, 3, 7]^T in Col(A); error e = b - p = [-2, 1, 1]^T in Null(A^T) (check A^T e = [0, 0]^T). Norms: ||p||^2 = 25+9+49 = 83; ||e||^2 = 4+1+1 = 6; ||b||^2 = 9+16+64 = 89 = 83 + 6."
    ],
    "finalAnswer": "Eigenvalues {1, 1, 0}, rank=2; p = [5, 3, 7]^T, e = [-2, 1, 1]^T, 83 + 6 = 89 = ||b||^2.",
    "markingRubric": [
      "2 Marks: Symmetry, Idempotence & {0,1} spectrum proof",
      "2 Marks: Least squares projection p & residual e",
      "1 Mark: Exact orthogonality & Pythagorean verification"
    ]
  },
  {
    "id": "ALG-Q6",
    "number": 6,
    "maxMarks": 5,
    "difficulty": "Very Hard • Abstract Vector Spaces",
    "topic": "Self-Adjoint Linear Operator on Polynomial Hilbert Space P2(R)",
    "question": "On the inner product space P_2(R) of polynomials of degree <= 2 equipped with <p, q> = int_{-1}^{1} p(x)q(x) dx, define operator T(p)(x) = (1 - x^2)p''(x) - 2x p'(x). (a) Find the 3x3 matrix representation [T]_B in the Legendre orthogonal basis B = {1, x, (3x^2 - 1)/2}. (b) Prove that T is self-adjoint (<Tp, q> = <p, Tq>). (c) Identify ker(T) and Im(T).",
    "officialSteps": [
      "Step 1: Evaluate T on basis vectors: T(1) = 0; T(x) = -2x = -2*e2; for e3 = (3x^2 - 1)/2, e3' = 3x, e3'' = 3 => T(e3) = 3(1-x^2) - 6x^2 = 3 - 9x^2 = -6 * [(3x^2 - 1)/2] = -6*e3.",
      "Step 2: Therefore matrix representation [T]_B = diag(0, -2, -6).",
      "Step 3: Note T(p) = d/dx[(1 - x^2)p'(x)]. Integrating by parts: <Tp, q> = [(1 - x^2)p'(x)q(x)]_{-1}^{1} - int_{-1}^{1} (1 - x^2)p'(x)q'(x) dx.",
      "Step 4: Since (1 - x^2) = 0 identically at BOTH endpoints x = +1 and x = -1, the boundary term vanishes completely: <Tp, q> = -int_{-1}^{1} (1 - x^2)p'(x)q'(x) dx, which is symmetric in p and q => <Tp, q> = <p, Tq>.",
      "Step 5: By inspection of diag(0, -2, -6): ker(T) = span{1} (constant polynomials, dim 1) and Im(T) = span{x, (3x^2 - 1)/2} (dim 2)."
    ],
    "finalAnswer": "[T]_B = diag(0, -2, -6); Self-Adjoint (boundary vanishes at +/-1); ker(T) = span{1}, Im(T) = span{x, (3x^2-1)/2}.",
    "markingRubric": [
      "2 Marks: Exact matrix representation diag(0, -2, -6)",
      "2 Marks: Integration by parts + explicit endpoint vanishing",
      "1 Mark: Kernel and Image basis + Rank-Nullity check"
    ]
  }
];

export const otherSubjectsSampleSolutions = [
  {
    "code": "BITS F111",
    "name": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "testTitle": "Class Test 1 & 2 Consolidated Assessment (Out of 30)",
    "testDate": "28 Nov 2026",
    "rohanScore": 28.5,
    "topProblem": "Two-Way ANOVA F-Test & Wilks Likelihood Ratio Statistic",
    "problemText": "Compare nested log-likelihoods l_full = -120.4 vs l_reduced = -125.9 (2 parameter constraints) and partition total variation in a 2x3 balanced ANOVA (N=24).",
    "solutionSummary": "LRT = 2*(-120.4 - (-125.9)) = 11.0 > chi^2_{2, 0.05} (5.991), rejecting null at p < 0.005. ANOVA degrees of freedom: df_A=1, df_B=2, df_AB=2, df_Error=18."
  },
  {
    "code": "BITS F113",
    "name": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "testTitle": "Supervised, Kernel & Ensemble Class Test (Out of 30)",
    "testDate": "28 Nov 2026",
    "rohanScore": 29.5,
    "topProblem": "XGBoost Second-Order Gain Splitting & RBF SVM Dual Margin",
    "problemText": "Root gradient sum G=-6, Hessian sum H=4 splits into Left(G_L=-4, H_L=2) and Right(G_R=-2, H_R=2) with lambda=0, gamma=0.3. Compute net Gain.",
    "solutionSummary": "Root score = 36/4 = 9.0; Children = 16/2 + 4/2 = 10.0; Gain = 0.5*(10.0 - 9.0) - 0.3 = +0.20 > 0 (Split Accepted)."
  },
  {
    "code": "BITS F114",
    "name": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "testTitle": "Heuristic Search, Game Trees & MDP Class Test (Out of 30)",
    "testDate": "29 Nov 2026",
    "rohanScore": 29,
    "topProblem": "Mixed-Strategy Nash Equilibrium & AlphaZero MCTS UCT Priority",
    "problemText": "Find Row player mixed strategy p* in zero-sum game M=[[3,-1],[-2,4]] and compute UCT score for Q=0.6, N(s)=100, N(s,a)=10, c=1.4.",
    "solutionSummary": "Equating column expectations 5p - 2 = 4 - 5p gives p* = (0.6, 0.4), Game Value v* = +1.0. UCT = 0.6 + 1.4*sqrt(ln(100)/10) = 1.550."
  }
];

export const cohortClassTestRankings = [
  {
    "rank": 1,
    "roll": "2026ML005831",
    "name": "Rohan Kumar Chaudhry",
    "isCurrentUser": true,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 29,
    "statsTest": 28.5,
    "mlTest": 29.5,
    "aiTest": 29,
    "avgOutOf30": 29,
    "totalOutOf120": 116,
    "percentage": 96.7,
    "grade": "A+",
    "badge": "Cohort Topper (29/30)",
    "algebraBreakdown": [
      5,
      5,
      5,
      5,
      5,
      4
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Characteristic equation: det(A - lI) = det([[2-l, -1, 1], [-1, 2-l, -1], [1, -1, 2-l]]) = (l - 1)^2 (l - 4) = l^3 - 6l^2 + 9l - 4 = 0.",
          "2. By Cayley-Hamilton Theorem, A^3 - 6A^2 + 9A - 4I = 0.",
          "3. Multiply by A: A^4 - 6A^3 + 9A^2 - 4A = 0 => A^4 - 6A^3 + 9A^2 - 4A + 3I = 0 + 3I = 3I.",
          "4. Since A has distinct eigenvalues {1, 4} and is symmetric, minimal polynomial is m(l) = (l - 1)(l - 4) = l^2 - 5l + 4 = 0.",
          "5. Thus A^2 - 5A + 4I = 0 => A(5I - A) = 4I => A^(-1) = (1/4)(5I - A) = (1/4)[[3, 1, -1], [1, 3, 1], [-1, 1, 3]]."
        ],
        "submittedAnswer": "Matrix Polynomial = 3I; A^(-1) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]. Verified A*A^(-1) = I.",
        "facultyRemark": "Flawless minimal polynomial reduction and inverse verification."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. det(B - lI) = (3 - l)[(2-l)(4-l) + 1] = (3 - l)(l^2 - 6l + 9) = -(l - 3)^3 => l = 3 (Algebraic mult = 3).",
          "2. Compute B - 3I = [[-1, 1, 1], [-1, 1, 1], [0, 0, 0]]. Rank = 1 => Nullity = Geometric mult = 2 < 3 (Defective!).",
          "3. Pick chain anchor v1 in Col(B-3I) intersect Null(B-3I): v1 = [1, 1, 0]^T. Check (B-3I)v1 = [0, 0, 0]^T.",
          "4. Solve (B - 3I)v2 = [1, 1, 0]^T => -x + y + z = 1 => v2 = [0, 1, 0]^T. Independent eigenvector v3 = [1, 0, 1]^T.",
          "5. Similarity P = [[1,0,1],[1,1,0],[0,0,1]] gives P^(-1)BP = J = [[3,1,0],[0,3,0],[0,0,3]]. Matrix exp: e^(Bt) = P * diag(e^(3t)[[1,t],[0,1]], e^(3t)) * P^(-1)."
        ],
        "submittedAnswer": "J = diag(J_2(3), J_1(3)); P = [[1,0,1],[1,1,0],[0,0,1]]; e^(Bt) = e^(3t)[[1-t, t, t], [-t, 1+t, t], [0, 0, 1]].",
        "facultyRemark": "Excellent generalized eigenvector selection in Col(B-3I) intersect ker(B-3I) and exact e^(Bt)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Compute M*M^T = [[3,2,2],[2,3,-2]] * [[3,2],[2,3],[2,-2]] = [[17, 8], [8, 17]].",
          "2. Eigenvalues of M*M^T: 17+8 = 25, 17-8 = 9 => Singular values sigma_1 = 5, sigma_2 = 3.",
          "3. Orthonormal left singular vectors: u1 = (1/sqrt(2))[1, 1]^T, u2 = (1/sqrt(2))[1, -1]^T.",
          "4. Sign-aligned right singular vectors: v1 = (1/5) M^T u1 = [1/sqrt(2), 1/sqrt(2), 0]^T; v2 = (1/3) M^T u2 = [1/(3sqrt(2)), -1/(3sqrt(2)), 4/(3sqrt(2))]^T; v3 in Null(M) = [2/3, -2/3, -1/3]^T.",
          "5. Pseudoinverse M+ = (1/5) v1 u1^T + (1/3) v2 u2^T = (1/90)[[11,7],[7,11],[20,-20]]? Wait simplify: (1/5)[1/2,1/2; 1/2,1/2; 0,0] + (1/3)[1/6,-1/6; -1/6,1/6; 4/6,-4/6] = (1/45)[[7,2],[2,7],[10,-10]]. Best rank-1 Frobenius error = sigma_2 = 3.0."
        ],
        "submittedAnswer": "sigma=(5, 3); M+ = (1/45)[[7,2],[2,7],[10,-10]]; Rank-1 Frobenius Error = 3.0.",
        "facultyRemark": "Textbook SVD derivation with proper u_i / v_i sign coupling and exact Moore-Penrose pseudoinverse."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Symmetric matrix of Q: A4 = [[3, 0, 1], [0, 2, 0], [1, 0, 3]].",
          "2. Eigenvalues: det(A4 - lI) = (2 - l)[(3-l)^2 - 1] = -(l - 2)^2 (l - 4) => eigenvalues {4, 2, 2}.",
          "3. Sylvester Leading Principal Minors: Delta_1 = 3 > 0; Delta_2 = det([[3,0],[0,2]]) = 6 > 0; Delta_3 = det(A4) = 16 > 0 => Strictly Positive Definite.",
          "4. Orthonormal eigenvectors: q1 = [1/sqrt(2), 0, 1/sqrt(2)]^T (l=4), q2 = [0, 1, 0]^T (l=2), q3 = [1/sqrt(2), 0, -1/sqrt(2)]^T (l=2).",
          "5. Canonical form: Q = 4*y1^2 + 2*y2^2 + 2*y3^2. Rayleigh bounds: min = lambda_min = 2, max = lambda_max = 4."
        ],
        "submittedAnswer": "Strictly Positive Definite; Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh Quotient range [2, 4].",
        "facultyRemark": "Complete orthogonal diagonalization, Sylvester verification, and Rayleigh bounds."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Symmetry: P^T = (A(A^T A)^(-1)A^T)^T = A((A^T A)^(-1))^T A^T = P (since A^T A is symmetric).",
          "2. Idempotence: P^2 = A(A^T A)^(-1)(A^T A)(A^T A)^(-1)A^T = A(A^T A)^(-1)A^T = P. Hence eigenvalues lambda^2 = lambda => {0, 1}. rank(P) = tr(P) = 2.",
          "3. For A = [[1,0],[1,1],[1,-1]]: A^T A = [[3, 0], [0, 2]]; A^T b = [3+4+8, 4-8]^T = [15, -4]^T.",
          "4. Least-squares weights: x_hat = (A^T A)^(-1) A^T b = [15/3, -4/2]^T = [5, -2]^T.",
          "5. Projection p = A x_hat = [5, 3, 7]^T in Col(A); Error e = b - p = [-2, 1, 1]^T in Null(A^T). Pythagoras: ||p||^2 = 25+9+49 = 83, ||e||^2 = 4+1+1 = 6 => 83 + 6 = 89 = ||b||^2!"
        ],
        "submittedAnswer": "x_hat = [5, -2]^T; p = [5, 3, 7]^T; e = [-2, 1, 1]^T; Verified 83 + 6 = 89 = ||b||^2.",
        "facultyRemark": "Crystal-clear projection proof and exact Pythagorean orthogonality check."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "4.0 / 5 (Minor -1 Deduction)",
        "studentSteps": [
          "1. Evaluated T on Legendre basis B = {e1=1, e2=x, e3=(3x^2-1)/2}: T(e1)=0, T(e2)=-2e2, T(e3)=-6e3.",
          "2. Obtained exact diagonal matrix representation [T]_B = diag(0, -2, -6).",
          "3. Rewrote T(p) = ((1-x^2)p')' and integrated by parts to get -int_{-1}^1 (1-x^2)p'q' dx (symmetric in p, q => self-adjoint).",
          "4. Determined ker(T) = span{1} (dim 1) and Im(T) = span{x, (3x^2-1)/2} (dim 2)."
        ],
        "submittedAnswer": "[T]_B = diag(0, -2, -6), Self-adjoint, ker(T) = span{1}, Im(T) = span{x, (3x^2-1)/2}.",
        "facultyRemark": "4/5 (-1 Mark): Matrix, self-adjoint symmetry, kernel & image are 100% accurate; deducted 1 mark for not explicitly evaluating the boundary term [(1-x^2)(p'q - pq')]_{-1}^{1} = 0 before cancelling it."
      }
    ]
  },
  {
    "rank": 2,
    "roll": "2026ML005814",
    "name": "Priya Nair",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 27,
    "statsTest": 26.5,
    "mlTest": 27.5,
    "aiTest": 26.5,
    "avgOutOf30": 26.88,
    "totalOutOf120": 107.5,
    "percentage": 89.6,
    "grade": "A",
    "badge": "Distinction",
    "algebraBreakdown": [
      5,
      4.5,
      4.5,
      4.5,
      4.5,
      4
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Characteristic equation: det(A - lI) = det([[2-l, -1, 1], [-1, 2-l, -1], [1, -1, 2-l]]) = (l - 1)^2 (l - 4) = l^3 - 6l^2 + 9l - 4 = 0.",
          "2. By Cayley-Hamilton Theorem, A^3 - 6A^2 + 9A - 4I = 0.",
          "3. Multiply by A: A^4 - 6A^3 + 9A^2 - 4A = 0 => A^4 - 6A^3 + 9A^2 - 4A + 3I = 0 + 3I = 3I.",
          "4. Since A has distinct eigenvalues {1, 4} and is symmetric, minimal polynomial is m(l) = (l - 1)(l - 4) = l^2 - 5l + 4 = 0.",
          "5. Thus A^2 - 5A + 4I = 0 => A(5I - A) = 4I => A^(-1) = (1/4)(5I - A) = (1/4)[[3, 1, -1], [1, 3, 1], [-1, 1, 3]]."
        ],
        "submittedAnswer": "Matrix Polynomial = 3I; A^(-1) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]. Verified A*A^(-1) = I.",
        "facultyRemark": "Flawless minimal polynomial reduction and inverse verification."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Evaluated T on Legendre basis B = {e1=1, e2=x, e3=(3x^2-1)/2}: T(e1)=0, T(e2)=-2e2, T(e3)=-6e3.",
          "2. Obtained exact diagonal matrix representation [T]_B = diag(0, -2, -6).",
          "3. Rewrote T(p) = ((1-x^2)p')' and integrated by parts to get -int_{-1}^1 (1-x^2)p'q' dx (symmetric in p, q => self-adjoint).",
          "4. Determined ker(T) = span{1} (dim 1) and Im(T) = span{x, (3x^2-1)/2} (dim 2)."
        ],
        "submittedAnswer": "[T]_B = diag(0, -2, -6), Self-adjoint, ker(T) = span{1}, Im(T) = span{x, (3x^2-1)/2}.",
        "facultyRemark": "4/5: Diagonal Legendre matrix and subspaces accurate; explicitly justify endpoint vanishing in integration by parts."
      }
    ]
  },
  {
    "rank": 3,
    "roll": "2026ML005807",
    "name": "Aditya Verma",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 27,
    "statsTest": 26.5,
    "mlTest": 26.5,
    "aiTest": 26.5,
    "avgOutOf30": 26.63,
    "totalOutOf120": 106.5,
    "percentage": 88.8,
    "grade": "A",
    "badge": "Distinction",
    "algebraBreakdown": [
      5,
      4,
      4.5,
      5,
      4.5,
      4
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Characteristic equation: det(A - lI) = det([[2-l, -1, 1], [-1, 2-l, -1], [1, -1, 2-l]]) = (l - 1)^2 (l - 4) = l^3 - 6l^2 + 9l - 4 = 0.",
          "2. By Cayley-Hamilton Theorem, A^3 - 6A^2 + 9A - 4I = 0.",
          "3. Multiply by A: A^4 - 6A^3 + 9A^2 - 4A = 0 => A^4 - 6A^3 + 9A^2 - 4A + 3I = 0 + 3I = 3I.",
          "4. Since A has distinct eigenvalues {1, 4} and is symmetric, minimal polynomial is m(l) = (l - 1)(l - 4) = l^2 - 5l + 4 = 0.",
          "5. Thus A^2 - 5A + 4I = 0 => A(5I - A) = 4I => A^(-1) = (1/4)(5I - A) = (1/4)[[3, 1, -1], [1, 3, 1], [-1, 1, 3]]."
        ],
        "submittedAnswer": "Matrix Polynomial = 3I; A^(-1) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]. Verified A*A^(-1) = I.",
        "facultyRemark": "Flawless minimal polynomial reduction and inverse verification."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Symmetric matrix of Q: A4 = [[3, 0, 1], [0, 2, 0], [1, 0, 3]].",
          "2. Eigenvalues: det(A4 - lI) = (2 - l)[(3-l)^2 - 1] = -(l - 2)^2 (l - 4) => eigenvalues {4, 2, 2}.",
          "3. Sylvester Leading Principal Minors: Delta_1 = 3 > 0; Delta_2 = det([[3,0],[0,2]]) = 6 > 0; Delta_3 = det(A4) = 16 > 0 => Strictly Positive Definite.",
          "4. Orthonormal eigenvectors: q1 = [1/sqrt(2), 0, 1/sqrt(2)]^T (l=4), q2 = [0, 1, 0]^T (l=2), q3 = [1/sqrt(2), 0, -1/sqrt(2)]^T (l=2).",
          "5. Canonical form: Q = 4*y1^2 + 2*y2^2 + 2*y3^2. Rayleigh bounds: min = lambda_min = 2, max = lambda_max = 4."
        ],
        "submittedAnswer": "Strictly Positive Definite; Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh Quotient range [2, 4].",
        "facultyRemark": "Complete orthogonal diagonalization, Sylvester verification, and Rayleigh bounds."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Evaluated T on Legendre basis B = {e1=1, e2=x, e3=(3x^2-1)/2}: T(e1)=0, T(e2)=-2e2, T(e3)=-6e3.",
          "2. Obtained exact diagonal matrix representation [T]_B = diag(0, -2, -6).",
          "3. Rewrote T(p) = ((1-x^2)p')' and integrated by parts to get -int_{-1}^1 (1-x^2)p'q' dx (symmetric in p, q => self-adjoint).",
          "4. Determined ker(T) = span{1} (dim 1) and Im(T) = span{x, (3x^2-1)/2} (dim 2)."
        ],
        "submittedAnswer": "[T]_B = diag(0, -2, -6), Self-adjoint, ker(T) = span{1}, Im(T) = span{x, (3x^2-1)/2}.",
        "facultyRemark": "4/5: Diagonal Legendre matrix and subspaces accurate; explicitly justify endpoint vanishing in integration by parts."
      }
    ]
  },
  {
    "rank": 4,
    "roll": "2026ML005822",
    "name": "Ananya Iyer",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 26.5,
    "statsTest": 26.5,
    "mlTest": 27,
    "aiTest": 26,
    "avgOutOf30": 26.5,
    "totalOutOf120": 106,
    "percentage": 88.3,
    "grade": "A",
    "badge": "Distinction",
    "algebraBreakdown": [
      5,
      4.5,
      4.5,
      4.5,
      4.5,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Characteristic equation: det(A - lI) = det([[2-l, -1, 1], [-1, 2-l, -1], [1, -1, 2-l]]) = (l - 1)^2 (l - 4) = l^3 - 6l^2 + 9l - 4 = 0.",
          "2. By Cayley-Hamilton Theorem, A^3 - 6A^2 + 9A - 4I = 0.",
          "3. Multiply by A: A^4 - 6A^3 + 9A^2 - 4A = 0 => A^4 - 6A^3 + 9A^2 - 4A + 3I = 0 + 3I = 3I.",
          "4. Since A has distinct eigenvalues {1, 4} and is symmetric, minimal polynomial is m(l) = (l - 1)(l - 4) = l^2 - 5l + 4 = 0.",
          "5. Thus A^2 - 5A + 4I = 0 => A(5I - A) = 4I => A^(-1) = (1/4)(5I - A) = (1/4)[[3, 1, -1], [1, 3, 1], [-1, 1, 3]]."
        ],
        "submittedAnswer": "Matrix Polynomial = 3I; A^(-1) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]. Verified A*A^(-1) = I.",
        "facultyRemark": "Flawless minimal polynomial reduction and inverse verification."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 5,
    "roll": "2026ML005839",
    "name": "Vikramaditya Patel",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 26.5,
    "statsTest": 26,
    "mlTest": 26,
    "aiTest": 26.5,
    "avgOutOf30": 26.25,
    "totalOutOf120": 105,
    "percentage": 87.5,
    "grade": "A-",
    "badge": "Distinction",
    "algebraBreakdown": [
      4.5,
      4,
      4.5,
      5,
      4.5,
      4
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Symmetric matrix of Q: A4 = [[3, 0, 1], [0, 2, 0], [1, 0, 3]].",
          "2. Eigenvalues: det(A4 - lI) = (2 - l)[(3-l)^2 - 1] = -(l - 2)^2 (l - 4) => eigenvalues {4, 2, 2}.",
          "3. Sylvester Leading Principal Minors: Delta_1 = 3 > 0; Delta_2 = det([[3,0],[0,2]]) = 6 > 0; Delta_3 = det(A4) = 16 > 0 => Strictly Positive Definite.",
          "4. Orthonormal eigenvectors: q1 = [1/sqrt(2), 0, 1/sqrt(2)]^T (l=4), q2 = [0, 1, 0]^T (l=2), q3 = [1/sqrt(2), 0, -1/sqrt(2)]^T (l=2).",
          "5. Canonical form: Q = 4*y1^2 + 2*y2^2 + 2*y3^2. Rayleigh bounds: min = lambda_min = 2, max = lambda_max = 4."
        ],
        "submittedAnswer": "Strictly Positive Definite; Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh Quotient range [2, 4].",
        "facultyRemark": "Complete orthogonal diagonalization, Sylvester verification, and Rayleigh bounds."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Evaluated T on Legendre basis B = {e1=1, e2=x, e3=(3x^2-1)/2}: T(e1)=0, T(e2)=-2e2, T(e3)=-6e3.",
          "2. Obtained exact diagonal matrix representation [T]_B = diag(0, -2, -6).",
          "3. Rewrote T(p) = ((1-x^2)p')' and integrated by parts to get -int_{-1}^1 (1-x^2)p'q' dx (symmetric in p, q => self-adjoint).",
          "4. Determined ker(T) = span{1} (dim 1) and Im(T) = span{x, (3x^2-1)/2} (dim 2)."
        ],
        "submittedAnswer": "[T]_B = diag(0, -2, -6), Self-adjoint, ker(T) = span{1}, Im(T) = span{x, (3x^2-1)/2}.",
        "facultyRemark": "4/5: Diagonal Legendre matrix and subspaces accurate; explicitly justify endpoint vanishing in integration by parts."
      }
    ]
  },
  {
    "rank": 6,
    "roll": "2026ML005819",
    "name": "Sneha Reddy",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 26,
    "statsTest": 25.5,
    "mlTest": 26.5,
    "aiTest": 25.5,
    "avgOutOf30": 25.88,
    "totalOutOf120": 103.5,
    "percentage": 86.3,
    "grade": "A-",
    "badge": "Distinction",
    "algebraBreakdown": [
      4.5,
      4.5,
      4.5,
      4,
      4.5,
      4
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Evaluated T on Legendre basis B = {e1=1, e2=x, e3=(3x^2-1)/2}: T(e1)=0, T(e2)=-2e2, T(e3)=-6e3.",
          "2. Obtained exact diagonal matrix representation [T]_B = diag(0, -2, -6).",
          "3. Rewrote T(p) = ((1-x^2)p')' and integrated by parts to get -int_{-1}^1 (1-x^2)p'q' dx (symmetric in p, q => self-adjoint).",
          "4. Determined ker(T) = span{1} (dim 1) and Im(T) = span{x, (3x^2-1)/2} (dim 2)."
        ],
        "submittedAnswer": "[T]_B = diag(0, -2, -6), Self-adjoint, ker(T) = span{1}, Im(T) = span{x, (3x^2-1)/2}.",
        "facultyRemark": "4/5: Diagonal Legendre matrix and subspaces accurate; explicitly justify endpoint vanishing in integration by parts."
      }
    ]
  },
  {
    "rank": 7,
    "roll": "2026ML005841",
    "name": "Rahul Mehta",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 25.5,
    "statsTest": 25.5,
    "mlTest": 25,
    "aiTest": 25,
    "avgOutOf30": 25.25,
    "totalOutOf120": 101,
    "percentage": 84.2,
    "grade": "A-",
    "badge": "First Class",
    "algebraBreakdown": [
      5,
      3.5,
      4,
      5,
      4.5,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Characteristic equation: det(A - lI) = det([[2-l, -1, 1], [-1, 2-l, -1], [1, -1, 2-l]]) = (l - 1)^2 (l - 4) = l^3 - 6l^2 + 9l - 4 = 0.",
          "2. By Cayley-Hamilton Theorem, A^3 - 6A^2 + 9A - 4I = 0.",
          "3. Multiply by A: A^4 - 6A^3 + 9A^2 - 4A = 0 => A^4 - 6A^3 + 9A^2 - 4A + 3I = 0 + 3I = 3I.",
          "4. Since A has distinct eigenvalues {1, 4} and is symmetric, minimal polynomial is m(l) = (l - 1)(l - 4) = l^2 - 5l + 4 = 0.",
          "5. Thus A^2 - 5A + 4I = 0 => A(5I - A) = 4I => A^(-1) = (1/4)(5I - A) = (1/4)[[3, 1, -1], [1, 3, 1], [-1, 1, 3]]."
        ],
        "submittedAnswer": "Matrix Polynomial = 3I; A^(-1) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]. Verified A*A^(-1) = I.",
        "facultyRemark": "Flawless minimal polynomial reduction and inverse verification."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Symmetric matrix of Q: A4 = [[3, 0, 1], [0, 2, 0], [1, 0, 3]].",
          "2. Eigenvalues: det(A4 - lI) = (2 - l)[(3-l)^2 - 1] = -(l - 2)^2 (l - 4) => eigenvalues {4, 2, 2}.",
          "3. Sylvester Leading Principal Minors: Delta_1 = 3 > 0; Delta_2 = det([[3,0],[0,2]]) = 6 > 0; Delta_3 = det(A4) = 16 > 0 => Strictly Positive Definite.",
          "4. Orthonormal eigenvectors: q1 = [1/sqrt(2), 0, 1/sqrt(2)]^T (l=4), q2 = [0, 1, 0]^T (l=2), q3 = [1/sqrt(2), 0, -1/sqrt(2)]^T (l=2).",
          "5. Canonical form: Q = 4*y1^2 + 2*y2^2 + 2*y3^2. Rayleigh bounds: min = lambda_min = 2, max = lambda_max = 4."
        ],
        "submittedAnswer": "Strictly Positive Definite; Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh Quotient range [2, 4].",
        "facultyRemark": "Complete orthogonal diagonalization, Sylvester verification, and Rayleigh bounds."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 8,
    "roll": "2026ML005803",
    "name": "Divya Kulkarni",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 25.5,
    "statsTest": 25,
    "mlTest": 26,
    "aiTest": 25,
    "avgOutOf30": 25.38,
    "totalOutOf120": 101.5,
    "percentage": 84.6,
    "grade": "A-",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      4,
      4.5,
      4.5,
      4.5,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 9,
    "roll": "2026ML005828",
    "name": "Karthik Subramanian",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 25,
    "statsTest": 24.5,
    "mlTest": 24.5,
    "aiTest": 25,
    "avgOutOf30": 24.75,
    "totalOutOf120": 99,
    "percentage": 82.5,
    "grade": "A-",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      3.5,
      4.5,
      4.5,
      4.5,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 10,
    "roll": "2026ML005812",
    "name": "Meera Chawla",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 25,
    "statsTest": 25,
    "mlTest": 25.5,
    "aiTest": 24.5,
    "avgOutOf30": 25,
    "totalOutOf120": 100,
    "percentage": 83.3,
    "grade": "A-",
    "badge": "First Class",
    "algebraBreakdown": [
      5,
      4,
      4,
      4.5,
      4,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Characteristic equation: det(A - lI) = det([[2-l, -1, 1], [-1, 2-l, -1], [1, -1, 2-l]]) = (l - 1)^2 (l - 4) = l^3 - 6l^2 + 9l - 4 = 0.",
          "2. By Cayley-Hamilton Theorem, A^3 - 6A^2 + 9A - 4I = 0.",
          "3. Multiply by A: A^4 - 6A^3 + 9A^2 - 4A = 0 => A^4 - 6A^3 + 9A^2 - 4A + 3I = 0 + 3I = 3I.",
          "4. Since A has distinct eigenvalues {1, 4} and is symmetric, minimal polynomial is m(l) = (l - 1)(l - 4) = l^2 - 5l + 4 = 0.",
          "5. Thus A^2 - 5A + 4I = 0 => A(5I - A) = 4I => A^(-1) = (1/4)(5I - A) = (1/4)[[3, 1, -1], [1, 3, 1], [-1, 1, 3]]."
        ],
        "submittedAnswer": "Matrix Polynomial = 3I; A^(-1) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]. Verified A*A^(-1) = I.",
        "facultyRemark": "Flawless minimal polynomial reduction and inverse verification."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 11,
    "roll": "2026ML005835",
    "name": "Abhishek Sengupta",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 24.5,
    "statsTest": 24,
    "mlTest": 24,
    "aiTest": 24,
    "avgOutOf30": 24.13,
    "totalOutOf120": 96.5,
    "percentage": 80.4,
    "grade": "B+",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      3.5,
      4,
      5,
      4,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 5,
        "status": "Full Marks",
        "studentSteps": [
          "1. Symmetric matrix of Q: A4 = [[3, 0, 1], [0, 2, 0], [1, 0, 3]].",
          "2. Eigenvalues: det(A4 - lI) = (2 - l)[(3-l)^2 - 1] = -(l - 2)^2 (l - 4) => eigenvalues {4, 2, 2}.",
          "3. Sylvester Leading Principal Minors: Delta_1 = 3 > 0; Delta_2 = det([[3,0],[0,2]]) = 6 > 0; Delta_3 = det(A4) = 16 > 0 => Strictly Positive Definite.",
          "4. Orthonormal eigenvectors: q1 = [1/sqrt(2), 0, 1/sqrt(2)]^T (l=4), q2 = [0, 1, 0]^T (l=2), q3 = [1/sqrt(2), 0, -1/sqrt(2)]^T (l=2).",
          "5. Canonical form: Q = 4*y1^2 + 2*y2^2 + 2*y3^2. Rayleigh bounds: min = lambda_min = 2, max = lambda_max = 4."
        ],
        "submittedAnswer": "Strictly Positive Definite; Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh Quotient range [2, 4].",
        "facultyRemark": "Complete orthogonal diagonalization, Sylvester verification, and Rayleigh bounds."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 12,
    "roll": "2026ML005809",
    "name": "Neha Deshmukh",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 24.5,
    "statsTest": 24,
    "mlTest": 25,
    "aiTest": 24,
    "avgOutOf30": 24.38,
    "totalOutOf120": 97.5,
    "percentage": 81.3,
    "grade": "B+",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      4,
      4,
      4,
      4.5,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 13,
    "roll": "2026ML005844",
    "name": "Saurabh Joshi",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 24,
    "statsTest": 24,
    "mlTest": 23.5,
    "aiTest": 24,
    "avgOutOf30": 23.88,
    "totalOutOf120": 95.5,
    "percentage": 79.6,
    "grade": "B+",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      3.5,
      4,
      4.5,
      4,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 14,
    "roll": "2026ML005816",
    "name": "Aarav Choudhary",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 23.5,
    "statsTest": 23,
    "mlTest": 24,
    "aiTest": 23,
    "avgOutOf30": 23.38,
    "totalOutOf120": 93.5,
    "percentage": 77.9,
    "grade": "B+",
    "badge": "First Class",
    "algebraBreakdown": [
      4,
      4,
      4,
      4,
      4,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 15,
    "roll": "2026ML005825",
    "name": "Pooja Agarwal",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 23.5,
    "statsTest": 23,
    "mlTest": 23,
    "aiTest": 23,
    "avgOutOf30": 23.13,
    "totalOutOf120": 92.5,
    "percentage": 77.1,
    "grade": "B+",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      3.5,
      4,
      4,
      4,
      3.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 16,
    "roll": "2026ML005830",
    "name": "Nikhil Rane",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 23,
    "statsTest": 23,
    "mlTest": 23.5,
    "aiTest": 22.5,
    "avgOutOf30": 23,
    "totalOutOf120": 92,
    "percentage": 76.7,
    "grade": "B+",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      3.5,
      4,
      4,
      4,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 17,
    "roll": "2026ML005802",
    "name": "Ritu Bhattacharya",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 23,
    "statsTest": 22.5,
    "mlTest": 22.5,
    "aiTest": 23,
    "avgOutOf30": 22.75,
    "totalOutOf120": 91,
    "percentage": 75.8,
    "grade": "B+",
    "badge": "First Class",
    "algebraBreakdown": [
      4,
      3.5,
      4,
      4.5,
      4,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 18,
    "roll": "2026ML005820",
    "name": "Gaurav Srivastava",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 22.5,
    "statsTest": 22,
    "mlTest": 23,
    "aiTest": 22,
    "avgOutOf30": 22.38,
    "totalOutOf120": 89.5,
    "percentage": 74.6,
    "grade": "B",
    "badge": "First Class",
    "algebraBreakdown": [
      4,
      4,
      4,
      3.5,
      4,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "4/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "4/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 19,
    "roll": "2026ML005811",
    "name": "Kavita Menon",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 22,
    "statsTest": 22,
    "mlTest": 21.5,
    "aiTest": 21.5,
    "avgOutOf30": 21.75,
    "totalOutOf120": 87,
    "percentage": 72.5,
    "grade": "B",
    "badge": "First Class",
    "algebraBreakdown": [
      4.5,
      3,
      3.5,
      4.5,
      3.5,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 20,
    "roll": "2026ML005837",
    "name": "Harish Nambiar",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 22,
    "statsTest": 21.5,
    "mlTest": 22.5,
    "aiTest": 21.5,
    "avgOutOf30": 21.88,
    "totalOutOf120": 87.5,
    "percentage": 72.9,
    "grade": "B",
    "badge": "First Class",
    "algebraBreakdown": [
      4,
      3.5,
      3.5,
      4,
      4,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 21,
    "roll": "2026ML005806",
    "name": "Shweta Saxena",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 21.5,
    "statsTest": 21,
    "mlTest": 21,
    "aiTest": 21.5,
    "avgOutOf30": 21.25,
    "totalOutOf120": 85,
    "percentage": 70.8,
    "grade": "B",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      4,
      3,
      3.5,
      4,
      4,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "4/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 22,
    "roll": "2026ML005818",
    "name": "Manish Tiwari",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 21.5,
    "statsTest": 21.5,
    "mlTest": 22,
    "aiTest": 21,
    "avgOutOf30": 21.5,
    "totalOutOf120": 86,
    "percentage": 71.7,
    "grade": "B",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      4.5,
      3.5,
      3.5,
      3.5,
      3.5,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4.5,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4.5/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 23,
    "roll": "2026ML005843",
    "name": "Tarun Mathur",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 21,
    "statsTest": 20.5,
    "mlTest": 20.5,
    "aiTest": 20.5,
    "avgOutOf30": 20.63,
    "totalOutOf120": 82.5,
    "percentage": 68.8,
    "grade": "B",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      4,
      3,
      3.5,
      4,
      3.5,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 24,
    "roll": "2026ML005827",
    "name": "Swati Bansal",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 20.5,
    "statsTest": 20,
    "mlTest": 21,
    "aiTest": 20,
    "avgOutOf30": 20.38,
    "totalOutOf120": 81.5,
    "percentage": 67.9,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      4,
      3.5,
      3.5,
      3,
      3.5,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "3/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 25,
    "roll": "2026ML005804",
    "name": "Deepak Pillai",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 20.5,
    "statsTest": 20.5,
    "mlTest": 20,
    "aiTest": 20.5,
    "avgOutOf30": 20.38,
    "totalOutOf120": 81.5,
    "percentage": 67.9,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      4,
      3,
      3.5,
      4,
      3.5,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 26,
    "roll": "2026ML005815",
    "name": "Bhavna Kapoor",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 20,
    "statsTest": 19.5,
    "mlTest": 20.5,
    "aiTest": 19.5,
    "avgOutOf30": 19.88,
    "totalOutOf120": 79.5,
    "percentage": 66.3,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      3.5,
      3.5,
      3.5,
      3.5,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved l = 3 has algebraic mult 3 and (B - 3I) has rank 1 => geometric mult = 2 (blocks of sizes 2 and 1).",
          "2. Correctly solved generalized eigenvector chain (B - 3I)v2 = v1 with v1=[1,1,0]^T, v2=[0,1,0]^T, v3=[1,0,1]^T.",
          "3. Correctly formed J = [[3,1,0],[0,3,0],[0,0,3]], stopped after writing P e^(Jt) P^(-1) symbolically without multiplying P^(-1)."
        ],
        "submittedAnswer": "J = [[3,1,0],[0,3,0],[0,0,3]], e^(Jt) = e^(3t)[[1,t,0],[0,1,0],[0,0,1]].",
        "facultyRemark": "3.5/5: Jordan blocks and P exact; missing explicit final matrix product P e^(Jt) P^(-1)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 27,
    "roll": "2026ML005833",
    "name": "Alok Ranjan",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 20,
    "statsTest": 19.5,
    "mlTest": 19.5,
    "aiTest": 19.5,
    "avgOutOf30": 19.63,
    "totalOutOf120": 78.5,
    "percentage": 65.4,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      3,
      3.5,
      3.5,
      3.5,
      3
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "3/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 28,
    "roll": "2026ML005821",
    "name": "Shalini Tripathi",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 19.5,
    "statsTest": 19.5,
    "mlTest": 20,
    "aiTest": 19,
    "avgOutOf30": 19.5,
    "totalOutOf120": 78,
    "percentage": 65,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      4,
      3,
      3,
      3.5,
      3.5,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 29,
    "roll": "2026ML005808",
    "name": "Sunil Gokhale",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 19,
    "statsTest": 18.5,
    "mlTest": 18.5,
    "aiTest": 19,
    "avgOutOf30": 18.75,
    "totalOutOf120": 75,
    "percentage": 62.5,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      2.5,
      3,
      4,
      3.5,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "4/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 30,
    "roll": "2026ML005840",
    "name": "Vandana Shukla",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 19,
    "statsTest": 18.5,
    "mlTest": 19.5,
    "aiTest": 18.5,
    "avgOutOf30": 18.88,
    "totalOutOf120": 75.5,
    "percentage": 62.9,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      3,
      3.5,
      3,
      3.5,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Computed M*M^T = [[17, 8], [8, 17]] and found singular values sigma_1 = 5, sigma_2 = 3.",
          "2. Computed U = (1/sqrt(2))[[1, 1], [1, -1]] and found v1, v2 correctly.",
          "3. Omitted nullspace vector v3 in full V matrix and evaluated Rank-1 error = 3.0 via Eckart-Young."
        ],
        "submittedAnswer": "Compact SVD U*Sigma*V^T derived cleanly; rank-1 approximation error = 3.",
        "facultyRemark": "3.5/5: Singular values & error exact; remember full SVD requires completing V to 3x3 with Null(M)."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "3/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^T = P and P^2 = P => eigenvalues belong to {0, 1}.",
          "2. Solved Normal Equations: A^T A = diag(3, 2) and x_hat = [5, -2]^T => p = [5, 3, 7]^T.",
          "3. Computed residual e = [-2, 1, 1]^T correctly, omitted explicit A^T e = 0 orthogonality check."
        ],
        "submittedAnswer": "p = [5, 3, 7]^T, e = [-2, 1, 1]^T, ||p||^2 + ||e||^2 = 89.",
        "facultyRemark": "3.5/5: Strong solution; include trace(P) = rank(P) = 2 justification for full 5/5."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 31,
    "roll": "2026ML005810",
    "name": "Pramod Yadav",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 18.5,
    "statsTest": 18.5,
    "mlTest": 18,
    "aiTest": 18,
    "avgOutOf30": 18.25,
    "totalOutOf120": 73,
    "percentage": 60.8,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      4,
      2.5,
      3,
      3.5,
      3,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 4,
        "status": "Partial Credit (Minor Slip)",
        "studentSteps": [
          "1. Computed det(A - lI) correctly: -(l^3 - 6l^2 + 9l - 4) = 0, eigenvalues {4, 1, 1}.",
          "2. Applied Cayley-Hamilton: A^3 - 6A^2 + 9A - 4I = 0 => A^4 - 6A^3 + 9A^2 - 4A = 0 => expression equals 3I.",
          "3. Used characteristic equation A^(-1) = (1/4)(A^2 - 6A + 9I) instead of minimal polynomial shortcut, yielding minor arithmetic slip in (1,3) entry."
        ],
        "submittedAnswer": "Expression = 3I; minor sign slip in off-diagonal entry of A^(-1).",
        "facultyRemark": "4/5: Correct quartic reduction to 3I; minor arithmetic error while expanding A^2."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 32,
    "roll": "2026ML005826",
    "name": "Tanvi Rastogi",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 18.5,
    "statsTest": 18,
    "mlTest": 19,
    "aiTest": 18,
    "avgOutOf30": 18.38,
    "totalOutOf120": 73.5,
    "percentage": 61.3,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      3,
      3,
      3.5,
      3,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 33,
    "roll": "2026ML005834",
    "name": "Rajeshwar Singh",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 18,
    "statsTest": 17.5,
    "mlTest": 17.5,
    "aiTest": 18,
    "avgOutOf30": 17.75,
    "totalOutOf120": 71,
    "percentage": 59.2,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      2.5,
      3,
      3.5,
      3,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 34,
    "roll": "2026ML005801",
    "name": "Akanksha Pandey",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 18,
    "statsTest": 18,
    "mlTest": 18.5,
    "aiTest": 17.5,
    "avgOutOf30": 18,
    "totalOutOf120": 72,
    "percentage": 60,
    "grade": "B-",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      3,
      3,
      3,
      3,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "3/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 35,
    "roll": "2026ML005817",
    "name": "Vikas Kumar Mall",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 17.5,
    "statsTest": 17,
    "mlTest": 17,
    "aiTest": 17,
    "avgOutOf30": 17.13,
    "totalOutOf120": 68.5,
    "percentage": 57.1,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2.5,
      3,
      3.5,
      3,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 36,
    "roll": "2026ML005829",
    "name": "Pallavi Sengupta",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 17,
    "statsTest": 16.5,
    "mlTest": 17.5,
    "aiTest": 16.5,
    "avgOutOf30": 16.88,
    "totalOutOf120": 67.5,
    "percentage": 56.3,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      3,
      3,
      2.5,
      3,
      2.5
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "3/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "2.5/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2.5/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 37,
    "roll": "2026ML005836",
    "name": "Hemant Godbole",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 17,
    "statsTest": 17,
    "mlTest": 16.5,
    "aiTest": 17,
    "avgOutOf30": 16.88,
    "totalOutOf120": 67.5,
    "percentage": 56.3,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      2,
      3,
      3.5,
      3,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 38,
    "roll": "2026ML005805",
    "name": "Monika Bhatt",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 16.5,
    "statsTest": 16,
    "mlTest": 17,
    "aiTest": 16,
    "avgOutOf30": 16.38,
    "totalOutOf120": 65.5,
    "percentage": 54.6,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2.5,
      3,
      3,
      3,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "3/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 39,
    "roll": "2026ML005823",
    "name": "Pradeep Shenoy",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 16.5,
    "statsTest": 16,
    "mlTest": 16,
    "aiTest": 16,
    "avgOutOf30": 16.13,
    "totalOutOf120": 64.5,
    "percentage": 53.8,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2.5,
      3,
      3,
      3,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "3/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "3/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 40,
    "roll": "2026ML005842",
    "name": "Rupali Sonawane",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 16,
    "statsTest": 16,
    "mlTest": 16.5,
    "aiTest": 15.5,
    "avgOutOf30": 16,
    "totalOutOf120": 64,
    "percentage": 53.3,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3.5,
      2.5,
      2.5,
      3,
      2.5,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3.5/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "2.5/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "3/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "2.5/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 41,
    "roll": "2026ML005813",
    "name": "Jitendra Soni",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 15.5,
    "statsTest": 15,
    "mlTest": 15,
    "aiTest": 15.5,
    "avgOutOf30": 15.25,
    "totalOutOf120": 61,
    "percentage": 50.8,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2,
      2.5,
      3.5,
      2.5,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "2.5/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Built symmetric matrix A4 = [[3,0,1],[0,2,0],[1,0,3]] and computed eigenvalues {4, 2, 2}.",
          "2. Verified Leading Principal Minors (3, 6, 16) > 0 => Positive Definite.",
          "3. Forgot to normalize eigenvectors q1 and q3 by 1/sqrt(2) before forming orthogonal Q."
        ],
        "submittedAnswer": "Canonical Q = 4y1^2 + 2y2^2 + 2y3^2; Rayleigh min = 2, max = 4.",
        "facultyRemark": "3.5/5: Eigenvalues, minors & Rayleigh extrema correct; eigenvectors must be unit length for Q in O(3)."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "2.5/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 42,
    "roll": "2026ML005832",
    "name": "Kiranmala Devi",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 15.5,
    "statsTest": 15,
    "mlTest": 16,
    "aiTest": 15,
    "avgOutOf30": 15.38,
    "totalOutOf120": 61.5,
    "percentage": 51.2,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2.5,
      2.5,
      2.5,
      3,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "2.5/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "2.5/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "3/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 43,
    "roll": "2026ML005838",
    "name": "Brijesh Pandey",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 15,
    "statsTest": 15,
    "mlTest": 14.5,
    "aiTest": 14.5,
    "avgOutOf30": 14.75,
    "totalOutOf120": 59,
    "percentage": 49.2,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2,
      2.5,
      3,
      2.5,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "2.5/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "3/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "2.5/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 44,
    "roll": "2026ML005824",
    "name": "Rashmi Goswami",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 15,
    "statsTest": 14.5,
    "mlTest": 15.5,
    "aiTest": 14.5,
    "avgOutOf30": 14.88,
    "totalOutOf120": 59.5,
    "percentage": 49.6,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2.5,
      2.5,
      2.5,
      2.5,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2.5/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "2.5/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "2.5/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "2.5/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  },
  {
    "rank": 45,
    "roll": "2026ML005845",
    "name": "Dharmendra Yadav",
    "isCurrentUser": false,
    "campus": "BITS Pilani, Hyderabad Campus",
    "mathsTest": 14.5,
    "statsTest": 14,
    "mlTest": 14,
    "aiTest": 14.5,
    "avgOutOf30": 14.25,
    "totalOutOf120": 57,
    "percentage": 47.5,
    "grade": "C+",
    "badge": "Satisfactory",
    "algebraBreakdown": [
      3,
      2,
      2.5,
      2.5,
      2.5,
      2
    ],
    "algebraSolutions": [
      {
        "questionId": "ALG-Q1",
        "maxMarks": 5,
        "marksAwarded": 3,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up det(A - lI) = 0 and obtained trace = 6, det(A) = 4.",
          "2. Partially factored (l - 1) out but miscalculated middle term coefficient as -8l instead of +9l.",
          "3. Rewrote quartic expression using characteristic substitution but inverse step remained incomplete."
        ],
        "submittedAnswer": "Partial polynomial reduction completed; A^(-1) formula set up without final numerical evaluation.",
        "facultyRemark": "3/5: Correct Cayley-Hamilton concept; cofactor expansion sign slip in 3x3 determinant."
      },
      {
        "questionId": "ALG-Q2",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Incomplete / Calculation Error",
        "studentSteps": [
          "1. Found eigenvalue l = 3 with algebraic multiplicity 3.",
          "2. Identified nullity = 2 from B - 3I = [[-1,1,1],[-1,1,1],[0,0,0]] and found two basis eigenvectors.",
          "3. Chose arbitrary v1 = [1,0,1]^T not lying in Col(B-3I), making (B-3I)v2 = v1 inconsistent."
        ],
        "submittedAnswer": "Found eigenvalues & two eigenvectors; Jordan chain (B-3I)v2 = v1 failed due to anchor selection.",
        "facultyRemark": "2/5: Remember chain anchor v1 MUST lie in Col(B - lI) intersect Null(B - lI)."
      },
      {
        "questionId": "ALG-Q3",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Set up 3x3 matrix M^T M = [[13, 12, 2], [12, 13, -2], [2, -2, 8]] instead of smaller 2x2 M M^T.",
          "2. Successfully extracted singular value sigma_1 = 5, made sign slip while computing u2.",
          "3. Stated Eckart-Young theorem correctly."
        ],
        "submittedAnswer": "Found sigma_1 = 5 from M^T M; pseudoinverse calculation incomplete.",
        "facultyRemark": "2.5/5: Tip: Use smaller 2x2 M M^T first to save time in exam."
      },
      {
        "questionId": "ALG-Q4",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Constructed matrix A4 correctly with off-diagonal 1 entries for 2*x1*x3.",
          "2. Checked leading minors Delta_1 = 3, Delta_2 = 6, Delta_3 = 16 > 0.",
          "3. Arithmetic mistake in quadratic characteristic root left orthogonal matrix Q incomplete."
        ],
        "submittedAnswer": "Classified Positive Definite via Sylvester Minors; Q matrix incomplete.",
        "facultyRemark": "2.5/5: Correct symmetric matrix and Sylvester minors; revisit eigenvector computation."
      },
      {
        "questionId": "ALG-Q5",
        "maxMarks": 5,
        "marksAwarded": 2.5,
        "status": "Partial Credit",
        "studentSteps": [
          "1. Proved P^2 = P algebraically.",
          "2. Formed A^T A = [[3, 0], [0, 2]] correctly, but sign error in A^T b gave second coordinate +4 instead of -4.",
          "3. Residual e = b - p failed Pythagorean check due to sign error."
        ],
        "submittedAnswer": "Proved P idempotent; obtained x_hat = [5, +2]^T due to sign flip in A^T b.",
        "facultyRemark": "2.5/5: Watch row-2 dot product (1*4 + (-1)*8 = -4, not +4)."
      },
      {
        "questionId": "ALG-Q6",
        "maxMarks": 5,
        "marksAwarded": 2,
        "status": "Partial Credit / Incomplete Proof",
        "studentSteps": [
          "1. Computed T(1) = 0 and T(x) = -2x correctly.",
          "2. Evaluated T(3x^2-1) partially but struggled to express 3 - 9x^2 back in Legendre basis e3.",
          "3. Identified ker(T) = constant polynomials correctly; self-adjoint integral proof omitted."
        ],
        "submittedAnswer": "T(1)=0, T(x)=-2x; ker(T) = span{1} (dim 1).",
        "facultyRemark": "2/5: Rewrite T in Sturm-Liouville form ((1-x^2)p')' for self-adjointness and factor -6 out of 3 - 9x^2."
      }
    ]
  }
];
