'use client'
import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { label: "Research Papers", value: "20M+", color: "text-cyan-400" },
    { label: "Accuracy Rate", value: "99.2%", color: "text-purple-400" },
    { label: "PhD Users", value: "50k", color: "text-pink-400" },
  ];

  return (
    <div className="container mx-auto px-6 py-20 max-w-6xl">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="grid grid-cols-1 md:grid-cols-12 gap-6"
      >
        {/* Large Main Feature Card */}
        <div className="md:col-span-8 glass-card p-10 rounded-4xl flex flex-col justify-end min-h-100 relative overflow-hidden group">
          <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
            <div className="w-64 h-64 bg-cyan-500 rounded-full blur-[80px]" />
          </div>
          <h2 className="text-4xl font-bold mb-4">Meta Research -Core</h2>
          <p className="text-gray-400 text-lg max-w-md">
            Our platform utilizes a decentralized AI matrix to parse complex academic literature in milliseconds, providing PhD candidates with a "second brain" for their thesis.
          </p>
        </div>

        {/* Vertical Stat Card */}
        <div className="md:col-span-4 space-y-6">
          {stats.map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-6 rounded-3xl border-l-4 border-l-cyan-500/50"
            >
              <h4 className="text-gray-400 text-sm uppercase tracking-widest">{stat.label}</h4>
              <p className={`text-3xl font-black ${stat.color}`}>{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Wide Bottom Card */}
        <div className="md:col-span-12 glass-card p-8 rounded-4xl flex flex-col md:flex-row items-center justify-between gap-8 bg-linear-to-r from-indigo-500/10 to-transparent">
          <div className="max-w-xl">
            <h3 className="text-2xl font-bold mb-2">Open Source Research Ethos</h3>
            <p className="text-gray-400">We believe in the democratization of information. Our API is free for non-profit academic institutions worldwide.</p>
          </div>
          <button className="px-8 py-4 bg-white text-black font-bold rounded-2xl hover:bg-cyan-400 transition-colors shrink-0">
            Read Whitepaper
          </button>
        </div>
      </motion.div>
    </div>
  );
}