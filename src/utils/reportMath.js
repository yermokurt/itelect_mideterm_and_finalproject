/**
 * Computes trending topics from approved posts
 */
export const computeTrendingTopics = (posts, categories) => {
  const approvedPosts = posts.filter(p => p.status === 'APPROVED');
  
  const stats = categories.map(cat => {
    const catPosts = approvedPosts.filter(p => p.topic === cat);
    const totalLikes = catPosts.reduce((sum, p) => sum + p.likes, 0);
    const postCount = catPosts.length;
    
    return {
      category: cat,
      posts: postCount,
      likes: totalLikes,
      trendScore: postCount + totalLikes
    };
  });
  
  return stats.sort((a, b) => b.trendScore - a.trendScore);
};

/**
 * Gets top 10 posts by likes
 */
export const getTopPosts = (posts, limit = 10) => {
  return [...posts]
    .filter(p => p.status === 'APPROVED')
    .sort((a, b) => b.likes - a.likes)
    .slice(0, limit);
};

/**
 * Computes general analytics from posts and reports
 */
export const computeAnalytics = (posts, reports, categories) => {
  const approved = posts.filter(p => p.status === 'APPROVED');
  
  // Unique users logic
  const nonAnonNames = posts
    .filter(p => !p.isAnonymous)
    .map(p => p.author);
  
  const uniqueUsers = new Set(nonAnonNames);
  // Add 1 for the collective "Anonymous" drawer if any anon posts exist
  if (posts.some(p => p.isAnonymous)) uniqueUsers.add("Anonymous");
  
  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
  
  const postsByCat = categories.map(cat => ({
    category: cat,
    count: posts.filter(p => p.topic === cat).length
  }));
  
  return {
    userCount: uniqueUsers.size,
    postCount: posts.length,
    totalLikes,
    postsByCat,
    pendingCount: posts.filter(p => p.status === 'PENDING').length,
    approvedCount: approved.length,
    reportCount: reports.length
  };
};
