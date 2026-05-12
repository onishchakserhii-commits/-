"use client";

import { motion } from "framer-motion";
import { MessageSquare, ArrowRight, Database, Mail, Bell } from "lucide-react";

export default function AutomationDemo() {
  return (
    <section className="py-24 bg-black overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">AI Employees in Action</h2>
            <p className="text-white/60 text-lg mb-8">
              Watch how our autonomous agents handle complex workflows while you focus on what matters most.
            </p>
            <div className="space-y-4">
              {[
                "24/7 Customer Response",
                "Automated Lead Qualification",
                "Instant CRM Synchronization",
                "Proactive Follow-ups"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80">
                  <div className="w-1.5 h-1.5 rounded-full bg-white" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:w-1/2 relative">
            <div className="p-8 rounded-3xl border border-white/10 bg-white/5 relative z-10 backdrop-blur-xl">
              <div className="space-y-6">
                {/* Node 1 */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10"
                >
                  <MessageSquare className="text-white w-5 h-5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">New Website Lead</p>
                    <p className="text-xs text-white/40">From Landing Page</p>
                  </div>
                  <div className="text-[10px] bg-green-500/20 text-green-500 px-2 py-0.5 rounded">Trigger</div>
                </motion.div>

                <div className="flex justify-center -my-2">
                  <div className="w-px h-8 bg-gradient-to-b from-white/20 to-white/10" />
                </div>

                {/* Node 2 */}
                <motion.div
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.2 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/10 border border-white/20 shadow-[0_0_20px_rgba(255,255,255,0.05)]"
                >
                  <Database className="text-white w-5 h-5" />
                  <div className="flex-1">
                    <p className="text-sm font-medium">AI Qualification</p>
                    <p className="text-xs text-white/40">Analyzing business needs...</p>
                  </div>
                  <div className="text-[10px] bg-white/20 text-white px-2 py-0.5 rounded italic">Processing</div>
                </motion.div>

                <div className="flex justify-center -my-2">
                  <div className="w-px h-8 bg-gradient-to-b from-white/20 to-white/10" />
                </div>

                {/* Node 3 */}
                <div className="grid grid-cols-2 gap-4">
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <Mail className="w-4 h-4 mb-2 text-white/60" />
                    <p className="text-xs font-medium">Draft Proposal</p>
                  </motion.div>
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                  >
                    <Bell className="w-4 h-4 mb-2 text-white/60" />
                    <p className="text-xs font-medium">Admin Notified</p>
                  </motion.div>
                </div>
              </div>
            </div>

            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-white/5 rounded-full blur-[100px] -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
}
