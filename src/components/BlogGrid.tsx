import React, { useState } from 'react';
import { Search, Calendar, User, Clock, ArrowRight } from 'lucide-react';
import { blogPosts, type BlogPost } from '../data/blogPosts';

const blogCategories = [
  { id: 'all', name: 'All Categories' },
  { id: 'General Health', name: 'General Health' },
  { id: 'Women Health', name: 'Women Health' },
  { id: 'Child Health', name: 'Child Health' },
  { id: 'Diabetes Care', name: 'Diabetes Care' },
  { id: 'Emergency Care', name: 'Emergency Care' }
];

export default function BlogGrid() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  // Filter posts
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === 'all' || post.category === activeCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.author.toLowerCase().includes(searchQuery.toLowerCase());
    
    return matchesCategory && matchesSearch;
  });

  // Recent posts (first 3)
  const recentPosts = blogPosts.slice(0, 3);

  // Category counts
  const getCategoryCount = (categoryName: string) => {
    if (categoryName === 'all') return blogPosts.length;
    return blogPosts.filter(post => post.category === categoryName).length;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
      {/* Blog Posts Column */}
      <div className="lg:col-span-2 space-y-8">
        {filteredPosts.length > 0 ? (
          filteredPosts.map((post) => (
            <article 
              key={post.slug}
              className="glass-card rounded-3xl overflow-hidden flex flex-col md:flex-row group border border-white/5"
            >
              {/* Image Container */}
              <div className="w-full md:w-2/5 aspect-[16/10] md:aspect-auto overflow-hidden relative bg-slate-900 shrink-0">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkbg/70 to-transparent"></div>
              </div>

              {/* Contents */}
              <div className="p-6 sm:p-8 md:w-3/5 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-4 text-[10px] text-slate-400 font-semibold mb-3">
                    <span className="px-2.5 py-0.5 rounded-full bg-primary/10 text-primary uppercase">
                      {post.category}
                    </span>
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3 w-3" />
                      {post.date}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary transition-colors line-clamp-2">
                    <a href={`/blog/${post.slug}`}>{post.title}</a>
                  </h3>
                  
                  <p className="text-slate-400 text-xs sm:text-sm leading-relaxed font-light line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 text-xs text-slate-500">
                  <span className="flex items-center gap-1 text-[11px]">
                    <User className="h-3.5 w-3.5 text-primary" />
                    By {post.author}
                  </span>
                  
                  <a 
                    href={`/blog/${post.slug}`} 
                    className="inline-flex items-center gap-1.5 text-primary hover:text-white transition-colors font-bold group/link"
                  >
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 group-hover/link:translate-x-1 transition-transform" />
                  </a>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="text-center py-20 border border-white/5 rounded-3xl bg-slate-900/10">
            <p class="text-slate-400">No health articles match your search criteria. Try adjusting your filter tags.</p>
          </div>
        )}
      </div>

      {/* Sidebar Column */}
      <div className="space-y-8">
        
        {/* Search Panel */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/5">
          <h4 className="text-white font-bold mb-4 font-heading text-base">Search Blog</h4>
          <div className="relative">
            <input 
              type="text" 
              placeholder="Type keywords..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-900 border border-white/5 focus:border-primary/50 text-slate-100 rounded-xl py-3 pl-10 pr-4 text-sm focus:outline-none transition-colors"
            />
            <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-slate-500" />
          </div>
        </div>

        {/* Categories list */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/5">
          <h4 className="text-white font-bold mb-4 font-heading text-base">Categories</h4>
          <div className="space-y-2">
            {blogCategories.map(cat => {
              const count = getCategoryCount(cat.id === 'all' ? 'all' : cat.name);
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id === 'all' ? 'all' : cat.name)}
                  className={`w-full flex items-center justify-between text-xs sm:text-sm font-medium py-2 px-3 rounded-lg text-left transition-colors ${
                    (cat.id === 'all' && activeCategory === 'all') || (activeCategory === cat.name)
                      ? 'bg-primary/10 text-primary'
                      : 'text-slate-400 hover:bg-slate-800/40 hover:text-white'
                  }`}
                >
                  <span>{cat.name}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-800 border border-white/5 text-slate-400">
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Recent Posts */}
        <div className="glass-card p-6 sm:p-8 rounded-3xl border border-white/5">
          <h4 className="text-white font-bold mb-4 font-heading text-base">Recent Articles</h4>
          <div className="space-y-4">
            {recentPosts.map(post => (
              <a 
                key={post.slug} 
                href={`/blog/${post.slug}`}
                className="flex items-center gap-3 group"
              >
                <div className="h-12 w-12 rounded-lg bg-slate-900 border border-white/5 overflow-hidden shrink-0">
                  <img src={post.image} alt={post.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform" />
                </div>
                <div>
                  <h5 className="text-white font-bold text-xs sm:text-sm line-clamp-1 group-hover:text-primary transition-colors">
                    {post.title}
                  </h5>
                  <span className="text-[10px] text-slate-500 font-light block mt-0.5">
                    {post.date}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
