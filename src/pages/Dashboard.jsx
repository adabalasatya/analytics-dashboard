import React, { useState, useEffect } from 'react';

import Header from '../components/layout/navbar';
import StatCard from '../components/Audience Activity/StatCard';
import ChartCard from '../components/Audience Activity/ChartCard';
import LoadingSkeleton from '../components/Audience Activity/LoadingSkeleton';
import { AccordionItem } from '../components/Audience Activity/Accordion';
import BarChartComponent from '../components/charts/BarChartComponent';
import PieChartComponent from '../components/charts/PieChartComponent';

import { fetchAllData } from '../services/api';

// const API_BASE = 'https://jsonplaceholder.typicode.com';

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

function Dashboard() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const { users, posts, comments } = await fetchAllData();
        setUsers(users);
        setPosts(posts);
        setComments(comments);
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
    <div className="min-h-screen overflow-x-hidden bg-slate-50/50 bg-[radial-gradient(ellipse_at_top_right,var(--tw-gradient-stops))] from-indigo-50/60 via-slate-50 to-slate-100 text-slate-900 relative font-sans selection:bg-indigo-500/30 selection:text-indigo-900">
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-200 h-150 bg-indigo-400/10 rounded-full blur-[120px] pointer-events-none mix-blend-multiply" />
      <div className="absolute -top-40 right-[-5%] w-150 h-150 bg-violet-400/10 rounded-full blur-[100px] pointer-events-none mix-blend-multiply" />
      <div className="absolute bottom-0 left-[-5%] w-225 h-150 bg-cyan-400/10 rounded-full blur-[150px] pointer-events-none mix-blend-multiply" />
      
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
                  <div className="h-80">
                    <BarChartComponent data={barData} />
                  </div>
                </ChartCard>
              </div>
              
              <div className="lg:col-span-2">
                <ChartCard 
                  title="Engagement Share" 
                  subtitle="Percentage of total comments by user segment"
                  className="h-full"
                >
                  <div className="h-80">
                    <PieChartComponent data={pieData} />
                  </div>
                </ChartCard>
              </div>
            </section>

            <section className="bg-white/60 backdrop-blur-xl rounded-3xl border border-white shadow-[0_8px_30px_rgb(0,0,0,0.04)] p-8">
              <div className="mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold bg-linear-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent tracking-tight">
                    Audience Activity Directory
                  </h2>
                  <p className="text-sm font-medium text-slate-500 mt-1">Deep dive into user-generated content</p>
                </div>
                <div className="flex gap-2">
                  <button className="px-4 py-2 bg-white rounded-xl border border-slate-200 text-sm font-semibold text-slate-600 shadow-sm hover:border-indigo-200 hover:text-indigo-600 transition-colors">
                    Filter
                  </button>
                  <button className="px-4 py-2 bg-linear-to-r from-indigo-500 to-violet-500 rounded-xl text-sm font-semibold text-white shadow-md shadow-indigo-500/20 hover:shadow-lg hover:shadow-indigo-500/30 transition-all active:scale-95">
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

export default Dashboard;