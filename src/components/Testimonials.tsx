"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Jean-Pierre",
    role: "Bakery Owner",
    content: "The AI assistant Pilot built for us handles 80% of our queries. It's like having an extra employee who never sleeps.",
    location: "Lausanne"
  },
  {
    name: "Sophie",
    role: "Dental Clinic Manager",
    content: "Our booking process is now 100% automated. We've seen a 30% increase in appointments within two months.",
    location: "Geneva"
  },
  {
    name: "Marc",
    role: "Real Estate Agent",
    content: "The premium feel of our new site perfectly matches the high-end properties we sell. Highly recommended.",
    location: "Montreux"
  }
];

export default function Testimonials() {
  return (
    <section className="py-24 bg-black/50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">What Our Clients Say</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-3xl border border-white/5 bg-white/[0.02]"
            >
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>
              <p className="text-white/80 mb-8 italic leading-relaxed">"{t.content}"</p>
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-sm text-white/40">{t.role}, {t.location}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
