import React, { useMemo } from 'react';
import Panel from '../components/Panel';
import RpgButton from '../components/RpgButton';
import { computeTrendingTopics } from '../utils/reportMath';
import { exportTrendingPDF } from '../utils/pdfExport';
import { CATEGORIES } from '../mock/mockData';
import { Zap, AlertCircle, Download } from 'lucide-react';

const AdminTrendingTopicsReport = ({ posts, mode }) => {
  if (mode !== 'Admin') {
    return (
      <div className="max-w-4xl mx-auto px-4 py-20">
        <Panel title="ACCESS DENIED" className="border-red-800">
          <div className="text-center py-10">
            <AlertCircle size={48} className="mx-auto mb-4 text-red-800" />
            <p className="text-sm">MEMBERS OF THE PUBLIC CANNOT VIEW GUILD TRENDS.</p>
          </div>
        </Panel>
      </div>
    );
  }

  const trending = useMemo(() => computeTrendingTopics(posts, CATEGORIES), [posts]);

  const handleExport = () => {
    exportTrendingPDF(trending);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 pb-20">
      <div className="mb-8 p-6 bg-emerald-900 border-4 border-black text-center relative overflow-hidden">
        <h1 className="text-xl md:text-3xl font-bold mb-2 tracking-widest text-emerald-400">TRENDING TOPICS</h1>
        <p className="text-[10px] md:text-xs opacity-80 uppercase">Most echoed categories across the realm</p>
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

      <div className="bg-black/40 border-4 border-black p-0 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-emerald-800 border-b-4 border-black">
              <th className="p-4 text-[10px] font-bold uppercase">CATEGORY</th>
              <th className="p-4 text-[10px] font-bold uppercase text-center">POSTS</th>
              <th className="p-4 text-[10px] font-bold uppercase text-center">LIKES</th>
              <th className="p-4 text-[10px] font-bold uppercase text-center">TREND SCORE</th>
            </tr>
          </thead>
          <tbody>
            {trending.map((t, idx) => (
              <tr key={t.category} className="border-b-2 border-emerald-900/30 hover:bg-white/5 transition-colors">
                <td className="p-4 flex items-center gap-3">
                   <div className="w-6 h-6 bg-black border border-emerald-500 flex items-center justify-center text-[8px] text-emerald-500">
                     {idx + 1}
                   </div>
                   <span className="text-xs font-bold">{t.category}</span>
                </td>
                <td className="p-4 text-xs text-center">{t.posts}</td>
                <td className="p-4 text-xs text-center">{t.likes}</td>
                <td className="p-4 text-xs text-center">
                  <div className="inline-flex items-center gap-2 bg-emerald-950 px-3 py-1 border-2 border-black">
                    <Zap size={10} className="text-yellow-500" />
                    <span>{t.trendScore}</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-8 text-[8px] opacity-60 italic text-center uppercase">
        * Trend Score = (Approved Posts) + (Total Likes)
      </div>
    </div>
  );
};

export default AdminTrendingTopicsReport;
