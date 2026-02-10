'use client'
import Link from "next/link";
import { motion } from "framer-motion";

export default function Navbar() {
  const links = [
    { name: "Home", href: "/" },
    { name: "Research", href: "/research" },
    { name: "About", href: "/about" },
  ];

  return (
    <nav className="w-full bg-linear-to-r from-blue-500 via-purple-600 to-pink-500 py-4 px-6 flex justify-between items-center sticky top-0 z-50 shadow-lg">
      <motion.div 
        className="text-white text-2xl font-extrabold cursor-pointer"
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7 }}
      >
        AI Research Portal
      </motion.div>
      <div className="flex gap-6">
        {links.map((link, idx) => (
          <motion.div
            key={idx}
            whileHover={{ scale: 1.2 }}
            transition={{ type: "spring", stiffness: 300 }}
          >
            <Link href={link.href} className="text-white font-semibold">
              {link.name}
            </Link>
          </motion.div>
        ))}
      </div>
    </nav>
  )
}
