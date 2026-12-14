/**
 * BITS Pilani WILP — Dedicated Practical Examination Preparation Bank (14 & 15 Dec 2026)
 * Completely separate from Comprehensive Final Theory Exam Prep.
 * Answers balanced evenly across A (0), B (1), C (2), D (3).
 */

function makePracMcq(id, mockNum, category, difficulty, topic, marks, question, correctOption, distractors, explanation, answerSlot) {
  const options = [];
  let dPtr = 0;
  for (let i = 0; i < 4; i++) {
    if (i === answerSlot) {
      options.push(correctOption);
    } else {
      options.push(distractors[dPtr++]);
    }
  }
  return {
    id,
    mockNum,
    subjectCode: `PRACTICAL (Mock ${mockNum})`,
    subjectName: 'BITS F113-PR Practical & Capstone Viva',
    category,
    difficulty,
    topic,
    marks,
    question,
    options,
    correctIndex: answerSlot,
    explanation
  };
}

export const practicalMockPresets = [
  {
    id: 'prac_mock_1',
    mockNum: 1,
    title: 'Practical Exam Mock 1 — PINNs, Graph Attention & Feature Engineering',
    subtitle: '14 Dec Prep • System Architecture, PDE Loss, Sensor FFT & Model Design',
    dayLabel: '14 Dec Practical Viva Focus',
    durationMinutes: 20
  },
  {
    id: 'prac_mock_2',
    mockNum: 2,
    title: 'Practical Exam Mock 2 — Validation, Ablation, ONNX FP16 & Drift Ops',
    subtitle: '15 Dec Prep • Leakage-Free Splits, Ablation Studies, Serving Latency & PSI Drift',
    dayLabel: '15 Dec Practical Viva Focus',
    durationMinutes: 20
  }
];

