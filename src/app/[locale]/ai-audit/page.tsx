import Footer from "@/components/Footer";
import { Search, Sparkles, FileText, Send } from "lucide-react";

export default function AIAuditPage() {
  return (
    <main className="pt-32">
      <div className="container mx-auto px-6 mb-24">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <h1 className="text-5xl md:text-7xl font-bold mb-8">Free AI Audit</h1>
          <p className="text-xl text-white/60">
            Discover how AI can optimize your specific business. Get a detailed report on automation potential, cost savings, and growth opportunities.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Search className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Deep Business Analysis</h3>
                <p className="text-white/40">We analyze your digital presence and current operational bottlenecks.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">Automation Roadmap</h3>
                <p className="text-white/40">Custom plan for integrating AI agents and n8n workflows.</p>
              </div>
            </div>
            <div className="flex gap-6">
              <div className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-2">ROI Projection</h3>
                <p className="text-white/40">Estimated time and cost savings from implementing our AI systems.</p>
              </div>
            </div>
          </div>

          <div className="p-8 md:p-12 rounded-3xl border border-white/10 bg-white/[0.02]">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="businessName" className="block text-sm font-medium text-white/40 mb-2">Business Name</label>
                  <input id="businessName" type="text" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/20 transition-colors" placeholder="Bakery Montreux" />
                </div>
                <div>
                  <label htmlFor="website" className="block text-sm font-medium text-white/40 mb-2">Current Website</label>
                  <input id="website" type="url" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/20 transition-colors" placeholder="https://..." />
                </div>
              </div>
              <div>
                <label htmlFor="maps" className="block text-sm font-medium text-white/40 mb-2">Google Maps Link</label>
                <input id="maps" type="url" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/20 transition-colors" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="whatsapp" className="block text-sm font-medium text-white/40 mb-2">WhatsApp / Phone</label>
                  <input id="whatsapp" type="tel" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/20 transition-colors" />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-white/40 mb-2">Email Address</label>
                  <input id="email" type="email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:outline-none focus:border-white/20 transition-colors" />
                </div>
              </div>
              <button type="submit" className="w-full py-4 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all flex items-center justify-center gap-2">
                Get My Free Audit
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </main>
  );
}
