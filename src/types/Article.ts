export interface RawArticle {
  path: string;
  name: string;
  content: string;
  sha: string;
  size: number;
}

export interface Article {
  id: string;
  title: string;
  content: string;
  filePath: string;
  dateAdded: number;
  readingProgress?: number;
}

export type Theme = 'light' | 'dark' | 'system';

export interface Settings {
  fontSize: number;
  showArticleCount: boolean;
  theme: Theme;
}

export interface ArticleState {
  archived: string[];
  deleted: string[];
  progress: Record<string, number>;
  lastRead: Record<string, number>;
}