export const practicalMcqBank = [
  // ==================== PRACTICAL MOCK 1 (10 MCQs — Balanced Slots) ====================
  makePracMcq(
    'PM1-Q1', 1, 'Practical • Architecture', 'Moderate', 'Physics-Informed Neural Networks', 2,
    'What is the core role of automatic differentiation (autograd) inside the PDE residual term L_residual of a Physics-Informed Neural Network (PINN)?',
    'Computes exact analytical spatial/temporal partial derivatives (∂u/∂t, ∂²u/∂x²) of network outputs w.r.t. input coordinates',
    [
      'Replaces weight gradients ∂L/∂θ during Adam optimizer backward passes',
      'Removes all non-linear activation functions from hidden layers',
      'Generates random synthetic sensor noise during validation'
    ],
    'Autograd differentiates predicted state fields u_θ(x, t) w.r.t. coordinates (x, t) to evaluate physical differential operators directly.',
    1
  ),
  makePracMcq(
    'PM1-Q2', 1, 'Practical • Graph Attention', 'Hard', 'GATv2 Dynamic Attention', 2,
    'Why does GATv2 (Brody et al.) strictly improve expressiveness over the original GAT formulation on dynamic sensor graphs?',
    'GATv2 applies attention vector aᵀ AFTER LeakyReLU(W[hᵢ || hⱼ]), enabling dynamic ranking of neighbor importance conditioned on query node i',
    [
      'GATv2 removes softmax normalization across incoming neighbors',
      'GATv2 restricts node embeddings strictly to 1D scalars',
      'GATv2 requires unweighted adjacency matrices only'
    ],
    'In original GAT, W and a collapse into a single linear transformation so ranking of keys is static regardless of query node; GATv2 fixes this.',
    2
  ),
  makePracMcq(
    'PM1-Q3', 1, 'Practical • Signal Pipeline', 'Moderate', 'Wavelet & FFT Extraction', 2,
    'Why is Discrete Wavelet Transform (Daubechies-4) preferred over a single global FFT for diagnosing transient bearing impact impulses?',
    'Wavelets provide joint time–frequency localization, isolating short-duration high-frequency fault bursts without losing when they occur',
    [
      'Global FFT preserves exact timestamps of short impulse spikes automatically',
      'Wavelets require strictly linear time-invariant steady-state signals',
      'Discrete Wavelet Transform eliminates Nyquist sampling criteria'
    ],
    'Global FFT averages over the entire window (losing time localization), whereas wavelets zoom finely in time at high frequencies.',
    3
  ),
  makePracMcq(
    'PM1-Q4', 1, 'Practical • Optimization', 'Hard', 'Stiff Multi-Task PINN Losses', 2,
    'During composite loss training J(θ) = L_data + λ_phys L_residual, if PDE residual gradients are 10⁴× larger than data gradients, what occurs and how is it fixed?',
    'Stiff residual gradients overwhelm data fitting; inverse gradient-norm balancing scales λ_phys ∝ ||∇L_data||₂ / ||∇L_residual||₂',
    [
      'Removing L_data entirely solves convergence immediately',
      'Setting λ_phys = 10⁵ guarantees unbiased RUL estimation',
      'Switching ReLU to step functions eliminates stiffness'
    ],
    'Balancing gradient norms prevents the optimizer from ignoring supervised labels while strictly enforcing physical PDE residuals.',
    0
  ),
  makePracMcq(
    'PM1-Q5', 1, 'Practical • Representation', 'Moderate', 'Spectral Normalization & Stability', 2,
    'Why are Tanh / SiLU (Swish) activations used inside PINNs instead of piecewise-linear ReLU?',
    'ReLU has zero second derivative (f"(z) = 0 a.e.), causing second-order PDE terms like ∂²u/∂x² inside physics residuals to vanish',
    [
      'ReLU cannot compute forward dot products in GPU memory',
      'SiLU is always faster to differentiate than linear identity',
      'Tanh forces network outputs to be strictly discrete integers'
    ],
    'Evaluating Laplacian or Navier–Cauchy curvature operators requires smooth non-vanishing C² derivatives provided by Tanh/SiLU.',
    2
  ),
  makePracMcq(
    'PM1-Q6', 1, 'Practical • Feature Selection', 'Easy', 'SHAP Feature Attributions', 2,
    'Which foundational axiom uniquely guarantees that Shapley values (SHAP) assign zero attribution to an unused feature and sum exactly to f(x) − E[f(X)]?',
    'Efficiency, Symmetry, Dummy (Null Player), and Additivity axioms from cooperative game theory',
    [
      'Independence of Irrelevant Alternatives only',
      'Markov Memoryless transition property',
      'Moore–Penrose Pseudoinverse rank condition'
    ],
    'SHAP values uniquely satisfy Efficiency (local accuracy), Dummy, Symmetry, and Consistency axioms.',
    1
  ),
  makePracMcq(
    'PM1-Q7', 1, 'Practical • Loss Formulation', 'Moderate', 'Asymmetric RUL Loss', 2,
    'In Remaining Useful Life (RUL) predictive maintenance, why is an asymmetric PHM penalty often preferred over symmetric MSE for late predictions?',
    'Predicting RUL too high (late alarm after failure) carries much higher catastrophic safety cost than early conservative alerts',
    [
      'Asymmetric loss turns non-convex problems convex',
      'MSE ignores negative residuals completely',
      'Late alarms always yield higher hardware throughput'
    ],
    'Late failure prediction (ŷ > y_true) incurs heavier exponential/linear weight than early maintenance prediction.',
    3
  ),
  makePracMcq(
    'PM1-Q8', 1, 'Practical • Regularization', 'Moderate', 'Heteroscedastic Uncertainty', 2,
    'If a neural regressor outputs both mean μ(x) and log-variance s(x) = log σ²(x), what objective trains calibrated epistemic/aleatoric uncertainty?',
    'Gaussian Negative Log-Likelihood: (1/2)[exp(−s)(y − μ)² + s]',
    [
      'Unweighted L1 MAE loss on μ(x) alone',
      'Binary Hinge margin loss',
      'Cosine similarity between y and s(x)'
    ],
    'Minimizing Gaussian NLL forces σ²(x) to expand on noisy/out-of-distribution inputs while regularizing via the +log σ² penalty.',
    0
  ),
  makePracMcq(
    'PM1-Q9', 1, 'Practical • Data Engineering', 'Easy', 'Windowing Sequence Leakage', 2,
    'When constructing sliding time-series windows for failure prediction, which preprocessing practice introduces severe data leakage?',
    'Fitting StandardScaler (mean/std) on the entire merged time series before splitting train vs test timestamps',
    [
      'Using strictly past lags x_{t−k:t} to predict y_{t+h}',
      'Fitting scalers inside train split only and transforming val/test',
      'Grouping all windows from one asset strictly into one fold'
    ],
    'Computing global mean/variance or normalization quantiles across future test timestamps leaks future range information into training.',
    1
  ),
  makePracMcq(
    'PM1-Q10', 1, 'Practical • Code Reproducibility', 'Moderate', 'Deterministic Training Experiments', 2,
    'Besides pinning package versions and fixing Python/NumPy/PyTorch RNG seeds, what is required in cuDNN/GPU workflows for bit-exact practical reproducibility?',
    'Enabling deterministic convolution algorithms (torch.use_deterministic_algorithms / cudnn.deterministic = True, benchmark = False)',
    [
      'Increasing batch size dynamically per epoch',
      'Disabling gradient clipping across all layers',
      'Using asynchronous random DataLoader shuffling without worker seeds'
    ],
    'Auto-tuning cudnn.benchmark picks non-deterministic parallel kernels unless deterministic flags and worker_init_fn seeds are locked.',
    3
  ),

  // ==================== PRACTICAL MOCK 2 (10 MCQs — Balanced Slots) ====================
  makePracMcq(
    'PM2-Q1', 2, 'Practical • Validation', 'Moderate', 'Blocked / Grouped Cross-Validation', 2,
    'Why must asset-level or entity-level Grouped K-Fold CV be used instead of naive stratified random K-Fold on sensor/patient telemetry?',
    'Adjacent timestamps from the same physical asset are heavily autocorrelated; random splits leak near-identical state snapshots across train and test',
    [
      'Stratified random splits always reduce training sample count to half',
      'Grouped K-Fold doubles model parameter capacity',
      'Grouped K-Fold requires unsupervised clustering labels'
    ],
    'Entity-level grouping guarantees zero correlation leakage between a test asset lifecycle and training observations.',
    2
  ),
  makePracMcq(
    'PM2-Q2', 2, 'Practical • Statistical Testing', 'Hard', 'Student-t Confidence Intervals', 2,
    'Across k = 5 outer CV folds with sample mean s̄ = 0.960 and fold sample SD σ_s = 0.015, which factor constructs an exact 95% two-sided t-interval (df = 4, t_0.025,4 = 2.776)?',
    '0.960 ± 2.776 × (0.015 / √5)',
    [
      '0.960 ± 1.96 × (0.015 / 5)',
      '0.960 ± 2.776 × 0.015',
      '0.960 ± 1.645 × (0.015 / √4)'
    ],
    'Because sample variance estimates population variance with n=5 folds (df=4), Student-t critical value t_0.025,4 = 2.776 scales SE = σ_s / √k.',
    0
  ),
  makePracMcq(
    'PM2-Q3', 2, 'Practical • Ablation Study', 'Moderate', 'Rigorous Component Ablation', 2,
    'During your Practical Viva, how should a proper controlled ablation study prove that Module X (e.g., GATv2 or Attention) truly helps your capstone pipeline?',
    'Hold dataset splits, seed, preprocessing, and total training budget fixed while toggling ONLY Module X on vs off and reporting multi-seed confidence bounds',
    [
      'Compare Module X trained for 200 epochs against baseline trained for 5 epochs',
      'Report only the single best random seed out of 20 runs',
      'Change both optimizer and features simultaneously alongside Module X'
    ],
    'A fair ceteris paribus ablation isolates a single factor under identical splits, tuning budget, and seeds.',
    3
  ),
  makePracMcq(
    'PM2-Q4', 2, 'Practical • Deployment', 'Moderate', 'ONNX Export & Graph Optimization', 2,
    'How does exporting a PyTorch inference model to ONNX Runtime with FP16 quantization cut p95 edge serving latency from ~42 ms to ~12 ms?',
    'Performs static operator fusion (Conv+BN+Act), eliminates Python interpreter/eager dispatch overhead, and halves tensor memory bandwidth via FP16',
    [
      'Retrains the neural network from scratch during every HTTP POST request',
      'Discards 50% of input features randomly at runtime',
      'Converts weights to UTF-8 JSON strings prior to forward passes'
    ],
    'Graph compilation fuses elementwise ops and removes dynamic dispatch while FP16 doubles arithmetic throughput on modern tensor cores.',
    1
  ),
  makePracMcq(
    'PM2-Q5', 2, 'Practical • Production Monitoring', 'Hard', 'Population Stability Index (PSI)', 2,
    'Which PSI threshold range is the industry-standard alert indicating significant covariate distribution shift requiring model investigation or retraining?',
    'PSI ≥ 0.25 indicates major population shift (while PSI < 0.10 indicates negligible shift)',
    [
      'PSI < 0.01 always indicates catastrophic model collapse',
      'PSI = 0.05 requires immediate emergency rollback',
      'PSI can never exceed 0.15 for continuous features'
    ],
    'In production ML monitoring, PSI < 0.10 = stable, 0.10–0.25 = moderate shift warning, and ≥ 0.25 = significant drift alert.',
    0
  ),
  makePracMcq(
    'PM2-Q6', 2, 'Practical • API Engineering', 'Easy', 'FastAPI Schema & Health Checks', 2,
    'Inside a containerized Docker + FastAPI inference service, why should a /health endpoint verify model warmup alongside Pydantic schema validation?',
    'Prevents Kubernetes/load-balancer traffic routing before weights are loaded into RAM and catches malformed numeric/NaN payloads safely with HTTP 422',
    [
      'FastAPI drops POST JSON bodies larger than 10 bytes unless /health runs',
      'Docker containers fail to build without a /metrics XML parser',
      'Pydantic automatically trains gradient boosted trees on startup'
    ],
    'Readiness probes + strict Pydantic validation protect live inference workers from cold-start timeouts and NaN/schema crashes.',
    2
  ),
  makePracMcq(
    'PM2-Q7', 2, 'Practical • Threshold Tuning', 'Moderate', 'Precision–Recall & Cost Optimization', 2,
    'If False Negative failure misses cost 10× more than False Positive inspection alerts, how should classification threshold τ ∈ (0, 1) be calibrated?',
    'Lower τ using Validation Precision–Recall / F₂ curve optimization rather than keeping default τ = 0.50',
    [
      'Raise τ to 0.99 to maximize Precision even if Recall drops near 0',
      'Keep τ fixed at 0.50 regardless of class imbalance or cost matrix',
      'Evaluate threshold directly on test fold labels before reporting test accuracy'
    ],
    'Threshold τ must be tuned on held-out validation data to maximize utility / F_β (β > 1 favors Recall).',
    1
  ),
  makePracMcq(
    'PM2-Q8', 2, 'Practical • Error Analysis', 'Moderate', 'McNemar Statistical Comparison', 2,
    'When comparing Model A vs Model B on the exact same test set instances for binary classification, which paired significance test checks if error disagreements are significant?',
    'McNemar’s Chi-Square Test on the 2×2 discordant prediction contingency counts (n₀₁ vs n₁₀)',
    [
      'Independent two-sample z-test ignoring instance pairing',
      'K-Means inertia elbow heuristic',
      'Box–Cox power normality transform'
    ],
    'McNemar’s test specifically evaluates paired discordant predictions (A right/B wrong vs A wrong/B right) on identical test items.',
    3
  ),
  makePracMcq(
    'PM2-Q9', 2, 'Practical • Explainability', 'Moderate', 'Drift vs Concept Drift', 2,
    'How does Concept Drift differ from Covariate Shift in live industrial deployment?',
    'Covariate shift changes input distribution P(X) with P(Y|X) fixed, whereas Concept Drift alters the true input-output relationship P(Y|X) itself',
    [
      'Concept drift only changes feature column ordering in CSVs',
      'Covariate shift strictly alters target classes while keeping X identical',
      'Neither affects downstream classification accuracy'
    ],
    'Machine aging/sensor recalibration changes P(Y|X) (concept drift), requiring labeled feedback retraining rather than pure unsupervised input reweighting.',
    2
  ),
  makePracMcq(
    'PM2-Q10', 2, 'Practical • Security & Integrity', 'Easy', 'Artifact & Report Verification', 2,
    'Why do institutional project verification portals store a SHA-256 hash alongside repository URL, slide deck, and report timestamps?',
    'Guarantees tamper-evident deliverable integrity so evaluators can cryptographically verify the exact submitted build/report version',
    [
      'SHA-256 compresses PDF files by 90% losslessly',
      'Cryptographic hashes double GPU FP16 FLOPS',
      'SHA-256 converts PowerPoint files into SQL tables automatically'
    ],
    'A SHA-256 checksum uniquely fingerprints submitted artifacts for auditability during academic defense.',
    0
  )
];

