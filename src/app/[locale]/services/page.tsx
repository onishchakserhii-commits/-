import Footer from "@/components/Footer";
import { Layout, Zap, Cpu, BarChart3, MessageSquare, Globe } from "lucide-react";

const serviceDetails = [
  {
    icon: Layout,
    title: "AI Websites",
    features: ["Landing Pages", "Multilingual Support", "Vercel Optimized", "High-Performance Design"],
    description: "We build modern, fast, and secure websites that serve as the digital storefront for your business, integrated with AI from the ground up."
  },
  {
    icon: Zap,
    title: "AI Automation",
    features: ["n8n Workflows", "CRM Sync", "Email Automation", "Inventory Management"],
    description: "Replace manual, repetitive tasks with seamless automated workflows that connect all your business tools."
  },
  {
    icon: Cpu,
    title: "AI Agents",
    features: ["Autonomous Receptionists", "Booking Agents", "Customer Support", "Lead Qualifiers"],
    description: "Deploy intelligent agents that work 24/7 to handle customer inquiries, bookings, and internal processes."
  }
];

export default function ServicesPage() {
  return (
    <main className="pt-32">
      <div className="container mx-auto px-6 mb-24">
        <h1 className="text-5xl md:text-7xl font-bold mb-8">Our Services</h1>
        <p className="text-xl text-white/60 max-w-2xl mb-16">
          Premium AI solutions tailored for the Swiss market. We don't just build websites; we build business engines.
        </p>

        <div className="grid grid-cols-1 gap-12">
          {serviceDetails.map((service, index) => (
            <div key={index} className="p-12 rounded-3xl border border-white/5 bg-white/[0.02] flex flex-col md:flex-row gap-12">
              <div className="md:w-1/3">
                <service.icon className="w-16 h-16 mb-6" />
                <h2 className="text-3xl font-bold mb-4">{service.title}</h2>
              </div>
              <div className="md:w-2/3">
                <p className="text-lg text-white/60 mb-8 leading-relaxed">{service.description}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <Footer />
    </main>
  );
}
