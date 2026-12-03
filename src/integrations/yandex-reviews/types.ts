/** Provider-neutral result shape for a future, explicitly approved review source. */
export interface ReviewSummary {
  rating?: number;
  reviewCount?: number;
  sourceLabel: string;
  sourceUrl?: string;
  summaryText: string;
}

export interface ReviewsProvider {
  getSummary(): Promise<ReviewSummary>;
}
