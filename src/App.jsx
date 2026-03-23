import React, { useState, useEffect } from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';

const API_BASE = 'https://jsonplaceholder.typicode.com';

const Header = () => (
  <header className="sticky top-0 z-50 bg-white/60 backdrop-blur-xl border-b border-white/80 shadow-[0_2px_20px_rgb(0,0,0,0.02)] px-8 py-4 mb-10">
    <div className="max-w-7xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/20 flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <div>
          <h1 className="text-xl font-bold bg-gradient-to-r from-slate-900 to-slate-700 bg-clip-text text-transparent tracking-tight">
            Analytics Overview
          </h1>
          <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mt-0.5">Dashboard Platform</p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-semibold text-slate-800">Alex Morgan</p>
          <p className="text-xs text-slate-500 font-medium">Administrator</p>
        </div>
        <button className="relative w-10 h-10 rounded-full bg-gradient-to-br from-slate-100 to-slate-50 border border-slate-200 shadow-sm flex items-center justify-center text-slate-700 hover:shadow-md hover:border-slate-300 transition-all active:scale-95 group">
          <span className="text-sm font-bold bg-gradient-to-br from-indigo-600 to-violet-600 bg-clip-text text-transparent group-hover:scale-110 transition-transform">AM</span>
        </button>
      </div>
    </div>
  </header>
);

