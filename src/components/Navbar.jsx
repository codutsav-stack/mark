import { motion, useMotionValueEvent, useScroll } from 'framer-motion'
import { Menu, Search } from 'lucide-react';
import React, { useState } from 'react'
import { href } from 'react-router-dom';


const Navbar = () => {

    const {scrollY} = useScroll();
    const [hidden, setHidden] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    //Scroll logic: Jab scroll karein toh background change ho aur navbar hide/show ho
    useMotionValueEvent(scrollY, "change", (latest)=>{
        const previous = scrollY.getPrevious();
        if(latest > previous && latest > 150){
            setHidden(true); //Scroll down par hide
        } else{
            setHidden(false); // Scroll up par show
        }

        if(latest > 50) setIsScrolled(true);
        else setIsScrolled(false);
    });

    const navLinks = [
        { name: "Exams", href: "#"},
        { name: "PYQs", href: "#"},
        { name: "Books", href: "#"},
        { name: "Tests", href: "#"},
    ]


  return (
    <motion.nav variants={{
        visible: {y:0},
        hidden:{y: "-100%"}
    }}
    animate={hidden ? "hidden" : "visible"}
    transition={{duration: 0.35, ease: "easeInOut"}}
    className={`fixed top-0 w-full z-[100] transition-colors duration-300 ${isScrolled ? "bg-white/80 backdrop-blur-md shadow-sm border-b" : "bg-transparent"}`}>

        <div className='max-w-7xl mx-auto px-6 h-20 flex items-center justify-between'>
            {/* Logo Section  */}
            <motion.div>
                <div className='bg-blue-600 h-10 w-10 rounded-xl flex items-center justify-center shadow-lg shadow-blue-200'>
                    <span className='text-white font-black text-xl'>K</span>
                </div>
                <span className='text-2xl font-black tracking-tighter text-gray-900 uppercase'>kismat <span className='text-blue-600'>.</span></span>
            </motion.div>
            {/* Desktop links */}
            <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="relative text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors"
              whileHover="hover"
            >
              {link.name}
              <motion.span 
                variants={{
                  hover: { width: "100%", left: "0%" }
                }}
                initial={{ width: "0%", left: "50%" }}
                className="absolute -bottom-1 h-[2px] bg-blue-600 rounded-full"
              />
            </motion.a>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-4">
          <motion.button 
            whileTap={{ scale: 0.9 }}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-full"
          >
            <Search size={20} />
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block bg-gray-900 text-white px-6 py-2.5 rounded-full text-sm font-bold shadow-lg hover:bg-blue-600 transition-colors"
          >
            Login
          </motion.button>

          {/* Mobile Menu Icon */}
          <div className="md:hidden">
            <Menu className="text-gray-900 cursor-pointer" />
          </div>
        </div>
        </div>

    </motion.nav>
  )
}

export default Navbar

