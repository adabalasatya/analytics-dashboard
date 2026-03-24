import React, { useState } from 'react';

const CommentItem = ({ comment, index }) => (
    <div 
      className="bg-white p-4 rounded-xl border border-slate-100 shadow-sm hover:shadow-md hover:border-violet-200 transition-all duration-300 relative group"
      style={{ animationFillMode: 'both', animation: `fadeInUp 0.3s cubic-bezier(0.16, 1, 0.3, 1) ${index * 40}ms` }}
    >
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-0 bg-violet-400 group-hover:h-3/4 transition-all duration-300 rounded-r" />
      <div className="flex items-center gap-2.5 mb-2 pl-2">
        <div className="w-6 h-6 rounded-full bg-violet-100 flex items-center justify-center">
          <span className="text-[10px] font-bold text-violet-700">{comment.email.charAt(0).toUpperCase()}</span>
        </div>
        <p className="text-violet-600 text-sm font-semibold">{comment.email}</p>
      </div>
      <p className="text-slate-600 text-sm leading-relaxed pl-2">{comment.body}</p>
    </div>
  );
  
  const PostItem = ({ post, index }) => {
    const [isOpen, setIsOpen] = useState(false);
    const hasComments = post.comments?.length > 0;
  
    return (
      <div 
        className="bg-white rounded-2xl border border-slate-200/60 shadow-sm transition-all duration-300 hover:shadow-md hover:border-indigo-200 group"
        style={{ animationFillMode: 'both', animation: `fadeInUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) ${index * 50}ms` }}
      >
        <div
          className="flex items-start justify-between p-4 cursor-pointer relative overflow-hidden rounded-2xl"
          onClick={() => hasComments && setIsOpen(!isOpen)}
        >
          <div className="absolute left-0 top-0 bottom-0 w-1 bg-linear-to-b from-indigo-400 to-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />
          <div className="flex items-start gap-4 flex-1 min-w-0 pr-4">
            <div className={`mt-0.5 p-2 rounded-xl shrink-0 transition-colors ${isOpen ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-500'}`}>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H14" />
              </svg>
            </div>
            <div>
              <p className="text-slate-800 font-semibold text-base leading-snug group-hover:text-indigo-700 transition-colors">{post.title}</p>
              <p className="text-slate-500 text-sm mt-1 line-clamp-1">{post.body}</p>
            </div>
          </div>
          {hasComments && (
            <div className="flex items-center gap-3 shrink-0 mt-1">
              <div className="flex items-center gap-1.5 bg-slate-50 px-2.5 py-1 rounded-lg border border-slate-100 group-hover:bg-white transition-colors">
                <svg className="w-3.5 h-3.5 text-slate-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                <span className="text-xs font-semibold text-slate-600">
                  {post.comments.length}
                </span>
              </div>
              <svg 
                className={`w-4 h-4 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 text-indigo-500' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          )}
        </div>
        {hasComments && isOpen && (
          <div className="px-5 pb-5 pt-1 border-t border-slate-100 bg-slate-50/50 rounded-b-2xl">
            <div className="ml-10 space-y-3 mt-3">
              {post.comments.map((comment, i) => (
                <CommentItem key={comment.id} comment={comment} index={i} />
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };
  
const AccordionItem = ({ user, posts }) => {
    const [isOpen, setIsOpen] = useState(false);
  
    const userInitials = user.name 
      ? user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
      : user.username?.slice(0, 2).toUpperCase() || 'U';
  
    return (
      <div className={`bg-white/90 backdrop-blur-sm rounded-2xl border ${isOpen ? 'border-indigo-200 shadow-md shadow-indigo-500/5' : 'border-slate-200/60 shadow-sm'} overflow-hidden transition-all duration-300 hover:border-indigo-300 hover:shadow-md`}>
        <div
          className="flex items-center justify-between p-5 cursor-pointer group"
          onClick={() => setIsOpen(!isOpen)}
        >
          <div className="flex items-center gap-5">
            <div className="relative">
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${isOpen ? 'bg-linear-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-linear-to-br from-slate-100 to-slate-50 text-slate-600 border border-slate-200 group-hover:border-indigo-200 group-hover:text-indigo-600'}`}>
                {userInitials}
              </div>
              {posts.length > 5 && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-indigo-500 border-2 border-white"></span>
                </span>
              )}
            </div>
            <div>
              <p className="text-slate-800 font-bold text-lg group-hover:text-indigo-600 transition-colors">
                {user.name || user.username}
              </p>
              <p className="text-slate-500 text-sm font-medium">{user.email.toLowerCase()}</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className={`text-xs font-semibold px-3 py-1.5 rounded-xl transition-colors ${isOpen ? 'bg-indigo-50 text-indigo-700' : 'bg-slate-100 text-slate-600'}`}>
              {posts.length} {posts.length === 1 ? 'post' : 'posts'}
            </span>
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isOpen ? 'bg-indigo-50 text-indigo-600' : 'bg-slate-50 text-slate-400 group-hover:bg-indigo-50 group-hover:text-indigo-600'}`}>
              <svg 
                className={`w-5 h-5 transition-transform duration-500 cubic-bezier(0.4, 0, 0.2, 1) ${isOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>
        <div 
          className={`transition-all duration-500 ease-in-out overflow-hidden ${
            isOpen ? 'max-h-750 opacity-100' : 'max-h-0 opacity-0'
          }`}
        >
          <div className="px-5 pb-5 pt-2 border-t border-slate-100/60 bg-slate-50/30">
            <div className="pl-14 space-y-3">
              {posts.length > 0 ? (
                posts.map((post, i) => (
                  <PostItem key={post.id} post={post} index={i} />
                ))
              ) : (
                <p className="text-sm text-slate-400 italic py-3 bg-white rounded-xl px-4 border border-slate-100">No posts found for this user.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  export { AccordionItem, PostItem, CommentItem };