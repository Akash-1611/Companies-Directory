import { motion } from "framer-motion";

export default function Pagination({ page, totalPages, setPage }) {
  if (totalPages <= 1) return null;

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (page <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (page >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = page - 1; i <= page + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    
    return pages;
  };

  return (
    <motion.div 
      className="flex items-center justify-center mt-12 gap-2"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      {/* Previous button */}
      <motion.button
        onClick={() => setPage(p => Math.max(p - 1, 1))}
        disabled={page === 1}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
          page === 1
            ? 'bg-white/5 text-gray-500 cursor-not-allowed'
            : 'bg-white/10 hover:bg-white/20 text-white hover:scale-105 shadow-glow'
        }`}
        whileHover={page !== 1 ? { scale: 1.05 } : {}}
        whileTap={page !== 1 ? { scale: 0.95 } : {}}
      >
        <span className="text-sm">←</span>
        <span className="hidden sm:inline">Previous</span>
      </motion.button>

      {/* Page numbers */}
      <div className="flex items-center gap-1">
        {getPageNumbers().map((pageNum, index) => (
          pageNum === '...' ? (
            <span key={`ellipsis-${index}`} className="px-3 py-2 text-gray-400">
              …
            </span>
          ) : (
            <motion.button
              key={pageNum}
              onClick={() => setPage(pageNum)}
              className={`w-10 h-10 rounded-xl font-semibold transition-all duration-300 ${
                page === pageNum
                  ? 'bg-gradient-to-r from-primary-500 to-accent-purple text-white shadow-glow scale-110'
                  : 'bg-white/10 hover:bg-white/20 text-white hover:scale-105'
              }`}
              whileHover={{ scale: page === pageNum ? 1.1 : 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={false}
              animate={{
                scale: page === pageNum ? 1.1 : 1,
                background: page === pageNum 
                  ? 'linear-gradient(135deg, #6366f1, #8b5cf6)' 
                  : 'rgba(255, 255, 255, 0.1)'
              }}
            >
              {pageNum}
            </motion.button>
          )
        ))}
      </div>

      {/* Next button */}
      <motion.button
        onClick={() => setPage(p => Math.min(p + 1, totalPages))}
        disabled={page === totalPages}
        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300 ${
          page === totalPages
            ? 'bg-white/5 text-gray-500 cursor-not-allowed'
            : 'bg-white/10 hover:bg-white/20 text-white hover:scale-105 shadow-glow'
        }`}
        whileHover={page !== totalPages ? { scale: 1.05 } : {}}
        whileTap={page !== totalPages ? { scale: 0.95 } : {}}
      >
        <span className="hidden sm:inline">Next</span>
        <span className="text-sm">→</span>
      </motion.button>

      {/* Page info */}
      <div className="ml-4 px-4 py-2 bg-white/5 rounded-xl text-sm text-gray-400 border border-white/10">
        <span className="hidden sm:inline">Page </span>
        <span className="font-semibold text-white">{page}</span>
        <span className="hidden sm:inline"> of </span>
        <span className="sm:hidden">/</span>
        <span className="font-semibold text-white">{totalPages}</span>
      </div>
    </motion.div>
  );
}
