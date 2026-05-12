import Footer from "@/components/Footer";
import { MessageSquare, Mail, Calendar, MapPin, Send } from "lucide-react";

export default function ContactPage() {
  return (
    <main className="pt-32">
      <div className="container mx-auto px-6 mb-24">
        <h1 className="text-5xl md:text-7xl font-bold mb-16">Contact Us</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-1 space-y-6">
            <a href="https://wa.me/something" className="block p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all">
              <MessageSquare className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">WhatsApp</h3>
              <p className="text-white/40 mb-4">Fastest way to get in touch with our team.</p>
              <span className="text-white font-medium flex items-center gap-2">Chat now <Send className="w-3 h-3" /></span>
            </a>
            <a href="mailto:hello@pilotai.studio" className="block p-8 rounded-3xl border border-white/5 bg-white/[0.02] hover:bg-white/[0.05] transition-all">
              <Mail className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Email</h3>
              <p className="text-white/40 mb-4">For detailed project inquiries and partnerships.</p>
              <span className="text-white font-medium">hello@pilotai.studio</span>
            </a>
            <div className="p-8 rounded-3xl border border-white/5 bg-white/[0.02]">
              <MapPin className="w-8 h-8 mb-4" />
              <h3 className="text-xl font-bold mb-2">Region</h3>
              <p className="text-white/40">Serving Montreux, Lausanne, Geneva & Zürich.</p>
            </div>
          </div>

          <div className="lg:col-span-2 p-8 md:p-12 rounded-3xl border border-white/10 bg-white/[0.02]">
            <h2 className="text-3xl font-bold mb-8 flex items-center gap-3">
              <Calendar className="w-8 h-8" /> Book a Consultation
            </h2>
            <div className="aspect-video w-full rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-white/20">
              {/* This would be the Calendly embed */}
              Calendly Embed Placeholder
            </div>
            <p className="mt-8 text-white/60 text-center">
              Our experts are ready to help you navigate the AI landscape.
              Average response time: &lt; 2 hours.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
