
import { motion } from "framer-motion";

const Footer = () => {
  return (
    <footer className="w-full bg-white border-t border-gray-100 py-10 px-6">
      <div className="max-w-4xl mx-auto flex flex-col items-center">
        
        {/* Logo & Name Motion */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-2 mb-6"
        >
          <div className="bg-blue-600 h-8 w-8 rounded-lg flex items-center justify-center text-white font-bold text-sm">
            U
          </div>
          <span className="text-xl font-black tracking-tighter text-gray-900 uppercase">
            UTSAV <span className="text-blue-600">.</span>
          </span>
        </motion.div>

        {/* Social Links - Simple Text with Motion */}
        <div className="flex gap-6 mb-8">
          {["Instagram", "GitHub", "Telegram", "Discord"].map((link, i) => (
            <motion.a
              key={link}
              href="#"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -3, color: "#2563eb" }}
              className="text-sm font-bold text-gray-400 transition-colors uppercase tracking-widest"
            >
              {link}
            </motion.a>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-100 mb-6"></div>

        {/* Bottom Text */}
        <motion.div 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-center"
        >
          <p className="text-[10px] font-bold text-gray-400 uppercase tracking-[0.2em]">
            © 2026 Built with ❤️ by Kismat
          </p>
        </motion.div>
        
      </div>
    </footer>
  );
};

export default Footer;