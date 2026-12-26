export type NotionPost = {
  id: string;
  slug: string;
  title: string;
  date: string;
  externalLink?: string;
  tags: string[];
};

export type PostPage = {
  post: NotionPost;
  markdown: string;
};
