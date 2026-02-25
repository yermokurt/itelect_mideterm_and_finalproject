import React, { useMemo } from 'react';
import Panel from '../components/Panel';
import RpgButton from '../components/RpgButton';
import { getTopPosts } from '../utils/reportMath';
import { exportTopPostsPDF } from '../utils/pdfExport';
import { AlertCircle, Heart, CheckCircle, Download } from 'lucide-react';

const AdminTopPostsReport = ({ posts, mode }) => {
  if (mode !== 'Admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <Panel title="ACCESS DENIED" className="border-red-800">
          <div className="text-center py-10">
            <AlertCircle size={48} className="mx-auto mb-4 text-red-800" />
            <p className="text-sm">ONLY HIGH-RANKING GUILD MEMBERS MAY VIEW TOP BULLETINS.</p>
          </div>
        </Panel>
      </div>
    );
  }

  const topPosts = useMemo(() => getTopPosts(posts), [posts]);

  const handleExport = () => {
    exportTopPostsPDF(topPosts);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 pb-20">
      <div className="mb-8 p-6 bg-emerald-900 border-4 border-black text-center relative overflow-hidden">
        <h1 className="text-xl md:text-3xl font-bold mb-2 tracking-widest text-emerald-400">TOP 10 BULLETINS</h1>
        <p className="text-[10px] md:text-xs opacity-80 uppercase">Most echoed messages in the history of the realm</p>
      </div>

      <div className="flex justify-end mb-4">
        <RpgButton 
          onClick={handleExport}
          className="bg-emerald-600 flex items-center gap-2 text-[10px]"
        >
          <Download size={14} />
          <span>EXPORT PDF</span>
        </RpgButton>
      </div>

      <div className="grid grid-cols-1 gap-4">
        {topPosts.map((post, idx) => (
          <div key={post.id} className="bg-emerald-900 border-4 border-black flex items-center p-4 gap-6 group hover:translate-x-2 transition-transform shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
            <div className="w-12 h-12 bg-black border-4 border-yellow-600 flex items-center justify-center font-bold text-yellow-600 shrink-0">
              #{idx + 1}
            </div>
            
            {post.imageDataUrl && (
              <div className="w-16 h-16 border-2 border-black bg-black shrink-0 hidden sm:block">
                <img src={post.imageDataUrl} alt="Snippet" className="w-full h-full object-cover pixelated" />
              </div>
            )}

            <div className="flex-grow">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-bold text-emerald-400 uppercase flex items-center gap-1">
                  {post.author}
                  {post.isAdmin && <CheckCircle size={10} className="text-emerald-400" />}
                </span>
                <span className="text-[8px] bg-black px-1 border border-emerald-800 opacity-70">
                  {post.topic}
                </span>
              </div>
              <p className="text-[10px] line-clamp-1 italic opacity-80">"{post.content}"</p>
            </div>

            <div className="text-right shrink-0">
               <div className="flex items-center gap-2 text-red-500 font-bold justify-end">
                 <Heart size={14} className="fill-red-500" />
                 <span className="text-lg">{post.likes}</span>
               </div>
               <div className="text-[8px] opacity-50 uppercase">
                 {new Date(post.createdAt).toLocaleDateString()}
               </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AdminTopPostsReport;
