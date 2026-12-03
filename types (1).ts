/**
 * Contract for a future review source. This is intentionally provider-neutral:
 * an official widget, permitted API or server-side adapter can implement it.
 */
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
