import Footer from "@/components/Footer";
import { Workflow, Layers, Link2, Share2, Bot, Database } from "lucide-react";

const integrations = [
  "WhatsApp", "Gmail", "Telegram", "Google Sheets", "Stripe", "OpenAI", "HubSpot", "Calendly"
];

export default function AutomationPage() {
  return (
    <main className="pt-32">
      <div className="container mx-auto px-6 mb-24">
        <h1 className="text-5xl md:text-7xl font-bold mb-8">AI Automation</h1>
        <p className="text-xl text-white/60 max-w-2xl mb-16">
          Connect your business tools and let AI handle the heavy lifting. Advanced n8n workflows for modern enterprises.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          <div className="p-12 rounded-3xl border border-white/5 bg-white/[0.02]">
            <Workflow className="w-12 h-12 mb-6 text-white" />
            <h2 className="text-3xl font-bold mb-4">Autonomous Workflows</h2>
            <p className="text-white/60 mb-8">
              We design and implement complex automation logic that triggers actions across multiple platforms based on real-time data.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Bot className="w-5 h-5 mt-1 text-white/40" />
                <span>Lead comes in via WhatsApp/Web → AI qualifies → CRM updated → Meeting booked</span>
              </li>
              <li className="flex items-start gap-3">
                <Database className="w-5 h-5 mt-1 text-white/40" />
                <span>Invoice received → AI extracts data → Google Sheets sync → Slack notification</span>
              </li>
            </ul>
          </div>

          <div className="p-12 rounded-3xl border border-white/5 bg-white/[0.02]">
            <Link2 className="w-12 h-12 mb-6 text-white" />
            <h2 className="text-3xl font-bold mb-4">Seamless Integrations</h2>
            <p className="text-white/60 mb-8">
              Our systems speak to every major business application, ensuring your data flows exactly where it needs to be.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {integrations.map((item, i) => (
                <div key={i} className="px-4 py-2 rounded-lg border border-white/10 bg-white/5 text-center text-sm font-medium">
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="p-12 rounded-3xl bg-gradient-to-br from-white/10 to-transparent border border-white/10 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to automate?</h2>
          <p className="text-white/60 mb-8 max-w-xl mx-auto">
            Book a call to discuss how we can save your team 20+ hours every week with custom AI automation.
          </p>
          <button className="px-8 py-4 bg-white text-black font-bold rounded-xl hover:bg-white/90 transition-all">
            Schedule Consultation
          </button>
        </div>
      </div>
      <Footer />
    </main>
  );
}
