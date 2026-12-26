import { getPublishedBlogPosts } from "@/constants/notion-service";
import BlogCard from "./BlogCard";
import { pickFeatured } from "@/constants/featuredPosts";

export default async function BlogShowcase() {
  const featuredPosts = pickFeatured(await getPublishedBlogPosts());

  return (
    <div className="max-w-4xl w-full">
      <div className="space-y-8">
        {featuredPosts.map((post) => (
          <BlogCard key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
}
