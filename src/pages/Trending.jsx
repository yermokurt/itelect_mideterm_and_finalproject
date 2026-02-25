import React, { useMemo } from 'react';
import Panel from '../components/Panel';
import PostCard from '../components/PostCard';
import { TrendingUp, Award, Zap } from 'lucide-react';

const Trending = ({ posts, setPosts }) => {
  const trendingPosts = useMemo(() => {
    return [...posts]
      .filter(p => p.status === 'APPROVED')
      .sort((a, b) => b.likes - a.likes)
      .slice(0, 3);
  }, [posts]);

  const topicStats = useMemo(() => {
    const stats = {};
    posts.filter(p => p.status === 'APPROVED').forEach(p => {
      stats[p.topic] = (stats[p.topic] || 0) + 1;
    });
    return Object.entries(stats)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5);
  }, [posts]);

  const handleLike = (id) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pb-20">
      <div className="mb-8 p-6 bg-emerald-900 border-4 border-black text-center relative overflow-hidden">
        <h1 className="text-xl md:text-3xl font-bold mb-2 tracking-widest text-emerald-400">TRENDING TALES</h1>
        <p className="text-[10px] md:text-xs opacity-80 uppercase">Most echoed bulletins in the realm</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="flex items-center gap-2 mb-6">
            <Award className="text-yellow-500" />
            <h2 className="text-sm font-bold uppercase underline decoration-emerald-500 underline-offset-8">MOST LIKED BULLETINS</h2>
          </div>
          
          <div className="space-y-4">
            {trendingPosts.map((post, idx) => (
              <div key={post.id} className="relative">
                <div className="absolute -left-4 top-1/2 -translate-y-1/2 w-8 h-8 bg-black border-2 border-yellow-600 flex items-center justify-center z-10 text-[10px] text-yellow-500 font-bold">
                  #{idx + 1}
                </div>
                <PostCard 
                  post={post} 
                  onLike={handleLike} 
                />
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <Panel title="HOT TOPICS">
            <div className="space-y-4">
              {topicStats.map(([topic, count]) => (
                <div key={topic} className="flex justify-between items-center bg-black/30 p-3 border-2 border-emerald-950">
                  <span className="text-[10px] font-bold text-emerald-400">{topic}</span>
                  <div className="flex items-center gap-2">
                    <Zap size={10} className="text-yellow-500" />
                    <span className="text-[10px]">{count}</span>
                  </div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel title="GUILD NEWS">
            <div className="text-[8px] leading-relaxed space-y-4 opacity-80">
              <p>- THE GREAT SLIME INFESTATION CONTINUES IN THE NORTH.</p>
              <p>- HEALING POTIONS ARE NOW TAX-EXEMPT IN ALL MAJIK VILLAGES.</p>
              <p>- DRAGON SIGHTINGS UP BY 20% THIS MOON CYCLE.</p>
            </div>
          </Panel>
        </div>
      </div>
    </div>
  );
};

export default Trending;
