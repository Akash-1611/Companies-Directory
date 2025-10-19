import { motion } from "framer-motion";
import { useState } from "react";

export default function FilterPanel({ filters, setFilters, setSortOrder }) {
  const [sortOrder, setSortOrderState] = useState("asc");
  const [isExpanded, setIsExpanded] = useState(false);
  
  const industries = ["All", "Software", "Cloud Computing", "Architecture", "Renewable Energy", "Finance", "Healthcare", "Education", "E-commerce"];
  const locations = ["All", "Bangalore", "Hyderabad", "Mumbai", "Pune", "Delhi", "Chennai"];

  const handleSortToggle = () => {
    const newOrder = sortOrder === "asc" ? "desc" : "asc";
    setSortOrderState(newOrder);
    setSortOrder(newOrder);
  };

  const clearFilters = () => {
    setFilters({ search: "", industry: "All", location: "All" });
  };

  const hasActiveFilters = filters.search || filters.industry !== "All" || filters.location !== "All";

  return (
    <motion.div 
      className="glass-card p-6 rounded-2xl shadow-glass mb-8 relative overflow-hidden"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-500/20 to-transparent rounded-full blur-2xl" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent-purple/20 to-transparent rounded-full blur-2xl" />
      
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-primary-500 to-accent-purple flex items-center justify-center shadow-glow">
            🔍
          </div>
          <div>
            <h3 className="text-lg font-bold gradient-text">Filter & Search</h3>
            <p className="text-sm text-gray-400">Find your perfect company</p>
          </div>
        </div>
        
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="lg:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors duration-300"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          <motion.div
            animate={{ rotate: isExpanded ? 180 : 0 }}
            transition={{ duration: 0.3 }}
          >
            ▼
          </motion.div>
        </motion.button>
      </div>

      {/* Filters */}
      <motion.div 
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 ${isExpanded || window.innerWidth >= 1024 ? 'block' : 'hidden lg:grid'}`}
        initial={false}
        animate={{ height: isExpanded || window.innerWidth >= 1024 ? 'auto' : 0 }}
        transition={{ duration: 0.3 }}
      >
        {/* Search Input */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="text-gray-400 group-focus-within:text-primary-400 transition-colors duration-300">🔍</span>
          </div>
          <input
            type="text"
            placeholder="Search companies..."
            className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-400/50 transition-all duration-300 hover:bg-white/15"
            value={filters.search}
            onChange={e => setFilters({ ...filters, search: e.target.value })}
          />
          {filters.search && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={() => setFilters({ ...filters, search: "" })}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-white transition-colors duration-300"
            >
              ✕
            </motion.button>
          )}
        </div>

        {/* Industry Filter */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
            <span className="text-gray-400 group-focus-within:text-primary-400 transition-colors duration-300">🏢</span>
          </div>
          <select
            className="w-full pl-10 pr-8 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-400/50 transition-all duration-300 hover:bg-white/15 appearance-none cursor-pointer"
            value={filters.industry}
            onChange={e => setFilters({ ...filters, industry: e.target.value })}
          >
            {industries.map(industry => (
              <option key={industry} value={industry} className="bg-slate-800 text-white">
                {industry}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-gray-400">▼</span>
          </div>
        </div>

        {/* Location Filter */}
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none z-10">
            <span className="text-gray-400 group-focus-within:text-primary-400 transition-colors duration-300">📍</span>
          </div>
          <select
            className="w-full pl-10 pr-8 py-3 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20 text-white focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-400/50 transition-all duration-300 hover:bg-white/15 appearance-none cursor-pointer"
            value={filters.location}
            onChange={e => setFilters({ ...filters, location: e.target.value })}
          >
            {locations.map(location => (
              <option key={location} value={location} className="bg-slate-800 text-white">
                {location}
              </option>
            ))}
          </select>
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-gray-400">▼</span>
          </div>
        </div>

        {/* Sort & Actions */}
        <div className="flex gap-2">
          <motion.button
            onClick={handleSortToggle}
            className="flex-1 px-4 py-3 bg-gradient-to-r from-primary-500 to-accent-purple rounded-xl font-semibold text-white shadow-glow hover:shadow-glow-lg transition-all duration-300 flex items-center justify-center gap-2"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <span>{sortOrder === "asc" ? "↑" : "↓"}</span>
            <span className="hidden sm:inline">Sort {sortOrder === "asc" ? "A-Z" : "Z-A"}</span>
          </motion.button>
          
          {hasActiveFilters && (
            <motion.button
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              onClick={clearFilters}
              className="px-4 py-3 bg-white/10 hover:bg-white/20 rounded-xl font-semibold text-white transition-all duration-300 flex items-center justify-center"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              title="Clear all filters"
            >
              🗑️
            </motion.button>
          )}
        </div>
      </motion.div>

      {/* Active filters indicator */}
      {hasActiveFilters && (
        <motion.div 
          className="mt-4 flex flex-wrap gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <span className="text-sm text-gray-400">Active filters:</span>
          {filters.search && (
            <span className="px-3 py-1 bg-primary-500/20 text-primary-300 rounded-full text-sm border border-primary-500/30">
              Search: "{filters.search}"
            </span>
          )}
          {filters.industry !== "All" && (
            <span className="px-3 py-1 bg-accent-purple/20 text-accent-purple rounded-full text-sm border border-accent-purple/30">
              Industry: {filters.industry}
            </span>
          )}
          {filters.location !== "All" && (
            <span className="px-3 py-1 bg-accent-cyan/20 text-accent-cyan rounded-full text-sm border border-accent-cyan/30">
              Location: {filters.location}
            </span>
          )}
        </motion.div>
      )}
    </motion.div>
  );
}
