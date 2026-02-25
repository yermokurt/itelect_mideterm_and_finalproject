import React, { useState, useMemo } from 'react';
import PostCard from '../components/PostCard';
import FilterBar from '../components/FilterBar';
import ModalDialog from '../components/ModalDialog';
import { CATEGORIES } from '../mock/mockData';

const Wall = ({ posts, setPosts, setReports, mode }) => {
  const [search, setSearch] = useState('');
  const [topicFilter, setTopicFilter] = useState('');
  const [sortBy, setSortBy] = useState('newest');
  
  const [reportingId, setReportingId] = useState(null);
  const [reportReason, setReportReason] = useState('Spam');
  const [reportDetails, setReportDetails] = useState('');
  const [isReportSuccess, setIsReportSuccess] = useState(false);

  const filteredPosts = useMemo(() => {
    let result = posts.filter(post => post.status === 'APPROVED');

    if (search) {
      const q = search.toLowerCase();
      result = result.filter(post => 
        post.content.toLowerCase().includes(q) ||
        (post.author && post.author.toLowerCase().includes(q)) ||
        (post.tags && post.tags.some(tag => tag.toLowerCase().includes(q)))
      );
    }

    if (topicFilter) {
      result = result.filter(post => post.topic === topicFilter);
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    } else if (sortBy === 'likes') {
      result.sort((a, b) => b.likes - a.likes);
    }

    return result;
  }, [posts, search, topicFilter, sortBy]);

  const handleLike = (id) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, likes: post.likes + 1 } : post
    ));
  };

  const handleReportInit = (id) => {
    setReportingId(id);
  };

  const handleReportSubmit = () => {
    const report = {
      id: Date.now(),
      postId: reportingId,
      reason: reportReason,
      details: reportDetails,
      createdAt: new Date().toISOString()
    };
    
    setReports(prev => [...prev, report]);
    setReportingId(null);
    setReportReason('Spam');
    setReportDetails('');
    setIsReportSuccess(true);
    console.log("REPORT SUBMITTED:", report);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">
      <div className="mb-8 p-6 bg-emerald-900 border-4 border-black text-center relative overflow-hidden">
        <h1 className="text-xl md:text-3xl font-bold mb-2 tracking-widest text-emerald-400">THE PUBLIC WALL</h1>
        <p className="text-[10px] md:text-xs opacity-80 uppercase">Echoes from the Emerald Realm</p>
      </div>

      <FilterBar 
        search={search}
        setSearch={setSearch}
        topicFilter={topicFilter}
        setTopicFilter={setTopicFilter}
        sortBy={sortBy}
        setSortBy={setSortBy}
        topics={CATEGORIES}
      />

      {filteredPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onLike={handleLike} 
              onReport={handleReportInit}
              mode={mode}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-black/30 border-4 border-dashed border-emerald-900">
          <p className="text-sm">THE WALL IS SILENT... NO POSTS TO DISPLAY.</p>
        </div>
      )}

      {/* Report Modal */}
      <ModalDialog 
        isOpen={!!reportingId}
        title="REPORT POST"
        message={
          <div className="space-y-4 text-left">
            <p className="text-[10px]">WHY DO YOU REPORT THIS BULLETIN?</p>
            <div>
               <label className="text-[8px] block mb-1">REASON</label>
               <select 
                 className="rpg-select"
                 value={reportReason}
                 onChange={(e) => setReportReason(e.target.value)}
               >
                 <option value="Spam">SPAM</option>
                 <option value="Harassment">HARASSMENT</option>
                 <option value="Misinformation">MISINFORMATION</option>
                 <option value="Other">OTHER</option>
               </select>
            </div>
            <div>
               <label className="text-[8px] block mb-1">DETAILS (OPTIONAL)</label>
               <textarea 
                 className="rpg-input h-20"
                 placeholder="PROVIDE ADDITIONAL CONTEXT..."
                 value={reportDetails}
                 onChange={(e) => setReportDetails(e.target.value)}
               />
            </div>
          </div>
        }
        onClose={() => setReportingId(null)}
        onConfirm={handleReportSubmit}
        confirmText="SUBMIT"
      />

      {/* Success Modal */}
      <ModalDialog 
        isOpen={isReportSuccess}
        title="REPORT SUBMITTED"
        message="THE GUILDMASTERS HAVE RECEIVED YOUR GRIEVANCE AND WILL INVESTIGATE."
        onClose={() => setIsReportSuccess(false)}
      />
    </div>
  );
};

export default Wall;
