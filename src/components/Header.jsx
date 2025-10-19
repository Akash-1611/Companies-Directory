import { motion } from "framer-motion";
import { useState, useEffect } from "react";

export default function Header() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const titleVariants = {
    hidden: { opacity: 0, y: -50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  };

  const subtitleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        delay: 0.3,
        ease: "easeOut"
      }
    }
  };

  return (
    <div className="relative overflow-hidden mb-12">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 left-1/4 w-72 h-72 bg-gradient-to-r from-primary-500/10 to-accent-purple/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-0 right-1/4 w-64 h-64 bg-gradient-to-r from-accent-cyan/10 to-accent-pink/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      <div className="text-center py-12">
        {/* Main title */}
        <motion.div
          variants={titleVariants}
          initial="hidden"
          animate="visible"
          className="mb-6"
        >
          <h1 className="text-5xl md:text-7xl font-black gradient-text mb-4 tracking-tight">
            Companies
            <motion.span
              className="block text-4xl md:text-6xl"
              animate={{ 
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
              }}
              transition={{ 
                duration: 5, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              style={{
                background: "linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4, #ec4899, #6366f1)",
                backgroundSize: "200% 100%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Directory
            </motion.span>
          </h1>
          
          {/* Decorative elements */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <motion.div 
              className="w-16 h-1 bg-gradient-to-r from-transparent via-primary-500 to-transparent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
            <motion.div 
              className="w-3 h-3 bg-primary-500 rounded-full shadow-glow"
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.7, 1, 0.7]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity,
                delay: 0.7
              }}
            />
            <motion.div 
              className="w-16 h-1 bg-gradient-to-r from-transparent via-accent-purple to-transparent rounded-full"
              initial={{ width: 0 }}
              animate={{ width: 64 }}
              transition={{ duration: 1, delay: 0.5 }}
            />
          </div>
        </motion.div>

        {/* Subtitle */}
        <motion.div
          variants={subtitleVariants}
          initial="hidden"
          animate="visible"
          className="max-w-2xl mx-auto"
        >
          <p className="text-xl md:text-2xl text-gray-300 mb-6 leading-relaxed">
            Discover amazing companies and explore opportunities in the tech industry
          </p>
          
          {/* Stats */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            >
              <span className="text-2xl">🏢</span>
              <span className="text-gray-400">Companies</span>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            >
              <span className="text-2xl">🌍</span>
              <span className="text-gray-400">Global Reach</span>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            >
              <span className="text-2xl">⚡</span>
              <span className="text-gray-400">Real-time</span>
            </motion.div>
            
            <motion.div 
              className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10"
              whileHover={{ scale: 1.05, backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            >
              <span className="text-2xl">🕐</span>
              <span className="text-gray-400">{currentTime.toLocaleTimeString()}</span>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating icons */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[
            { icon: "💼", delay: 0, x: "10%", y: "20%" },
            { icon: "🚀", delay: 1, x: "85%", y: "30%" },
            { icon: "💡", delay: 2, x: "15%", y: "70%" },
            { icon: "🎯", delay: 3, x: "80%", y: "75%" },
            { icon: "⭐", delay: 4, x: "50%", y: "15%" },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="absolute text-2xl opacity-20"
              style={{ left: item.x, top: item.y }}
              animate={{
                y: [-10, 10, -10],
                rotate: [-5, 5, -5],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 4 + index,
                repeat: Infinity,
                ease: "easeInOut",
                delay: item.delay,
              }}
            >
              {item.icon}
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}