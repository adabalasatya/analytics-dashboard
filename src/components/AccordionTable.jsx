import { useState } from 'react';


const ChevronIcon = ({ isOpen }) => (
  <svg
    className={`w-5 h-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
  </svg>
);

/**
 * User row component - Level 1
 */
const UserRow = ({ user, isOpen, onToggle }) => {
  const totalPosts = user.posts.length;
  const totalComments = user.posts.reduce((sum, post) => sum + post.comments.length, 0);

  return (
    <div className="border-b border-gray-700">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 hover:bg-gray-800 transition-colors duration-200"
      >
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold">
            {user.name.charAt(0)}
          </div>
          <div className="text-left">
            <h3 className="text-white font-medium">{user.name}</h3>
            <p className="text-gray-400 text-sm">{user.email}</p>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-center">
            <span className="text-indigo-400 font-semibold">{totalPosts}</span>
            <p className="text-gray-500 text-xs">Posts</p>
          </div>
          <div className="text-center">
            <span className="text-emerald-400 font-semibold">{totalComments}</span>
            <p className="text-gray-500 text-xs">Comments</p>
          </div>
          <ChevronIcon isOpen={isOpen} />
        </div>
      </button>
    </div>
  );
};

/**
 * Post row component - Level 2
 */
const PostRow = ({ post, isOpen, onToggle }) => {
  return (
    <div className="border-b border-gray-700 bg-gray-900/50">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-3 pl-14 hover:bg-gray-800 transition-colors duration-200"
      >
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-white text-sm font-bold">
            P
          </div>
          <div className="text-left">
            <h4 className="text-gray-200 font-medium truncate max-w-md">{post.title}</h4>
            <p className="text-gray-500 text-xs">Post ID: {post.id}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="text-center">
            <span className="text-emerald-400 font-semibold">{post.comments.length}</span>
            <p className="text-gray-500 text-xs">Comments</p>
          </div>
          <ChevronIcon isOpen={isOpen} />
        </div>
      </button>
    </div>
  );
};

/**
 * Comment row component - Level 3
 */
const CommentRow = ({ comment }) => {
  return (
    <div className="p-3 pl-20 border-b border-gray-700 bg-gray-800/30 hover:bg-gray-800/50 transition-colors duration-200">
      <div className="flex items-start gap-3">
        <div className="w-6 h-6 rounded-full bg-amber-600 flex items-center justify-center text-white text-xs font-bold shrink-0">
          C
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-indigo-400 text-sm font-medium">{comment.email}</span>
          </div>
          <p className="text-gray-300 text-sm">{comment.body}</p>
        </div>
      </div>
    </div>
  );
};

/**
 * Main AccordionTable component
 */
const AccordionTable = ({ data }) => {
  const [expandedUsers, setExpandedUsers] = useState({});
  const [expandedPosts, setExpandedPosts] = useState({});

  // Toggle user expansion
  const toggleUser = (userId) => {
    setExpandedUsers(prev => ({
      ...prev,
      [userId]: !prev[userId]
    }));
    // Close all posts when closing a user
    if (expandedUsers[userId]) {
      setExpandedPosts({});
    }
  };

  // Toggle post expansion
  const togglePost = (postId) => {
    setExpandedPosts(prev => ({
      ...prev,
      [postId]: !prev[postId]
    }));
  };

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-400">
        No data available
      </div>
    );
  }

  return (
    <div className="bg-gray-900 rounded-lg border border-gray-700 overflow-hidden">
      {/* Table Header */}
      <div className="grid grid-cols-12 gap-4 p-4 bg-gray-800 border-b border-gray-700 text-gray-400 text-sm font-medium">
        <div className="col-span-5">User</div>
        <div className="col-span-2 text-center">Posts</div>
        <div className="col-span-2 text-center">Comments</div>
        <div className="col-span-3 text-right">Actions</div>
      </div>

      {/* Table Body */}
      <div className="max-h-[500px] overflow-y-auto">
        {data.map((user) => (
          <div key={user.id}>
            {/* Level 1: User */}
            <UserRow
              user={user}
              isOpen={expandedUsers[user.id]}
              onToggle={() => toggleUser(user.id)}
            />

            {/* Level 2: Posts (animated expansion) */}
            {expandedUsers[user.id] && (
              <div className="overflow-hidden transition-all duration-300">
                {user.posts.map((post) => (
                  <div key={post.id}>
                    <PostRow
                      post={post}
                      isOpen={expandedPosts[post.id]}
                      onToggle={() => togglePost(post.id)}
                    />

                    {/* Level 3: Comments (animated expansion) */}
                    {expandedPosts[post.id] && (
                      <div className="overflow-hidden transition-all duration-300">
                        {post.comments.length > 0 ? (
                          post.comments.map((comment) => (
                            <CommentRow key={comment.id} comment={comment} />
                          ))
                        ) : (
                          <div className="p-3 pl-20 text-gray-500 text-sm">
                            No comments yet
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default AccordionTable;