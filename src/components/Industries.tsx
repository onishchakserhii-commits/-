"use client";

import { motion } from "framer-motion";
import { Coffee, Hotel, Stethoscope, Scissors, Utensils, Car, Store, Briefcase } from "lucide-react";

const industries = [
  { icon: Coffee, name: "Bakery", pain: "Manual orders", solution: "AI automated ordering" },
  { icon: Hotel, name: "Hotel", pain: "Late responses", solution: "24/7 AI Concierge" },
  { icon: Stethoscope, name: "Dental", pain: "Booking gaps", solution: "Automated reminders" },
  { icon: Scissors, name: "Salon", pain: "No-shows", solution: "Smart rescheduling" },
  { icon: Utensils, name: "Restaurant", pain: "Phone busy", solution: "WhatsApp AI Bookings" },
  { icon: Car, name: "Garage", pain: "Status updates", solution: "Auto-notification flow" },
  { icon: Store, name: "Local Store", pain: "Low retention", solution: "AI loyalty system" },
  { icon: Briefcase, name: "Services", pain: "Lost leads", solution: "Instant lead capture" },
];

export default function Industries() {
  return (
    <section className="py-24 bg-black/50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center">Industries We Serve</h2>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: true }}
              className="p-6 rounded-2xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all"
            >
              <item.icon className="w-8 h-8 mb-4 text-white/40" />
              <h3 className="text-lg font-semibold mb-2">{item.name}</h3>
              <p className="text-sm text-white/30 mb-1">Pain: {item.pain}</p>
              <p className="text-sm text-white/80">Solution: {item.solution}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
