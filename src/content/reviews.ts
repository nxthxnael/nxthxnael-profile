export type Review = {
  /** Their own words, with permission to publish them. */
  quote: string;
  name: string;
  role: string;
  /** Where the review can be checked, such as Google or LinkedIn. */
  href?: string;
};

// The home page shows this section once the first review is added.
export const reviews: Review[] = [];
