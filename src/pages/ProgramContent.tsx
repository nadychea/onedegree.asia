import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import api from '../services/api';

interface Module {
  id: number;
  title: string;
  url: string;
}

interface Post {
  _id: string;
  content: string;
  userId: {
    name: string;
    profile?: string;
  };
  createdAt: string;
}

export const ProgramContent: React.FC = () => {
  const { user, isAuthenticated, isLoading } = useAuth();
  const navigate = useNavigate();
  const [modules, setModules] = useState<Module[]>([]);
  const [posts, setPosts] = useState<Post[]>([]);
  const [newPost, setNewPost] = useState('');
  const [activeTab, setActiveTab] = useState<'materials' | 'community'>('materials');

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate('/');
    }
  }, [isLoading, isAuthenticated, navigate]);

  useEffect(() => {
    if (user?.isEnrolled) {
      fetchContent();
      fetchPosts();
    }
  }, [user]);

  const fetchContent = async () => {
    try {
      const res = await api.get('/content/materials');
      setModules(res.data.modules);
    } catch (err) {
      console.error(err);
    }
  };

  const fetchPosts = async () => {
    try {
      const res = await api.get('/content/posts');
      setPosts(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handlePostSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPost.trim()) return;

    try {
      await api.post('/content/posts', { content: newPost });
      setNewPost('');
      fetchPosts();
    } catch (err) {
      console.error(err);
    }
  };

  if (isLoading) return <div className="pt-32 text-center">Loading...</div>;

  if (!user?.isEnrolled) {
    return (
      <div className="pt-32 text-center max-w-2xl mx-auto px-6">
        <h2 className="text-3xl font-serif mb-4">Access Denied</h2>
        <p className="mb-8 text-slate-600">You need to be enrolled in the cohort to access this content.</p>
        <button 
          onClick={() => navigate('/lifetime-deal')}
          className="bg-slate-900 text-white px-8 py-3 rounded-sm uppercase tracking-widest text-sm font-bold"
        >
          Join the Cohort
        </button>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-slate-50">
      <div className="max-w-5xl mx-auto px-6">
        <div className="mb-12">
          <h1 className="font-serif text-4xl mb-2">Welcome, {user.name}</h1>
          <p className="text-slate-500">Self-Leadership Accelerator Cohort</p>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 mb-8">
          <button
            onClick={() => setActiveTab('materials')}
            className={`pb-4 px-6 text-sm font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'materials' 
                ? 'border-b-2 border-slate-900 text-slate-900' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Materials
          </button>
          <button
            onClick={() => setActiveTab('community')}
            className={`pb-4 px-6 text-sm font-bold uppercase tracking-widest transition-colors ${
              activeTab === 'community' 
                ? 'border-b-2 border-slate-900 text-slate-900' 
                : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            Community
          </button>
        </div>

        {/* Content */}
        {activeTab === 'materials' ? (
          <div className="grid gap-6">
            {modules.map((module) => (
              <div key={module.id} className="bg-white p-6 rounded-sm shadow-sm border border-slate-100 flex justify-between items-center">
                <div>
                  <h3 className="font-serif text-xl mb-1">{module.title}</h3>
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-400">Module {module.id}</span>
                </div>
                <a 
                  href={module.url} 
                  className="text-gold-600 hover:text-gold-700 font-medium text-sm flex items-center gap-2"
                >
                  Access Content
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </a>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl">
            {/* Post Input */}
            <form onSubmit={handlePostSubmit} className="mb-10 bg-white p-6 rounded-sm shadow-sm border border-slate-100">
              <textarea
                value={newPost}
                onChange={(e) => setNewPost(e.target.value)}
                placeholder="Share your daily fieldwork or insight..."
                className="w-full p-4 border border-slate-200 rounded-sm mb-4 focus:outline-none focus:border-slate-900 min-h-[100px]"
              />
              <div className="flex justify-end">
                <button 
                  type="submit"
                  className="bg-slate-900 text-white px-6 py-2 rounded-sm text-sm font-bold uppercase tracking-widest hover:bg-slate-800"
                >
                  Post Update
                </button>
              </div>
            </form>

            {/* Feed */}
            <div className="space-y-6">
              {posts.map((post) => (
                <div key={post._id} className="bg-white p-6 rounded-sm shadow-sm border border-slate-100">
                  <div className="flex items-center gap-3 mb-4">
                    {post.userId.profile ? (
                      <img src={post.userId.profile} alt={post.userId.name} className="w-10 h-10 rounded-full" />
                    ) : (
                      <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center font-serif font-bold text-slate-500">
                        {post.userId.name[0]}
                      </div>
                    )}
                    <div>
                      <div className="font-bold text-sm text-slate-900">{post.userId.name}</div>
                      <div className="text-xs text-slate-400">{new Date(post.createdAt).toLocaleDateString()}</div>
                    </div>
                  </div>
                  <p className="text-slate-700 leading-relaxed">{post.content}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
