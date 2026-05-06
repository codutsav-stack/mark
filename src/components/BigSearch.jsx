import React from 'react'
import {motion} from 'framer-motion'

const BigSearch = () => {
  return (
     <div className="relative min-h-screen flex justify-center w-full bg-[#fafafa] py-12"> 
      {/* Container to center and provide top/bottom spacing */}
      
      <motion.div 
        // Entrance Animation: Niche se upar aayega aur fade-in hoga
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        
        // Hover Animation: Halka sa lift
        whileHover={{ y: -5 }}
        
        className="relative flex flex-col items-center bg-white shadow-[0px_10px_40px_0px_rgba(0,0,0,0.06)] text-gray-900/60 rounded-[32px] max-w-md w-11/12 md:py-10 py-8 border border-gray-50 h-60 top-15 w-80%"
      >
        {/* Icon Container */}
        <div className="flex items-center justify-center p-4 bg-red-50 rounded-full mb-2">
          <img 
            src="https://raw.githubusercontent.com/prebuiltui/prebuiltui/main/assets/model/faceIcon.svg" 
            alt="faceIcon" 
            className="w-8 h-8"
          />
        </div>

        {/* Text Content */}
        <h2 className="text-slate-900 font-bold mt-3 text-2xl tracking-tight">
          Enjoying the prep?
        </h2>
        <p className="text-sm text-slate-500 mt-2 md:w-80 w-72 text-center leading-relaxed font-medium">
          Get the latest PYQs and exam tips delivered straight to your inbox!
        </p>

        {/* Input & Button Group */}
        <div className="flex items-center mt-8 w-full md:px-10 px-6">
          <input 
            type="email" 
            placeholder="Enter Your Email" 
            className="text-sm border-r-0 outline-none border border-gray-200 bg-gray-50 focus:bg-white focus:border-blue-400 pl-4 w-full h-12 rounded-l-2xl transition-all" 
          />
          <button 
            type="button" 
            className="font-bold text-sm text-white bg-blue-600 hover:bg-blue-700 w-40 h-12 rounded-r-2xl shadow-lg shadow-blue-100 transition-all"
          >
            Subscribe
          </button>
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-gray-100 mt-8"></div>

        {/* Footer Link */}
        <p className="text-xs mt-5 font-semibold text-gray-400">
          Already a subscriber?{" "}
          <a className="text-blue-600 hover:underline" href="#">
            Sign In
          </a>
        </p>
      </motion.div>

      
      



    </div>
  )
}

export default BigSearch
