// Result of the fine-tuning evaluation. Until a real training run exists the
// status is 'illustrative' and the page says so prominently. Switching to real
// numbers means replacing this object and setting status to 'measured'.
export interface Metric {
  id: 'correct' | 'invented'
  /** Share of held-out questions, 0 to 1. */
  base: number
  tuned: number
  /** True when a lower value is the better outcome. */
  lowerIsBetter: boolean
}

export interface FineTuneResult {
  status: 'illustrative' | 'measured'
  metrics: readonly Metric[]
}

export const FT_RESULT: FineTuneResult = {
  status: 'illustrative',
  metrics: [
    { id: 'correct', base: 0.3, tuned: 0.55, lowerIsBetter: false },
    { id: 'invented', base: 0.4, tuned: 0.15, lowerIsBetter: true },
  ],
}
