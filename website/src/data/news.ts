export type NewsArticle = {
  slug: string;
  title: string;
  date: string;
  category: string;
  excerpt: string;
  body: string[];
  imageHint: string;
};

/** 宣传页未提供新闻稿。此处仅保留栏目说明，避免继续使用与现产品无关的示例稿。 */
export const newsArticles: NewsArticle[] = [
  {
    slug: "news-pending",
    title: "新闻内容待更新",
    date: "2026-12-30",
    category: "说明",
    excerpt: "产品宣传页未包含新闻稿。正式新闻发布前，本栏目不展示未经确认的产品动态。",
    body: [
      "当前产品介绍已根据无级全通径压裂智能滑套、智能分层注水双系列产品、智能注采联动整体解决方案、油田试井测调仪器系列、系列高精度电子压力计的宣传页整理。",
      "宣传页没有提供新闻稿、发布时间或活动信息。正式新闻稿确认后，再替换本说明。",
    ],
    imageHint: "新闻配图待补充",
  },
];

export function getNewsBySlug(slug: string) {
  return newsArticles.find((item) => item.slug === slug);
}

export function getLatestNews(count = 3) {
  return [...newsArticles].sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, count);
}
