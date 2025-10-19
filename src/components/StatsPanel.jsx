import { motion } from "framer-motion";
import { useMemo } from "react";

export default function StatsPanel({ companies, filteredCompanies }) {
  const stats = useMemo(() => {
    const totalEmployees = companies.reduce((sum, company) => sum + company.employees, 0);
    const avgEmployees = Math.round(totalEmployees / companies.length);
    const industries = [...new Set(companies.map(c => c.industry))].length;
    const locations = [...new Set(companies.map(c => c.location))].length;
    
    return {
      total: companies.length,
      filtered: filteredCompanies.length,
      totalEmployees,
      avgEmployees,
      industries,
      locations
    };
  }, [companies, filteredCompanies]);

  const statItems = [
    {
      icon: "🏢",
      label: "Total Companies",
      value: stats.total,
      color: "from-primary-500 to-primary-600",
      bgColor: "from-primary-500/20 to-primary-600/20"
    },
    {
      icon: "🔍",
      label: "Filtered Results",
      value: stats.filtered,
      color: "from-accent-purple to-accent-pink",
      bgColor: "from-accent-purple/20 to-accent-pink/20"
    },
    {
      icon: "👥",
      label: "Total Employees",
      value: stats.totalEmployees.toLocaleString(),
      color: "from-accent-cyan to-accent-emerald",
      bgColor: "from-accent-cyan/20 to-accent-emerald/20"
    },
    {
      icon: "📊",
      label: "Avg Team Size",
      value: stats.avgEmployees,
      color: "from-accent-emerald to-primary-500",
      bgColor: "from-accent-emerald/20 to-primary-500/20"
    },
    {
      icon: "🏭",
      label: "Industries",
      value: stats.industries,
      color: "from-accent-pink to-accent-purple",
      bgColor: "from-accent-pink/20 to-accent-purple/20"
    },
    {
      icon: "🌍",
      label: "Locations",
      value: stats.locations,
      color: "from-primary-600 to-accent-cyan",
      bgColor: "from-primary-600/20 to-accent-cyan/20"
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, scale: 0.9 },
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

  return (
    <motion.div
      className="mb-8"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {statItems.map((stat, index) => (
          <motion.div
            key={stat.label}
            variants={itemVariants}
            className="group relative overflow-hidden"
            whileHover={{ 
              y: -4,
              transition: { duration: 0.2 }
            }}
          >
            {/* Background gradient */}
            <div className={`absolute inset-0 bg-gradient-to-br ${stat.bgColor} opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl`} />
            
            {/* Main content */}
            <div className="glass-card rounded-xl p-4 relative z-10 text-center h-full transition-all duration-300 group-hover:border-white/20 bg-slate-900/40 backdrop-blur-xl">
              {/* Icon */}
              <motion.div 
                className="text-3xl mb-2"
                animate={{ 
                  rotate: [0, 5, -5, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  duration: 2,
                  repeat: Infinity,
                  delay: index * 0.2
                }}
              >
                {stat.icon}
              </motion.div>
              
              {/* Value */}
              <motion.div 
                className="text-2xl font-bold mb-1 relative"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.2 + index * 0.1,
                  type: "spring",
                  stiffness: 200
                }}
              >
                  {/* Solid background for numbers with gradient accent */}
                <div className="relative inline-block">
                  {/* Gradient border */}
                  <div className={`absolute inset-0 bg-gradient-to-r ${stat.color} rounded-lg p-[1px] opacity-60`}>
                    <div className="bg-slate-800/90 rounded-lg w-full h-full" />
                  </div>
                  {/* Content */}
                  <div className="relative px-4 py-2 bg-slate-800/90 rounded-lg backdrop-blur-sm">
                    <span className="text-white font-bold text-2xl drop-shadow-lg">
                      {stat.value}
                    </span>
                  </div>
                </div>
              </motion.div>
              
              {/* Label */}
              <p className="text-xs font-semibold leading-tight mt-2 text-gray-200 drop-shadow-sm">
                {stat.label}
              </p>
              
              {/* Hover effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </div>
          </motion.div>
        ))}
      </div>
      
      {/* Additional info */}
      {stats.filtered !== stats.total && (
        <motion.div 
          className="mt-4 text-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full text-sm text-gray-400 border border-white/10">
            <span className="w-2 h-2 bg-accent-purple rounded-full animate-pulse"></span>
            Showing {stats.filtered} of {stats.total} companies
          </span>
        </motion.div>
      )}
    </motion.div>
  );
}