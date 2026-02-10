'use client'
import { motion } from "framer-motion";

export default function Research() {
  const topics = [
    "AI Algorithms",
    "Natural Language Processing",
    "Computer Vision",
    "Reinforcement Learning",
    "AI Ethics",
    "Data Analytics",
  ];

  return (
    <main className="min-h-screen px-6 py-12 bg-gray-900 text-white">
      <motion.h1
        className="text-5xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-green-400 via-blue-500 to-purple-600"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        Research Topics
      </motion.h1>
      <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {topics.map((topic, idx) => (
          <motion.div
            key={idx}
            className="p-6 rounded-xl bg-linear-to-r from-purple-600 via-pink-500 to-orange-400 shadow-lg cursor-pointer text-white font-semibold text-center"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2 }}
            whileHover={{ scale: 1.05 }}
          >
            {topic}
          </motion.div>
        ))}
      </div>
    </main>
  )
}
