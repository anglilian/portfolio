import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import Markdown from "react-markdown";
import {
  getSingleBlogPost,
  markdownOptions,
  getAllBlogSlugs,
} from "@/constants/notion-service";
import dayjs from "dayjs";
import NextPostNavigation from "@/components/NextPostNavigation";
import Footer from "@/components/Footer";
import { Metadata } from "next";

export async function generateMetadata({ params }: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const postData = await getSingleBlogPost(slug);
  if (!postData) {
    return{
      title: "Blog post not found",
    }
  }

  const {post, markdown} = postData;

  // Link previews use the first image in the post. No image, no preview image.
  // Notion's own file links expire within an hour, so skip those: the image
  // only counts once the post-build step has moved it to Cloudinary.
  const firstImage = markdown.match(/!\[[^\]]*\]\((https?:\/\/[^\s)]+)/)?.[1];
  const previewImage =
    firstImage && !firstImage.includes("amazonaws.com") ? firstImage : undefined;

  // Extract first 160 characters of content as description
  const plainText = markdown
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '') // Remove images
    .replace(/#{1,6}\s/g, '') // Remove headers
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links
    .replace(/[*_~`]/g, '') // Remove formatting
    .replace(/\n+/g, ' ') // Replace newlines with spaces
    .trim();
  
  const description = plainText.substring(0, 160) + (plainText.length > 160 ? '...' : '');
  
  const url = `https://anglilian.com/blog/${slug}`;
  const title = post.title;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      url,
      siteName: 'Ang Li-Lian - Portfolio',
      type: 'article',
      publishedTime: post.date,
      authors: ['Ang Li-Lian'],
      images: previewImage ? [{ url: previewImage, alt: title }] : undefined,
    },
    twitter: {
      card: previewImage ? 'summary_large_image' : 'summary',
      title,
      description,
      images: previewImage ? [previewImage] : undefined,
    },
  };
}

type PostPageProps = {
  params: Promise<{ slug: string }>;
};

// Add these static generation functions
export async function generateStaticParams() {
  const slugs = await getAllBlogSlugs();
  return slugs.map((slug) => ({
    slug: slug,
  }));
}

// Change revalidate to false if you want to only rebuild on deployment
// Or keep a value (in seconds) if you want incremental static regeneration
export const revalidate = false;

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const postData = await getSingleBlogPost(slug);

  if (!postData) {
    notFound(); // Automatically show a 404 page if the post is not found
  }

  let { markdown, post } = postData;

  // Posts with an external link live elsewhere, so send readers to the original
  if (post.externalLink) {
    redirect(post.externalLink);
  }

  // Format the date
  const formattedDate = dayjs(post.date).format("MMM D, YYYY");

  return (
    <div className="min-h-screen p-6">
      <main className="max-w-4xl mx-auto relative">
        <div className="flex flex-col items-center justify-center space-y-8 ">
          <article className="prose">
            <p className="text-gray-500 text-sm">{formattedDate}</p>
            <h1>{post.title}</h1>
            <Markdown {...markdownOptions}>{markdown}</Markdown>
          </article>
          <NextPostNavigation currentSlug={slug} />
        </div>
      </main>
      <Footer />
    </div>
  );
}
