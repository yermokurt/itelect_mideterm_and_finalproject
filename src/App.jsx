import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import NavbarRpg from './components/NavbarRpg';
import Wall from './pages/Wall';
import SubmitPost from './pages/SubmitPost';
import AdminQueue from './pages/AdminQueue';
import AdminTrendingTopicsReport from './pages/AdminTrendingTopicsReport';
import AdminTopPostsReport from './pages/AdminTopPostsReport';
import AdminAnalytics from './pages/AdminAnalytics';
import { INITIAL_POSTS, INITIAL_REPORTS } from './mock/mockData';

function App() {
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [reports, setReports] = useState(INITIAL_REPORTS);
  const [mode, setMode] = useState('User'); // 'User' or 'Admin'

  return (
    <Router>
      <div className="min-h-screen pb-12 bg-emerald-950/20">
        <NavbarRpg mode={mode} setMode={setMode} />
        
        <main className="container mx-auto py-8">
          <Routes>
            <Route path="/" element={
              <Wall 
                posts={posts} 
                setPosts={setPosts} 
                setReports={setReports} 
                mode={mode} 
              />
            } />
            <Route path="/submit" element={
              <SubmitPost 
                setPosts={setPosts} 
                mode={mode} 
              />
            } />
            <Route path="/admin" element={
              <AdminQueue 
                posts={posts} 
                setPosts={setPosts} 
                mode={mode}
              />
            } />
            
            {/* Admin Only Routes */}
            <Route path="/admin/reports/trending-topics" element={
              <AdminTrendingTopicsReport 
                posts={posts} 
                mode={mode} 
              />
            } />
            <Route path="/admin/reports/top-posts" element={
              <AdminTopPostsReport 
                posts={posts} 
                mode={mode} 
              />
            } />
            <Route path="/admin/analytics" element={
              <AdminAnalytics 
                posts={posts} 
                reports={reports} 
                mode={mode} 
              />
            } />
          </Routes>
        </main>
        
        {/* Footer */}
        <footer className="fixed bottom-0 left-0 right-0 h-10 bg-black border-t-4 border-emerald-900 flex items-center justify-between px-6 z-50 text-emerald-500 font-bold">
          <div className="text-[10px] tracking-tighter">
             STATUS: {mode === 'Admin' ? 'GOD_MODE' : 'GUEST_MODE'} | v1.1.0-UPGRADE
          </div>
          <div className="text-[10px] tracking-tighter flex items-center gap-4">
             <span className="hidden sm:inline">POSTPAL REALM ADVISORY</span>
             <span className="animate-pulse">● LIVE</span>
          </div>
        </footer>
      </div>
    </Router>
  );
}

export default App;
