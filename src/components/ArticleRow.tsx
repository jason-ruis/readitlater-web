import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { Article } from '../types/Article';
import './ArticleRow.css';

interface ArticleRowProps {
  article: Article;
  progress: number;
  onOpen: () => void;
  onArchive: () => void;
  onDelete: () => void;
}

export function ArticleRow({ article, progress, onOpen, onArchive, onDelete }: ArticleRowProps) {
  const x = useMotionValue(0);

  const deleteOpacity = useTransform(x, [-100, -50, 0], [1, 0.5, 0]);
  const archiveOpacity = useTransform(x, [0, 50, 100], [0, 0.5, 1]);

  const SWIPE_THRESHOLD = 100;
  const VELOCITY_THRESHOLD = 500;

  const handleDragEnd = (_event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    const offsetX = info.offset.x;
    const velocityX = info.velocity.x;

    if (offsetX < -SWIPE_THRESHOLD || velocityX < -VELOCITY_THRESHOLD) {
      // Swiped left - Delete
      onDelete();
    } else if (offsetX > SWIPE_THRESHOLD || velocityX > VELOCITY_THRESHOLD) {
      // Swiped right - Archive
      onArchive();
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffDays = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="article-row-wrapper">
      {/* Background indicators */}
      <motion.div
        className="swipe-background swipe-delete"
        style={{ opacity: deleteOpacity }}
      >
        <span className="swipe-icon">🗑️</span>
        <span>Delete</span>
      </motion.div>
      <motion.div
        className="swipe-background swipe-archive"
        style={{ opacity: archiveOpacity }}
      >
        <span>Archive</span>
        <span className="swipe-icon">📦</span>
      </motion.div>

      {/* Article row */}
      <motion.div
        className="article-row"
        style={{ x }}
        drag="x"
        dragConstraints={{ left: -150, right: 150 }}
        dragElastic={0.7}
        onDragEnd={handleDragEnd}
        onClick={onOpen}
      >
        <div className="article-row-content">
          <h3 className="article-title">{article.title}</h3>
          <p className="article-date">{formatDate(article.dateAdded)}</p>
        </div>

        {progress > 0 && (
          <div className="article-progress">
            <div
              className="article-progress-bar"
              style={{ width: `${progress * 100}%` }}
            />
          </div>
        )}
      </motion.div>
    </div>
  );
}
