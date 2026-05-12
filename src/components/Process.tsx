"use client";

import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Business Audit", desc: "We analyze your current processes and identify AI opportunities." },
  { num: "02", title: "AI Strategy", desc: "Creating a custom roadmap for your digital transformation." },
  { num: "03", title: "Generation", desc: "Building your high-performance AI website and systems." },
  { num: "04", title: "Automation", desc: "Setting up workflows and connecting your business apps." },
  { num: "05", title: "Launch", desc: "Going live with your new AI-powered business engine." },
  { num: "06", title: "Optimization", desc: "Continuous monitoring and scaling for maximum results." },
];

export default function Process() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Our Process</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="relative p-8 rounded-2xl border border-white/5 bg-white/[0.02]"
            >
              <span className="text-4xl font-bold text-white/10 absolute top-4 right-4">{step.num}</span>
              <h3 className="text-xl font-semibold mb-4">{step.title}</h3>
              <p className="text-white/60">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
