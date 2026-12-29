export type NewsItem = {
  id: string;
  title: string;
  /** Publication date as YYYY-MM-DD. */
  publishedOn: string;
  summary: string;
  /** Current items appear first on the page. Archived items appear under "Archived updates". */
  status: "current" | "archived";
  /** Optional link, shown only while the item is current. Leave it out until the destination is available. */
  action?: { label: string; href: string };
};

// Sample entries for reviewing the page. Replace them with real WAAPCC announcements before launch.
export const newsItems: NewsItem[] = [
  {
    id: "sample-community-news",
    title: "Sample: Community news from We Are Atascadero Pride",
    publishedOn: "2026-12-14",
    summary:
      "Placeholder for a community update. Visit the current WAAPCC website to learn more about the organization.",
    status: "current",
    action: { label: "Visit the WAAPCC website", href: "https://waapcc.org/" },
  },
  {
    id: "sample-art-contest",
    title: "Sample: Art contest announcement",
    publishedOn: "2026-12-07",
    summary:
      "Placeholder for an art contest announcement. Contest rules and a link to enter can be added when available.",
    status: "current",
  },
  {
    id: "sample-sponsorship",
    title: "Sample: Sponsorship opportunities",
    publishedOn: "2026-05-04",
    summary: "Placeholder for a past call for event sponsors.",
    status: "archived",
  },
  {
    id: "sample-donations",
    title: "Sample: Donation drive wrap-up",
    publishedOn: "2026-02-16",
    summary: "Placeholder for a past donation drive update.",
    status: "archived",
  },
];