const StatCard = ({ label, value, trend, accent, delay = 0, icon }) => {
  const styles = {
    indigo: {
      bg: 'from-indigo-50/50 to-indigo-100/30',
      icon: 'from-indigo-500 to-violet-500',
      iconBg: 'bg-indigo-100/50',
      border: 'hover:border-indigo-200',
      trend: 'text-indigo-600',
      shadow: 'hover:shadow-indigo-500/10'
    },
    emerald: {
      bg: 'from-emerald-50/50 to-teal-100/30',
      icon: 'from-emerald-400 to-teal-500',
      iconBg: 'bg-emerald-100/50',
      border: 'hover:border-emerald-200',
      trend: 'text-emerald-600',
      shadow: 'hover:shadow-emerald-500/10'
    },
    amber: {
      bg: 'from-amber-50/50 to-orange-100/30',
      icon: 'from-amber-400 to-orange-500',
      iconBg: 'bg-amber-100/50',
      border: 'hover:border-amber-200',
      trend: 'text-amber-600',
      shadow: 'hover:shadow-amber-500/10'
    },
  };
  
  const current = styles[accent];

  return (
    <div 
      className={`group relative overflow-hidden bg-white/80 backdrop-blur-md rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-6 transition-all duration-500 hover:-translate-y-1.5 ${current.shadow} ${current.border}`}
      style={{ animationFillMode: 'both', animation: `fadeInUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms` }}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${current.bg} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
      
      <div className="relative flex items-start justify-between">
        <div className="space-y-4">
          <p className="text-sm font-semibold text-slate-500">
            {label}
          </p>
          <div className="space-y-1">
            <h3 className="text-4xl font-extrabold text-slate-800 tracking-tight">
              {value}
            </h3>
            {trend !== undefined && (
              <div className="flex items-center gap-1.5 mt-2">
                <span className={`flex items-center justify-center w-5 h-5 rounded-full ${trend > 0 ? 'bg-emerald-100/80 text-emerald-600' : 'bg-rose-100/80 text-rose-600'}`}>
                  <svg className={`w-3 h-3 ${trend > 0 ? '' : 'rotate-180'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 10l7-7m0 0l7 7m-7-7v18" />
                  </svg>
                </span>
                <span className="text-sm font-semibold text-slate-600">
                  <span className={trend > 0 ? 'text-emerald-600' : 'text-rose-600'}>{Math.abs(trend)}%</span> vs last month
                </span>
              </div>
            )}
          </div>
        </div>
        <div className={`w-12 h-12 rounded-2xl ${current.iconBg} flex items-center justify-center shadow-sm border border-white`}>
          <div className={`w-6 h-6 bg-gradient-to-br ${current.icon} rounded-lg`} style={{ maskImage: icon, maskRepeat: 'no-repeat', maskPosition: 'center', maskSize: 'contain', WebkitMaskImage: icon, WebkitMaskRepeat: 'no-repeat', WebkitMaskPosition: 'center', WebkitMaskSize: 'contain' }} />
        </div>
      </div>
    </div>
  );
};

const ChartCard = ({ title, subtitle, children, className = '' }) => (
  <div className={`bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8 transition-all duration-300 hover:shadow-[0_8px_40px_rgb(0,0,0,0.08)] ${className}`}>
    <div className="mb-8 flex justify-between items-end">
      <div>
        <h3 className="text-xl font-bold text-slate-800 tracking-tight">
          {title}
        </h3>
        {subtitle && (
          <p className="text-sm font-medium text-slate-500 mt-1">{subtitle}</p>
        )}
      </div>
      <button className="text-slate-400 hover:text-indigo-600 transition-colors p-2 rounded-xl hover:bg-slate-50">
        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
        </svg>
      </button>
    </div>
    <div className="relative">
      {children}
    </div>
  </div>
);

const LoadingSkeleton = ({ lines = 3 }) => (
  <div className="animate-pulse space-y-4">
    <div className="flex gap-4 items-center">
      <div className="w-12 h-12 bg-slate-200/60 rounded-2xl" />
      <div className="space-y-2 flex-1">
        <div className="h-4 bg-slate-200/60 rounded-md w-1/3" />
        <div className="h-3 bg-slate-100/80 rounded-md w-1/4" />
      </div>
    </div>
    {Array.from({ length: lines }).map((_, i) => (
      <div key={i} className="h-4 bg-slate-100/80 rounded-md w-full" style={{ width: `${85 - i * 15}%` }} />
    ))}
  </div>
);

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
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold text-sm transition-all duration-300 ${isOpen ? 'bg-gradient-to-br from-indigo-500 to-violet-500 text-white shadow-lg shadow-indigo-500/30' : 'bg-gradient-to-br from-slate-100 to-slate-50 text-slate-600 border border-slate-200 group-hover:border-indigo-200 group-hover:text-indigo-600'}`}>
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
          isOpen ? 'max-h-[3000px] opacity-100' : 'max-h-0 opacity-0'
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
        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-indigo-400 to-violet-400 opacity-0 group-hover:opacity-100 transition-opacity" />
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

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white/95 backdrop-blur-md border border-slate-200 shadow-xl rounded-xl p-4">
        <p className="font-bold text-slate-800 mb-2">{label}</p>
        {payload.map((entry, index) => (
          <div key={index} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: entry.color || entry.payload.fill || '#6366f1' }} />
            <p className="text-sm font-semibold text-slate-600">
              {entry.name}: <span className="text-slate-900 font-bold">{entry.value}</span>
            </p>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const COLORS = ['#8b5cf6', '#6366f1', '#06b6d4', '#10b981', '#f59e0b', '#ec4899'];

// Add global styles for animations
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes fadeInUp {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in-up { animation: fadeInUp 0.5s ease-out forwards; }
`;
document.head.appendChild(styleSheet);

function App() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        
        const [usersRes, postsRes, commentsRes] = await Promise.all([
          fetch(`${API_BASE}/users`),
          fetch(`${API_BASE}/posts`),
          fetch(`${API_BASE}/comments`),
        ]);

        if (!usersRes.ok || !postsRes.ok || !commentsRes.ok) {
          throw new Error('Failed to fetch data');
        }

        const [usersData, postsData, commentsData] = await Promise.all([
          usersRes.json(),
          postsRes.json(),
          commentsRes.json(),
        ]);

        setUsers(usersData);
        setPosts(postsData);
        setComments(commentsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const normalizeData = () => {
    const postsByUser = {};
    const commentsByPost = {};

    posts.forEach(post => {
      if (!postsByUser[post.userId]) {
        postsByUser[post.userId] = [];
      }
      postsByUser[post.userId].push(post);
      commentsByPost[post.id] = [];
    });

    comments.forEach(comment => {
      if (commentsByPost[comment.postId]) {
        commentsByPost[comment.postId].push(comment);
      }
    });

    Object.keys(postsByUser).forEach(userId => {
      postsByUser[userId] = postsByUser[userId].map(post => ({
        ...post,
        comments: commentsByPost[post.id] || [],
      }));
    });

    const enrichedUsers = users.map(user => ({
      ...user,
      posts: postsByUser[user.id] || [],
    }));

    return enrichedUsers;
  };

  const enrichedUsers = normalizeData();

  const barData = enrichedUsers.map(user => ({
    name: user.username,
    posts: user.posts.length,
  }));

  const commentsByUser = {};
  posts.forEach(post => {
    const postComments = comments.filter(c => c.postId === post.id);
    if (!commentsByUser[post.userId]) {
      commentsByUser[post.userId] = 0;
    }
    commentsByUser[post.userId] += postComments.length;
  });

  const pieData = Object.entries(commentsByUser).map(([userId, count]) => ({
    name: users.find(u => u.id === parseInt(userId))?.username || `User ${userId}`,
    value: count,
  }));

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-md w-full text-center border border-rose-100">
          <div className="w-16 h-16 bg-rose-100 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-slate-800 mb-2">Error Loading Data</h2>
          <p className="text-slate-500 mb-6">{error}</p>
          <button 
            onClick={() => window.location.reload()} 
            className="w-full bg-slate-900 text-white font-semibold py-3 px-6 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-900/20"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const totalUsers = users.length;
  const totalPosts = posts.length;
  const totalComments = comments.length;

  return (
    <div className="min-h-screen overflow-x-hidden bg-slate-50/50 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-50/60 via-slate-50 to-slate-100 text-slate-900 relative font-sans selection:bg-indigo-500/30 selection:text-indigo-900">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-[800px] h-[600px] bg-indigo-400/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
      <div className="absolute -top-40 right-[-5%] w-[600px] h-[600px] bg-violet-400/10 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-0 left-[-5%] w-[900px] h-[600px] bg-cyan-400/10 rounded-full blur-[150px] pointer-events-none mix-blend-multiply" />
      
      <Header />

      <main className="max-w-7xl mx-auto px-6 lg:px-8 pb-16 relative z-10">
        {loading ? (
          <div className="space-y-8 animate-fade-in-up">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[1, 2, 3].map(i => (
                <div key={i} className="bg-white/60 backdrop-blur-md rounded-3xl border border-white shadow-sm p-8">
                  <LoadingSkeleton lines={2} />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
              <div className="lg:col-span-3 bg-white/60 backdrop-blur-md rounded-3xl border border-white shadow-sm p-8 h-80 flex items-center justify-center">
                <LoadingSkeleton lines={6} />
              </div>
              <div className="lg:col-span-2 bg-white/60 backdrop-blur-md rounded-3xl border border-white shadow-sm p-8 h-80 flex items-center justify-center">
                <div className="w-48 h-48 rounded-full border-8 border-slate-100 border-t-slate-200 animate-spin" />
              </div>
            </div>
          </div>
        ) : (
          <>
            <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
              <StatCard 
                label="Total Users" 
                value={totalUsers.toLocaleString()} 
                trend={12.5}
                accent="indigo"
                delay={0}
                icon="url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22currentColor%22><path stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%222%22 d=%22M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z%22/></svg>')"
              />
              <StatCard 
                label="Total Posts" 
                value={totalPosts.toLocaleString()} 
                trend={8.2}
                accent="emerald"
                delay={100}
                icon="url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22currentColor%22><path stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%222%22 d=%22M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9.5a2.5 2.5 0 00-2.5-2.5H14%22/></svg>')"
              />
              <StatCard 
                label="Total Comments" 
                value={totalComments.toLocaleString()} 
                trend={-2.4}
                accent="amber"
                delay={200}
                icon="url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 fill=%22none%22 viewBox=%220 0 24 24%22 stroke=%22currentColor%22><path stroke-linecap=%22round%22 stroke-linejoin=%22round%22 stroke-width=%222%22 d=%22M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z%22/></svg>')"
              />
            </section>

            <section className="grid grid-cols-1 lg:grid-cols-5 gap-6 mb-10">
              <div className="lg:col-span-3">
                <ChartCard 
                  title="Posts per User" 
                  subtitle="How content is distributed across your active users"
                  className="h-full"
                >
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={barData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                        <defs>
                          <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#8b5cf6" stopOpacity={0.9} />
                            <stop offset="100%" stopColor="#6366f1" stopOpacity={0.9} />
                          </linearGradient>
                          <linearGradient id="barGradientHover" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#a78bfa" stopOpacity={1} />
                            <stop offset="100%" stopColor="#818cf8" stopOpacity={1} />
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
                        <XAxis 
                          dataKey="name" 
                          stroke="#94a3b8" 
                          tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }} 
                          axisLine={{ stroke: '#e2e8f0' }}
                          tickLine={false}
                          dy={10}
                        />
                        <YAxis 
                          stroke="#94a3b8" 
                          tick={{ fill: '#64748b', fontSize: 13, fontWeight: 500 }}
                          axisLine={{ stroke: '#e2e8f0' }}
                          tickLine={false}
                          dx={-10}
                        />
                        <Tooltip content={<CustomTooltip />} cursor={{ fill: '#f8fafc' }} />
                        <Bar 
                          dataKey="posts" 
                          fill="url(#barGradient)" 
                          radius={[6, 6, 0, 0]}
                          barSize={32}
                          animationDuration={1500}
                          animationEasing="ease-out"
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
              </div>
              
              <div className="lg:col-span-2">
                <ChartCard 
                  title="Engagement Share" 
                  subtitle="Percentage of total comments by user segment"
                  className="h-full"
                >
                  <div className="h-[320px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={pieData}
                          cx="50%"
                          cy="45%"
                          innerRadius={75}
                          outerRadius={105}
                          paddingAngle={3}
                          dataKey="value"
                          animationDuration={1500}
                          animationEasing="ease-out"
                          stroke="none"
                        >
                          {pieData.map((entry, index) => (
                            <Cell 
                              key={`cell-${index}`} 
                              fill={COLORS[index % COLORS.length]}
                              style={{ filter: `drop-shadow(0px 4px 6px rgba(0,0,0,0.05))` }}
                            />
                          ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip />} />
                        <Legend 
                          verticalAlign="bottom"
                          height={40}
                          iconType="circle"
                          iconSize={10}
                          wrapperStyle={{ paddingTop: '20px' }}
                          formatter={(value) => <span className="text-slate-600 font-medium text-sm ml-1">{value}</span>}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                </ChartCard>
              </div>
            </section>

            <section className="bg-white/60 backdrop-blur-xl rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8">
              <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent tracking-tight">
                    Audience Activity Directory
                  </h2>
                  <p className="text-sm font-medium text-slate-500 mt-1">Deep dive into user-generated content</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-white rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 shadow-sm hover:border-indigo-200 hover:text-indigo-600 transition-colors">
                    Filter
                  </button>
                  <button className="px-4 py-2 bg-gradient-to-r from-indigo-500 to-violet-500 rounded-xl text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/30 transition-all active:scale-95">
                    Export Report
                  </button>
                </div>
              </div>
              
              <div className="space-y-4">
                {enrichedUsers.map(user => (
                  <AccordionItem 
                    key={user.id} 
                    user={user} 
                    posts={user.posts} 
                  />
                ))}
              </div>
            </section>
          </>
        )}
      </main>
    </div>
  );
}

export default App;