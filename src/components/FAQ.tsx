"use client";

import { motion } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const faqs = [
  {
    question: "How fast can you build a website?",
    answer: "Our AI-driven process allows us to launch a fully functional, premium business website in as little as 7-14 days."
  },
  {
    question: "Do you support French?",
    answer: "Yes, we are based in Switzerland and provide full support and development in French, English, and Ukrainian."
  },
  {
    question: "Can you automate WhatsApp?",
    answer: "Absolutely. We integrate AI agents that can qualify leads, answer FAQs, and even book appointments directly via WhatsApp."
  },
  {
    question: "What is n8n?",
    answer: "n8n is a powerful workflow automation tool we use to connect your different business applications and create seamless digital operations."
  },
  {
    question: "Can AI answer clients automatically?",
    answer: "Yes, our AI assistants are trained on your business data to provide accurate, helpful responses 24/7."
  }
];

export function FAQItem({ question, answer }: { question: string; answer: string }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-6 flex items-center justify-between text-left hover:text-white/80 transition-colors"
      >
        <span className="text-lg font-medium">{question}</span>
        {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
      </button>
      <motion.div
        initial={false}
        animate={{ height: isOpen ? "auto" : 0, opacity: isOpen ? 1 : 0 }}
        className="overflow-hidden"
      >
        <p className="pb-6 text-white/60 leading-relaxed">{answer}</p>
      </motion.div>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6 max-w-3xl">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Frequently Asked Questions</h2>
        <div className="space-y-2">
          {faqs.map((faq, index) => (
            <FAQItem key={index} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
}
