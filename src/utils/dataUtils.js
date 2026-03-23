import { useMemo } from 'react';

/**
 * Normalize data by attaching posts to users and comments to posts
 * @param {Array} users - Array of users
 * @param {Array} posts - Array of posts
 * @param {Array} comments - Array of comments
 * @returns {Array} Normalized data with hierarchical structure
 */
export const normalizeData = (users, posts, comments) => {
  // Create a map of posts by userId
  const postsByUser = posts.reduce((acc, post) => {
    if (!acc[post.userId]) {
      acc[post.userId] = [];
    }
    acc[post.userId].push(post);
    return acc;
  }, {});

  // Create a map of comments by postId
  const commentsByPost = comments.reduce((acc, comment) => {
    if (!acc[comment.postId]) {
      acc[comment.postId] = [];
    }
    acc[comment.postId].push(comment);
    return acc;
  }, {});

  // Build the hierarchical structure
  const normalizedUsers = users.map(user => ({
    ...user,
    posts: (postsByUser[user.id] || []).map(post => ({
      ...post,
      comments: commentsByPost[post.id] || []
    }))
  }));

  return normalizedUsers;
};

/**
 * Calculate total posts per user
 * @param {Array} normalizedData - Normalized data with users and posts
 * @returns {Array} Array of objects with user name and post count
 */
export const calculatePostsPerUser = (normalizedData) => {
  return normalizedData.map(user => ({
    name: user.name.split(' ')[0], // Use first name for shorter labels
    fullName: user.name,
    posts: user.posts.length
  }));
};

/**
 * Calculate total comments per user (sum of comments from all their posts)
 * @param {Array} normalizedData - Normalized data with users, posts, and comments
 * @returns {Array} Array of objects with user name and comment count
 */
export const calculateCommentsPerUser = (normalizedData) => {
  return normalizedData.map(user => {
    const totalComments = user.posts.reduce((sum, post) => sum + post.comments.length, 0);
    return {
      name: user.name.split(' ')[0],
      fullName: user.name,
      comments: totalComments
    };
  });
};

/**
 * Custom hook for memoized data transformations
 * @param {Object} data - Raw API data
 * @returns {Object} Transformed and normalized data
 */
export const useNormalizedData = (data) => {
  const { users, posts, comments } = data;

  const normalizedData = useMemo(() => {
    if (!users || !posts || !comments) return [];
    return normalizeData(users, posts, comments);
  }, [users, posts, comments]);

  const postsPerUser = useMemo(() => {
    if (!normalizedData.length) return [];
    return calculatePostsPerUser(normalizedData);
  }, [normalizedData]);

  const commentsPerUser = useMemo(() => {
    if (!normalizedData.length) return [];
    return calculateCommentsPerUser(normalizedData);
  }, [normalizedData]);

  return {
    normalizedData,
    postsPerUser,
    commentsPerUser
  };
};