'use client'
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { FaRobot, FaBook, FaChartLine, FaBrain, FaRocket, FaLightbulb } from "react-icons/fa";

export default function Home() {
  const features = [
    { icon: <FaRobot size={32} />, title: "AI Guidance", color: "from-blue-400 to-cyan-400", desc: "Real-time mentorship" },
    { icon: <FaBook size={32} />, title: "Research Library", color: "from-purple-500 to-pink-500", desc: "20M+ Indexed papers" },
    { icon: <FaChartLine size={32} />, title: "Analytics", color: "from-orange-400 to-red-500", desc: "Data-driven insights" },
    { icon: <FaBrain size={32} />, title: "Smart Logic", color: "from-green-400 to-emerald-500", desc: "Neural synthesis" },
  ];

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[#020617] flex flex-col items-center justify-center px-6 py-20">
      
      {/* Dynamic Background Gradients */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-150 h-150 bg-indigo-600/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-150 h-150 bg-fuchsia-600/10 rounded-full blur-[120px] animate-pulse delay-700" />
      </div>

      {/* Hero Section */}
      <div className="relative z-10 text-center space-y-6 flex flex-col items-center">
        
        {/* --- THE STAR BULB --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative mb-4 cursor-pointer group"
        >
          {/* Inner Glow Core */}
          <div className="absolute inset-0 bg-yellow-400/40 blur-2xl rounded-full scale-150 group-hover:scale-200 transition-transform duration-500" />
          {/* Outer Lens Flare */}
          <div className="absolute inset-0 bg-amber-500/20 blur-3xl rounded-full scale-[3] animate-pulse" />
          
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="relative z-10 text-yellow-300 drop-shadow-[0_0_15px_rgba(253,224,71,0.8)]"
          >
            <FaLightbulb size={60} />
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md"
        >
          <span className="text-sm font-medium bg-linear-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
            ✨ Illuminating The Future of Phd Research
          </span>
        </motion.div>

        <motion.h1 
          className="text-6xl md:text-8xl font-black tracking-tighter text-white leading-tight"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Meta <br />
          <span className="bg-linear-to-r from-indigo-400 via-cyan-400 to-fuchsia-500 bg-clip-text text-transparent">
            Research 
          </span>
        </motion.h1>

        <motion.p
          className="mt-6 text-gray-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          A vibrant ecosystem for the modern scholar. Seamlessly blend deep learning with 
          academic rigor to accelerate your breakthroughs.
        </motion.p>
      </div>

      {/* Feature Grid */}
      <div className="relative z-10 mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 w-full max-w-6xl">
        {features.map((feature, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -10, scale: 1.02 }}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.15, type: "spring", stiffness: 100 }}
            className="glass-card group relative p-8 rounded-3xl"
          >
            {/* Hover Glow Spillage */}
            <div className={`absolute inset-0 rounded-3xl bg-linear-to-br ${feature.color} opacity-0 group-hover:opacity-10 blur-xl transition-opacity`} />
            
            <div className={`w-14 h-14 rounded-2xl bg-linear-to-br ${feature.color} flex items-center justify-center text-white shadow-lg mb-6 shadow-indigo-500/20`}>
              {feature.icon}
            </div>
            
            <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
            <p className="text-gray-400 text-sm leading-relaxed">{feature.desc}</p>
          </motion.div>
        ))}
      </div>

      {/* Action Buttons */}
      <motion.div 
        className="relative z-10 mt-16 flex flex-col sm:flex-row gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <Link href="/research" className="group relative px-8 py-4 bg-white text-black font-bold rounded-2xl overflow-hidden transition-all hover:ring-4 hover:ring-white/20 active:scale-95">
          <span className="relative z-10">Start Exploring</span>
        </Link>
        
        <Link href="/about" className="px-8 py-4 bg-white/5 text-white font-bold rounded-2xl border border-white/10 backdrop-blur-md hover:bg-white/10 transition-all">
          View Demo
        </Link>
      </motion.div>

      {/* Floating Rocket Decoration */}
      <div className="absolute bottom-10 left-[5%] text-blue-500/10 -rotate-12 animate-pulse">
        <FaRocket size={150} />
      </div>

    </main>
  );
}