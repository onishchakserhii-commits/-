"use client";

import { motion } from "framer-motion";
import { Globe, Cpu, MessageSquare, Zap, Layout, BarChart3 } from "lucide-react";
import { useTranslations } from "next-intl";

export default function Services() {
  const t = useTranslations("Index.services");

  const services = [
    { icon: Layout, title: t("items.websites.title"), description: t("items.websites.desc") },
    { icon: Zap, title: t("items.automation.title"), description: t("items.automation.desc") },
    { icon: Cpu, title: t("items.agents.title"), description: t("items.agents.desc") },
    { icon: BarChart3, title: t("items.leads.title"), description: t("items.leads.desc") },
    { icon: MessageSquare, title: t("items.whatsapp.title"), description: t("items.whatsapp.desc") },
    { icon: Globe, title: t("items.analytics.title"), description: t("items.analytics.desc") },
  ];

  return (
    <section className="py-24 bg-black">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">{t("title")}</h2>
          <p className="text-white/60">{t("subtitle")}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-white/20 transition-colors"
            >
              <service.icon className="w-10 h-10 mb-6 text-white" />
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-white/60 leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
