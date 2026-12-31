export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  body: string[];
  imageHint: string;
};

/** 宣传页未提供新闻稿。保持空列表，页面展示“资讯筹备中”。 */
export const newsArticles: NewsArticle[] = [];

export function getNewsBySlug(slug: string) {
  return newsArticles.find((item) => item.slug === slug);
}

export function getLatestNews(count = 3) {
  return newsArticles.slice(0, count);
}
