import React from 'react';
import { Heart, Tag, User, Calendar, CheckCircle, AlertTriangle } from 'lucide-react';
import Panel from './Panel';
import RpgButton from './RpgButton';

const PostCard = ({ 
  post, 
  onLike, 
  showAdminActions, 
  onApprove, 
  onReject, 
  onReport,
  mode = "User"
}) => {
  return (
    <Panel className="mb-4 group flex flex-col h-full">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className={`w-8 h-8 ${post.isAdmin ? 'bg-emerald-600' : 'bg-black'} border-2 border-emerald-700 flex items-center justify-center`}>
            {post.isAdmin ? (
               <CheckCircle size={16} className="text-white" />
            ) : (
               <User size={16} className="text-emerald-500" />
            )}
          </div>
          <div>
            <div className="text-[10px] font-bold flex items-center gap-1">
              <span className={post.isAdmin ? "text-emerald-400" : "text-emerald-500"}>
                {post.author}
              </span>
              {post.isAdmin && <CheckCircle size={10} className="text-emerald-400 fill-emerald-950" />}
              {post.isAdmin && (
                <span className="bg-emerald-800 text-white px-1 text-[6px] border border-black">
                  ADMIN
                </span>
              )}
            </div>
            <div className="text-[8px] opacity-70 flex items-center gap-1 lowercase">
              <Calendar size={8} /> {new Date(post.createdAt).toLocaleDateString()}
            </div>
          </div>
        </div>
        <div className={`rpg-badge ${post.isAdmin ? 'bg-emerald-700' : ''}`}>{post.topic}</div>
      </div>

      {post.imageDataUrl && (
        <div className="mb-4 border-4 border-black bg-emerald-950 aspect-square overflow-hidden shadow-[2px_2px_0_0_rgba(0,0,0,1)]">
          <img 
            src={post.imageDataUrl} 
            alt="Post content" 
            className="w-full h-full object-cover pixelated"
          />
        </div>
      )}

      <p className="text-xs leading-relaxed mb-6 border-l-4 border-emerald-800 pl-4 py-1 italic flex-grow">
        "{post.content}"
      </p>

      {post.tags && post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.map(tag => (
            <span key={tag} className="text-[8px] flex items-center gap-1 text-emerald-500">
              <Tag size={8} /> #{tag}
            </span>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between mt-auto pt-4 border-t-2 border-emerald-900/30">
        {!showAdminActions ? (
          <div className="flex items-center justify-between w-full">
            <RpgButton 
              onClick={() => onLike(post.id)}
              className="flex items-center gap-2 py-1 px-3"
            >
              <Heart size={10} className={post.likes > 0 ? "fill-red-500 text-red-500" : ""} />
              <span>{post.likes}</span>
            </RpgButton>

            <button 
              onClick={() => onReport(post.id)}
              className="text-[8px] text-red-800 hover:text-red-500 flex items-center gap-1 font-bold uppercase"
            >
              <AlertTriangle size={10} />
              REPORT
            </button>
          </div>
        ) : (
          <div className="flex gap-2 w-full">
            <RpgButton 
              onClick={() => onApprove(post.id)}
              className="flex-1 bg-green-800 hover:bg-green-700 py-1 text-[10px]"
            >
              APPROVE
            </RpgButton>
            <RpgButton 
              onClick={() => onReject(post.id)}
              className="flex-1 bg-red-800 hover:bg-red-700 py-1 text-[10px]"
            >
              REJECT
            </RpgButton>
          </div>
        )}
      </div>
    </Panel>
  );
};

export default PostCard;
