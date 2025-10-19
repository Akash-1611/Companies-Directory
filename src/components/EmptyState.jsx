import { motion } from "framer-motion";

export default function EmptyState({ onClearFilters }) {
  return (
    <motion.div 
      className="text-center mt-16 mb-16"
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <div className="glass-card rounded-2xl p-12 max-w-md mx-auto relative overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-primary-500/10 to-transparent rounded-full blur-2xl" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-gradient-to-tr from-accent-purple/10 to-transparent rounded-full blur-2xl" />
        
        {/* Animated search icon */}
        <motion.div 
          className="text-6xl mb-6 relative z-10"
          animate={{ 
            rotate: [0, -10, 10, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            duration: 2,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          🔍
        </motion.div>
        
        <h3 className="text-xl font-bold text-white mb-2 relative z-10">No Companies Found</h3>
        <p className="text-gray-400 mb-6 relative z-10">
          We couldn't find any companies matching your current filters. 
          Try adjusting your search criteria.
        </p>
        
        {/* Suggestions */}
        <div className="space-y-2 mb-6 text-sm text-gray-500 relative z-10">
          <p>💡 Try searching for different keywords</p>
          <p>🏢 Select a different industry</p>
          <p>📍 Choose another location</p>
        </div>
        
        <motion.button 
          onClick={onClearFilters}
          className="px-6 py-3 bg-gradient-to-r from-primary-500 to-accent-purple rounded-xl font-semibold text-white shadow-glow hover:shadow-glow-lg transition-all duration-300 relative z-10"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Clear All Filters
        </motion.button>
        
        {/* Floating elements */}
        <div className="absolute inset-0 pointer-events-none">
          {[...Array(3)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary-400/20 rounded-full"
              style={{
                left: `${20 + i * 30}%`,
                top: `${20 + i * 20}%`,
              }}
              animate={{
                y: [-10, 10, -10],
                opacity: [0.2, 0.8, 0.2],
              }}
              transition={{
                duration: 3 + i,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.5,
              }}
            />
          ))}
        </div>
      </div>
    </motion.div>
  );
}