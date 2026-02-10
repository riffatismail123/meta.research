'use client'
import Link from "next/link";
import { FaGithub, FaTwitter, FaLinkedin, FaDiscord } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="w-full pb-10 px-6">
      <div className="max-w-4xl mx-auto glass-card rounded-[2.5rem] p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 border border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-linear-to-tr from-cyan-400 to-purple-600 rounded-lg" />
          <span className="font-bold tracking-tighter text-lg text-white">META.RESEARCH</span>
        </div>

        <nav className="flex gap-8 text-sm font-medium text-gray-400">
          <Link href="/" className="hover:text-cyan-400 transition-colors">Home</Link>
          <Link href="/about" className="hover:text-cyan-400 transition-colors">About</Link>
          <Link href="/research" className="hover:text-cyan-400 transition-colors">Papers</Link>
         
        </nav>

        <div className="flex gap-5 text-gray-400">
          <Link href="#" className="hover:text-white transition-all hover:scale-110"><FaTwitter size={20} /></Link>
          <Link href="#" className="hover:text-white transition-all hover:scale-110"><FaGithub size={20} /></Link>
          <Link href="#" className="hover:text-white transition-all hover:scale-110"><FaLinkedin size={20} /></Link>
          <Link href="#" className="hover:text-white transition-all hover:scale-110"><FaDiscord size={20} /></Link>
        </div>
      </div>
      <p className="text-center mt-6 text-xs text-gray-300 uppercase tracking-[0.2em]">
        © 2026 AI Research Portal • Built for the next billion breakthroughs • riffat ismail
      </p>
    </footer>
  );
}