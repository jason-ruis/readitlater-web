import { useEffect, useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import { Article } from '../types/Article';
import './ArticleReader.css';

interface ArticleReaderProps {
  article: Article;
  onClose: () => void;
  onArchive: () => void;
  onDelete: () => void;
  onUpdateProgress: (progress: number) => void;
  fontSize: number;
  increaseFontSize: () => void;
  decreaseFontSize: () => void;
}

export function ArticleReader({
  article,
  onClose,
  onArchive,
  onDelete,
  onUpdateProgress,
  fontSize,
  increaseFontSize,
  decreaseFontSize
}: ArticleReaderProps) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [showFontMenu, setShowFontMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!contentRef.current) return;

      const element = contentRef.current;
      const scrollTop = element.scrollTop;
      const scrollHeight = element.scrollHeight - element.clientHeight;
      const newProgress = scrollHeight > 0 ? scrollTop / scrollHeight : 0;

      setProgress(newProgress);
      onUpdateProgress(newProgress);
    };

    const element = contentRef.current;
    if (element) {
      element.addEventListener('scroll', handleScroll);
      return () => element.removeEventListener('scroll', handleScroll);
    }
  }, [onUpdateProgress]);

  const handleArchive = () => {
    onArchive();
    onClose();
  };

  const handleDelete = () => {
    onDelete();
    onClose();
  };

  return (
    <div className="article-reader">
      {/* Header */}
      <div className="reader-header">
        <button className="back-button" onClick={onClose} aria-label="Back">
          ← Back
        </button>
        <button
          className="font-menu-button"
          onClick={() => setShowFontMenu(!showFontMenu)}
          aria-label="Font settings"
        >
          Aa
        </button>
      </div>

      {/* Font size menu */}
      {showFontMenu && (
        <div className="font-menu">
          <button onClick={decreaseFontSize} disabled={fontSize <= 12}>
            A-
          </button>
          <span className="font-size-display">{fontSize}pt</span>
          <button onClick={increaseFontSize} disabled={fontSize >= 24}>
            A+
          </button>
        </div>
      )}

      {/* Content */}
      <div className="reader-content" ref={contentRef}>
        <h1 className="reader-title" style={{ fontSize: `${fontSize + 8}px` }}>
          {article.title}
        </h1>

        <div className="reader-markdown" style={{ fontSize: `${fontSize}px` }}>
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 style={{ fontSize: `${fontSize + 8}px` }}>{children}</h1>
              ),
              h2: ({ children }) => (
                <h2 style={{ fontSize: `${fontSize + 6}px` }}>{children}</h2>
              ),
              h3: ({ children }) => (
                <h3 style={{ fontSize: `${fontSize + 4}px` }}>{children}</h3>
              ),
              h4: ({ children }) => (
                <h4 style={{ fontSize: `${fontSize + 2}px` }}>{children}</h4>
              ),
              p: ({ children }) => (
                <p style={{ fontSize: `${fontSize}px` }}>{children}</p>
              ),
              code: ({ children }) => (
                <code style={{ fontSize: `${fontSize - 2}px` }}>{children}</code>
              ),
            }}
          >
            {article.content}
          </ReactMarkdown>
        </div>
      </div>

      {/* Progress bar */}
      <div className="reader-progress-bar">
        <div
          className="reader-progress-fill"
          style={{ width: `${progress * 100}%` }}
        />
      </div>

      {/* Action bar */}
      <div className="reader-actions">
        <button className="action-button delete-button" onClick={handleDelete}>
          Delete
        </button>
        <button className="action-button archive-button" onClick={handleArchive}>
          Archive
        </button>
      </div>
    </div>
  );
}
