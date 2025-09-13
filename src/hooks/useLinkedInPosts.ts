
import { useState, useEffect } from 'react';
import { linkedInService, LinkedInPost } from '../services/linkedinService';

export const useLinkedInPosts = () => {
  const [posts, setPosts] = useState<LinkedInPost[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPosts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const latestPosts = await linkedInService.fetchLatestPosts();
      setPosts(latestPosts);
    } catch (err) {
      setError('Failed to fetch LinkedIn posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // For now, we won't auto-fetch since we're using embedded posts
    // fetchPosts();
  }, []);

  return {
    posts,
    loading,
    error,
    refetch: fetchPosts
  };
};
