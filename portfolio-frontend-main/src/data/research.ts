export type ResearchItem = {
  title: string;
  status: string;
  venue: string;
  bullets: string[];
};

export const defaultResearch: ResearchItem[] = [
  {
    title:
      'When Do Distance-Based Methods Fail? Empirical Scaling Laws and Actionable Thresholds for High-Dimensional Data Mining',
    status: 'Under Review',
    venue:
      'Manuscript under review, Data Mining and Knowledge Discovery (Springer); Research Square, Jun 2026; equal contribution',
    bullets: [
      'Led the Johnson–Lindenstrauss projection experiments: implemented and compared dense Gaussian, sparse Achlioptas, and structured random projections in Python across compression ratios at d = 500 and d = 1,000, fitting mean distortion to a power law (d⁻⁰·⁹⁴⁴, R² = 0.985) and validating it with bootstrap resampling.',
      'Established that structured projections achieve the lowest distortion at every compression ratio tested — 1% failure at ε = 0.1 under 25% compression from d = 1,000, against 2.5% for Gaussian and 13% for sparse constructions.',
      "Synthesised the paper's four empirical scaling laws into a unified comparative hierarchy on a common log-log framework, showing that the phenomenon with the steepest decay rate is not the one that fails practitioners first.",
      'Authored the dataset-overview and sample-size robustness appendices: catalogued intrinsic-dimension estimates across 14 public embedding datasets spanning text, vision, and biology, and verified the paper\'s central −0.623 exponent held within one standard error across n ∈ {500–50,000}.',
    ],
  },
];
