import React, { useMemo } from 'react';
import Panel from '../components/Panel';
import RpgButton from '../components/RpgButton';
import { computeAnalytics, computeTrendingTopics, getTopPosts } from '../utils/reportMath';
import { exportToPDF } from '../utils/pdfExport';
import { CATEGORIES } from '../mock/mockData';
import { Users, FileText, Heart, AlertCircle, Download } from 'lucide-react';

const AdminAnalytics = ({ posts, reports, mode }) => {
  if (mode !== 'Admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <Panel title="ACCESS DENIED" className="border-red-800">
          <div className="text-center py-10">
            <AlertCircle size={48} className="mx-auto mb-4 text-red-800" />
            <p className="text-sm">ONLY THE GUILDMASTERS (ADMINS) MAY VIEW THESE SCROLLS.</p>
          </div>
        </Panel>
      </div>
    );
  }

  const analytics = useMemo(() => computeAnalytics(posts, reports, CATEGORIES), [posts, reports]);
  const trending = useMemo(() => computeTrendingTopics(posts, CATEGORIES), [posts]);
  const topPosts = useMemo(() => getTopPosts(posts), [posts]);

  const handleExport = () => {
    exportToPDF(analytics, trending, topPosts);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 pb-20">
      <div className="mb-8 p-6 bg-emerald-900 border-4 border-black text-center relative overflow-hidden">
        <h1 className="text-xl md:text-3xl font-bold mb-2 tracking-widest text-emerald-400">REALM ANALYTICS</h1>
        <p className="text-[10px] md:text-xs opacity-80 uppercase">Quantitative insights for the PostPal Guild</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <StatCard icon={<Users className="text-blue-500" />} label="UNIQUE USERS" value={analytics.userCount} />
        <StatCard icon={<FileText className="text-emerald-500" />} label="TOTAL POSTS" value={analytics.postCount} />
        <StatCard icon={<Heart className="text-red-500" />} label="TOTAL LIKES" value={analytics.totalLikes} />
        <StatCard icon={<AlertCircle className="text-yellow-500" />} label="REPORTS" value={analytics.reportCount} />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
        <Panel title="POST DISTRIBUTION BY CATEGORY">
          <div className="space-y-4">
            {analytics.postsByCat.map(cat => (
              <div key={cat.category} className="space-y-1">
                <div className="flex justify-between text-[10px] uppercase font-bold">
                  <span>{cat.category}</span>
                  <span>{cat.count} POSTS</span>
                </div>
                <div className="h-4 bg-black border-2 border-emerald-900">
                  <div 
                    className="h-full bg-emerald-600 border-r-2 border-black" 
                    style={{ width: `${(cat.count / Math.max(1, analytics.postCount)) * 100}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel title="MODERATION STATUS">
          <div className="flex flex-col h-full justify-center space-y-6 py-4">
             <ModerationRow label="APPROVED" count={analytics.approvedCount} color="bg-green-600" />
             <ModerationRow label="PENDING" count={analytics.pendingCount} color="bg-yellow-600" />
             <ModerationRow label="REPORTED" count={analytics.reportCount} color="bg-red-600" />
          </div>
        </Panel>
      </div>

      <div className="flex justify-center">
        <RpgButton 
          onClick={handleExport}
          className="bg-emerald-600 px-12 py-6 text-sm flex items-center gap-4"
        >
          <Download size={20} />
          <span>EXPORT ANALYTICS PDF</span>
        </RpgButton>
      </div>
    </div>
  );
};

const StatCard = ({ icon, label, value }) => (
  <div className="bg-emerald-900 border-4 border-black p-4 shadow-[4px_4px_0_0_rgba(0,0,0,1)]">
    <div className="flex items-center gap-3 mb-2">
      <div className="p-2 bg-black border-2 border-emerald-700">
        {icon}
      </div>
      <span className="text-[8px] font-bold text-emerald-500 uppercase">{label}</span>
    </div>
    <div className="text-2xl font-bold tracking-tighter">{value}</div>
  </div>
);

const ModerationRow = ({ label, count, color }) => (
  <div className="flex items-center gap-4">
    <div className={`w-4 h-4 border-2 border-black ${color}`}></div>
    <div className="text-[10px] font-bold uppercase w-24">{label}</div>
    <div className="flex-grow h-2 bg-black">
       <div className={`h-full ${color}`} style={{ width: `${count * 10}%` }}></div>
    </div>
    <div className="text-xs font-bold">{count}</div>
  </div>
);

export default AdminAnalytics;
