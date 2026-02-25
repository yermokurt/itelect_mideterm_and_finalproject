import React, { useState } from 'react';
import PostCard from '../components/PostCard';
import ModalDialog from '../components/ModalDialog';
import Panel from '../components/Panel';
import { AlertCircle } from 'lucide-react';

const AdminQueue = ({ posts, setPosts, mode }) => {
  if (mode !== 'Admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <Panel title="ACCESS DENIED" className="border-red-800">
          <div className="text-center py-10">
            <AlertCircle size={48} className="mx-auto mb-4 text-red-800" />
            <p className="text-sm">ONLY THE GUILDMASTERS (ADMINS) MAY MODERATE THE BULLETINS.</p>
          </div>
        </Panel>
      </div>
    );
  }

  const pendingPosts = posts.filter(post => post.status === 'PENDING');
  const [rejectingId, setRejectingId] = useState(null);
  const [rejectReason, setRejectReason] = useState('');

  const handleApprove = (id) => {
    setPosts(prev => prev.map(post => 
      post.id === id ? { ...post, status: 'APPROVED' } : post
    ));
    console.log(`POST ${id} APPROVED BY ADMIN`);
  };

  const handleRejectInit = (id) => {
    setRejectingId(id);
    setRejectReason('');
  };

  const handleRejectConfirm = () => {
    setPosts(prev => prev.filter(post => post.id !== rejectingId));
    setRejectingId(null);
    console.log(`POST ${rejectingId} REJECTED REASON: ${rejectReason}`);
  };

  return (
    <div className="max-w-4xl mx-auto px-4">
      <div className="mb-8 p-6 bg-red-950 border-4 border-black text-center relative overflow-hidden">
        <h1 className="text-xl md:text-3xl font-bold mb-2 tracking-widest text-red-500">MODERATION QUEUE</h1>
        <p className="text-[10px] md:text-xs opacity-80 uppercase text-red-200">Inspect pending bulletins before they hit the wall</p>
      </div>

      <div className="bg-black/40 border-4 border-black p-4 mb-8 text-center">
        <p className="text-xs text-emerald-500 uppercase font-bold tracking-widest">
          {pendingPosts.length} BULLETINS AWAITING JUDGEMENT
        </p>
      </div>

      {pendingPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-20">
          {pendingPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              showAdminActions={true}
              onApprove={handleApprove}
              onReject={handleRejectInit}
              mode={mode}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-black/30 border-4 border-dashed border-emerald-900">
          <p className="text-sm opacity-60">NO BULLETINS ARE CURRENTLY UNDER INSPECTION.</p>
        </div>
      )}

      <ModalDialog 
        isOpen={!!rejectingId}
        title="BANISH BULLETIN?"
        message={
          <div className="space-y-4 text-left">
            <p className="text-[10px]">WHY MUST THIS MESSAGE BE BANISHED FROM THE REALM?</p>
            <textarea 
              className="rpg-input h-24"
              placeholder="ENTER REJECTION REASON..."
              value={rejectReason}
              onChange={(e) => setRejectReason(e.target.value)}
            />
          </div>
        }
        onClose={() => setRejectingId(null)}
        onConfirm={handleRejectConfirm}
        confirmText="BANISH"
      />
    </div>
  );
};

export default AdminQueue;
