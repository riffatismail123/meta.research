import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AI Research Portal",
  description: "Next-gen platform for PhD & advanced studies",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        
        {/* Dynamic Background Blobs */}
        <div className="fixed inset-0 z-[-1] overflow-hidden pointer-events-none">
          {/* Top Left Cyan Glow */}
          <div className="absolute -top-[10%] -left-[10%] w-[50%] h-[50%] rounded-full bg-cyan-500/10 blur-[120px] animate-pulse" />
          
          {/* Bottom Right Purple Glow */}
          <div className="absolute -bottom-[10%] -right-[10%] w-[50%] h-[50%] rounded-full bg-purple-600/10 blur-[120px]" />
          
          {/* Floating Center Flare */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] rounded-full bg-blue-600/5 blur-[100px] animate-bounce [animation-duration:12s]" />
        </div>

        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="grow flex flex-col">{children}</main>
          {/* Updated Footer with our CSS glass class */}
          <footer className="glass-card mt-auto py-8 flex justify-center gap-8 border-x-0 border-b-0">
             <Footer />
          </footer>
        </div>
      </body>
    </html>
  );
}