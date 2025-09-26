// hooks/useNews.js
import { useState, useEffect, useCallback } from 'react';
import { getTopStoriesWithDetails } from '../services/api';

export const useNews = () => {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchArticles = useCallback(async (limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      
      const stories = await getTopStoriesWithDetails(limit);
      setArticles(stories);
      
    } catch (err) {
      console.error('Error fetching articles:', err);
      setError('Failed to load articles. Please try again.');
    } finally {
      setLoading(false);
    }
  }, []);

  const refetch = useCallback(() => {
    fetchArticles();
  }, [fetchArticles]);

  useEffect(() => {
    fetchArticles();
  }, [fetchArticles]);

  return {
    articles,
    loading,
    error,
    refetch,
    fetchArticles,
  };
};