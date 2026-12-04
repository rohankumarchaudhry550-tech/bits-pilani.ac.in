// Extended Day-by-Day Lecture Notes (03 Oct 2026 - 04 Dec 2026 | Sessions 42 to 95)
export const extendedDailyNotes = [
  {
    "id": "lec-42",
    "date": "03 Oct 2026",
    "day": "Saturday",
    "week": 7,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Module 3-4: SVM Kernels & Ensembles Lab",
    "title": "Tutorial 7B: Implementing Dual SVM Kernels & Stratified Cross-Validation in Python",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Hands-on implementation of RBF and Polynomial Kernel SVMs, margin support vector inspection, and nested K-Fold hyperparameter grid tuning.",
    "keyFormulas": [
      "K(x, z) = \\exp(-\\gamma \\|x - z\\|^2)",
      "w = \\sum_{i \\in SV} \\alpha_i y_i x_i",
      "b = y_k - \\sum_i \\alpha_i y_i K(x_i, x_k)"
    ],
    "detailedNotes": "\n### 1. Kernel Trick & Mercer Positivity\nA symmetric function $K(x, z)$ defines a valid inner product in a Reproducing Kernel Hilbert Space (RKHS) iff the Gram matrix $G_{ij} = K(x_i, x_j)$ is positive semidefinite ($c^T G c \\ge 0$).\n\n### 2. Hyperparameter Tradeoff ($C$ vs $\\gamma$)\n- High $C$: Penalizes slack violations $\\xi_i$ heavily, yielding narrow hard margins.\n- High $\\gamma$ in RBF: Produces localized, tight decision islands around support vectors, risking high variance.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 3-4: SVM Kernels & Ensembles Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Implementing Dual SVM Kernels & Stratified Cross-Validation in Python",
      "problem": "Given 2 support vectors x1=[1,0] (y1=+1) and x2=[0,1] (y2=-1) with Lagrange multipliers alpha1=alpha2=1 under linear kernel, find decision hyperplane w^T x + b = 0.",
      "steps": [
        "Step 1: Compute w = 1*(+1)*[1,0]^T + 1*(-1)*[0,1]^T = [1, -1]^T.",
        "Step 2: Using y1*(w^T x1 + b) = 1 => 1*(1 + b) = 1 => b = 0.",
        "Step 3: Check x2: (-1)*(-1 + 0) = 1. Margin width = 2/||w|| = 2/sqrt(2) = sqrt(2)."
      ],
      "finalAnswer": "Optimal hyperplane: x_1 - x_2 = 0 with geometric margin 1/sqrt(2) on each side."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Compute w = 1*(+1)*[1,0]^T + 1*(-1)*[0,1]^T = [1, -1]^T. Step 2: Using y1*(w^T x1 + b) = 1 => 1*(1 + b) = 1 => b = 0. Step 3: Check x2: (-1)*(-1 + 0) = 1. Margin width = 2/||w|| = 2/sqrt(2) = sqrt(2). Conclusion: Optimal hyperplane: x_1 - x_2 = 0 with geometric margin 1/sqrt(2) on each side.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "from sklearn.svm import SVC\nsvc = SVC(kernel='rbf', C=1.0, gamma='scale')\nprint(\"Kernel setup ready for Gram validation\")",
    "mstReviewQuestion": "Given 2 support vectors x1=[1,0] (y1=+1) and x2=[0,1] (y2=-1) with Lagrange multipliers alpha1=alpha2=1 under linear kernel, find decision hyperplane w^T x + b = 0."
  },
  {
    "id": "lec-43",
    "date": "05 Oct 2026",
    "day": "Monday",
    "week": 8,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 2: Generalized Inverses & SVD Applications",
    "title": "Lecture 15: Moore-Penrose Pseudoinverse A+ & Minimum-Norm Least Squares",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Derivation of the four Moore-Penrose conditions, computing A+ directly from compact SVD A = U Sigma V^T, and solving underdetermined linear systems.",
    "keyFormulas": [
      "A^+ = V \\Sigma^+ U^T",
      "x_{min} = A^+ b",
      "A A^+ A = A, \\quad A^+ A A^+ = A^+"
    ],
    "detailedNotes": "\n### 1. Moore-Penrose Four Axioms\nFor any matrix $A \\in \\mathbb{R}^{m \\times n}$ (possibly singular or rectangular), $A^+ \\in \\mathbb{R}^{n \\times m}$ is the unique pseudoinverse satisfying: (1) $AA^+A = A$, (2) $A^+AA^+ = A^+$, (3) $(AA^+)^T = AA^+$, (4) $(A^+A)^T = A^+A$.\n\n### 2. SVD Formula\nInverting each non-zero singular value $\\sigma_i > 0$ to $1/\\sigma_i$ in $\\Sigma^+$ yields $A^+ = V \\Sigma^+ U^T$, which simultaneously minimizes residual $\\|Ax-b\\|_2$ and parameter norm $\\|x\\|_2$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2: Generalized Inverses & SVD Applications.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Moore-Penrose Pseudoinverse A+ & Minimum-Norm Least Squares",
      "problem": "Find the Moore-Penrose pseudoinverse of A = [[1, 2]] (1x2 rank-1 matrix) and minimum-norm solution to Ax = 5.",
      "steps": [
        "Step 1: Compute A A^T = 1^2 + 2^2 = 5 => singular value sigma_1 = sqrt(5).",
        "Step 2: For rank-1 vector row a^T, pseudoinverse A^+ = a / ||a||^2 = [1/5, 2/5]^T = [0.2, 0.4]^T.",
        "Step 3: Solve x_min = A^+ (5) = [1, 2]^T. Verify Ax = 1(1) + 2(2) = 5."
      ],
      "finalAnswer": "A^+ = [0.2, 0.4]^T and minimum-norm solution is x = [1, 2]^T."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Compute A A^T = 1^2 + 2^2 = 5 => singular value sigma_1 = sqrt(5). Step 2: For rank-1 vector row a^T, pseudoinverse A^+ = a / ||a||^2 = [1/5, 2/5]^T = [0.2, 0.4]^T. Step 3: Solve x_min = A^+ (5) = [1, 2]^T. Verify Ax = 1(1) + 2(2) = 5. Conclusion: A^+ = [0.2, 0.4]^T and minimum-norm solution is x = [1, 2]^T.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nA = np.array([[1.0, 2.0]])\nprint(\"Pseudoinverse:\", np.linalg.pinv(A))",
    "mstReviewQuestion": "Find the Moore-Penrose pseudoinverse of A = [[1, 2]] (1x2 rank-1 matrix) and minimum-norm solution to Ax = 5."
  },
  {
    "id": "lec-44",
    "date": "06 Oct 2026",
    "day": "Tuesday",
    "week": 8,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Regression Diagnostics & Violations",
    "title": "Lecture 14: Heteroscedasticity, Breusch-Pagan Test & Q-Q Normality Plots",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Diagnosing non-constant error variance, White robust standard errors, Studentized residuals, Leverage (Hat matrix h_ii), and Cook’s Distance.",
    "keyFormulas": [
      "H = X(X^T X)^{-1} X^T",
      "D_i = \\frac{e_i^2}{p \\cdot MSE} \\cdot \\frac{h_{ii}}{(1 - h_{ii})^2}",
      "Var(\\hat{\\beta}_{OLS}) = (X^T X)^{-1} X^T \\Omega X (X^T X)^{-1}"
    ],
    "detailedNotes": "\n### 1. Hat Matrix & High-Leverage Points\nThe projection matrix $H = X(X^T X)^{-1} X^T$ maps $y \\mapsto \\hat{y}$. Diagonal entries $h_{ii}$ quantify leverage with $\\sum_{i=1}^n h_{ii} = p$ (model parameters).\n\n### 2. Influence & Cook’s Distance\nPoints with $D_i > 4/n$ combine high residual variance and high leverage, distorting OLS slope estimates.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Regression Diagnostics & Violations.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Heteroscedasticity, Breusch-Pagan Test & Q-Q Normality Plots",
      "problem": "In a regression with n=50 samples and p=4 predictors, average leverage h_bar is computed. Identify the threshold for high leverage (2p/n) and Cook distance cutoff.",
      "steps": [
        "Step 1: Sum of diagonal of Hat matrix tr(H) = p = 4.",
        "Step 2: Average leverage = p/n = 4/50 = 0.08.",
        "Step 3: High-leverage threshold = 2*(p/n) = 0.16; Cook cutoff = 4/n = 0.08."
      ],
      "finalAnswer": "Average leverage = 0.08; points with h_ii > 0.16 or D_i > 0.08 require diagnostic inspection."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: Sum of diagonal of Hat matrix tr(H) = p = 4. Step 2: Average leverage = p/n = 4/50 = 0.08. Step 3: High-leverage threshold = 2*(p/n) = 0.16; Cook cutoff = 4/n = 0.08. Conclusion: Average leverage = 0.08; points with h_ii > 0.16 or D_i > 0.08 require diagnostic inspection.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "import numpy as np\nX = np.array([[1,1],[1,2],[1,3],[1,10]])\nH = X @ np.linalg.inv(X.T @ X) @ X.T\nprint(\"Leverages:\", np.diag(H))",
    "mstReviewQuestion": "In a regression with n=50 samples and p=4 predictors, average leverage h_bar is computed. Identify the threshold for high leverage (2p/n) and Cook distance cutoff."
  },
  {
    "id": "lec-45",
    "date": "07 Oct 2026",
    "day": "Wednesday",
    "week": 8,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Unsupervised Learning & Dimensionality Reduction",
    "title": "Lecture 14: Principal Component Analysis (PCA) via Variance Maximization",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Deriving PCA eigenvectors via Lagrangian optimization of projected variance w^T S w subject to ||w||=1, and connection to SVD of centered data matrix X.",
    "keyFormulas": [
      "\\max_{w^T w = 1} w^T S w \\implies S w = \\lambda w",
      "S = \\frac{1}{n-1} X_c^T X_c",
      "\\text{EVR}_k = \\frac{\\sum_{i=1}^k \\lambda_i}{\\sum_{j=1}^d \\lambda_j}"
    ],
    "detailedNotes": "\n### 1. Rayleigh Quotient Proof for PC1\nMaximizing $\\mathcal{L}(w, \\lambda) = w^T S w - \\lambda(w^T w - 1)$ yields $\\nabla_w \\mathcal{L} = 2Sw - 2\\lambda w = 0 \\implies Sw = \\lambda w$. Thus the top eigenvector captures maximum variance $\\lambda_1$.\n\n### 2. Centered Data Equivalence\nUsing $X_c = U \\Sigma V^T$, covariance $S = \\frac{1}{n-1} V \\Sigma^2 V^T$, proving right singular vectors $V$ equal principal directions.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Unsupervised Learning & Dimensionality Reduction.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Principal Component Analysis (PCA) via Variance Maximization",
      "problem": "Given covariance matrix S = [[5, 2], [2, 2]], find the principal eigenvalues and exact percentage of variance explained by PC1.",
      "steps": [
        "Step 1: Char eq (5-l)(2-l) - 4 = l^2 - 7l + 6 = 0 => (l-6)(l-1) = 0.",
        "Step 2: Eigenvalues are lambda_1 = 6, lambda_2 = 1.",
        "Step 3: Explained Variance Ratio of PC1 = 6 / (6 + 1) = 6/7 = 85.71%."
      ],
      "finalAnswer": "Principal variances are 6 and 1; PC1 alone preserves 85.71% of total variance."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Char eq (5-l)(2-l) - 4 = l^2 - 7l + 6 = 0 => (l-6)(l-1) = 0. Step 2: Eigenvalues are lambda_1 = 6, lambda_2 = 1. Step 3: Explained Variance Ratio of PC1 = 6 / (6 + 1) = 6/7 = 85.71%. Conclusion: Principal variances are 6 and 1; PC1 alone preserves 85.71% of total variance.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "import numpy as np\nS = np.array([[5, 2], [2, 2]])\nvals, vecs = np.linalg.eigh(S)\nprint(\"Eigenvalues:\", vals[::-1], \"PC1 Ratio:\", vals[-1]/vals.sum())",
    "mstReviewQuestion": "Given covariance matrix S = [[5, 2], [2, 2]], find the principal eigenvalues and exact percentage of variance explained by PC1."
  },
  {
    "id": "lec-46",
    "date": "08 Oct 2026",
    "day": "Thursday",
    "week": 8,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Sequential Decision Making",
    "title": "Lecture 14: Policy Iteration, Bellman Operator Contraction & Q-Learning",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Comparing Howard Policy Iteration against Value Iteration contraction factor gamma, plus off-policy TD(0) Q-learning convergence conditions.",
    "keyFormulas": [
      "V^{\\pi}(s) = R(s, \\pi(s)) + \\gamma \\sum_{s'} P(s'|s,\\pi(s)) V^{\\pi}(s')",
      "Q(s,a) \\leftarrow Q(s,a) + \\alpha [r + \\gamma \\max_{a'} Q(s',a') - Q(s,a)]"
    ],
    "detailedNotes": "\n### 1. Contraction Mapping Theorem\nIn the infinity norm, the Bellman optimality operator $\\mathcal{T}^*$ satisfies $\\|\\mathcal{T}^* U - \\mathcal{T}^* V\\|_\\infty \\le \\gamma \\|U - V\\|_\\infty$. By Banach Fixed-Point Theorem, Value Iteration converges uniquely to $V^*$.\n\n### 2. Model-Free Q-Learning\nBy sampling transitions $(s, a, r, s')$ from environment trajectories under Robbins-Monro learning rates $\\sum \\alpha_t = \\infty, \\sum \\alpha_t^2 < \\infty$, $Q$ converges to $Q^*$ almost surely.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Sequential Decision Making.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Policy Iteration, Bellman Operator Contraction & Q-Learning",
      "problem": "If discount factor gamma = 0.9, reward r = +10, current Q(s,a) = 4.0, max_{a'} Q(s',a') = 12.0, and learning rate alpha = 0.25, compute the updated Q(s,a).",
      "steps": [
        "Step 1: Compute TD target = r + gamma * max Q(s',a') = 10 + 0.9*(12.0) = 20.8.",
        "Step 2: Compute TD error delta = 20.8 - 4.0 = 16.8.",
        "Step 3: Apply update: Q_new = 4.0 + 0.25 * (16.8) = 4.0 + 4.2 = 8.2."
      ],
      "finalAnswer": "Updated action-value Q(s, a) = 8.20."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: Compute TD target = r + gamma * max Q(s',a') = 10 + 0.9*(12.0) = 20.8. Step 2: Compute TD error delta = 20.8 - 4.0 = 16.8. Step 3: Apply update: Q_new = 4.0 + 0.25 * (16.8) = 4.0 + 4.2 = 8.2. Conclusion: Updated action-value Q(s, a) = 8.20.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "Q, r, gamma, Q_next_max, alpha = 4.0, 10.0, 0.9, 12.0, 0.25\ntarget = r + gamma * Q_next_max\nQ_new = Q + alpha * (target - Q)\nprint(\"Updated Q:\", Q_new)",
    "mstReviewQuestion": "If discount factor gamma = 0.9, reward r = +10, current Q(s,a) = 4.0, max_{a'} Q(s',a') = 12.0, and learning rate alpha = 0.25, compute the updated Q(s,a)."
  },
  {
    "id": "lec-47",
    "date": "09 Oct 2026",
    "day": "Friday",
    "week": 8,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations / Stats (Lab & Tutorial)",
    "instructor": "Dr. A. Sen",
    "sessionType": "Lab & Tutorial",
    "module": "Module 2-3: Matrix Calculus & SVD Lab",
    "title": "Tutorial 8: Symbolic & Numerical Matrix Gradients Verification Lab",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Verification of Jacobian matrices, bilinear quadratic gradients d(x^T A x)/dx = (A + A^T)x, and trace derivatives using PyTorch autograd.",
    "keyFormulas": [
      "\\nabla_x (x^T A x) = (A + A^T)x",
      "\\nabla_X \\text{tr}(A X B) = A^T B^T",
      "\\nabla_X \\log\\det(X) = (X^{-1})^T"
    ],
    "detailedNotes": "\n### 1. Essential Matrix Identities for ML\n- Log-determinant barrier gradient used in Gaussian MLE & convex interior-point methods: $\\nabla_X \\log\\det(X) = X^{-T}$.\n- Quadratic derivative: When $A$ is symmetric, $\\nabla_x (x^T A x) = 2Ax$.\n\n### 2. Autograd Finite-Difference Validation\nVerify analytic gradients by checking $|\\frac{f(x+\\epsilon e_i)-f(x-\\epsilon e_i)}{2\\epsilon} - g_i| < 10^{-7}$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2-3: Matrix Calculus & SVD Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Symbolic & Numerical Matrix Gradients Verification Lab",
      "problem": "Compute the gradient of scalar function f(x) = x^T A x where A = [[2, 3], [1, 4]] at x = [1, 2]^T.",
      "steps": [
        "Step 1: Compute A + A^T = [[2,3],[1,4]] + [[2,1],[3,4]] = [[4, 4], [4, 8]].",
        "Step 2: Multiply by x = [1, 2]^T: [[4,4],[4,8]] * [1, 2]^T = [4+8, 4+16]^T = [12, 20]^T."
      ],
      "finalAnswer": "Gradient vector at [1, 2]^T is [12, 20]^T."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Compute A + A^T = [[2,3],[1,4]] + [[2,1],[3,4]] = [[4, 4], [4, 8]]. Step 2: Multiply by x = [1, 2]^T: [[4,4],[4,8]] * [1, 2]^T = [4+8, 4+16]^T = [12, 20]^T. Conclusion: Gradient vector at [1, 2]^T is [12, 20]^T.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nA = np.array([[2.0, 3.0], [1.0, 4.0]])\nx = np.array([1.0, 2.0])\nprint(\"Analytic grad:\", (A + A.T) @ x)",
    "mstReviewQuestion": "Compute the gradient of scalar function f(x) = x^T A x where A = [[2, 3], [1, 4]] at x = [1, 2]^T."
  },
  {
    "id": "lec-48",
    "date": "10 Oct 2026",
    "day": "Saturday",
    "week": 8,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: MST-1 Result Review & Model Calibration",
    "title": "Tutorial 8B: MST-1 Result Analysis (Batch Topper Insights) & Probability Calibration",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Post-MST-1 review session analyzing optimal derivations, Platt scaling, and isotonic probability calibration for classifiers.",
    "keyFormulas": [
      "P(y=1|f) = \\frac{1}{1 + \\exp(Af + B)}",
      "\\text{Brier Score} = \\frac{1}{N} \\sum_{i=1}^N (p_i - y_i)^2"
    ],
    "detailedNotes": "\n### 1. MST-1 Evaluation Highlights\nExam scripts evaluated across all 45 candidates. Key differentiators included rigorous Cayley-Hamilton proofs, exact KKT dual derivations, and precision/recall threshold proofs.\n\n### 2. Classifier Calibration\nRaw SVM margins and Random Forest votes often exhibit sigmoidal distortion; Platt Scaling fits a logistic curve to map scores to calibrated probabilities.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: MST-1 Result Review & Model Calibration.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: MST-1 Result Analysis (Batch Topper Insights) & Probability Calibration",
      "problem": "Compute the Brier score for 3 test predictions: p=[0.9, 0.2, 0.8] with true labels y=[1, 0, 1].",
      "steps": [
        "Step 1: Compute squared errors: (0.9-1)^2 = 0.01, (0.2-0)^2 = 0.04, (0.8-1)^2 = 0.04.",
        "Step 2: Average = (0.01 + 0.04 + 0.04) / 3 = 0.09 / 3 = 0.03."
      ],
      "finalAnswer": "Brier Score = 0.030 (indicates highly calibrated probabilistic predictions)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Compute squared errors: (0.9-1)^2 = 0.01, (0.2-0)^2 = 0.04, (0.8-1)^2 = 0.04. Step 2: Average = (0.01 + 0.04 + 0.04) / 3 = 0.09 / 3 = 0.03. Conclusion: Brier Score = 0.030 (indicates highly calibrated probabilistic predictions).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "import numpy as np\np, y = np.array([0.9, 0.2, 0.8]), np.array([1, 0, 1])\nprint(\"Brier Score:\", np.mean((p - y)**2))",
    "mstReviewQuestion": "Compute the Brier score for 3 test predictions: p=[0.9, 0.2, 0.8] with true labels y=[1, 0, 1]."
  },
  {
    "id": "lec-49",
    "date": "12 Oct 2026",
    "day": "Monday",
    "week": 9,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Constrained Optimization & Duality",
    "title": "Lecture 16: Strong Duality, Slater’s Condition & Lagrange Dual Formulations",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Constructing the Lagrangian dual function g(lambda, nu), weak vs strong duality gap, and proving Slater condition for convex quadratic programs.",
    "keyFormulas": [
      "g(\\lambda, \\nu) = \\inf_x \\mathcal{L}(x, \\lambda, \\nu)",
      "d^* \\le p^* \\text{ (Weak Duality)}",
      "d^* = p^* \\text{ under Slater Condition}"
    ],
    "detailedNotes": "\n### 1. Primal to Dual Transformation\nFor any optimization problem (convex or non-convex), $g(\\lambda, \\nu) = \\inf_x \\{f_0(x) + \\sum \\lambda_i f_i(x) + \\sum \\nu_j h_j(x)\\}$ is always concave because it is a pointwise infimum of affine functions.\n\n### 2. Slater Qualification\nIf the primal problem is convex and there exists a strictly feasible interior point $x_{int}$ where $f_i(x_{int}) < 0$ for all inequality constraints, then strong duality $d^* = p^*$ holds.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Constrained Optimization & Duality.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Strong Duality, Slater’s Condition & Lagrange Dual Formulations",
      "problem": "Derive the dual of min (x1^2 + x2^2) subject to x1 + x2 = 4, and verify p* = d*.",
      "steps": [
        "Step 1: Lagrangian L(x, nu) = x1^2 + x2^2 + nu*(4 - x1 - x2).",
        "Step 2: Minimize over x: 2x1 - nu = 0 => x1 = nu/2; x2 = nu/2.",
        "Step 3: Substitute back: g(nu) = (nu^2/4)*2 + nu*(4 - nu) = 4*nu - nu^2/2.",
        "Step 4: Maximize g(nu): 4 - nu = 0 => nu* = 4, giving d* = 16 - 8 = 8 = p* (at x1=x2=2)."
      ],
      "finalAnswer": "Dual optimum d* = 8 matches primal optimum p* = 8 (zero duality gap)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Lagrangian L(x, nu) = x1^2 + x2^2 + nu*(4 - x1 - x2). Step 2: Minimize over x: 2x1 - nu = 0 => x1 = nu/2; x2 = nu/2. Step 3: Substitute back: g(nu) = (nu^2/4)*2 + nu*(4 - nu) = 4*nu - nu^2/2. Step 4: Maximize g(nu): 4 - nu = 0 => nu* = 4, giving d* = 16 - 8 = 8 = p* (at x1=x2=2). Conclusion: Dual optimum d* = 8 matches primal optimum p* = 8 (zero duality gap).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\n# Primal optimal at x=[2,2]: 2^2 + 2^2 = 8\n# Dual g(4) = 4*4 - 4**2/2 = 8\nprint(\"Strong duality gap:\", 8 - 8)",
    "mstReviewQuestion": "Derive the dual of min (x1^2 + x2^2) subject to x1 + x2 = 4, and verify p* = d*."
  },
  {
    "id": "lec-50",
    "date": "13 Oct 2026",
    "day": "Tuesday",
    "week": 9,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Bayesian Statistics & Conjugate Priors",
    "title": "Lecture 15: Conjugate Prior Theory: Beta-Binomial & Normal-Normal Updating",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Bayesian parameter updating, closed-form posterior hyperparameters, Maximum A Posteriori (MAP) vs Minimum Mean Square Error (MMSE) estimators.",
    "keyFormulas": [
      "\\text{Beta}(\\alpha, \\beta) + k \\text{ heads in } n \\to \\text{Beta}(\\alpha+k, \\beta+n-k)",
      "\\mathbb{E}[p|D] = \\frac{\\alpha + k}{\\alpha + \\beta + n}"
    ],
    "detailedNotes": "\n### 1. Why Conjugacy Matters\nA prior $p(\\theta)$ is conjugate to a likelihood $p(D|\\theta)$ if the posterior $p(\\theta|D)$ belongs to the exact same parametric distribution family.\n\n### 2. Shrinkage Towards Prior\nPosterior mean is a convex combination of prior mean $\\frac{\\alpha}{\\alpha+\\beta}$ and sample MLE $\\frac{k}{n}$, acting as Bayesian regularization.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Bayesian Statistics & Conjugate Priors.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Conjugate Prior Theory",
      "problem": "A coin fairness prior is Beta(alpha=2, beta=2). In 10 tosses, 8 heads occur. Find the posterior distribution, posterior mean, and MAP estimate.",
      "steps": [
        "Step 1: Posterior alpha' = 2 + 8 = 10, beta' = 2 + (10 - 8) = 4 => Beta(10, 4).",
        "Step 2: Posterior Mean = alpha' / (alpha' + beta') = 10 / 14 = 0.7143.",
        "Step 3: MAP (Mode of Beta) = (alpha' - 1)/(alpha' + beta' - 2) = 9 / 12 = 0.750."
      ],
      "finalAnswer": "Posterior is Beta(10, 4) with Posterior Mean = 0.7143 and MAP = 0.75."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: Posterior alpha' = 2 + 8 = 10, beta' = 2 + (10 - 8) = 4 => Beta(10, 4). Step 2: Posterior Mean = alpha' / (alpha' + beta') = 10 / 14 = 0.7143. Step 3: MAP (Mode of Beta) = (alpha' - 1)/(alpha' + beta' - 2) = 9 / 12 = 0.750. Conclusion: Posterior is Beta(10, 4) with Posterior Mean = 0.7143 and MAP = 0.75.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "alpha_post, beta_post = 2 + 8, 2 + 2\nprint(\"Mean:\", alpha_post/(alpha_post+beta_post), \"MAP:\", (alpha_post-1)/(alpha_post+beta_post-2))",
    "mstReviewQuestion": "A coin fairness prior is Beta(alpha=2, beta=2). In 10 tosses, 8 heads occur. Find the posterior distribution, posterior mean, and MAP estimate."
  },
  {
    "id": "lec-51",
    "date": "14 Oct 2026",
    "day": "Wednesday",
    "week": 9,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Neural Networks & Optimization",
    "title": "Lecture 15: Multi-Layer Perceptrons, Backpropagation & Vanishing Gradients",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Matrix chain rule derivation of error delta^(l) = (W^(l+1)T delta^(l+1)) * sigma'(z^(l)), ReLU vs Sigmoid Jacobian norms, and Xavier initialization.",
    "keyFormulas": [
      "\\delta^{(L)} = \\nabla_{a^{(L)}} \\mathcal{L} \\odot \\sigma'(z^{(L)})",
      "\\delta^{(l)} = ((W^{(l+1)})^T \\delta^{(l+1)}) \\odot \\sigma'(z^{(l)})",
      "\\text{Var}(W_{ij}) = \\frac{2}{n_{in} + n_{out}}"
    ],
    "detailedNotes": "\n### 1. Backpropagation Recurrence\nRather than recomputing redundant Jacobians for every layer weight, reverse-mode autodiff caches forward pre-activations $z^{(l)}$ and propagates local sensitivities $\\delta^{(l)}$ backward in $O(W)$ time.\n\n### 2. Activation Saturation\nSince $\\sigma'_{sigmoid}(z) \\le 0.25$, multiplying across 10 layers scales gradients by $0.25^{10} \\approx 10^{-6}$, causing vanishing gradients—solved by ReLU ($\\text{ReLU}'=1$ for $z>0$) and skip connections.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Neural Networks & Optimization.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Multi-Layer Perceptrons, Backpropagation & Vanishing Gradients",
      "problem": "For a single output neuron with Sigmoid activation a = 0.8 and Binary Cross-Entropy loss L = -[y log a + (1-y) log(1-a)] where true y = 1, find dL/dz.",
      "steps": [
        "Step 1: dL/da = -y/a + (1-y)/(1-a) = -1/0.8 + 0 = -1.25.",
        "Step 2: da/dz = a*(1-a) = 0.8 * 0.2 = 0.16.",
        "Step 3: By chain rule: dL/dz = (dL/da)*(da/dz) = -1.25 * 0.16 = -0.20 = a - y!"
      ],
      "finalAnswer": "Gradient dL/dz = a - y = 0.8 - 1.0 = -0.20."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: dL/da = -y/a + (1-y)/(1-a) = -1/0.8 + 0 = -1.25. Step 2: da/dz = a*(1-a) = 0.8 * 0.2 = 0.16. Step 3: By chain rule: dL/dz = (dL/da)*(da/dz) = -1.25 * 0.16 = -0.20 = a - y! Conclusion: Gradient dL/dz = a - y = 0.8 - 1.0 = -0.20.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "a, y = 0.8, 1.0\nprint(\"BCE Sigmoid Gradient dL/dz:\", round(a - y, 4))",
    "mstReviewQuestion": "For a single output neuron with Sigmoid activation a = 0.8 and Binary Cross-Entropy loss L = -[y log a + (1-y) log(1-a)] where true y = 1, find dL/dz."
  },
  {
    "id": "lec-52",
    "date": "15 Oct 2026",
    "day": "Thursday",
    "week": 9,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Probabilistic Graphical Models",
    "title": "Lecture 15: Bayesian Networks, D-Separation & Variable Elimination",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "DAG conditional independence factorization, the 3 canonical triads (Chain, Fork, Collider/V-structure), and Variable Elimination complexity.",
    "keyFormulas": [
      "P(X_1, \\dots, X_n) = \\prod_{i=1}^n P(X_i \\mid \\text{Pa}(X_i))",
      "P(e) = \\sum_{h} P(h, e)"
    ],
    "detailedNotes": "\n### 1. D-Separation Blocked Paths\nA path between $X$ and $Y$ given evidence $Z$ is blocked if it contains either: (a) a causal chain or common-cause fork whose middle node is IN $Z$, OR (b) a collider $A \\to C \\leftarrow B$ where neither $C$ nor any descendant of $C$ is in $Z$.\n\n### 2. Explaining Away\nObserving a common effect activates dependency between previously independent causes (e.g., Wet Grass links Rain and Sprinkler).\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Probabilistic Graphical Models.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Bayesian Networks, D-Separation & Variable Elimination",
      "problem": "In BN: Burglary(B)->Alarm(A)<-Earthquake(E). Suppose P(B)=0.01, P(E)=0.02, and Alarm triggers. Are B and E independent given A?",
      "steps": [
        "Step 1: Identify motif B -> A <- E as a Collider (V-structure).",
        "Step 2: Without evidence on A, B and E are marginally independent.",
        "Step 3: Once A is observed (in evidence set Z={A}), the collider path becomes ACTIVE.",
        "Step 4: Therefore B and E become conditionally DEPENDENT given A (explaining away)."
      ],
      "finalAnswer": "No; observing collider A activates the path, making B and E dependent given A."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: Identify motif B -> A <- E as a Collider (V-structure). Step 2: Without evidence on A, B and E are marginally independent. Step 3: Once A is observed (in evidence set Z={A}), the collider path becomes ACTIVE. Step 4: Therefore B and E become conditionally DEPENDENT given A (explaining away). Conclusion: No; observing collider A activates the path, making B and E dependent given A.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "# Marginal independence vs conditional dependence in V-structure\nprint(\"Collider B->A<-E: Active when A or descendant(A) is observed.\")",
    "mstReviewQuestion": "In BN: Burglary(B)->Alarm(A)<-Earthquake(E). Suppose P(B)=0.01, P(E)=0.02, and Alarm triggers. Are B and E independent given A?"
  },
  {
    "id": "lec-53",
    "date": "16 Oct 2026",
    "day": "Friday",
    "week": 9,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: Non-Parametric Tests & Bootstrapping",
    "title": "Tutorial 9: Mann-Whitney U, Wilcoxon Signed-Rank & Efron Bootstrap CIs",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Distribution-free hypothesis tests when normality fails, rank-sum statistics, and constructing empirical 95% Bootstrap percentile intervals.",
    "keyFormulas": [
      "U = n_1 n_2 + \\frac{n_1(n_1+1)}{2} - R_1",
      "\\text{SE}_{boot} = \\sqrt{\\frac{1}{B-1} \\sum_{b=1}^B (\\hat{\\theta}^*_b - \\bar{\\theta}^*)^2}"
    ],
    "detailedNotes": "\n### 1. When Parametric t-Tests Fail\nWith heavy outliers or skewed small samples, sample mean/SD distort inference. Non-parametric rank tests replace values with ordinal ranks.\n\n### 2. Bootstrap Resampling\nSampling $n$ points with replacement $B=10,000$ times approximates the true sampling distribution of any statistic (median, IQR, AUC) without closed-form variance formulas.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Non-Parametric Tests & Bootstrapping.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Mann-Whitney U, Wilcoxon Signed-Rank & Efron Bootstrap CIs",
      "problem": "Group A (n1=3) values [10, 12, 15] and Group B (n2=3) values [8, 9, 11]. Compute rank sum R1 and Mann-Whitney U1.",
      "steps": [
        "Step 1: Combined sorted order: 8(B,r1), 9(B,r2), 10(A,r3), 11(B,r4), 12(A,r5), 15(A,r6).",
        "Step 2: Group A ranks sum R1 = 3 + 5 + 6 = 14.",
        "Step 3: U1 = 3*3 + 3*(4)/2 - 14 = 9 + 6 - 14 = 1. (Check U2 = 9 - 1 = 8)."
      ],
      "finalAnswer": "R1 = 14, U1 = 1, and U2 = 8."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: Combined sorted order: 8(B,r1), 9(B,r2), 10(A,r3), 11(B,r4), 12(A,r5), 15(A,r6). Step 2: Group A ranks sum R1 = 3 + 5 + 6 = 14. Step 3: U1 = 3*3 + 3*(4)/2 - 14 = 9 + 6 - 14 = 1. (Check U2 = 9 - 1 = 8). Conclusion: R1 = 14, U1 = 1, and U2 = 8.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "from scipy.stats import mannwhitneyu\nu, p = mannwhitneyu([10,12,15], [8,9,11])\nprint(\"U-stat:\", u, \"p-val:\", p)",
    "mstReviewQuestion": "Group A (n1=3) values [10, 12, 15] and Group B (n2=3) values [8, 9, 11]. Compute rank sum R1 and Mann-Whitney U1."
  },
  {
    "id": "lec-54",
    "date": "17 Oct 2026",
    "day": "Saturday",
    "week": 9,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: Constraint Propagation & Planning Lab",
    "title": "Tutorial 9B: AC-3 Arc Consistency Solver & Forward State-Space Planner Lab",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Coding AC-3 queue-based constraint pruning for Sudoku/Map-Coloring and implementing STRIPS planning graphs.",
    "keyFormulas": [
      "D_i \\leftarrow \\{x \\in D_i \\mid \\exists y \\in D_j \\text{ satisfying } C_{ij}(x, y)\\}"
    ],
    "detailedNotes": "\n### 1. Arc Consistency (AC-3)\nAn arc $(X_i, X_j)$ is consistent iff every value in domain $D_i$ admits at least one legal value in $D_j$. Whenever $D_i$ shrinks, all incoming arcs $(X_k, X_i)$ are re-enqueued.\n\n### 2. Complexity\nWith $e$ binary constraints and max domain size $d$, each arc enters the queue at most $d$ times, yielding $O(e d^3)$ worst-case runtime.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Constraint Propagation & Planning Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: AC-3 Arc Consistency Solver & Forward State-Space Planner Lab",
      "problem": "Given X in {1, 2, 3}, Y in {2, 4} with constraint Y = 2*X. Run Revise(X, Y) to make arc (X, Y) consistent.",
      "steps": [
        "Step 1: Check x=1: 2*1 = 2 in D_Y (Valid).",
        "Step 2: Check x=2: 2*2 = 4 in D_Y (Valid).",
        "Step 3: Check x=3: 2*3 = 6 NOT in D_Y (Prune 3!)."
      ],
      "finalAnswer": "Reduced domain after Revise(X, Y): D_X = {1, 2}."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: Check x=1: 2*1 = 2 in D_Y (Valid). Step 2: Check x=2: 2*2 = 4 in D_Y (Valid). Step 3: Check x=3: 2*3 = 6 NOT in D_Y (Prune 3!). Conclusion: Reduced domain after Revise(X, Y): D_X = {1, 2}.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "DX, DY = [1, 2, 3], [2, 4]\nDX_rev = [x for x in DX if any(y == 2*x for y in DY)]\nprint(\"Pruned D_X:\", DX_rev)",
    "mstReviewQuestion": "Given X in {1, 2, 3}, Y in {2, 4} with constraint Y = 2*X. Run Revise(X, Y) to make arc (X, Y) consistent."
  },
  {
    "id": "lec-55",
    "date": "19 Oct 2026",
    "day": "Monday",
    "week": 10,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 2: Spectral Theory & Quadratic Forms",
    "title": "Lecture 17: Quadratic Forms, Sylvester’s Criterion & Definiteness Classification",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Classifying real symmetric matrices as Positive Definite, Semidefinite, Negative Definite, or Indefinite using leading principal minors and eigenvalue signs.",
    "keyFormulas": [
      "Q(x) = x^T A x > 0 \\; \\forall x \\neq 0 \\iff \\Delta_k > 0 \\; (k=1\\dots n)",
      "\\lambda_{\\min} \\le \\frac{x^T A x}{x^T x} \\le \\lambda_{\\max}"
    ],
    "detailedNotes": "\n### 1. Sylvester’s Theorem\nA symmetric matrix $A$ is strictly Positive Definite iff all leading principal minors $\\Delta_1, \\Delta_2, \\dots, \\Delta_n$ are strictly positive.\n\n### 2. Rayleigh Quotient Bounds\nThe normalized quadratic form $R(x) = \\frac{x^T A x}{x^T x}$ achieves its global minimum at $\\lambda_{min}$ (along $v_{min}$) and global maximum at $\\lambda_{max}$ (along $v_{max}$).\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2: Spectral Theory & Quadratic Forms.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Quadratic Forms, Sylvester’s Criterion & Definiteness Classification",
      "problem": "Classify Q(x1, x2) = 4*x1^2 - 4*x1*x2 + 2*x2^2 using Sylvester’s Criterion.",
      "steps": [
        "Step 1: Symmetric matrix A = [[4, -2], [-2, 2]].",
        "Step 2: First minor Delta_1 = 4 > 0.",
        "Step 3: Second minor Delta_2 = det(A) = 4(2) - (-2)^2 = 8 - 4 = 4 > 0."
      ],
      "finalAnswer": "Both leading principal minors are positive => Strictly Positive Definite."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Symmetric matrix A = [[4, -2], [-2, 2]]. Step 2: First minor Delta_1 = 4 > 0. Step 3: Second minor Delta_2 = det(A) = 4(2) - (-2)^2 = 8 - 4 = 4 > 0. Conclusion: Both leading principal minors are positive => Strictly Positive Definite.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nA = np.array([[4, -2], [-2, 2]])\nprint(\"Eigenvalues (all > 0?):\", np.linalg.eigvalsh(A))",
    "mstReviewQuestion": "Classify Q(x1, x2) = 4*x1^2 - 4*x1*x2 + 2*x2^2 using Sylvester’s Criterion."
  },
  {
    "id": "lec-56",
    "date": "20 Oct 2026",
    "day": "Tuesday",
    "week": 10,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Logistic & Generalized Linear Models (GLM)",
    "title": "Lecture 16: Exponential Family, Canonical Link Functions & Deviance",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Unifying Linear, Logistic, and Poisson regression via the Exponential Family form and deriving Fisher Scoring / IRLS.",
    "keyFormulas": [
      "f(y;\\theta,\\phi) = \\exp\\left(\\frac{y\\theta - b(\\theta)}{a(\\phi)} + c(y,\\phi)\\right)",
      "\\mathbb{E}[Y] = b'(\\theta), \\quad \\text{Var}(Y) = a(\\phi) b''(\\theta)"
    ],
    "detailedNotes": "\n### 1. Canonical Links\n- Gaussian: Identity link $\\eta = \\mu$.\n- Bernoulli: Logit link $\\eta = \\log\\frac{\\mu}{1-\\mu}$.\n- Poisson: Log link $\\eta = \\log(\\mu)$.\n\n### 2. Deviance Test\nModel fit in GLMs replaces RSS with Deviance $D = 2(\\ell_{saturated} - \\ell_{model}) \\sim \\chi^2_{n-p}$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Logistic & Generalized Linear Models (GLM).",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Exponential Family, Canonical Link Functions & Deviance",
      "problem": "For Bernoulli(p), write the density in exponential family form and identify natural parameter theta and b(theta).",
      "steps": [
        "Step 1: p^y (1-p)^{1-y} = exp(y ln(p/(1-p)) + ln(1-p)).",
        "Step 2: Canonical parameter theta = ln(p/(1-p)) => p = 1/(1+e^{-theta}).",
        "Step 3: b(theta) = -ln(1 - p) = ln(1 + e^{theta}). Check b'(theta) = e^theta/(1+e^theta) = p!"
      ],
      "finalAnswer": "theta = logit(p) and cumulant function b(theta) = ln(1 + e^{theta})."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: p^y (1-p)^{1-y} = exp(y ln(p/(1-p)) + ln(1-p)). Step 2: Canonical parameter theta = ln(p/(1-p)) => p = 1/(1+e^{-theta}). Step 3: b(theta) = -ln(1 - p) = ln(1 + e^{theta}). Check b'(theta) = e^theta/(1+e^theta) = p! Conclusion: theta = logit(p) and cumulant function b(theta) = ln(1 + e^{theta}).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "import math\ntheta = 1.0\nb_prime = math.exp(theta)/(1 + math.exp(theta))\nprint(\"Expected mean p:\", round(b_prime, 4))",
    "mstReviewQuestion": "For Bernoulli(p), write the density in exponential family form and identify natural parameter theta and b(theta)."
  },
  {
    "id": "lec-57",
    "date": "21 Oct 2026",
    "day": "Wednesday",
    "week": 10,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Probabilistic Unsupervised Models",
    "title": "Lecture 16: Gaussian Mixture Models (GMM) & Expectation-Maximization (EM)",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Soft clustering via latent cluster variables, derivation of Evidence Lower Bound (ELBO), Jensen’s inequality, and E-step/M-step updates.",
    "keyFormulas": [
      "\\gamma(z_{ik}) = \\frac{\\pi_k \\mathcal{N}(x_i|\\mu_k,\\Sigma_k)}{\\sum_{j=1}^K \\pi_j \\mathcal{N}(x_i|\\mu_j,\\Sigma_j)}",
      "\\mu_k^{new} = \\frac{1}{N_k} \\sum_{i=1}^N \\gamma(z_{ik}) x_i"
    ],
    "detailedNotes": "\n### 1. Why K-Means Fails on Elliptical Clusters\nK-Means assigns hard spherical boundaries. GMM models full covariance ellipsoids $\\Sigma_k$ and soft posterior responsibilities $\\gamma(z_{ik})$.\n\n### 2. Monotonic Likelihood Guarantee\nMaximizing ELBO guarantees $\\ell(\\theta^{(t+1)}) \\ge \\ell(\\theta^{(t)})$ at every EM iteration until convergence to a local optimum.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Probabilistic Unsupervised Models.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Gaussian Mixture Models (GMM) & Expectation-Maximization (EM)",
      "problem": "If 3 data points x=[1, 2, 5] have responsibilities gamma=[0.8, 0.6, 0.1] for cluster k, compute the updated M-step cluster mean mu_k and mixing weight pi_k.",
      "steps": [
        "Step 1: Effective cluster count N_k = 0.8 + 0.6 + 0.1 = 1.5.",
        "Step 2: Weighted sum = 0.8(1) + 0.6(2) + 0.1(5) = 0.8 + 1.2 + 0.5 = 2.5.",
        "Step 3: mu_k = 2.5 / 1.5 = 1.667; pi_k = 1.5 / 3 = 0.50."
      ],
      "finalAnswer": "Updated mean mu_k = 1.667 and cluster weight pi_k = 0.50."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Effective cluster count N_k = 0.8 + 0.6 + 0.1 = 1.5. Step 2: Weighted sum = 0.8(1) + 0.6(2) + 0.1(5) = 0.8 + 1.2 + 0.5 = 2.5. Step 3: mu_k = 2.5 / 1.5 = 1.667; pi_k = 1.5 / 3 = 0.50. Conclusion: Updated mean mu_k = 1.667 and cluster weight pi_k = 0.50.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "x, gamma = [1, 2, 5], [0.8, 0.6, 0.1]\nNk = sum(gamma)\nmu_k = sum(g*xi for g,xi in zip(gamma, x)) / Nk\nprint(\"mu_k:\", round(mu_k, 3), \"pi_k:\", Nk/len(x))",
    "mstReviewQuestion": "If 3 data points x=[1, 2, 5] have responsibilities gamma=[0.8, 0.6, 0.1] for cluster k, compute the updated M-step cluster mean mu_k and mixing weight pi_k."
  },
  {
    "id": "lec-58",
    "date": "22 Oct 2026",
    "day": "Thursday",
    "week": 10,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Exact & Approximate Inference",
    "title": "Lecture 16: Hidden Markov Models (HMM), Filtering, Viterbi & Particle Filters",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Temporal probabilistic inference: Forward algorithm (filtering), Smoothing (Forward-Backward), and Dynamic Programming Viterbi most-likely state sequence.",
    "keyFormulas": [
      "\\alpha_{t+1}(s') = P(e_{t+1}|s') \\sum_s P(s'|s) \\alpha_t(s)",
      "m_{t+1}(s') = P(e_{t+1}|s') \\max_s (P(s'|s) m_t(s))"
    ],
    "detailedNotes": "\n### 1. Filtering vs Viterbi Decoding\nFiltering computes marginal belief $P(X_t | e_{1:t})$ by summing over paths, whereas Viterbi computes the single joint maximizing sequence $\\arg\\max_{x_{1:t}} P(x_{1:t} | e_{1:t})$.\n\n### 2. Markov Assumption\nSensor observations depend strictly on current hidden state $P(E_t|X_{0:t}, E_{1:t-1}) = P(E_t|X_t)$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Exact & Approximate Inference.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Hidden Markov Models (HMM), Filtering, Viterbi & Particle Filters",
      "problem": "Rain HMM: P(R_1)=0.5, transition P(R_t|R_{t-1})=0.7, P(R_t|~R_{t-1})=0.3. Predict belief before sensor on Day 2.",
      "steps": [
        "Step 1: P(R_2) = P(R_2|R_1)P(R_1) + P(R_2|~R_1)P(~R_1).",
        "Step 2: = 0.7*(0.5) + 0.3*(0.5) = 0.35 + 0.15 = 0.50."
      ],
      "finalAnswer": "Predicted prior belief P(R_2) = 0.50."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: P(R_2) = P(R_2|R_1)P(R_1) + P(R_2|~R_1)P(~R_1). Step 2: = 0.7*(0.5) + 0.3*(0.5) = 0.35 + 0.15 = 0.50. Conclusion: Predicted prior belief P(R_2) = 0.50.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "p_r = 0.7*0.5 + 0.3*0.5\nprint(\"Predicted state belief:\", p_r)",
    "mstReviewQuestion": "Rain HMM: P(R_1)=0.5, transition P(R_t|R_{t-1})=0.7, P(R_t|~R_{t-1})=0.3. Predict belief before sensor on Day 2."
  },
  {
    "id": "lec-59",
    "date": "23 Oct 2026",
    "day": "Friday",
    "week": 10,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations / Stats (Lab & Tutorial)",
    "instructor": "Dr. A. Sen",
    "sessionType": "Lab & Tutorial",
    "module": "Module 2: Cayley-Hamilton & Matrix Powers Lab",
    "title": "Tutorial 10: Cayley-Hamilton Polynomial Reduction & Spectral Matrix Exponential Lab",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Using characteristic and minimal polynomials to reduce arbitrary high-order matrix polynomials A^k and evaluate e^{At} efficiently.",
    "keyFormulas": [
      "p(A) = 0 \\text{ (Cayley-Hamilton)}",
      "e^{At} = Q e^{\\Lambda t} Q^T \\text{ (for symmetric } A\\text{)}"
    ],
    "detailedNotes": "\n### 1. Minimal vs Characteristic Polynomial\nWhile every matrix satisfies its characteristic polynomial $\\chi_A(A)=0$, diagonalizable matrices with repeated eigenvalues satisfy a lower-degree minimal polynomial $m_A(\\lambda) = \\prod_{distinct} (\\lambda - \\lambda_i)$.\n\n### 2. Polynomial Division Shortcut\nTo compute $A^n$, divide $\\lambda^n = q(\\lambda)\\chi_A(\\lambda) + r(\\lambda)$; then $A^n = r(A)$ immediately!\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2: Cayley-Hamilton & Matrix Powers Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Cayley-Hamilton Polynomial Reduction & Spectral Matrix Exponential Lab",
      "problem": "Matrix M has eigenvalues 1 and 2 (2x2). Evaluate M^3 using Cayley-Hamilton polynomial reduction without cubing M.",
      "steps": [
        "Step 1: Char poly = (l-1)(l-2) = l^2 - 3l + 2 = 0 => M^2 = 3M - 2I.",
        "Step 2: Multiply by M: M^3 = 3M^2 - 2M = 3(3M - 2I) - 2M = 7M - 6I."
      ],
      "finalAnswer": "M^3 = 7M - 6I."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Char poly = (l-1)(l-2) = l^2 - 3l + 2 = 0 => M^2 = 3M - 2I. Step 2: Multiply by M: M^3 = 3M^2 - 2M = 3(3M - 2I) - 2M = 7M - 6I. Conclusion: M^3 = 7M - 6I.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nM = np.array([[2, 1], [0, 1]])\nprint(\"M^3 diff:\", np.linalg.matrix_power(M, 3) - (7*M - 6*np.eye(2)))",
    "mstReviewQuestion": "Matrix M has eigenvalues 1 and 2 (2x2). Evaluate M^3 using Cayley-Hamilton polynomial reduction without cubing M."
  },
  {
    "id": "lec-60",
    "date": "24 Oct 2026",
    "day": "Saturday",
    "week": 10,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: Explainable AI (XAI) & GMM Lab",
    "title": "Tutorial 10B: Shapley Values (SHAP), Feature Attribution & Silhouette Validation",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Implementing game-theoretic Shapley additive explanations and comparing Silhouette scores across K-Means vs GMM clusters.",
    "keyFormulas": [
      "\\phi_i(v) = \\sum_{S \\subseteq N\\setminus\\{i\\}} \\frac{|S|!(n-|S|-1)!}{n!}[v(S\\cup\\{i\\})-v(S)]",
      "s(i) = \\frac{b(i) - a(i)}{\\max(a(i), b(i))}"
    ],
    "detailedNotes": "\n### 1. Axioms of Fair Attribution\nShapley values uniquely satisfy Efficiency ($\\sum \\phi_i = f(x) - \\mathbb{E}[f]$), Symmetry, Dummy, and Additivity across cooperative feature coalitions.\n\n### 2. Cluster Cohesion vs Separation\nSilhouette width $s(i) \\in [-1, 1]$ compares intra-cluster distance $a(i)$ against nearest-neighbor cluster distance $b(i)$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Explainable AI (XAI) & GMM Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Shapley Values (SHAP), Feature Attribution & Silhouette Validation",
      "problem": "For a sample i, average intra-cluster distance a(i)=1.2 and nearest-cluster distance b(i)=4.8. Calculate its Silhouette coefficient.",
      "steps": [
        "Step 1: s(i) = (b(i) - a(i)) / max(a(i), b(i)).",
        "Step 2: = (4.8 - 1.2) / 4.8 = 3.6 / 4.8 = 0.75."
      ],
      "finalAnswer": "Silhouette score s(i) = +0.75 (strongly clustered sample)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: s(i) = (b(i) - a(i)) / max(a(i), b(i)). Step 2: = (4.8 - 1.2) / 4.8 = 3.6 / 4.8 = 0.75. Conclusion: Silhouette score s(i) = +0.75 (strongly clustered sample).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "a, b = 1.2, 4.8\nprint(\"Silhouette:\", (b - a)/max(a, b))",
    "mstReviewQuestion": "For a sample i, average intra-cluster distance a(i)=1.2 and nearest-cluster distance b(i)=4.8. Calculate its Silhouette coefficient."
  },
  {
    "id": "lec-61",
    "date": "26 Oct 2026",
    "day": "Monday",
    "week": 11,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 2: Jordan Canonical Form & Defective Matrices",
    "title": "Lecture 18: Defective Matrices, Generalized Eigenvectors & Jordan Blocks",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Handling matrices where geometric multiplicity < algebraic multiplicity; building chains (A - lambda I) v_k = v_{k-1} and computing e^{At} for Jordan blocks.",
    "keyFormulas": [
      "(A - \\lambda I)^k v = 0, \\quad (A - \\lambda I)^{k-1} v \\neq 0",
      "\\exp\\left(\\begin{bmatrix}\\lambda & 1\\\\ 0 & \\lambda\\end{bmatrix} t\\right) = e^{\\lambda t} \\begin{bmatrix}1 & t\\\\ 0 & 1\\end{bmatrix}"
    ],
    "detailedNotes": "\n### 1. When Diagonalization Fails\nAn $n \\times n$ matrix is defective when geometric multiplicity $\\dim \\ker(A - \\lambda I)$ is strictly less than algebraic multiplicity.\n\n### 2. Jordan Chain Construction\nIf a size-2 block exists, pick $v_1 \\in \\text{Col}(A-\\lambda I) \\cap \\ker(A-\\lambda I)$, then solve $(A - \\lambda I)v_2 = v_1$. Change-of-basis matrix $P=[v_1, v_2, \\dots]$ transforms $P^{-1}AP = J$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2: Jordan Canonical Form & Defective Matrices.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Defective Matrices, Generalized Eigenvectors & Jordan Blocks",
      "problem": "Given Jordan block J = [[3, 1], [0, 3]], compute J^4 and exp(Jt) using nilpotent split J = 3I + N.",
      "steps": [
        "Step 1: Decompose J = 3I + N where N = [[0, 1], [0, 0]] satisfies N^2 = 0.",
        "Step 2: Binomial theorem: (3I + N)^4 = 3^4 I + 4*(3^3) N = [[81, 108], [0, 81]].",
        "Step 3: Matrix exponential: e^{Jt} = e^{3t} (I + t N) = e^{3t} [[1, t], [0, 1]]."
      ],
      "finalAnswer": "J^4 = [[81, 108], [0, 81]] and e^{Jt} = e^{3t} [[1, t], [0, 1]]."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Decompose J = 3I + N where N = [[0, 1], [0, 0]] satisfies N^2 = 0. Step 2: Binomial theorem: (3I + N)^4 = 3^4 I + 4*(3^3) N = [[81, 108], [0, 81]]. Step 3: Matrix exponential: e^{Jt} = e^{3t} (I + t N) = e^{3t} [[1, t], [0, 1]]. Conclusion: J^4 = [[81, 108], [0, 81]] and e^{Jt} = e^{3t} [[1, t], [0, 1]].",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nJ = np.array([[3, 1], [0, 3]])\nprint(\"J^4:\n\", np.linalg.matrix_power(J, 4))",
    "mstReviewQuestion": "Given Jordan block J = [[3, 1], [0, 3]], compute J^4 and exp(Jt) using nilpotent split J = 3I + N."
  },
  {
    "id": "lec-62",
    "date": "27 Oct 2026",
    "day": "Tuesday",
    "week": 11,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Time Series & Autocorrelation Basics",
    "title": "Lecture 17: Stationary Processes, ACF/PACF & Durbin-Watson Autocorrelation Test",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Checking independence of regression residuals across time/order via Durbin-Watson d statistic and AR(1) covariance decay.",
    "keyFormulas": [
      "d = \\frac{\\sum_{t=2}^n (e_t - e_{t-1})^2}{\\sum_{t=1}^n e_t^2} \\approx 2(1 - \\hat{\\rho}_1)",
      "X_t = \\phi X_{t-1} + \\epsilon_t"
    ],
    "detailedNotes": "\n### 1. Durbin-Watson Interpretation\n- $d \\approx 2$: Zero serial correlation ($\\rho_1 \\approx 0$).\n- $d < 1.5$: Positive autocorrelation (successive errors share signs).\n- $d > 2.5$: Negative autocorrelation.\n\n### 2. Newey-West HAC Standard Errors\nWhen autocorrelation persists, OLS coefficients remain unbiased but standard errors require HAC correction.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Time Series & Autocorrelation Basics.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Stationary Processes, ACF/PACF & Durbin-Watson Autocorrelation Test",
      "problem": "If lag-1 residual correlation rho_hat = 0.65, approximate the Durbin-Watson statistic d and diagnose.",
      "steps": [
        "Step 1: Apply d ≈ 2 * (1 - rho_hat) = 2 * (1 - 0.65) = 2 * 0.35 = 0.70.",
        "Step 2: Since 0.70 << 2.0, strong positive serial autocorrelation is present."
      ],
      "finalAnswer": "d ≈ 0.70, indicating significant positive autocorrelation among residuals."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: Apply d ≈ 2 * (1 - rho_hat) = 2 * (1 - 0.65) = 2 * 0.35 = 0.70. Step 2: Since 0.70 << 2.0, strong positive serial autocorrelation is present. Conclusion: d ≈ 0.70, indicating significant positive autocorrelation among residuals.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "rho_hat = 0.65\nprint(\"Approx Durbin-Watson d:\", round(2*(1 - rho_hat), 2))",
    "mstReviewQuestion": "If lag-1 residual correlation rho_hat = 0.65, approximate the Durbin-Watson statistic d and diagnose."
  },
  {
    "id": "lec-63",
    "date": "28 Oct 2026",
    "day": "Wednesday",
    "week": 11,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Deep Learning Regularization & CNNs",
    "title": "Lecture 17: Batch Normalization, Dropout, L2 Weight Decay & Convolutional Kernels",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Stabilizing internal covariate shift via BatchNorm learnable scale/shift, Dropout inverted scaling at training, and receptive field math.",
    "keyFormulas": [
      "\\hat{x}_i = \\frac{x_i - \\mu_B}{\\sqrt{\\sigma_B^2 + \\epsilon}}, \\; y_i = \\gamma \\hat{x}_i + \\beta",
      "O = \\lfloor \\frac{W - K + 2P}{S} \\rfloor + 1"
    ],
    "detailedNotes": "\n### 1. Inverted Dropout Scaling\nDuring training with drop probability $p$, active neurons are scaled by $\\frac{1}{1-p}$ so inference needs zero rescaling.\n\n### 2. Convolution Output Dimension\nFor input width $W$, kernel size $K$, padding $P$, and stride $S$, output spatial dimension equals $\\lfloor (W - K + 2P)/S \\rfloor + 1$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Deep Learning Regularization & CNNs.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Batch Normalization, Dropout, L2 Weight Decay & Convolutional Kernels",
      "problem": "An image tensor of size 32x32 is convolved with a 5x5 filter using stride S=1 and padding P=2. Find output spatial dimensions.",
      "steps": [
        "Step 1: Formula O = floor((32 - 5 + 2*2)/1) + 1.",
        "Step 2: = floor((27 + 4)/1) + 1 = 31 + 1 = 32."
      ],
      "finalAnswer": "Same-padding output spatial dimension is 32 x 32."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Formula O = floor((32 - 5 + 2*2)/1) + 1. Step 2: = floor((27 + 4)/1) + 1 = 31 + 1 = 32. Conclusion: Same-padding output spatial dimension is 32 x 32.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "W, K, P, S = 32, 5, 2, 1\nprint(\"Output dim:\", (W - K + 2*P)//S + 1)",
    "mstReviewQuestion": "An image tensor of size 32x32 is convolved with a 5x5 filter using stride S=1 and padding P=2. Find output spatial dimensions."
  },
  {
    "id": "lec-64",
    "date": "29 Oct 2026",
    "day": "Thursday",
    "week": 11,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Reinforcement Learning & Function Approximation",
    "title": "Lecture 17: SARSA On-Policy vs Q-Learning, Deep Q-Networks (DQN) & Replay Buffers",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Comparing cliff-walking safety of on-policy SARSA vs off-policy Q-learning, experience replay breaking temporal correlation, and target networks.",
    "keyFormulas": [
      "\\text{SARSA}: Q(s,a) \\leftarrow Q(s,a) + \\alpha[r + \\gamma Q(s', a') - Q(s,a)]",
      "L(\\theta) = \\mathbb{E}[(r + \\gamma \\max_{a'} Q(s',a';\\theta^-) - Q(s,a;\\theta))^2]"
    ],
    "detailedNotes": "\n### 1. On-Policy vs Off-Policy\nSARSA evaluates the exact epsilon-greedy behavior policy $Q(s', a')$, learning safer paths away from high-penalty cliffs, whereas Q-learning assumes greedy optimal moves $\\max_{a'} Q(s', a')$.\n\n### 2. DQN Stability\nUsing a frozen target network $\\theta^-$ synced every $C$ steps prevents non-stationary bootstrapping oscillations.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Reinforcement Learning & Function Approximation.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: SARSA On-Policy vs Q-Learning, Deep Q-Networks (DQN) & Replay Buffers",
      "problem": "Compare SARSA target vs Q-learning target when epsilon-greedy picks exploratory action a' with Q(s',a') = -20 while greedy action has Q = +8 (r=-1, gamma=0.9).",
      "steps": [
        "Step 1: SARSA uses actual next action a': target = -1 + 0.9*(-20) = -19.",
        "Step 2: Q-learning uses max: target = -1 + 0.9*(8) = +6.2."
      ],
      "finalAnswer": "SARSA penalizes risky exploration (-19), whereas Q-learning updates toward greedy optimal (+6.2)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: SARSA uses actual next action a': target = -1 + 0.9*(-20) = -19. Step 2: Q-learning uses max: target = -1 + 0.9*(8) = +6.2. Conclusion: SARSA penalizes risky exploration (-19), whereas Q-learning updates toward greedy optimal (+6.2).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "print(\"SARSA target:\", -1 + 0.9*(-20), \"| Q-Learning target:\", -1 + 0.9*8)",
    "mstReviewQuestion": "Compare SARSA target vs Q-learning target when epsilon-greedy picks exploratory action a' with Q(s',a') = -20 while greedy action has Q = +8 (r=-1, gamma=0.9)."
  },
  {
    "id": "lec-65",
    "date": "30 Oct 2026",
    "day": "Friday",
    "week": 11,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations / Stats (Lab & Tutorial)",
    "instructor": "Dr. A. Sen",
    "sessionType": "Lab & Tutorial",
    "module": "Module 2: Inner Product Spaces & Orthogonal Polynomials",
    "title": "Tutorial 11: Polynomial Inner Products, Legendre Basis & Self-Adjoint Operators",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Constructing orthogonal polynomial bases via Gram-Schmidt on [-1, 1] and proving symmetry/self-adjointness of differential operators.",
    "keyFormulas": [
      "\\langle p, q \\rangle = \\int_{-1}^1 p(x)q(x)\\,dx",
      "P_2(x) = \\frac{1}{2}(3x^2 - 1)",
      "\\langle Tp, q \\rangle = \\langle p, Tq \\rangle"
    ],
    "detailedNotes": "\n### 1. Function Spaces as Vector Spaces\n$P_n(\\mathbb{R})$ is a finite-dimensional $(n+1)$-dimensional Hilbert space under $\\langle p, q \\rangle = \\int_{-1}^1 p(x)q(x)\\,dx$.\n\n### 2. Sturm-Liouville Self-Adjoint Form\nLegendre operator $T(p) = (1-x^2)p'' - 2xp' = \\frac{d}{dx}[(1-x^2)p']$ has orthogonal eigenfunctions $P_0=1, P_1=x, P_2=\\frac{1}{2}(3x^2-1)$ with eigenvalues $0, -2, -6$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2: Inner Product Spaces & Orthogonal Polynomials.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Polynomial Inner Products, Legendre Basis & Self-Adjoint Operators",
      "problem": "Verify orthogonality of P_1(x)=x and P_2(x)=0.5*(3x^2-1) on [-1, 1].",
      "steps": [
        "Step 1: Integrand p(x)*q(x) = 0.5*(3x^3 - x).",
        "Step 2: Since 3x^3 - x is an odd function integrated over symmetric interval [-1, 1], integral = 0."
      ],
      "finalAnswer": "<P_1, P_2> = 0, confirming exact orthogonality on [-1, 1]."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Integrand p(x)*q(x) = 0.5*(3x^3 - x). Step 2: Since 3x^3 - x is an odd function integrated over symmetric interval [-1, 1], integral = 0. Conclusion: <P_1, P_2> = 0, confirming exact orthogonality on [-1, 1].",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import scipy.integrate as integrate\nres, _ = integrate.quad(lambda x: x * 0.5*(3*x**2 - 1), -1, 1)\nprint(\"Inner product:\", round(res, 10))",
    "mstReviewQuestion": "Verify orthogonality of P_1(x)=x and P_2(x)=0.5*(3x^2-1) on [-1, 1]."
  },
  {
    "id": "lec-66",
    "date": "31 Oct 2026",
    "day": "Saturday",
    "week": 11,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: Practical ML Capstone Workshop",
    "title": "Tutorial 11B: Physics-Informed Neural Network (PINN) & ML Pipeline Integration",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Building the practical Capstone ML system: embedding differential physics residuals inside loss functions and validating convergence.",
    "keyFormulas": [
      "\\mathcal{L}_{total} = \\mathcal{L}_{data} + \\lambda_{phys} \\|\\mathcal{N}[u_\\theta] - f\\|_2^2"
    ],
    "detailedNotes": "\n### 1. Physics-Informed Loss Engineering\nModern engineering ML models embed governing PDEs and conservation laws directly into the training loss via automatic differentiation.\n\n### 2. Verification Metrics\nTrack L2 relative error, boundary condition satisfaction, and latency across train/val splits.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Practical ML Capstone Workshop.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Physics-Informed Neural Network (PINN) & ML Pipeline Integration",
      "problem": "If data MSE is 0.004, physics PDE residual MSE is 0.012, and weight lambda_phys = 2.5, compute total composite PINN loss.",
      "steps": [
        "Step 1: L_total = 0.004 + 2.5 * 0.012.",
        "Step 2: = 0.004 + 0.030 = 0.034."
      ],
      "finalAnswer": "Total PINN composite loss = 0.034."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: L_total = 0.004 + 2.5 * 0.012. Step 2: = 0.004 + 0.030 = 0.034. Conclusion: Total PINN composite loss = 0.034.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "L = 0.004 + 2.5 * 0.012\nprint(\"PINN Composite Loss:\", L)",
    "mstReviewQuestion": "If data MSE is 0.004, physics PDE residual MSE is 0.012, and weight lambda_phys = 2.5, compute total composite PINN loss."
  },
  {
    "id": "lec-67",
    "date": "02 Nov 2026",
    "day": "Monday",
    "week": 12,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 2: Spectral Perturbation & Condition Number",
    "title": "Lecture 19: Matrix Norms, Condition Number kappa(A) & Numerical Stability",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Spectral norm ||A||_2 = sigma_max, Frobenius norm, sensitivity bound ||delta x||/||x|| <= kappa(A) ||delta b||/||b||, and preconditioning.",
    "keyFormulas": [
      "\\kappa_2(A) = \\|A\\|_2 \\|A^{-1}\\|_2 = \\frac{\\sigma_{\\max}}{\\sigma_{\\min}}",
      "\\frac{\\|\\Delta x\\|}{\\|x\\|} \\le \\kappa(A) \\frac{\\|\\Delta b\\|}{\\|b\\|}"
    ],
    "detailedNotes": "\n### 1. Why Ill-Conditioning Destroys Linear Solvers\nIf $\\kappa_2(A) = 10^8$, an $O(10^{-8})$ measurement noise in observations $b$ can cause 100% relative error in solved weights $x$.\n\n### 2. Ridge Regression Condition Fix\nAdding $\\lambda I$ shifts singular values to $\\sqrt{\\sigma_i^2 + \\lambda}$, bounding condition number below $\\frac{\\sigma_{max}^2+\\lambda}{\\lambda}$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2: Spectral Perturbation & Condition Number.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Matrix Norms, Condition Number kappa(A) & Numerical Stability",
      "problem": "Matrix A has singular values 20, 5, and 0.2. Compute its L2 condition number and Frobenius norm squared.",
      "steps": [
        "Step 1: Condition number kappa_2(A) = sigma_max / sigma_min = 20 / 0.2 = 100.",
        "Step 2: ||A||_F^2 = sum(sigma_i^2) = 400 + 25 + 0.04 = 425.04."
      ],
      "finalAnswer": "kappa_2(A) = 100 (well-conditioned within 2 digits) and ||A||_F^2 = 425.04."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Condition number kappa_2(A) = sigma_max / sigma_min = 20 / 0.2 = 100. Step 2: ||A||_F^2 = sum(sigma_i^2) = 400 + 25 + 0.04 = 425.04. Conclusion: kappa_2(A) = 100 (well-conditioned within 2 digits) and ||A||_F^2 = 425.04.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "s = [20, 5, 0.2]\nprint(\"kappa:\", max(s)/min(s), \"Frob^2:\", sum(x**2 for x in s))",
    "mstReviewQuestion": "Matrix A has singular values 20, 5, and 0.2. Compute its L2 condition number and Frobenius norm squared."
  },
  {
    "id": "lec-68",
    "date": "03 Nov 2026",
    "day": "Tuesday",
    "week": 12,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Experimental Design & Multiple Testing",
    "title": "Lecture 18: Bonferroni, Benjamini-Hochberg FDR Control & A/B Testing Power",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Controlling Family-Wise Error Rate (FWER) vs False Discovery Rate (FDR) when running thousands of simultaneous statistical tests.",
    "keyFormulas": [
      "\\alpha_{Bonf} = \\frac{\\alpha}{m}",
      "p_{(k)} \\le \\frac{k}{m} q \\text{ (Benjamini-Hochberg)}"
    ],
    "detailedNotes": "\n### 1. Multiple Comparisons Trap\nTesting 20 independent true nulls at $\\alpha=0.05$ yields $1 - 0.95^{20} = 64.15%$ probability of at least one false positive.\n\n### 2. Benjamini-Hochberg Procedure\nSort $p$-values $p_{(1)} \\le \\dots \\le p_{(m)}$ and find largest $k$ such that $p_{(k)} \\le \\frac{k}{m}q$ to guarantee $\\mathbb{E}[\\text{FDR}] \\le q$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Experimental Design & Multiple Testing.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Bonferroni, Benjamini-Hochberg FDR Control & A/B Testing Power",
      "problem": "Four hypotheses yield sorted p-values [0.008, 0.019, 0.042, 0.210] tested at FDR level q = 0.05. Which are rejected under Benjamini-Hochberg?",
      "steps": [
        "Step 1: Compute BH thresholds (k/4)*0.05: k=1 -> 0.0125; k=2 -> 0.0250; k=3 -> 0.0375; k=4 -> 0.0500.",
        "Step 2: Compare: p(1)=0.008 <= 0.0125 (Yes), p(2)=0.019 <= 0.025 (Yes), p(3)=0.042 > 0.0375 (No).",
        "Step 3: Largest k is 2 => Reject H1 and H2."
      ],
      "finalAnswer": "Hypotheses corresponding to p=0.008 and p=0.019 are rejected at 5% FDR."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: Compute BH thresholds (k/4)*0.05: k=1 -> 0.0125; k=2 -> 0.0250; k=3 -> 0.0375; k=4 -> 0.0500. Step 2: Compare: p(1)=0.008 <= 0.0125 (Yes), p(2)=0.019 <= 0.025 (Yes), p(3)=0.042 > 0.0375 (No). Step 3: Largest k is 2 => Reject H1 and H2. Conclusion: Hypotheses corresponding to p=0.008 and p=0.019 are rejected at 5% FDR.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "pvals = [0.008, 0.019, 0.042, 0.210]\nthresh = [(i+1)/4 * 0.05 for i in range(4)]\nprint([(p <= t) for p, t in zip(pvals, thresh)])",
    "mstReviewQuestion": "Four hypotheses yield sorted p-values [0.008, 0.019, 0.042, 0.210] tested at FDR level q = 0.05. Which are rejected under Benjamini-Hochberg?"
  },
  {
    "id": "lec-69",
    "date": "04 Nov 2026",
    "day": "Wednesday",
    "week": 12,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Representation Learning & Autoencoders",
    "title": "Lecture 18: Autoencoders, Linear PCA Equivalence & Variational Autoencoders (VAE)",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Proving linear undercomplete autoencoders span the exact same subspace as PCA, and deriving the VAE ELBO reparameterization trick.",
    "keyFormulas": [
      "\\mathcal{L}_{VAE} = \\mathbb{E}_q[\\log p(x|z)] - D_{KL}(q(z|x) \\| p(z))",
      "z = \\mu + \\sigma \\odot \\epsilon, \\; \\epsilon \\sim \\mathcal{N}(0, I)"
    ],
    "detailedNotes": "\n### 1. KL Divergence Closed Form\nFor diagonal Gaussian encoder $q(z|x)=\\mathcal{N}(\\mu, \\text{diag}(\\sigma^2))$ against standard normal prior $\\mathcal{N}(0, I)$, $D_{KL} = -\\frac{1}{2}\\sum_j (1 + \\log\\sigma_j^2 - \\mu_j^2 - \\sigma_j^2)$.\n\n### 2. Reparameterization Trick\nSampling $\\epsilon \\sim \\mathcal{N}(0,I)$ moves stochasticity outside gradient path so backprop updates $\\mu$ and $\\sigma$ directly.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Representation Learning & Autoencoders.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Autoencoders, Linear PCA Equivalence & Variational Autoencoders (VAE)",
      "problem": "Compute the 1D KL divergence between q(z|x) = N(mu=1, sigma=2) and prior p(z) = N(0, 1).",
      "steps": [
        "Step 1: Plug into formula: -0.5 * (1 + ln(4) - 1^2 - 4).",
        "Step 2: = -0.5 * (1 + 1.3863 - 5) = -0.5 * (-2.6137) = 1.3069 nats."
      ],
      "finalAnswer": "KL(q || p) = 1.3069 nats."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Plug into formula: -0.5 * (1 + ln(4) - 1^2 - 4). Step 2: = -0.5 * (1 + 1.3863 - 5) = -0.5 * (-2.6137) = 1.3069 nats. Conclusion: KL(q || p) = 1.3069 nats.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "import math\nmu, var = 1.0, 4.0\nprint(\"KL:\", -0.5*(1 + math.log(var) - mu**2 - var))",
    "mstReviewQuestion": "Compute the 1D KL divergence between q(z|x) = N(mu=1, sigma=2) and prior p(z) = N(0, 1)."
  },
  {
    "id": "lec-70",
    "date": "05 Nov 2026",
    "day": "Thursday",
    "week": 12,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Multi-Agent AI & Partially Observable MDPs",
    "title": "Lecture 18: POMDPs, Belief-State MDPs & Nash Equilibrium in Game Theory",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Decision making under partial observability via belief updates over state simplexes, and mixed-strategy Nash equilibria via minimax LP.",
    "keyFormulas": [
      "b'(s') = \\eta \\, O(o|s', a) \\sum_s P(s'|s, a) b(s)",
      "\\max_p \\min_q p^T M q"
    ],
    "detailedNotes": "\n### 1. Belief State as Sufficient Statistic\nAlthough true state $s_t$ is hidden in a POMDP, the probability distribution $b_t(s)$ turns the problem into a continuous-state fully observable Belief-MDP.\n\n### 2. Nash Equilibrium Guarantee\nEvery finite game admits at least one mixed-strategy Nash Equilibrium where no player improves payoff by unilaterally changing distribution.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Multi-Agent AI & Partially Observable MDPs.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: POMDPs, Belief-State MDPs & Nash Equilibrium in Game Theory",
      "problem": "In Zero-Sum payoff matrix M = [[3, -1], [-2, 4]], find Row player mixed strategy p = [p, 1-p] equating opponent column payoffs.",
      "steps": [
        "Step 1: Equalize expected payoffs: Col1 = 3p - 2(1-p) = 5p - 2; Col2 = -p + 4(1-p) = 4 - 5p.",
        "Step 2: Set 5p - 2 = 4 - 5p => 10p = 6 => p = 0.6.",
        "Step 3: Expected game value v = 5(0.6) - 2 = 1.0."
      ],
      "finalAnswer": "Optimal mixed strategy p* = (0.6, 0.4) with minimax value v* = +1.0."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: Equalize expected payoffs: Col1 = 3p - 2(1-p) = 5p - 2; Col2 = -p + 4(1-p) = 4 - 5p. Step 2: Set 5p - 2 = 4 - 5p => 10p = 6 => p = 0.6. Step 3: Expected game value v = 5(0.6) - 2 = 1.0. Conclusion: Optimal mixed strategy p* = (0.6, 0.4) with minimax value v* = +1.0.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "p = 6/10\nprint(\"p:\", p, \"Game Value:\", 5*p - 2)",
    "mstReviewQuestion": "In Zero-Sum payoff matrix M = [[3, -1], [-2, 4]], find Row player mixed strategy p = [p, 1-p] equating opponent column payoffs."
  },
  {
    "id": "lec-71",
    "date": "06 Nov 2026",
    "day": "Friday",
    "week": 12,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: Bayesian & GLM Lab",
    "title": "Tutorial 12: Implementing Logistic IRLS & Bayesian Conjugate Updating in Python",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Implementing Newton-Raphson / IRLS solver for binary classification and plotting sequential Beta posterior convergence.",
    "keyFormulas": [
      "\\theta_{t+1} = \\theta_t - H^{-1} g = \\theta_t + (X^T W X)^{-1} X^T (y - p)"
    ],
    "detailedNotes": "\n### 1. Newton-Raphson Weight Matrix\nFor logistic regression, Hessian $H = X^T W X$ where diagonal weight matrix $W_{ii} = p_i(1-p_i) > 0$. Since $H \\succeq 0$, negative log-likelihood is globally convex!\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Bayesian & GLM Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Implementing Logistic IRLS & Bayesian Conjugate Updating in Python",
      "problem": "In 1D logistic Newton step at p_i = 0.5 for 4 samples, what are the diagonal weights W_ii in X^T W X?",
      "steps": [
        "Step 1: W_ii = p_i * (1 - p_i) = 0.5 * 0.5 = 0.25.",
        "Step 2: Thus Hessian is 0.25 * (X^T X)."
      ],
      "finalAnswer": "Diagonal weight W_ii = 0.25."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: W_ii = p_i * (1 - p_i) = 0.5 * 0.5 = 0.25. Step 2: Thus Hessian is 0.25 * (X^T X). Conclusion: Diagonal weight W_ii = 0.25.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "p = 0.5\nprint(\"IRLS diagonal weight:\", p*(1-p))",
    "mstReviewQuestion": "In 1D logistic Newton step at p_i = 0.5 for 4 samples, what are the diagonal weights W_ii in X^T W X?"
  },
  {
    "id": "lec-72",
    "date": "07 Nov 2026",
    "day": "Saturday",
    "week": 12,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: MDP & Bayesian Inference Lab",
    "title": "Tutorial 12B: GridWorld Value Iteration Solver & Variable Elimination Trace",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "End-to-end GridWorld stochastic transition Value Iteration simulator and exact Bayesian Network variable elimination ordering.",
    "keyFormulas": [
      "V_{k+1}(s) = \\max_a \\sum_{s'} P(s'|s,a)[R(s,a,s') + \\gamma V_k(s')]"
    ],
    "detailedNotes": "\n### 1. Asynchronous vs Synchronous Updates\nGauss-Seidel in-place asynchronous updates use newly computed $V_{k+1}(s)$ immediately inside the same sweep, cutting iterations to convergence in half.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: MDP & Bayesian Inference Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: GridWorld Value Iteration Solver & Variable Elimination Trace",
      "problem": "In a 2-state deterministic MDP (S1->S2 reward 0; S2->S1 reward +5) with gamma=0.8, find exact steady values V*(S1), V*(S2).",
      "steps": [
        "Step 1: V(S1) = 0 + 0.8 V(S2); V(S2) = 5 + 0.8 V(S1).",
        "Step 2: Substitute: V(S2) = 5 + 0.64 V(S2) => 0.36 V(S2) = 5 => V(S2) = 13.89.",
        "Step 3: V(S1) = 0.8 * 13.89 = 11.11."
      ],
      "finalAnswer": "V*(S1) = 11.11 and V*(S2) = 13.89."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: V(S1) = 0 + 0.8 V(S2); V(S2) = 5 + 0.8 V(S1). Step 2: Substitute: V(S2) = 5 + 0.64 V(S2) => 0.36 V(S2) = 5 => V(S2) = 13.89. Step 3: V(S1) = 0.8 * 13.89 = 11.11. Conclusion: V*(S1) = 11.11 and V*(S2) = 13.89.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "v2 = 5 / (1 - 0.8**2)\nv1 = 0.8 * v2\nprint(\"V1:\", round(v1, 2), \"V2:\", round(v2, 2))",
    "mstReviewQuestion": "In a 2-state deterministic MDP (S1->S2 reward 0; S2->S1 reward +5) with gamma=0.8, find exact steady values V*(S1), V*(S2)."
  },
  {
    "id": "lec-73",
    "date": "09 Nov 2026",
    "day": "Monday",
    "week": 13,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 1-4: Advanced Matrix Algebra & Pre-Exam Prep",
    "title": "Lecture 20: Spectral Decompositions, Orthogonal Projections & Operator Isomorphisms",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Connecting idempotent projection matrices P=A(A^TA)^{-1}A^T, orthogonal subspace splitting R^n = Col(A) + Null(A^T), and Hilbert-space self-adjoint operators.",
    "keyFormulas": [
      "P^2 = P, \\; P^T = P \\implies \\lambda(P) \\in \\{0, 1\\}",
      "\\|b\\|^2 = \\|Pb\\|^2 + \\|(I-P)b\\|^2"
    ],
    "detailedNotes": "\n### 1. Projection Matrix Spectrum\nBecause $P^2 = P$, any eigenvalue satisfies $\\lambda^2 = \\lambda \\implies \\lambda \\in \\{0, 1\\}$. Moreover $\\text{rank}(P) = \\text{tr}(P) = \\text{dim}(\\text{Col}(A))$.\n\n### 2. Orthogonal Decomposition Theorem\nEvery vector $b \\in \\mathbb{R}^m$ decomposes uniquely into $p \\in \\text{Col}(A)$ and residual $e \\in \\text{Null}(A^T)$ satisfying $p \\perp e$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 1-4: Advanced Matrix Algebra & Pre-Exam Prep.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Spectral Decompositions, Orthogonal Projections & Operator Isomorphisms",
      "problem": "Find the eigenvalues and trace of an orthogonal projection matrix P projecting R^5 onto a 3-dimensional subspace.",
      "steps": [
        "Step 1: Since P^2 = P, eigenvalues are only 1 and 0.",
        "Step 2: Multiplicity of 1 equals dim(range) = 3; multiplicity of 0 equals dim(null) = 2.",
        "Step 3: Trace(P) = 1 + 1 + 1 + 0 + 0 = 3."
      ],
      "finalAnswer": "Eigenvalues: {1, 1, 1, 0, 0} and Trace(P) = rank(P) = 3."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Since P^2 = P, eigenvalues are only 1 and 0. Step 2: Multiplicity of 1 equals dim(range) = 3; multiplicity of 0 equals dim(null) = 2. Step 3: Trace(P) = 1 + 1 + 1 + 0 + 0 = 3. Conclusion: Eigenvalues: {1, 1, 1, 0, 0} and Trace(P) = rank(P) = 3.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nA = np.array([[1,0],[1,1],[1,-1]], dtype=float)\nP = A @ np.linalg.inv(A.T @ A) @ A.T\nprint(\"Trace:\", np.trace(P), \"Eigs:\", np.round(np.linalg.eigvalsh(P), 2))",
    "mstReviewQuestion": "Find the eigenvalues and trace of an orthogonal projection matrix P projecting R^5 onto a 3-dimensional subspace."
  },
  {
    "id": "lec-74",
    "date": "10 Nov 2026",
    "day": "Tuesday",
    "week": 13,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Module 3-4: Hypothesis Testing & Power Curves",
    "title": "Lecture 19: Likelihood Ratio Tests (LRT), Wilks’ Theorem &Neyman-Pearson Lemma",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Constructing uniformly most powerful tests via likelihood ratios and asymptotic -2 log Lambda ~ Chi-Square distributions.",
    "keyFormulas": [
      "-2 \\ln \\Lambda = -2 \\ln \\frac{\\sup_{\\theta \\in \\Theta_0} L(\\theta)}{\\sup_{\\theta \\in \\Theta} L(\\theta)} \\xrightarrow{d} \\chi^2_r"
    ],
    "detailedNotes": "\n### 1. Neyman-Pearson Optimality\nFor simple hypothesis $H_0: \\theta=\\theta_0$ vs $H_1: \\theta=\\theta_1$, rejecting when $L(\\theta_1)/L(\\theta_0) > k$ achieves maximum statistical power for a fixed significance level $\\alpha$.\n\n### 2. Wilks’ Asymptotic Distribution\nWhen comparing nested models differing by $r$ parameter constraints, $-2 \\ln \\Lambda$ follows $\\chi^2_r$ asymptotically.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 3-4: Hypothesis Testing & Power Curves.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Likelihood Ratio Tests (LRT), Wilks’ Theorem &Neyman-Pearson Lemma",
      "problem": "If full model log-likelihood is -120.4 and reduced nested model (with 2 fewer parameters) has log-likelihood -125.9, compute LRT statistic.",
      "steps": [
        "Step 1: -2 * ln(Lambda) = 2 * (ll_full - ll_reduced).",
        "Step 2: = 2 * (-120.4 - (-125.9)) = 2 * 5.5 = 11.0.",
        "Step 3: Compare against chi^2_{df=2, alpha=0.05} = 5.991 => Reject null (p < 0.005)."
      ],
      "finalAnswer": "LRT statistic = 11.0 > 5.991 critical value; extra 2 parameters are highly significant."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: -2 * ln(Lambda) = 2 * (ll_full - ll_reduced). Step 2: = 2 * (-120.4 - (-125.9)) = 2 * 5.5 = 11.0. Step 3: Compare against chi^2_{df=2, alpha=0.05} = 5.991 => Reject null (p < 0.005). Conclusion: LRT statistic = 11.0 > 5.991 critical value; extra 2 parameters are highly significant.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "LRT = 2 * (-120.4 - (-125.9))\nprint(\"LRT stat:\", LRT)",
    "mstReviewQuestion": "If full model log-likelihood is -120.4 and reduced nested model (with 2 fewer parameters) has log-likelihood -125.9, compute LRT statistic."
  },
  {
    "id": "lec-75",
    "date": "11 Nov 2026",
    "day": "Wednesday",
    "week": 13,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Module 4: MST-2 Consolidation & Gradient Boosting",
    "title": "Lecture 19: XGBoost Second-Order Gain Splitting & Regularized Objective Derivation",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Full mathematical derivation of XGBoost optimal leaf weights w_j* and split gain score using gradients g_i and Hessians h_i.",
    "keyFormulas": [
      "w_j^* = - \\frac{\\sum_{i \\in I_j} g_i}{\\sum_{i \\in I_j} h_i + \\lambda}",
      "\\text{Gain} = \\frac{1}{2}\\left[\\frac{G_L^2}{H_L+\\lambda} + \\frac{G_R^2}{H_R+\\lambda} - \\frac{(G_L+G_R)^2}{H_L+H_R+\\lambda}\\right] - \\gamma"
    ],
    "detailedNotes": "\n### 1. Why XGBoost Beats Standard GBDT\nStandard gradient boosting uses first-order residuals. XGBoost takes a 2nd-order Taylor expansion $g_i f_t(x_i) + \\frac{1}{2} h_i f_t^2(x_i)$ and analytically penalizes tree complexity $\\gamma T + \\frac{1}{2}\\lambda \\sum w_j^2$.\n\n### 2. Built-In Pruning Parameter gamma\nA node splits iff $\\text{Gain} > 0$, meaning the split improvement exceeds minimum loss reduction $\\gamma$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: MST-2 Consolidation & Gradient Boosting.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: XGBoost Second-Order Gain Splitting & Regularized Objective Derivation",
      "problem": "Root node has G=-6, H=4; proposed split produces Left(G_L=-4, H_L=2) and Right(G_R=-2, H_R=2). With lambda=0, gamma=0.3, evaluate Split Gain.",
      "steps": [
        "Step 1: Root similarity = (-6)^2 / 4 = 36/4 = 9.0.",
        "Step 2: Left = 16/2 = 8.0; Right = 4/2 = 2.0; Sum = 10.0.",
        "Step 3: Gain = 0.5*(10.0 - 9.0) - 0.3 = 0.5 - 0.3 = +0.20 > 0 (Split Accepted)."
      ],
      "finalAnswer": "Net XGBoost Split Gain = +0.20 (> 0), so the split is accepted."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Root similarity = (-6)^2 / 4 = 36/4 = 9.0. Step 2: Left = 16/2 = 8.0; Right = 4/2 = 2.0; Sum = 10.0. Step 3: Gain = 0.5*(10.0 - 9.0) - 0.3 = 0.5 - 0.3 = +0.20 > 0 (Split Accepted). Conclusion: Net XGBoost Split Gain = +0.20 (> 0), so the split is accepted.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "gain = 0.5 * ((16/2 + 4/2) - (36/4)) - 0.3\nprint(\"XGBoost Split Gain:\", round(gain, 3))",
    "mstReviewQuestion": "Root node has G=-6, H=4; proposed split produces Left(G_L=-4, H_L=2) and Right(G_R=-2, H_R=2). With lambda=0, gamma=0.3, evaluate Split Gain."
  },
  {
    "id": "lec-76",
    "date": "12 Nov 2026",
    "day": "Thursday",
    "week": 13,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Module 4: MST-2 AI Review & Constraint Reasoning",
    "title": "Lecture 19: MST-2 AI Readiness: Alpha-Beta Proofs, FOL Skolemization & MDP Convergence",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Consolidating game-tree pruning efficiency, complete FOL to CNF conversion (Skolemization), and Bellman optimality contraction proofs.",
    "keyFormulas": [
      "\\exists y \\; \\forall x \\; P(x, y) \\to \\forall x \\; P(x, c)",
      "b_{eff} \\approx O(b^{d/2}) \\text{ under optimal move ordering}"
    ],
    "detailedNotes": "\n### 1. Skolemization Rules\nWhen converting First-Order Logic sentences to CNF, existential quantifiers $\\exists y$ inside scope of universal quantifiers $\\forall x_1 \\dots \\forall x_k$ are replaced by Skolem functions $f(x_1, \\dots, x_k)$.\n\n### 2. Alpha-Beta Best Case\nSorting children (PV move first) halves effective branching exponent from $O(b^d)$ to $O(b^{d/2})$, doubling searchable depth.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: MST-2 AI Review & Constraint Reasoning.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: MST-2 AI Readiness",
      "problem": "In a game tree with branching factor b=16 and depth d=6, compare leaf nodes examined by Minimax vs ideal Alpha-Beta pruning.",
      "steps": [
        "Step 1: Minimax = 16^6 = 16,777,216 nodes.",
        "Step 2: Optimal Alpha-Beta ≈ 2 * 16^(6/2) = 2 * 4096 = 8,192 nodes (over 2000x speedup)."
      ],
      "finalAnswer": "Minimax evaluates ~16.77M nodes; ideal Alpha-Beta drops to ~8,192 nodes."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: Minimax = 16^6 = 16,777,216 nodes. Step 2: Optimal Alpha-Beta ≈ 2 * 16^(6/2) = 2 * 4096 = 8,192 nodes (over 2000x speedup). Conclusion: Minimax evaluates ~16.77M nodes; ideal Alpha-Beta drops to ~8,192 nodes.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "print(\"Minimax:\", 16**6, \"| Optimal Alpha-Beta:\", 2*(16**3))",
    "mstReviewQuestion": "In a game tree with branching factor b=16 and depth d=6, compare leaf nodes examined by Minimax vs ideal Alpha-Beta pruning."
  },
  {
    "id": "lec-77",
    "date": "13 Nov 2026",
    "day": "Friday",
    "week": 13,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations / Stats (Lab & Tutorial)",
    "instructor": "Dr. A. Sen",
    "sessionType": "Lab & Tutorial",
    "module": "Module 1-4: MST-2 Numerical Drill Lab",
    "title": "Tutorial 13: Pre-Exam Timed Drill — SVD, KKT & Statistical Inference Speed Solutions",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Rapid solution templates for 2.5-hour written examinations covering rank-deficient SVD, KKT active/inactive inequality checks, and ANOVA tables.",
    "keyFormulas": [
      "A = U \\Sigma V^T \\implies A = \\sum_{i=1}^r \\sigma_i u_i v_i^T",
      "F = \\frac{SS_{tr}/(k-1)}{SS_E/(N-k)}"
    ],
    "detailedNotes": "\n### 1. Examination Strategy\n- Always verify orthogonality $u_i^T u_j = 0$ and sign consistency $u_i = \\frac{1}{\\sigma_i} A v_i$ in SVD.\n- For KKT, explicitly test both active ($\\lambda_i > 0, g_i=0$) and inactive ($\\lambda_i=0, g_i<0$) cases.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 1-4: MST-2 Numerical Drill Lab.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Pre-Exam Timed Drill — SVD, KKT & Statistical Inference Speed Solutions",
      "problem": "Quick check: Rank-2 matrix has singular values 8 and 3. Find spectral error ||A - A_1||_2 and Frobenius error ||A - A_1||_F of best rank-1 approximation.",
      "steps": [
        "Step 1: By Eckart-Young-Mirsky, spectral norm error = sigma_2 = 3.",
        "Step 2: Since only sigma_2 remains, Frobenius norm error = sqrt(3^2) = 3."
      ],
      "finalAnswer": "Rank-1 approximation error is 3 in both spectral and Frobenius norms."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: By Eckart-Young-Mirsky, spectral norm error = sigma_2 = 3. Step 2: Since only sigma_2 remains, Frobenius norm error = sqrt(3^2) = 3. Conclusion: Rank-1 approximation error is 3 in both spectral and Frobenius norms.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "print(\"Spectral error:\", 3, \"Frobenius error:\", 3)",
    "mstReviewQuestion": "Quick check: Rank-2 matrix has singular values 8 and 3. Find spectral error ||A - A_1||_2 and Frobenius error ||A - A_1||_F of best rank-1 approximation."
  },
  {
    "id": "lec-78",
    "date": "14 Nov 2026",
    "day": "Saturday",
    "week": 13,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Module 4: MST-2 Evaluation Declaration",
    "title": "Tutorial 13B: MST-2 Second Evaluation Declaration (159.5/160 Topper Review)",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Complete walkthrough of Second Mid-Semester Evaluation (MST-2) marking scheme, rubric verification, and grade sheet auditing.",
    "keyFormulas": [
      "\\text{MST-2 Total} = 40 + 40 + 40 + 40 = 160 \\text{ Marks}"
    ],
    "detailedNotes": "\n### 1. MST-2 Cohort Benchmark Summary\nAll 45 candidates evaluated in MST-2 second evaluation. Cohort Topper **Rohan Kumar Chaudhry** achieved **159.5 / 160 (99.69%)** — scoring 40/40 in MFML (F112), ML (F113), and AI (F114), and 39.5/40 in Statistical Methods (F111).\n\n### 2. Official Transcript Verification\nOfficial PDF Grade Cards stamped with BITS Pilani Hyderabad institutional cogwheel seal are now live for download.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: MST-2 Evaluation Declaration.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: MST-2 Second Evaluation Declaration (159.5/160 Topper Review)",
      "problem": "Calculate overall MST-2 percentage and CGPA grade points for 159.5 / 160.",
      "steps": [
        "Step 1: Percentage = (159.5 / 160) * 100 = 99.6875% ≈ 99.69%.",
        "Step 2: All 4 subjects earn A+ Grade (10.0 Grade Points each => SGPA = 10.00)."
      ],
      "finalAnswer": "99.69% (Grade A+ Exemplary, Rank #1 of 45)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Percentage = (159.5 / 160) * 100 = 99.6875% ≈ 99.69%. Step 2: All 4 subjects earn A+ Grade (10.0 Grade Points each => SGPA = 10.00). Conclusion: 99.69% (Grade A+ Exemplary, Rank #1 of 45).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "print(\"MST-2 %:\", round(159.5/160*100, 2))",
    "mstReviewQuestion": "Calculate overall MST-2 percentage and CGPA grade points for 159.5 / 160."
  },
  {
    "id": "lec-79",
    "date": "16 Nov 2026",
    "day": "Monday",
    "week": 14,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 1-4: Offline Exam Briefing",
    "title": "Lecture 21: Final Pre-MST Offline Protocol, LTC Seating & High-Yield Algebra Recap",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Final verification of LTC Hyderabad offline hall procedures, closed-book proof tips, and algebraic determinant/eigenvalue shortcuts.",
    "keyFormulas": [
      "\\det(A) = \\prod \\lambda_i, \\quad \\text{tr}(A) = \\sum \\lambda_i"
    ],
    "detailedNotes": "\n### 1. Offline Exam Preparation Checklist\nCarry physical BITS Admit Card + ID card, blue/black ballpoint pens, and non-programmable scientific calculator (Casio fx-991). Arrive at Academic Block / LTC Hyderabad Campus 30 minutes prior (06:00 PM for 06:30 PM start).\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 1-4: Offline Exam Briefing.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Final Pre-MST Offline Protocol, LTC Seating & High-Yield Algebra Recap",
      "problem": "A 3x3 matrix has trace 10, determinant 24, and one eigenvalue equal to 6. Find the other two eigenvalues.",
      "steps": [
        "Step 1: l2 + l3 = 10 - 6 = 4.",
        "Step 2: l2 * l3 = 24 / 6 = 4.",
        "Step 3: Quadratic t^2 - 4t + 4 = (t-2)^2 = 0 => l2 = 2, l3 = 2."
      ],
      "finalAnswer": "Eigenvalues are {6, 2, 2}."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: l2 + l3 = 10 - 6 = 4. Step 2: l2 * l3 = 24 / 6 = 4. Step 3: Quadratic t^2 - 4t + 4 = (t-2)^2 = 0 => l2 = 2, l3 = 2. Conclusion: Eigenvalues are {6, 2, 2}.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "print(\"Sum=4, Prod=4 => Eigenvalues 2, 2\")",
    "mstReviewQuestion": "A 3x3 matrix has trace 10, determinant 24, and one eigenvalue equal to 6. Find the other two eigenvalues."
  },
  {
    "id": "lec-80",
    "date": "17 Nov 2026",
    "day": "Tuesday",
    "week": 14,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations / Stats (Lab & Tutorial)",
    "instructor": "Dr. A. Sen",
    "sessionType": "Lab & Tutorial",
    "module": "Exam Solutions Walkthrough: Day 1",
    "title": "Offline MST Day 1 Debrief: Mathematical Foundations (BITS F112) Official Solutions",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Post-exam official solution breakdown for BITS F112 offline examination held 06:30 PM – 09:00 PM at LTC-101 Hyderabad.",
    "keyFormulas": [
      "A = Q \\Lambda Q^T",
      "\\nabla_x f(x) = 0, \\; \\nabla^2 f(x) \\succ 0"
    ],
    "detailedNotes": "\n### 1. Day 1 Paper Reflection\nKey questions tested Gram-Schmidt orthogonalization in weighted spaces, Hessian positive definiteness of regularized convex objectives, and SVD rank-1 truncation bounds.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Exam Solutions Walkthrough: Day 1.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Mathematical Foundations (BITS F112) Official Solutions",
      "problem": "Find the projection of b=[2, 4]^T onto unit line u=[3/5, 4/5]^T.",
      "steps": [
        "Step 1: Dot product u^T b = 0.6*2 + 0.8*4 = 1.2 + 3.2 = 4.4.",
        "Step 2: Projection p = (u^T b) u = 4.4 * [0.6, 0.8]^T = [2.64, 3.52]^T."
      ],
      "finalAnswer": "Projection vector p = [2.64, 3.52]^T."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Dot product u^T b = 0.6*2 + 0.8*4 = 1.2 + 3.2 = 4.4. Step 2: Projection p = (u^T b) u = 4.4 * [0.6, 0.8]^T = [2.64, 3.52]^T. Conclusion: Projection vector p = [2.64, 3.52]^T.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nu, b = np.array([0.6, 0.8]), np.array([2.0, 4.0])\nprint(\"Projection:\", (u @ b) * u)",
    "mstReviewQuestion": "Find the projection of b=[2, 4]^T onto unit line u=[3/5, 4/5]^T."
  },
  {
    "id": "lec-81",
    "date": "18 Nov 2026",
    "day": "Wednesday",
    "week": 14,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Lab & Tutorial",
    "module": "Exam Solutions Walkthrough: Day 2",
    "title": "Offline MST Day 2 Debrief: Statistical Methods (BITS F111) Official Solutions",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Post-exam solution key for BITS F111 offline paper (LTC-102): MLE derivations, CLT normal intervals, and One-Way ANOVA F-tests.",
    "keyFormulas": [
      "\\hat{\\lambda}_{MLE} = \\frac{1}{\\bar{X}}",
      "CI = \\bar{x} \\pm t_{\\alpha/2, n-1} \\frac{s}{\\sqrt{n}}"
    ],
    "detailedNotes": "\n### 1. Day 2 Paper Reflection\nStudents derived unbiasedness of sample variance $s^2$, evaluated Chi-square independence tables, and verified Cramér-Rao lower bounds for Exponential distributions.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Exam Solutions Walkthrough: Day 2.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Statistical Methods (BITS F111) Official Solutions",
      "problem": "Compute the Fisher Information I(theta) for X ~ Exponential(rate=theta) on single sample and n=25 samples.",
      "steps": [
        "Step 1: log f(x;theta) = ln(theta) - theta*x.",
        "Step 2: First derivative = 1/theta - x; Second derivative = -1/theta^2.",
        "Step 3: I_1(theta) = -E[-1/theta^2] = 1/theta^2; I_25(theta) = 25/theta^2."
      ],
      "finalAnswer": "CRLB for n=25 observations is Var >= theta^2 / 25."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: log f(x;theta) = ln(theta) - theta*x. Step 2: First derivative = 1/theta - x; Second derivative = -1/theta^2. Step 3: I_1(theta) = -E[-1/theta^2] = 1/theta^2; I_25(theta) = 25/theta^2. Conclusion: CRLB for n=25 observations is Var >= theta^2 / 25.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "print(\"Fisher info for n=25: 25 / theta^2\")",
    "mstReviewQuestion": "Compute the Fisher Information I(theta) for X ~ Exponential(rate=theta) on single sample and n=25 samples."
  },
  {
    "id": "lec-82",
    "date": "19 Nov 2026",
    "day": "Thursday",
    "week": 14,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Exam Solutions Walkthrough: Day 3",
    "title": "Offline MST Day 3 Debrief: Machine Learning (BITS F113) Official Solutions",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Post-exam walkthrough for BITS F113 (LTC-101): Ridge closed-form derivation, SVM KKT multipliers, and Gini Impurity splitting.",
    "keyFormulas": [
      "\\theta_{ridge} = (X^T X + \\lambda I)^{-1} X^T y",
      "G = 1 - \\sum p_k^2"
    ],
    "detailedNotes": "\n### 1. Day 3 Paper Reflection\nFocused heavily on comparing L1 Lasso corner geometry vs L2 Ridge shrinkage, computing ROC-AUC via trapezoidal rule, and solving numerical XGBoost splits.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Exam Solutions Walkthrough: Day 3.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Machine Learning (BITS F113) Official Solutions",
      "problem": "Compute Gini impurity for a node with 6 positive and 4 negative examples.",
      "steps": [
        "Step 1: Proportions p+ = 0.6, p- = 0.4.",
        "Step 2: Gini = 1 - (0.6^2 + 0.4^2) = 1 - (0.36 + 0.16) = 0.48."
      ],
      "finalAnswer": "Gini Impurity = 0.48."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Proportions p+ = 0.6, p- = 0.4. Step 2: Gini = 1 - (0.6^2 + 0.4^2) = 1 - (0.36 + 0.16) = 0.48. Conclusion: Gini Impurity = 0.48.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "print(\"Gini:\", round(1 - (0.6**2 + 0.4**2), 2))",
    "mstReviewQuestion": "Compute Gini impurity for a node with 6 positive and 4 negative examples."
  },
  {
    "id": "lec-83",
    "date": "20 Nov 2026",
    "day": "Friday",
    "week": 14,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Lab & Tutorial",
    "module": "Exam Solutions Walkthrough: Day 4",
    "title": "Offline MST Day 4 Debrief: Artificial Intelligence (BITS F114) Official Solutions",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Post-exam walkthrough for BITS F114 (LTC-103): A* consistency proofs, Alpha-Beta pruning game trees, and CNF resolution proofs.",
    "keyFormulas": [
      "h(n) \\le c(n,a,n') + h(n')",
      "f(n) = g(n) + h(n)"
    ],
    "detailedNotes": "\n### 1. Day 4 Paper Reflection\nCovered sliding-tile Manhattan vs Misplaced Tiles dominance proof, pruning branches during Minimax DFS, and resolving FOL clauses via Most General Unifier (MGU).\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Exam Solutions Walkthrough: Day 4.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Artificial Intelligence (BITS F114) Official Solutions",
      "problem": "Given P(a, f(x)) and P(y, f(g(b))), find the Most General Unifier (MGU).",
      "steps": [
        "Step 1: Match argument 1: a with y => {y/a}.",
        "Step 2: Match argument 2: f(x) with f(g(b)) => x with g(b) => {x/g(b)}."
      ],
      "finalAnswer": "MGU theta = {y / a, x / g(b)}."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: Match argument 1: a with y => {y/a}. Step 2: Match argument 2: f(x) with f(g(b)) => x with g(b) => {x/g(b)}. Conclusion: MGU theta = {y / a, x / g(b)}.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "print(\"MGU:\", {\"y\": \"a\", \"x\": \"g(b)\"})",
    "mstReviewQuestion": "Given P(a, f(x)) and P(y, f(g(b))), find the Most General Unifier (MGU)."
  },
  {
    "id": "lec-84",
    "date": "21 Nov 2026",
    "day": "Saturday",
    "week": 14,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Practical Capstone & Final Exam Transition",
    "title": "Tutorial 14: Post-MST Capstone Benchmarking & Final Exam Transition Briefing",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Reviewing the 99/100 Advanced ML Capstone (PINNs + Conformal Uncertainty + FastAPI deployment) and launching final month prep.",
    "keyFormulas": [
      "\\hat{C}(x) = [\\hat{y} - q_{1-\\alpha}, \\hat{y} + q_{1-\\alpha}]"
    ],
    "detailedNotes": "\n### 1. Split Conformal Prediction\nProvides distribution-free finite-sample coverage guarantee $P(Y_{test} \\in \\hat{C}(X_{test})) \\ge 1 - \\alpha$ regardless of underlying neural architecture.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Practical Capstone & Final Exam Transition.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Post-MST Capstone Benchmarking & Final Exam Transition Briefing",
      "problem": "Sorted calibration nonconformity residuals (n=19): 18th value is 0.42. Find 90% conformal quantile radius.",
      "steps": [
        "Step 1: k = ceil((n+1)*(1-alpha)) = ceil(20 * 0.90) = 18.",
        "Step 2: Radius q = 18th sorted residual = 0.42."
      ],
      "finalAnswer": "Conformal prediction interval +/- 0.42 guarantees >= 90% coverage."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: k = ceil((n+1)*(1-alpha)) = ceil(20 * 0.90) = 18. Step 2: Radius q = 18th sorted residual = 0.42. Conclusion: Conformal prediction interval +/- 0.42 guarantees >= 90% coverage.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "import math\nprint(\"Rank index:\", math.ceil(20*0.9))",
    "mstReviewQuestion": "Sorted calibration nonconformity residuals (n=19): 18th value is 0.42. Find 90% conformal quantile radius."
  },
  {
    "id": "lec-85",
    "date": "23 Nov 2026",
    "day": "Monday",
    "week": 15,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Module 2: Advanced Algebra Problem Workshop",
    "title": "Lecture 22: Complicated Matrix Polynomials, Jordan Chains & Rayleigh Quotients",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Deep dive into coupled 3x3 Jordan chains (P^{-1}BP = J), Cayley-Hamilton quartic reductions, and Rayleigh quotient bounds for Final Exam.",
    "keyFormulas": [
      "A^4 - 6A^3 + 9A^2 - 4A + 3I = 3I",
      "P^{-1} B P = J \\implies e^{Bt} = P e^{Jt} P^{-1}"
    ],
    "detailedNotes": "\n### 1. Handling Repeated Eigenvalues\nWhen eigenvalue $\\lambda=3$ has algebraic multiplicity 3 and geometric multiplicity 2, $\\text{rank}(B - 3I) = 1$. Pick $v_1 \\in \\text{Col}(B-3I) \\cap \\ker(B-3I)$ to chain $(B-3I)v_2 = v_1$.\n\n### 2. Preparing for Maths Class Test (30 Marks)\nSix complicated algebra problems spanning Cayley-Hamilton, Jordan Form, Rank-Deficient SVD/Pseudoinverse, Quadratic Forms, Orthogonal Projections, and Self-Adjoint Polynomial Operators.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 2: Advanced Algebra Problem Workshop.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Complicated Matrix Polynomials, Jordan Chains & Rayleigh Quotients",
      "problem": "Verify if v1 = [1, 1, 0]^T lies in both Col(M) and Null(M) for M = [[-1, 1, 1], [-1, 1, 1], [0, 0, 0]].",
      "steps": [
        "Step 1: M * [0, 1, 0]^T = [1, 1, 0]^T => v1 is in Col(M).",
        "Step 2: M * [1, 1, 0]^T = [-1+1+0, -1+1+0, 0]^T = [0, 0, 0]^T => v1 is in Null(M)."
      ],
      "finalAnswer": "v1 = [1, 1, 0]^T initiates a valid size-2 Jordan chain."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: M * [0, 1, 0]^T = [1, 1, 0]^T => v1 is in Col(M). Step 2: M * [1, 1, 0]^T = [-1+1+0, -1+1+0, 0]^T = [0, 0, 0]^T => v1 is in Null(M). Conclusion: v1 = [1, 1, 0]^T initiates a valid size-2 Jordan chain.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nM = np.array([[-1,1,1],[-1,1,1],[0,0,0]])\nv1 = np.array([1,1,0])\nprint(\"M @ v1:\", M @ v1)",
    "mstReviewQuestion": "Verify if v1 = [1, 1, 0]^T lies in both Col(M) and Null(M) for M = [[-1, 1, 1], [-1, 1, 1], [0, 0, 0]]."
  },
  {
    "id": "lec-86",
    "date": "24 Nov 2026",
    "day": "Tuesday",
    "week": 15,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Two-Way ANOVA & Interaction Effects",
    "title": "Lecture 20: Two-Way ANOVA with Replication, Interaction SS & Tukey HSD",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Decomposing total variation into Factor A, Factor B, A x B Interaction, and Pure Error, plus Family-Wise Post-Hoc Tukey HSD tests.",
    "keyFormulas": [
      "SS_T = SS_A + SS_B + SS_{AB} + SS_E",
      "HSD = q_{\\alpha, k, df_E} \\sqrt{\\frac{MS_E}{n_i}}"
    ],
    "detailedNotes": "\n### 1. Interpreting Interaction Plots\nParallel cell-mean lines indicate zero interaction ($SS_{AB} \\approx 0$). Crossing or diverging lines reveal that Factor A’s effect depends strongly on Factor B’s level.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Two-Way ANOVA & Interaction Effects.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Two-Way ANOVA with Replication, Interaction SS & Tukey HSD",
      "problem": "In a 2x3 balanced ANOVA with r=4 replicates per cell (N=24), calculate df for Factor A, Factor B, Interaction AB, and Error.",
      "steps": [
        "Step 1: df_A = 2-1 = 1; df_B = 3-1 = 2; df_AB = 1*2 = 2.",
        "Step 2: df_E = N - a*b = 24 - 6 = 18. Sum: 1+2+2+18 = 23 = N-1."
      ],
      "finalAnswer": "Degrees of freedom: A(1), B(2), AB(2), Error(18)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: df_A = 2-1 = 1; df_B = 3-1 = 2; df_AB = 1*2 = 2. Step 2: df_E = N - a*b = 24 - 6 = 18. Sum: 1+2+2+18 = 23 = N-1. Conclusion: Degrees of freedom: A(1), B(2), AB(2), Error(18).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "print(\"df_total:\", 1+2+2+18)",
    "mstReviewQuestion": "In a 2x3 balanced ANOVA with r=4 replicates per cell (N=24), calculate df for Factor A, Factor B, Interaction AB, and Error."
  },
  {
    "id": "lec-87",
    "date": "25 Nov 2026",
    "day": "Wednesday",
    "week": 15,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Module 4: Kernel Methods & Sequence Architectures",
    "title": "Lecture 20: Recurrent Networks (LSTM/GRU), Self-Attention & Transformer Math",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Connecting dot-product attention softmax(QK^T / sqrt(d_k))V with kernel similarity smoothing and gradient flow.",
    "keyFormulas": [
      "\\text{Attention}(Q,K,V) = \\text{softmax}\\left(\\frac{QK^T}{\\sqrt{d_k}}\\right) V"
    ],
    "detailedNotes": "\n### 1. Why Scale by sqrt(d_k)?\nIf $q, k$ have zero mean and unit variance components, $q^T k$ has variance $d_k$. Dividing by $\\sqrt{d_k}$ keeps pre-softmax logits at unit variance, preventing vanishing softmax gradients.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: Kernel Methods & Sequence Architectures.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Recurrent Networks (LSTM/GRU), Self-Attention & Transformer Math",
      "problem": "Query q=[1, 2], Keys k1=[1, 0], k2=[0, 1] with d_k=4. Compute scaled attention weights on k1 and k2.",
      "steps": [
        "Step 1: Dot products: q.k1 = 1, q.k2 = 2.",
        "Step 2: Divide by sqrt(4)=2 => scaled logits [0.5, 1.0].",
        "Step 3: softmax([0.5, 1.0]) = [e^0.5 / (e^0.5 + e^1), e^1 / (e^0.5 + e^1)] = [0.3775, 0.6225]."
      ],
      "finalAnswer": "Attention weights: [0.378, 0.622]."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Dot products: q.k1 = 1, q.k2 = 2. Step 2: Divide by sqrt(4)=2 => scaled logits [0.5, 1.0]. Step 3: softmax([0.5, 1.0]) = [e^0.5 / (e^0.5 + e^1), e^1 / (e^0.5 + e^1)] = [0.3775, 0.6225]. Conclusion: Attention weights: [0.378, 0.622].",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "import numpy as np\ns = np.array([0.5, 1.0])\nw = np.exp(s) / np.sum(np.exp(s))\nprint(\"Attention weights:\", np.round(w, 4))",
    "mstReviewQuestion": "Query q=[1, 2], Keys k1=[1, 0], k2=[0, 1] with d_k=4. Compute scaled attention weights on k1 and k2."
  },
  {
    "id": "lec-88",
    "date": "26 Nov 2026",
    "day": "Thursday",
    "week": 15,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Module 4: AI Ethics, Alignment & Neuro-Symbolic Integration",
    "title": "Lecture 20: Neuro-Symbolic AI, MCTS (AlphaZero UCT) & Formal Verification",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Monte Carlo Tree Search (UCT exploration-exploitation formula) combining neural value heads with classical tree lookahead.",
    "keyFormulas": [
      "UCT(s, a) = Q(s, a) + c \\sqrt{\\frac{\\ln N(s)}{N(s, a)}}"
    ],
    "detailedNotes": "\n### 1. The Four Stages of MCTS\n(1) **Selection** via UCT down tree, (2) **Expansion** of new leaf node, (3) **Simulation / Neural Value Evaluation**, (4) **Backpropagation** of win statistics up the path.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Module 4: AI Ethics, Alignment & Neuro-Symbolic Integration.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Neuro-Symbolic AI, MCTS (AlphaZero UCT) & Formal Verification",
      "problem": "Parent node N(s)=100, Action A has Q=0.60, N(s,A)=10, exploration c=1.4. Compute UCT score.",
      "steps": [
        "Step 1: ln(100) ≈ 4.6052; sqrt(4.6052 / 10) = sqrt(0.46052) ≈ 0.6786.",
        "Step 2: UCT = 0.60 + 1.4 * 0.6786 = 0.60 + 0.950 = 1.550."
      ],
      "finalAnswer": "UCT priority score = 1.550."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: ln(100) ≈ 4.6052; sqrt(4.6052 / 10) = sqrt(0.46052) ≈ 0.6786. Step 2: UCT = 0.60 + 1.4 * 0.6786 = 0.60 + 0.950 = 1.550. Conclusion: UCT priority score = 1.550.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "import math\nprint(\"UCT:\", round(0.6 + 1.4*math.sqrt(math.log(100)/10), 3))",
    "mstReviewQuestion": "Parent node N(s)=100, Action A has Q=0.60, N(s,A)=10, exploration c=1.4. Compute UCT score."
  },
  {
    "id": "lec-89",
    "date": "27 Nov 2026",
    "day": "Friday",
    "week": 15,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations / Stats (Lab & Tutorial)",
    "instructor": "Dr. A. Sen",
    "sessionType": "Lab & Tutorial",
    "module": "Class Test Evaluation (Out of 30 Marks)",
    "title": "Class Test & Lab 15: BITS F112 Maths Class Test (30 Marks) — Complicated Algebra Paper",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Conducted 30-Mark Class Test on Advanced Linear & Abstract Algebra (Cayley-Hamilton, Jordan Form, Rank-Deficient SVD, Quadratic Forms, Projections & Legendre Operators).",
    "keyFormulas": [
      "A^4 - 6A^3 + 9A^2 - 4A + 3I = 3I",
      "M^+ = V \\Sigma^+ U^T",
      "T(P_k) = -k(k+1)P_k"
    ],
    "detailedNotes": "\n### 1. Maths Class Test Structure (30 Marks Total)\nSix compulsory complicated Algebra questions (5 Marks each):\n- **Q1**: Cayley-Hamilton Theorem & Quartic Matrix Reduction\n- **Q2**: Defective Jordan Canonical Form & Exponential\n- **Q3**: SVD & Moore-Penrose Pseudoinverse of 2x3 Matrix\n- **Q4**: Quadratic Form Orthogonal Diagonalization & Rayleigh Bounds\n- **Q5**: Projection Subspaces, Four Fundamental Subspaces & Pythagoras\n- **Q6**: Self-Adjoint Legendre Operator on Inner Product Space P2(R)\n\n### 2. Result Summary\nTop Score: **Rohan Kumar Chaudhry — 29.0 / 30 (Rank #1 of 45)**! All 45 students’ graded answer scripts and solutions are published in the Class Test & Algebra Solutions Portal.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Class Test Evaluation (Out of 30 Marks).",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: BITS F112 Maths Class Test (30 Marks) — Complicated Algebra Paper",
      "problem": "Quick check on Q1: For A = [[2,-1,1],[-1,2,-1],[1,-1,2]], compute A^{-1} using minimal polynomial l^2 - 5l + 4 = 0.",
      "steps": [
        "Step 1: Since A^2 - 5A + 4I = 0 => A(5I - A) = 4I.",
        "Step 2: Divide by 4A: A^{-1} = (1/4)(5I - A) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]."
      ],
      "finalAnswer": "A^{-1} = [[0.75, 0.25, -0.25], [0.25, 0.75, 0.25], [-0.25, 0.25, 0.75]]."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Since A^2 - 5A + 4I = 0 => A(5I - A) = 4I. Step 2: Divide by 4A: A^{-1} = (1/4)(5I - A) = (1/4)[[3,1,-1],[1,3,1],[-1,1,3]]. Conclusion: A^{-1} = [[0.75, 0.25, -0.25], [0.25, 0.75, 0.25], [-0.25, 0.25, 0.75]].",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "import numpy as np\nA = np.array([[2,-1,1],[-1,2,-1],[1,-1,2]], dtype=float)\nprint(\"Check min poly A_inv:\n\", 0.25*(5*np.eye(3) - A))",
    "mstReviewQuestion": "Quick check on Q1: For A = [[2,-1,1],[-1,2,-1],[1,-1,2]], compute A^{-1} using minimal polynomial l^2 - 5l + 4 = 0."
  },
  {
    "id": "lec-90",
    "date": "28 Nov 2026",
    "day": "Saturday",
    "week": 15,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Lab & Tutorial",
    "module": "Class Test Evaluation (Out of 30 Marks)",
    "title": "Class Test & Lab 15B: Stats, ML & AI Class Tests (30 Marks) Evaluation Workshop",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Evaluation and complete solution review for BITS F111 (Stats), BITS F113 (ML), and BITS F114 (AI) 30-Mark Class Tests.",
    "keyFormulas": [
      "\\text{Class Test Avg (Rohan)} = \\frac{29.0 + 28.5 + 29.5 + 29.0}{4} = 29.0 / 30"
    ],
    "detailedNotes": "\n### 1. Multi-Subject Class Test Standings (Out of 30)\nAll 45 students completed the end-of-November Class Tests across all 4 subjects:\n- **BITS F112 (Maths Test)**: Rohan **29.0 / 30** (Rank #1)\n- **BITS F111 (Statistics)**: Rohan **28.5 / 30** (Rank #1)\n- **BITS F113 (Machine Learning)**: Rohan **29.5 / 30** (Rank #1)\n- **BITS F114 (AI)**: Rohan **29.0 / 30** (Rank #1)\nOverall Average: **29.0 / 30 (96.7%)** — Rank #1 out of 45 students.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Class Test Evaluation (Out of 30 Marks).",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Stats, ML & AI Class Tests (30 Marks) Evaluation Workshop",
      "problem": "Compute total class test score across all 4 subjects out of 120 if Maths=29.0, Stats=28.5, ML=29.5, AI=29.0.",
      "steps": [
        "Step 1: Sum = 29.0 + 28.5 + 29.5 + 29.0 = 116.0 / 120.",
        "Step 2: Per-subject average out of 30 = 116.0 / 4 = 29.0 / 30 (96.67%)."
      ],
      "finalAnswer": "Total = 116.0 / 120, Average = 29.0 / 30 (Grade A+ Cohort Topper)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: Sum = 29.0 + 28.5 + 29.5 + 29.0 = 116.0 / 120. Step 2: Per-subject average out of 30 = 116.0 / 4 = 29.0 / 30 (96.67%). Conclusion: Total = 116.0 / 120, Average = 29.0 / 30 (Grade A+ Cohort Topper).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "scores = [29.0, 28.5, 29.5, 29.0]\nprint(\"Sum:\", sum(scores), \"Avg/30:\", sum(scores)/4)",
    "mstReviewQuestion": "Compute total class test score across all 4 subjects out of 120 if Maths=29.0, Stats=28.5, ML=29.5, AI=29.0."
  },
  {
    "id": "lec-91",
    "date": "30 Nov 2026",
    "day": "Monday",
    "week": 16,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations for Machine Learning",
    "instructor": "Dr. A. Sen",
    "sessionType": "Theory Lecture",
    "module": "Final Comprehensive Exam Marathon (Part 1)",
    "title": "Lecture 23: Comprehensive Final Prep (BITS F112) — Complete Linear Algebra & Convex Optimization Synthesis",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Open-Book + Closed-Book synthesis for 16 Dec Final Exam: linking Vector Spaces, Spectral Theorem, SVD, Jordan Form, and KKT Conditions.",
    "keyFormulas": [
      "A = U \\Sigma V^T",
      "x^* \\text{ optimal} \\iff \\nabla f(x^*) + \\sum \\lambda_i \\nabla g_i(x^*) = 0"
    ],
    "detailedNotes": "\n### 1. Part A (Closed Book - 60 Mins) Focus\nMemorize exact definitions of positive definiteness, orthogonal projection properties, Cauchy-Schwarz equality condition, and KKT complementary slackness.\n\n### 2. Part B (Open Book - 120 Mins) Focus\nExpect multi-part coupled derivations combining Jordan blocks, pseudoinverses, and quadratic minimization.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Final Comprehensive Exam Marathon (Part 1).",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Comprehensive Final Prep (BITS F112) — Complete Linear Algebra & Convex Optimization Synthesis",
      "problem": "Find the minimum of x^2 + y^2 subject to x + 2y >= 10 using KKT.",
      "steps": [
        "Step 1: L = x^2 + y^2 + lambda*(10 - x - 2y).",
        "Step 2: 2x - lambda = 0 => x = lambda/2; 2y - 2*lambda = 0 => y = lambda.",
        "Step 3: Constraint active: (lambda/2) + 2*lambda = 10 => 2.5*lambda = 10 => lambda = 4 > 0.",
        "Step 4: x* = 2, y* = 4, min value = 4 + 16 = 20."
      ],
      "finalAnswer": "x* = (2, 4), f* = 20, Lagrange multiplier lambda* = 4."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: L = x^2 + y^2 + lambda*(10 - x - 2y). Step 2: 2x - lambda = 0 => x = lambda/2; 2y - 2*lambda = 0 => y = lambda. Step 3: Constraint active: (lambda/2) + 2*lambda = 10 => 2.5*lambda = 10 => lambda = 4 > 0. Step 4: x* = 2, y* = 4, min value = 4 + 16 = 20. Conclusion: x* = (2, 4), f* = 20, Lagrange multiplier lambda* = 4.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "print(\"Optimal x=2, y=4 => obj:\", 2**2 + 4**2)",
    "mstReviewQuestion": "Find the minimum of x^2 + y^2 subject to x + 2y >= 10 using KKT."
  },
  {
    "id": "lec-92",
    "date": "01 Dec 2026",
    "day": "Tuesday",
    "week": 16,
    "subjectCode": "BITS F111",
    "subjectName": "Introduction to Statistical Methods",
    "instructor": "Prof. R. Sharma",
    "sessionType": "Theory Lecture",
    "module": "Final Comprehensive Exam Marathon (Part 2)",
    "title": "Lecture 21: Comprehensive Final Prep (BITS F111) — Inference, ANOVA & Multiple Regression Mastery",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Full revision for 19 Dec Final Exam: comparing MLE vs MoM, Hypothesis Testing errors, Power calculations, Two-Way ANOVA, and VIF diagnostics.",
    "keyFormulas": [
      "VIF_j = \\frac{1}{1 - R_j^2}",
      "F = \\frac{(RSS_{reduced} - RSS_{full})/q}{RSS_{full}/(n-p-1)}"
    ],
    "detailedNotes": "\n### 1. Nested Model Partial F-Test\nTo test whether a subset of $q$ features jointly improves linear fit, evaluate residual drop divided by $q \\cdot \\text{MSE}_{full}$.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Final Comprehensive Exam Marathon (Part 2).",
      "Verify step-by-step analytical derivations and numerical examples for BITS F111.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Comprehensive Final Prep (BITS F111) — Inference, ANOVA & Multiple Regression Mastery",
      "problem": "If full regression with p=5 predictors on n=46 samples has RSS=120, and dropping q=2 predictors raises RSS to 150, compute partial F-stat.",
      "steps": [
        "Step 1: MSE_full = 120 / (46 - 5 - 1) = 120 / 40 = 3.0.",
        "Step 2: Numerator = (150 - 120) / 2 = 15.0.",
        "Step 3: F = 15.0 / 3.0 = 5.0 (df = 2, 40)."
      ],
      "finalAnswer": "Partial F-statistic = 5.00 (significant at alpha=0.05 since F_crit(2,40)=3.23)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F111): Step 1: MSE_full = 120 / (46 - 5 - 1) = 120 / 40 = 3.0. Step 2: Numerator = (150 - 120) / 2 = 15.0. Step 3: F = 15.0 / 3.0 = 5.0 (df = 2, 40). Conclusion: Partial F-statistic = 5.00 (significant at alpha=0.05 since F_crit(2,40)=3.23).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Montgomery & Runger - Applied Statistics; James et al. - An Introduction to Statistical Learning (ISLR)",
    "codeSnippet": "F = ((150 - 120)/2) / (120/40)\nprint(\"Partial F:\", F)",
    "mstReviewQuestion": "If full regression with p=5 predictors on n=46 samples has RSS=120, and dropping q=2 predictors raises RSS to 150, compute partial F-stat."
  },
  {
    "id": "lec-93",
    "date": "02 Dec 2026",
    "day": "Wednesday",
    "week": 16,
    "subjectCode": "BITS F113",
    "subjectName": "Machine Learning",
    "instructor": "Dr. K. Patel",
    "sessionType": "Theory Lecture",
    "module": "Final Comprehensive Exam Marathon (Part 3)",
    "title": "Lecture 21: Comprehensive Final Prep (BITS F113) — Regularization, Ensembles, PCA & Neural Nets",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Revision for 22 Dec Final Exam covering Bias-Variance derivations, Soft-Margin SVM Dual, XGBoost 2nd-order gain, GMM-EM, and Backpropagation.",
    "keyFormulas": [
      "\\text{MSE}(\\hat{f}) = \\text{Bias}^2 + \\text{Var} + \\sigma^2_\\epsilon",
      "K_{RBF}(x, z) = \\exp(-\\gamma \\|x-z\\|^2)"
    ],
    "detailedNotes": "\n### 1. Exam Blueprint Check\nReview exact dual QP setup for SVM with $0 \\le \\alpha_i \\le C$, entropy vs Gini impurity tradeoffs, and backprop Jacobian through BatchNorm + ReLU.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Final Comprehensive Exam Marathon (Part 3).",
      "Verify step-by-step analytical derivations and numerical examples for BITS F113.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Comprehensive Final Prep (BITS F113) — Regularization, Ensembles, PCA & Neural Nets",
      "problem": "Model A has Bias=0.5, Variance=0.20; Model B has Bias=0.1, Variance=0.45. Noise variance = 0.05. Compare expected test MSE.",
      "steps": [
        "Step 1: MSE_A = 0.5^2 + 0.20 + 0.05 = 0.25 + 0.25 = 0.50.",
        "Step 2: MSE_B = 0.1^2 + 0.45 + 0.05 = 0.01 + 0.50 = 0.51."
      ],
      "finalAnswer": "Model A (MSE = 0.50) slightly outperforms Model B (MSE = 0.51) due to lower variance."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F113): Step 1: MSE_A = 0.5^2 + 0.20 + 0.05 = 0.25 + 0.25 = 0.50. Step 2: MSE_B = 0.1^2 + 0.45 + 0.05 = 0.01 + 0.50 = 0.51. Conclusion: Model A (MSE = 0.50) slightly outperforms Model B (MSE = 0.51) due to lower variance.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Christopher M. Bishop - Pattern Recognition and Machine Learning; Kevin Murphy - Probabilistic ML",
    "codeSnippet": "print(\"MSE A:\", 0.5**2+0.2+0.05, \"| MSE B:\", 0.1**2+0.45+0.05)",
    "mstReviewQuestion": "Model A has Bias=0.5, Variance=0.20; Model B has Bias=0.1, Variance=0.45. Noise variance = 0.05. Compare expected test MSE."
  },
  {
    "id": "lec-94",
    "date": "03 Dec 2026",
    "day": "Thursday",
    "week": 16,
    "subjectCode": "BITS F114",
    "subjectName": "Artificial and Computational Intelligence",
    "instructor": "Prof. S. Das",
    "sessionType": "Theory Lecture",
    "module": "Final Comprehensive Exam Marathon (Part 4)",
    "title": "Lecture 21: Comprehensive Final Prep (BITS F114) — Search, Games, Logic, BNs & MDPs",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Complete synthesis for 26 Dec Final Exam: A* admissibility/consistency, Alpha-Beta cutoffs, CNF resolution, Bayesian D-separation, and Bellman Iteration.",
    "keyFormulas": [
      "V^*(s) = \\max_a \\sum_{s'} P(s'|s,a)[R(s,a,s') + \\gamma V^*(s')]",
      "Q(s,a) \\leftarrow Q(s,a) + \\alpha \\delta_t"
    ],
    "detailedNotes": "\n### 1. Comprehensive AI Checklist\nVerify graph search vs tree search optimality difference in A*, Skolemization function dependencies, and exact variable elimination factor multiplication order.\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Final Comprehensive Exam Marathon (Part 4).",
      "Verify step-by-step analytical derivations and numerical examples for BITS F114.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Comprehensive Final Prep (BITS F114) — Search, Games, Logic, BNs & MDPs",
      "problem": "In a 3-step MDP sequence with rewards +2, +4, +10 and gamma=0.5, compute exact discounted return G_0.",
      "steps": [
        "Step 1: G_0 = 2 + 0.5*(4) + 0.5^2*(10).",
        "Step 2: = 2 + 2 + 2.5 = 6.5."
      ],
      "finalAnswer": "Total discounted return G_0 = 6.50."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F114): Step 1: G_0 = 2 + 0.5*(4) + 0.5^2*(10). Step 2: = 2 + 2 + 2.5 = 6.5. Conclusion: Total discounted return G_0 = 6.50.",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Stuart Russell & Peter Norvig - Artificial Intelligence: A Modern Approach (4th Ed)",
    "codeSnippet": "print(\"Discounted return:\", 2 + 0.5*4 + 0.25*10)",
    "mstReviewQuestion": "In a 3-step MDP sequence with rewards +2, +4, +10 and gamma=0.5, compute exact discounted return G_0."
  },
  {
    "id": "lec-95",
    "date": "04 Dec 2026",
    "day": "Friday (Today)",
    "week": 16,
    "subjectCode": "BITS F112",
    "subjectName": "Mathematical Foundations / Stats (Lab & Tutorial)",
    "instructor": "Dr. A. Sen",
    "sessionType": "Lab & Tutorial",
    "module": "Class Test Solutions & Complicated Algebra Doubt Clearing",
    "title": "Today’s Session (04 Dec): Maths Class Test (30 Marks) Complicated Algebra Solutions & Open Student Scripts Review",
    "timing": "6:00 PM - 9:00 PM",
    "summary": "Complete step-by-step Faculty & Topper (Rohan 29/30) walkthrough of all 6 complicated Algebra questions, common batch mistakes across all 45 students, and final 16 Dec prep!",
    "keyFormulas": [
      "A^{-1} = \\frac{1}{4}(5I - A)",
      "P^{-1} B P = \\text{Jordan}(3,3,3)",
      "T(p) = (1-x^2)p'' - 2xp' \\implies \\text{diag}(0,-2,-6)"
    ],
    "detailedNotes": "\n### 1. Today’s Live Session Agenda (04 Dec 2026)\n- Walked through every line of **Q1–Q6 Complicated Algebra Questions (30 Marks)** from the BITS F112 Class Test.\n- Highlighted **Rohan Kumar Chaudhry’s 29/30 answer script** as the reference solution template (noting why Q6 received 4/5 due to omitted integration-by-parts boundary proof).\n- Published **complete solved scripts & question-wise marks for all 45 students** in the open-access portal so any student can compare derivations, inspect deduction notes, and avoid pitfalls in the **16 Dec 2026 Comprehensive Final Exam**!\n    ",
    "objectives": [
      "Master core mathematical foundations and theorems in Class Test Solutions & Complicated Algebra Doubt Clearing.",
      "Verify step-by-step analytical derivations and numerical examples for BITS F112.",
      "Apply computational Python verification techniques toward Comprehensive Final Exam readiness."
    ],
    "workedExample": {
      "title": "Step-by-Step Worked Problem: Maths Class Test (30 Marks) Complicated Algebra Solutions & Open Student Scripts Review",
      "problem": "Solve the Q6 Legendre operator eigenvalue problem T(p)(x) = (1-x^2)p''(x) - 2xp'(x) on p_2(x) = 0.5*(3x^2 - 1).",
      "steps": [
        "Step 1: Differentiate p_2(x): p_2'(x) = 3x, p_2''(x) = 3.",
        "Step 2: Substitute into T: (1-x^2)(3) - 2x(3x) = 3 - 3x^2 - 6x^2 = 3 - 9x^2.",
        "Step 3: Factor -6: 3 - 9x^2 = -6 * [(3x^2 - 1)/2] = -6 * p_2(x)."
      ],
      "finalAnswer": "T(P_2) = -6 P_2, confirming eigenvalue lambda_3 = -6 and matrix representation diag(0, -2, -6)."
    },
    "mstSolution": {
      "marks": "10 Marks",
      "modelAnswer": "Model Answer (BITS F112): Step 1: Differentiate p_2(x): p_2'(x) = 3x, p_2''(x) = 3. Step 2: Substitute into T: (1-x^2)(3) - 2x(3x) = 3 - 3x^2 - 6x^2 = 3 - 9x^2. Step 3: Factor -6: 3 - 9x^2 = -6 * [(3x^2 - 1)/2] = -6 * p_2(x). Conclusion: T(P_2) = -6 P_2, confirming eigenvalue lambda_3 = -6 and matrix representation diag(0, -2, -6).",
      "rubric": [
        "3 Marks for correct theoretical setup & matrix/probabilistic formulation",
        "4 Marks for complete intermediate algebraic/analytical steps",
        "3 Marks for exact final numerical result & interpretation"
      ]
    },
    "readings": "Gilbert Strang - Linear Algebra & Learning from Data; Deisenroth - Mathematics for Machine Learning",
    "codeSnippet": "# Verify Legendre differential operator eigenvalues on {1, x, 0.5*(3x^2-1)}\nimport numpy as np\nT_matrix = np.diag([0, -2, -6])\nprint(\"Legendre operator matrix on P2(R):\n\", T_matrix)",
    "mstReviewQuestion": "Solve the Q6 Legendre operator eigenvalue problem T(p)(x) = (1-x^2)p''(x) - 2xp'(x) on p_2(x) = 0.5*(3x^2 - 1)."
  }
];
