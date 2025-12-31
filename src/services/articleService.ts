import articlesData from '../data/articles.json';
import { Article, RawArticle } from '../types/Article';
import { parseMarkdown } from './markdownParser';

export function loadArticles(): Article[] {
  const rawArticles = articlesData as RawArticle[];

  return rawArticles.map((raw, index) => {
    const parsed = parseMarkdown(raw.content, raw.name);

    return {
      id: `article-${index}-${raw.path.replace(/[^a-zA-Z0-9]/g, '-')}`,
      title: parsed.title,
      content: parsed.content,
      filePath: raw.path,
      dateAdded: Date.now() - (index * 86400000), // Simulate different dates
      readingProgress: 0
    };
  });
}

export function filterArticles(
  articles: Article[],
  archived: string[],
  deleted: string[]
): Article[] {
  return articles.filter(
    article => !archived.includes(article.filePath) && !deleted.includes(article.filePath)
  );
}
