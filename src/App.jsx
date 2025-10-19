import { useState, useEffect, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import companiesData from "../data/companies.json";
import CompanyCard from "./components/CompanyCard";
import FilterPanel from "./components/FilterPanel";
import Pagination from "./components/Pagination";
import Loader from "./components/Loader";
import Header from "./components/Header";
import StatsPanel from "./components/StatsPanel";
import FloatingParticles from "./components/FloatingParticles";
import EmptyState from "./components/EmptyState";

export default function App() {
  const [companies, setCompanies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: "", industry: "All", location: "All" });
  const [sortOrder, setSortOrder] = useState("asc");
  const [page, setPage] = useState(1);
  const [viewMode, setViewMode] = useState("grid"); // grid or list
  const perPage = 6; // Increased for better showcase

  useEffect(() => {
    // Simulate API call with loading
    setTimeout(() => {
      setCompanies(companiesData);
      setLoading(false);
    }, 2000);
  }, []);

  const filteredCompanies = useMemo(() => {
    return companies
      .filter(c => 
        c.name.toLowerCase().includes(filters.search.toLowerCase()) &&
        (filters.industry === "All" || c.industry === filters.industry) &&
        (filters.location === "All" || c.location === filters.location)
      )
      .sort((a, b) => sortOrder === "asc"
        ? a.name.localeCompare(b.name)
        : b.name.localeCompare(a.name)
      );
  }, [companies, filters, sortOrder]);

  const totalPages = Math.ceil(filteredCompanies.length / perPage);
  const paginated = filteredCompanies.slice((page - 1) * perPage, page * perPage);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [filters, sortOrder]);

  if (loading) return <Loader />;

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  return (
    <div className="min-h-screen relative">
      {/* Floating particles background */}
      <FloatingParticles />
      
      {/* Main content */}
      <motion.div 
        className="relative z-10 px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Header */}
        <Header />
        
        {/* Stats Panel */}
        <StatsPanel companies={companies} filteredCompanies={filteredCompanies} />
        
        {/* Filter Panel */}
        <FilterPanel 
          filters={filters} 
          setFilters={setFilters} 
          setSortOrder={setSortOrder} 
        />
        
        {/* View Mode Toggle */}
        <motion.div 
          className="flex items-center justify-between mb-8"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-400">View as:</span>
            <div className="flex bg-white/5 rounded-xl p-1 border border-white/10">
              <button
                onClick={() => setViewMode("grid")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  viewMode === "grid"
                    ? "bg-gradient-to-r from-primary-500 to-accent-purple text-white shadow-glow"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                📋 Grid
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  viewMode === "list"
                    ? "bg-gradient-to-r from-primary-500 to-accent-purple text-white shadow-glow"
                    : "text-gray-400 hover:text-white hover:bg-white/10"
                }`}
              >
                📋 List
              </button>
            </div>
          </div>
          
          {filteredCompanies.length > 0 && (
            <div className="text-sm text-gray-400">
              Showing <span className="text-white font-semibold">{paginated.length}</span> of{" "}
              <span className="text-white font-semibold">{filteredCompanies.length}</span> companies
            </div>
          )}
        </motion.div>

        {/* Companies Grid/List */}
        <AnimatePresence mode="wait">
          {paginated.length === 0 ? (
            <EmptyState 
              onClearFilters={() => setFilters({ search: "", industry: "All", location: "All" })}
            />
          ) : (
            <motion.div 
              key={viewMode}
              className={`${
                viewMode === "grid" 
                  ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" 
                  : "space-y-4"
              }`}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
            >
              {paginated.map((company, index) => (
                <CompanyCard 
                  key={company.id} 
                  company={company} 
                  index={index}
                  viewMode={viewMode}
                />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Pagination */}
        <Pagination page={page} totalPages={totalPages} setPage={setPage} />
        
        {/* Footer */}
        <motion.footer 
          className="mt-16 pt-8 border-t border-white/10 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <div className="flex items-center justify-center gap-2 text-gray-400 text-sm">
            <span>Built with</span>
            <motion.span 
              className="text-red-400"
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              ❤️
            </motion.span>
            <span>using React & Tailwind CSS</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">
            © 2024 Companies Directory. Designed for Frontlines Media.
          </p>
        </motion.footer>
      </motion.div>
    </div>
  );
}
