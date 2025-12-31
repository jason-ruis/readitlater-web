import { useState, useEffect } from 'react';
import { loadArticles, filterArticles } from '../services/articleService';
import { useArticleState } from '../hooks/useArticleState';
import { useSettings } from '../hooks/useSettings';
import { useTheme } from '../hooks/useTheme';
import { ArticleRow } from './ArticleRow';
import { Settings } from './Settings';
import { ArticleReader } from './ArticleReader';
import { Article } from '../types/Article';
import './ArticleList.css';

export function ArticleList() {
  const [allArticles, setAllArticles] = useState<Article[]>([]);
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [showSettings, setShowSettings] = useState(false);
  const { state, archiveArticle, deleteArticle, updateProgress } = useArticleState();
  const { settings, increaseFontSize, decreaseFontSize, toggleArticleCount, setTheme } = useSettings();

  useTheme(settings.theme);

  useEffect(() => {
    const articles = loadArticles();
    setAllArticles(articles);
  }, []);

  const visibleArticles = filterArticles(allArticles, state.archived, state.deleted);

  const handleOpenArticle = (article: Article) => {
    setSelectedArticle(article);
  };

  const handleCloseArticle = () => {
    setSelectedArticle(null);
  };

  const handleArchive = (filePath: string) => {
    archiveArticle(filePath);
    if (selectedArticle?.filePath === filePath) {
      setSelectedArticle(null);
    }
  };

  const handleDelete = (filePath: string) => {
    deleteArticle(filePath);
    if (selectedArticle?.filePath === filePath) {
      setSelectedArticle(null);
    }
  };

  const handleUpdateProgress = (filePath: string, progress: number) => {
    updateProgress(filePath, progress);
  };

  if (selectedArticle) {
    return (
      <ArticleReader
        article={selectedArticle}
        onClose={handleCloseArticle}
        onArchive={() => handleArchive(selectedArticle.filePath)}
        onDelete={() => handleDelete(selectedArticle.filePath)}
        onUpdateProgress={(progress) => handleUpdateProgress(selectedArticle.filePath, progress)}
        fontSize={settings.fontSize}
        increaseFontSize={increaseFontSize}
        decreaseFontSize={decreaseFontSize}
      />
    );
  }

  return (
    <div className="article-list-container">
      <div className="article-list-header">
        <h1>ReadItLater</h1>
        <button
          className="settings-button"
          onClick={() => setShowSettings(true)}
          aria-label="Settings"
        >
          ⚙
        </button>
      </div>

      {settings.showArticleCount && (
        <div className="article-count">
          {visibleArticles.length} {visibleArticles.length === 1 ? 'article' : 'articles'}
        </div>
      )}

      {visibleArticles.length === 0 ? (
        <div className="empty-state">
          <p>No articles to read</p>
          <p className="empty-state-subtitle">Articles you archive or delete will be hidden</p>
        </div>
      ) : (
        <div className="article-list">
          {visibleArticles.map((article) => (
            <ArticleRow
              key={article.id}
              article={article}
              progress={state.progress[article.filePath] || 0}
              onOpen={() => handleOpenArticle(article)}
              onArchive={() => handleArchive(article.filePath)}
              onDelete={() => handleDelete(article.filePath)}
            />
          ))}
        </div>
      )}

      {showSettings && (
        <Settings
          settings={settings}
          onClose={() => setShowSettings(false)}
          onIncreaseFontSize={increaseFontSize}
          onDecreaseFontSize={decreaseFontSize}
          onToggleArticleCount={toggleArticleCount}
          onSetTheme={setTheme}
        />
      )}
    </div>
  );
}
