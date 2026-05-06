
import { motion } from "framer-motion";
import { GraduationCap, BookOpen, Atom, FlaskConical, Calculator, ShieldCheck, ZapIcon } from "lucide-react";

const examList = [
  { id: 1, name: "JEE Main", icon: <Atom className="text-blue-500" />, color: "bg-blue-50" },
  { id: 2, name: "JEE Adv", icon: <Calculator className="text-red-500" />, color: "bg-red-50" },
  { id: 3, name: "NEET", icon: <FlaskConical className="text-emerald-500" />, color: "bg-emerald-50" },
  { id: 4, name: "BITSAT", icon: <ZapIcon className="text-amber-500" />, color: "bg-amber-50" },
  { id: 5, name: "CUET", icon: <GraduationCap className="text-purple-500" />, color: "bg-purple-50" },
  { id: 6, name: "Boards", icon: <BookOpen className="text-indigo-500" />, color: "bg-indigo-50" },
];

// Animation for the parent container (Stagger effect)
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08, // Ek ke baad ek aayenge
    },
  },
};

// Animation for individual boxes
const itemVariants = {
  hidden: { opacity: 0, scale: 0.9, y: 10 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { type: "spring", stiffness: 260, damping: 20 } 
  },
};

const ExamList = () => {
  return (
    <section className="relative min-h-screen bg-[#ffffff] py-12 px-6">
      <div className="max-w-4xl mx-auto">
        
        {/* Header like Marks App */}
        <div className="mb-8 px-2">
          <h2 className="text-xl font-extrabold text-gray-900 tracking-tight align-center">
            Target Exams
          </h2>
          <p className="text-sm text-gray-500 font-medium">Select your exam to start practicing</p>
        </div>

        {/* The Grid */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-3 gap-4"
        >
          {examList.map((exam) => (
            <motion.div
              key={exam.id}
              variants={itemVariants}
              whileTap={{ scale: 0.95 }}
              whileHover={{ y: -5, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.05)" }}
              className="flex flex-col items-center justify-center p-6 bg-[#F3F3F1] border border-gray-500 rounded-[20px] cursor-pointer transition-all duration-300 h-36 w-59"
            >
              {/* Icon Circle */}
              <div className={`h-14 w-14 ${exam.color} rounded-2xl flex items-center justify-center mb-4 transition-transform group-hover:scale-110`}>
                {exam.icon}
              </div>
              
              {/* Exam Name */}
              <span className="font-bold text-gray-800 text-sm tracking-tight text-center">
                {exam.name}
              </span>

              {/* Minimal "PYQs" Badge */}
              <div className="mt-2 text-[10px] font-black text-blue-600 bg-blue-50 px-2 py-0.5 rounded-md uppercase">
                PYQs Included
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
};

export default ExamList;

// Helper Zap icon if not imported
const Zap = ({ className }) => (
  <svg className={className} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
);