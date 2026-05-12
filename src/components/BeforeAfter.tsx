"use client";

import { motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

export default function BeforeAfter() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Transform Your Business</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-4xl mx-auto">
          <div className="p-8 rounded-3xl border border-red-500/10 bg-red-500/[0.02]">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-red-500">
              <XCircle className="w-5 h-5" /> Before Pilot
            </h3>
            <ul className="space-y-4 text-white/40">
              <li className="flex items-center gap-3">Manual lead processing</li>
              <li className="flex items-center gap-3">Slow response times</li>
              <li className="flex items-center gap-3">Non-responsive website</li>
              <li className="flex items-center gap-3">Disconnected systems</li>
              <li className="flex items-center gap-3">No automation</li>
            </ul>
          </div>
          <div className="p-8 rounded-3xl border border-green-500/20 bg-green-500/[0.05]">
            <h3 className="text-xl font-bold mb-6 flex items-center gap-2 text-green-500">
              <CheckCircle2 className="w-5 h-5" /> With Pilot AI
            </h3>
            <ul className="space-y-4 text-white/80">
              <li className="flex items-center gap-3">Instant AI responses</li>
              <li className="flex items-center gap-3">Automated lead qualification</li>
              <li className="flex items-center gap-3">Premium AI-powered website</li>
              <li className="flex items-center gap-3">Unified automation flows</li>
              <li className="flex items-center gap-3">24/7 autonomous agents</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
