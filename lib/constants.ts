export const CATEGORIES = [
  "Technology",
  "Business",
  "Education",
  "Health",
  "Entertainment",
  "Other",
] as const;

export type Category = (typeof CATEGORIES)[number];
