import { motion } from "framer-motion";

const industryIcons = {
  "Software": "💻",
  "Cloud Computing": "☁️",
  "Architecture": "🏗️",
  "Renewable Energy": "🌱",
  "Finance": "💰",
  "Healthcare": "🏥",
  "Education": "🎓",
  "E-commerce": "🛒"
};

const locationIcons = {
  "Bangalore": "🌆",
  "Hyderabad": "🏙️",
  "Mumbai": "🌃",
  "Pune": "🏘️",
  "Delhi": "🏛️",
  "Chennai": "🌊"
};

const getEmployeeIcon = (count) => {
  if (count < 50) return "👥";
  if (count < 200) return "🏢";
  if (count < 500) return "🏬";
  return "🏭";
};

const getGradientClass = (index) => {
  const gradients = [
    "from-primary-500/20 to-accent-purple/20",
    "from-accent-cyan/20 to-primary-600/20",
    "from-accent-pink/20 to-accent-emerald/20",
    "from-accent-purple/20 to-accent-cyan/20"
  ];
  return gradients[index % gradients.length];
};

export default function CompanyCard({ company, index = 0, viewMode = "grid" }) {
  const cardVariants = {
    hidden: { 
      opacity: 0, 
      y: 50,
      scale: 0.9
    },
    visible: { 
      opacity: 1, 
      y: 0,
      scale: 1,
      transition: {
        duration: 0.5,
        ease: "easeOut"
      }
    }
  };

  if (viewMode === "list") {
    return (
      <motion.div 
        className="group relative overflow-hidden"
        variants={cardVariants}
        whileHover={{ 
          x: 4,
          transition: { duration: 0.3, ease: "easeOut" }
        }}
      >
        {/* Background gradient */}
        <div className={`absolute inset-0 bg-gradient-to-r ${getGradientClass(index)} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`} />
        
        {/* Main card - List layout */}
        <div className="glass-card rounded-xl p-4 relative z-10 transition-all duration-300 group-hover:border-primary-400/30">
          <div className="flex items-center gap-4">
            {/* Company icon */}
            <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center text-2xl shadow-glow flex-shrink-0">
              {industryIcons[company.industry] || "🏢"}
            </div>
            
            {/* Company info */}
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h2 className="text-xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300 truncate">
                    {company.name}
                  </h2>
                  <div className="flex items-center gap-1 text-primary-300 text-sm mb-2">
                    <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
                    Active
                  </div>
                </div>
                
                {/* Floating badge */}
                <motion.div 
                  className="w-6 h-6 bg-gradient-to-r from-accent-pink to-accent-purple rounded-full flex items-center justify-center text-xs font-bold shadow-lg flex-shrink-0"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                >
                  ✨
                </motion.div>
              </div>
              
              {/* Details in horizontal layout */}
              <div className="grid grid-cols-3 gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{industryIcons[company.industry] || "🏢"}</span>
                  <div>
                    <p className="text-gray-400 text-xs">Industry</p>
                    <p className="text-white font-medium truncate">{company.industry}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-lg">{locationIcons[company.location] || "📍"}</span>
                  <div>
                    <p className="text-gray-400 text-xs">Location</p>
                    <p className="text-white font-medium truncate">{company.location}</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getEmployeeIcon(company.employees)}</span>
                  <div>
                    <p className="text-gray-400 text-xs">Employees</p>
                    <p className="text-white font-medium">{company.employees.toLocaleString()}</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Action button */}
            <motion.button 
              className="px-4 py-2 bg-gradient-to-r from-primary-500 to-accent-purple rounded-lg font-semibold text-white shadow-glow hover:shadow-glow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 flex-shrink-0"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              View
            </motion.button>
          </div>
          
          {/* Shimmer effect */}
          <div className="absolute inset-0 -top-4 -left-4 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-1000" />
        </div>
      </motion.div>
    );
  }

  // Grid layout (default)
  return (
    <motion.div 
      className="group relative overflow-hidden"
      variants={cardVariants}
      whileHover={{ 
        y: -8,
        transition: { duration: 0.3, ease: "easeOut" }
      }}
    >
      {/* Background gradient */}
      <div className={`absolute inset-0 bg-gradient-to-br ${getGradientClass(index)} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl`} />
      
      {/* Main card */}
      <div className="glass-card rounded-2xl p-6 relative z-10 h-full transition-all duration-300 group-hover:border-primary-400/30">
        {/* Header with company icon */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary-500 to-accent-purple flex items-center justify-center text-xl shadow-glow">
                {industryIcons[company.industry] || "🏢"}
              </div>
              <div>
                <h2 className="text-xl font-bold gradient-text group-hover:scale-105 transition-transform duration-300">
                  {company.name}
                </h2>
                <div className="flex items-center gap-1 text-primary-300 text-sm">
                  <span className="w-2 h-2 bg-primary-400 rounded-full animate-pulse"></span>
                  Active
                </div>
              </div>
            </div>
          </div>
          
          {/* Floating badge */}
          <motion.div 
            className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-accent-pink to-accent-purple rounded-full flex items-center justify-center text-xs font-bold shadow-lg"
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          >
            ✨
          </motion.div>
        </div>

        {/* Company details */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-colors duration-300">
            <span className="text-2xl">{industryIcons[company.industry] || "🏢"}</span>
            <div>
              <p className="text-sm text-gray-400">Industry</p>
              <p className="text-white font-medium">{company.industry}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-colors duration-300">
            <span className="text-2xl">{locationIcons[company.location] || "📍"}</span>
            <div>
              <p className="text-sm text-gray-400">Location</p>
              <p className="text-white font-medium">{company.location}</p>
            </div>
          </div>

          <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 backdrop-blur-sm border border-white/10 group-hover:bg-white/10 transition-colors duration-300">
            <span className="text-2xl">{getEmployeeIcon(company.employees)}</span>
            <div>
              <p className="text-sm text-gray-400">Team Size</p>
              <p className="text-white font-medium">{company.employees.toLocaleString()} employees</p>
            </div>
          </div>
        </div>

        {/* Action button */}
        <motion.button 
          className="w-full mt-6 py-3 px-4 bg-gradient-to-r from-primary-500 to-accent-purple rounded-xl font-semibold text-white shadow-glow hover:shadow-glow-lg transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          View Details
        </motion.button>

        {/* Shimmer effect */}
        <div className="absolute inset-0 -top-4 -left-4 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 opacity-0 group-hover:opacity-100 group-hover:animate-pulse transition-opacity duration-1000" />
      </div>
    </motion.div>
  );
}
