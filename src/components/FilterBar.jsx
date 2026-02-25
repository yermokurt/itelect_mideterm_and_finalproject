import React from 'react';
import { Search } from 'lucide-react';

const FilterBar = ({ 
  search, 
  setSearch, 
  topicFilter, 
  setTopicFilter, 
  sortBy, 
  setSortBy, 
  topics 
}) => {
  return (
    <div className="flex flex-col md:flex-row gap-4 mb-8">
      <div className="relative flex-1">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-emerald-500">
          <Search size={14} />
        </div>
        <input 
          type="text"
          placeholder="SEARCH POSTS..."
          className="rpg-input pl-10"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-4">
        <select 
          className="rpg-select"
          value={topicFilter}
          onChange={(e) => setTopicFilter(e.target.value)}
        >
          <option value="">ALL TOPICS</option>
          {topics.map(t => <option key={t} value={t}>{t}</option>)}
        </select>

        <select 
          className="rpg-select"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
        >
          <option value="newest">NEWEST</option>
          <option value="likes">MOST LIKED</option>
        </select>
      </div>
    </div>
  );
};

export default FilterBar;
