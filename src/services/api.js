// API service for fetching data from JSONPlaceholder

const BASE_URL = 'https://jsonplaceholder.typicode.com';

/**
 * Fetch all users from the API
 * @returns {Promise<Array>} Array of users
 */
export const fetchUsers = async () => {
  const response = await fetch(`${BASE_URL}/users`);
  if (!response.ok) {
    throw new Error('Failed to fetch users');
  }
  return response.json();
};

/**
 * Fetch all posts from the API
 * @returns {Promise<Array>} Array of posts
 */
export const fetchPosts = async () => {
  const response = await fetch(`${BASE_URL}/posts`);
  if (!response.ok) {
    throw new Error('Failed to fetch posts');
  }
  return response.json();
};

/**
 * Fetch all comments from the API
 * @returns {Promise<Array>} Array of comments
 */
export const fetchComments = async () => {
  const response = await fetch(`${BASE_URL}/comments`);
  if (!response.ok) {
    throw new Error('Failed to fetch comments');
  }
  return response.json();
};

/**
 * Fetch all data in parallel
 * @returns {Promise<Object>} Object containing users, posts, and comments
 */
export const fetchAllData = async () => {
  const [users, posts, comments] = await Promise.all([
    fetchUsers(),
    fetchPosts(),
    fetchComments()
  ]);

  return { users, posts, comments };
};