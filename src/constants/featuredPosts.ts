import { NotionPost } from "@/types/blogs";

// Fallback for when no post carries the "Featured" tag in Notion.
const FALLBACK_FEATURED_SLUGS = [
  "we-need-more-local-ai-safety-hubs",
  "i-wrote-3000-words-a-day-for-35-days",
  "i-got-my-blue-belt-and-i-cant-stop-smiling",
];

// Featured posts are the ones tagged "Featured" in Notion. They keep the
// order of the list passed in (newest first from getPublishedBlogPosts).
export function pickFeatured(posts: NotionPost[]): NotionPost[] {
  const tagged = posts.filter((post) => post.tags.includes("Featured"));
  if (tagged.length > 0) return tagged;
  return FALLBACK_FEATURED_SLUGS.map((slug) =>
    posts.find((post) => post.slug === slug)
  ).filter((post): post is NotionPost => !!post);
}