export const practicalPracticeBank = [
  {
    id: 'PRAC-VIVA-1',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F113-PR (Practical)',
    marks: 20,
    topic: 'PINN + GATv2 Architecture & Multi-Task Gradient Balancing',
    question:
      'During tonight’s Practical Viva, explain how Navier–Cauchy PDE residual regularization integrates with Temporal Graph Attention and derive the dynamic EMA gradient-norm weighting rule λ_phys^(t).',
    steps: [
      'Construct sensor graph G_t = (V, E) where node embeddings aggregate spatial-temporal features via GATv2 attention α_ij = softmax_j(aᵀ LeakyReLU(W[hᵢ || hⱼ])).',
      'Compute PDE residual R(x, t; θ) using second-order PyTorch autograd derivatives on smooth SiLU activations.',
      'Evaluate gradient norms ||∇_θ L_data||₂ and ||∇_θ L_residual||₂ at each step and set instantaneous weight λ̂_phys = ||∇_θ L_data||₂ / (||∇_θ L_residual||₂ + ε).',
      'Smooth via EMA: λ_phys^(t) = 0.9 λ_phys^(t−1) + 0.1 λ̂_phys to avoid abrupt oscillation in AdamW updates.'
    ],
    finalAnswer: 'Joint data + autograd PDE loss balanced via EMA gradient-norm ratio enforces physical feasibility without gradient domination.'
  },
  {
    id: 'PRAC-VIVA-2',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F113-PR (Practical)',
    marks: 20,
    topic: 'ONNX FP16 Quantization, Leakage-Free Validation & PSI Drift Alerting',
    question:
      'Show how you validate a production model without leakage (Blocked CV + Student-t 95% CI) and compute Population Stability Index (PSI) if live bin proportions shift from expected 0.50/0.50 to 0.70/0.30.',
    steps: [
      'Split strictly by physical turbine/entity ID (zero overlapping timestamps across train vs test) and fit scalers strictly inside training folds.',
      'Across 5 folds with mean s̄ and fold SD σ_s, report CI₉₅% = s̄ ± 2.776 (σ_s / √5).',
      'Compute PSI = (0.70 − 0.50)ln(0.70/0.50) + (0.30 − 0.50)ln(0.30/0.50) = 0.20(0.3365) + (−0.20)(−0.5108) = 0.0673 + 0.1022 = 0.1695.',
      'Since 0.10 ≤ PSI = 0.1695 < 0.25, trigger Moderate Covariate Shift Warning (re-evaluate calibration; trigger retraining if ≥ 0.25).'
    ],
    finalAnswer: 'Blocked CV prevents temporal leakage; PSI = 0.1695 triggers Moderate Drift Warning.'
  },
  {
    id: 'PRAC-VIVA-3',
    dayTag: '14 Dec (Today)',
    subjectCode: 'BITS F113-PR (Practical)',
    marks: 15,
    topic: 'Wavelet Packet Energy Extraction & Edge Latency Budget',
    question:
      'A 128-channel vibration signal sampled at 20 kHz undergoes 3-level Daubechies-4 DWT packet decomposition before ONNX FP16 inference. Verify real-time feasibility under a 25 ms SLA budget.',
    steps: [
      'Wavelet decomposition in O(N) takes ~2.1 ms per 1024-sample frame using vectorized NumPy/SciPy C-kernels.',
      'GATv2 + PINN ONNX Runtime FP16 fused graph forward pass executes in ~10.3 ms on edge CPU/GPU.',
      'Total end-to-end latency = 2.1 + 10.3 = 12.4 ms < 25.0 ms SLA (50.4% headroom under real-time budget).'
    ],
    finalAnswer: '12.4 ms total p95 latency comfortably satisfies the 25 ms SLA.'
  },
  {
    id: 'PRAC-VIVA-4',
    dayTag: '15 Dec (Tomorrow)',
    subjectCode: 'BITS F113-PR (Practical)',
    marks: 15,
    topic: 'Cost-Sensitive Decision Thresholding & Confusion Matrix Tradeoff',
    question:
      'For industrial fault alerts, Missing Fault (FN) costs ₹50,000 while False Inspection (FP) costs ₹2,500. Derive optimal Bayes decision probability threshold P(y=1|x) ≥ τ*.',
    steps: [
      'Expected cost of Predicting 1 (Alarm) = C_FP · (1 − p) = 2500(1 − p).',
      'Expected cost of Predicting 0 (No Alarm) = C_FN · p = 50000 p.',
      'Alarm is optimal when 2500(1 − p) ≤ 50000 p ⇒ 2500 ≤ 52500 p ⇒ p ≥ 2500 / 52500 = 1 / 21 ≈ 0.0476.'
    ],
    finalAnswer: 'Optimal cost-minimizing threshold τ* = 1/21 ≈ 4.76% probability.'
  }
];
