import { motion } from "framer-motion";
import { ArrowRight, Sparkles, CheckCircle } from "lucide-react";

const Hero = () => {
  // Animation Variants for clean code
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1, 
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } 
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#fafafa]">
      
      {/* Background Decor - Premium Grid Effect */}
      <div className="absolute inset-0 z-0 opacity-[0.03]" 
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 0L30 60M0 30L60 30' fill='none' stroke='black' stroke-width='1'/%3E%3C/svg%3E")` }}>
      </div>
      
      {/* Radial Gradient for Depth */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.05),transparent_50%)]"></div>

      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 container mx-auto px-6 text-center"
      >
        {/* Top Badge */}
        <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
          <Sparkles size={16} className="text-blue-600" />
          <span className="text-xs font-bold text-blue-700 uppercase tracking-widest">Next-Gen Exam Prep</span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1 
          variants={itemVariants}
          className="text-6xl md:text-8xl font-black text-gray-900 leading-[1.1] tracking-tight mb-8"
        >
          Master Exams <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-indigo-600 to-blue-500">
            With Precision.
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p 
          variants={itemVariants}
          className="absolute top-100 bottom-0 left-1/2 -translate-x-1/2 w-full max-w-2xl mx-auto text-lg md:text-xl text-gray-500 mb-6 leading-relaxed tracking-wide"
        >
          Access real-time analysis, curated PYQs, and dynamic difficulty filters.
          Everything you need to crack your next big exam, built for winners.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center justify-center gap-9">
          <motion.button 
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="group relative px-10 py-4 bg-gray-900 text-white rounded-2xl font-bold flex items-center gap-3 overflow-hidden"
          >
            <div className="absolute inset-0 bg-blue-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            <span className="relative z-10 text-lg font-semibold py-3 px-6">Start Free Mock Test</span>
            <ArrowRight size={20} className="relative z-10 group-hover:translate-x-1 transition-transform" />
          </motion.button>

          <motion.button 
            whileHover={{ backgroundColor: "#f3f4f6" }}
            className="px-12 py-4 bg-white border border-gray-200 text-gray-700 rounded-2xl font-bold transition-all shadow-sm"
          >
            Explore Book Section
          </motion.button>
        </motion.div>

        {/* Stats / Trust Badges */}
        <motion.div 
          variants={itemVariants}
          className="mt-30 flex flex-wrap justify-center gap-8 border-t border-gray-100 pt-10"
        >
          {[
            { label: "10k+ PYQs", icon: <CheckCircle className="text-green-500" /> },
            { label: "Smart Analysis", icon: <CheckCircle className="text-green-500" /> },
            { label: "Real-time Result", icon: <CheckCircle className="text-green-500" /> }
          ].map((stat, i) => (
            <div key={i} className="flex items-center gap-2 text-sm font-semibold text-gray-400">
              {stat.icon}
              {stat.label}
            </div>
          ))}
        </motion.div>

      </motion.div>
    </section>
  );
};

export default Hero;