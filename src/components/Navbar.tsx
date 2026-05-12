"use client";

import { motion } from "framer-motion";
import { MessageSquare, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";

export default function Navbar() {
  const params = useParams();
  const locale = params?.locale || "fr";

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black/50 backdrop-blur-md border-b border-white/5">
      <div className="container mx-auto px-6 h-20 flex items-center justify-between">
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <div className="w-4 h-4 bg-black rounded-full" />
          </div>
          <span className="text-xl font-bold tracking-tighter">PILOT</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/60">
          <Link href={`/${locale}/services`} className="hover:text-white transition-colors">Services</Link>
          <Link href={`/${locale}/automation`} className="hover:text-white transition-colors">Automation</Link>
          <Link href={`/${locale}/contact`} className="hover:text-white transition-colors">Contact</Link>
        </div>

        <div className="flex items-center gap-4">
          <Link href={`/${locale}/contact`} className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 border border-white/10 text-sm hover:bg-white/10 transition-colors">
            <MessageSquare className="w-4 h-4" />
            WhatsApp
          </Link>
          <Link href={`/${locale}/ai-audit`} className="px-4 py-2 rounded-lg bg-white text-black text-sm font-semibold hover:bg-white/90 transition-colors">
            Free Audit
          </Link>
        </div>
      </div>
    </nav>
  );
}
