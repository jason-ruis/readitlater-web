import { useState, useEffect } from 'react';
import { ArticleState } from '../types/Article';

const STORAGE_KEY = 'readitlater_state';

const DEFAULT_STATE: ArticleState = {
  archived: [],
  deleted: [],
  progress: {},
  lastRead: {}
};

export function useArticleState() {
  const [state, setState] = useState<ArticleState>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : DEFAULT_STATE;
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  }, [state]);

  const archiveArticle = (filePath: string) => {
    setState(prev => ({
      ...prev,
      archived: [...prev.archived, filePath]
    }));
  };

  const deleteArticle = (filePath: string) => {
    setState(prev => ({
      ...prev,
      deleted: [...prev.deleted, filePath]
    }));
  };

  const updateProgress = (filePath: string, progress: number) => {
    setState(prev => ({
      ...prev,
      progress: { ...prev.progress, [filePath]: progress },
      lastRead: { ...prev.lastRead, [filePath]: Date.now() }
    }));
  };

  const undoArchive = (filePath: string) => {
    setState(prev => ({
      ...prev,
      archived: prev.archived.filter(p => p !== filePath)
    }));
  };

  const undoDelete = (filePath: string) => {
    setState(prev => ({
      ...prev,
      deleted: prev.deleted.filter(p => p !== filePath)
    }));
  };

  return {
    state,
    archiveArticle,
    deleteArticle,
    updateProgress,
    undoArchive,
    undoDelete
  };
}
