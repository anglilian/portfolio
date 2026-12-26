// src/app/blog/page.tsx
import BlogCard from "@/components/BlogCard";
import Footer from "@/components/Footer";
import { pickFeatured } from "@/constants/featuredPosts";
import { getPublishedBlogPosts } from "@/constants/notion-service";
import { NotionPost } from "@/types/blogs";
import dayjs from "dayjs";

// This enables ISR - page will be revalidated every hour
export const revalidate = 3600; // seconds

export default async function Blog() {
  const posts: NotionPost[] = await getPublishedBlogPosts();

  const featured = pickFeatured(posts);
  const featuredIds = new Set(featured.map((post) => post.id));

  // Posts arrive newest first, so years and the posts within them stay in order
  const postsByYear = new Map<number, NotionPost[]>();
  for (const post of posts) {
    if (featuredIds.has(post.id)) continue;
    const year = dayjs(post.date).year();
    postsByYear.set(year, [...(postsByYear.get(year) ?? []), post]);
  }

  return (
    <main>
      <div className="max-w-xl mx-auto p-6">
        <div className="flex flex-col items-left justify-center">
          <h1>Blog</h1>
          {featured.length > 0 && (
            <section className="mt-6">
              <h2 className="text-base font-bold text-black">
                start here
              </h2>
              <article className="prose">
                {featured.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </article>
            </section>
          )}
          {Array.from(postsByYear.entries()).map(([year, yearPosts]) => (
            <section key={year} className="mt-8">
              <h2 className="text-base font-bold text-gray-400">{year}</h2>
              <article className="prose">
                {yearPosts.map((post) => (
                  <BlogCard key={post.id} post={post} />
                ))}
              </article>
            </section>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
