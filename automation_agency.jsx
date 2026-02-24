import React, { useMemo, useState } from 'react';
import { Bot, Download, LineChart, Sparkles } from 'lucide-react';
import { buildWorkflowPreview, estimateROI, exportWorkflowJson } from './openai-integration';

const defaultForm = {
  niche: 'E-commerce',
  monthlyLeads: 150,
  avgDeal: 500,
  hoursSaved: 25,
  stack: 'CRM + Email + Telegram',
};

export default function AutomationAgency() {
  const [form, setForm] = useState(defaultForm);
  const [explanation, setExplanation] = useState('AI assistant will explain each block as you change inputs.');

  const workflow = useMemo(() => buildWorkflowPreview(form), [form]);
  const roi = useMemo(() => estimateROI(form), [form]);

  const onChange = (key, value) => {
    const next = { ...form, [key]: value };
    setForm(next);
    setExplanation(`For ${next.niche}, we start with lead capture, enrich data, qualify with AI, and sync to ${next.stack}.`);
  };

  return (
    <main className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <section className="max-w-6xl mx-auto grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-cyan-500/30 bg-slate-900/70 p-6">
          <h1 className="text-3xl font-bold">n8n.STUDIO — AI Workflow Builder Live Preview</h1>
          <p className="text-slate-300">Fill the survey and watch your custom automation appear in real time.</p>

          <Input label="Business niche" value={form.niche} onChange={(v) => onChange('niche', v)} />
          <Input label="Monthly leads" type="number" value={form.monthlyLeads} onChange={(v) => onChange('monthlyLeads', Number(v))} />
          <Input label="Average deal ($)" type="number" value={form.avgDeal} onChange={(v) => onChange('avgDeal', Number(v))} />
          <Input label="Hours saved / month" type="number" value={form.hoursSaved} onChange={(v) => onChange('hoursSaved', Number(v))} />
          <Input label="Current tools" value={form.stack} onChange={(v) => onChange('stack', v)} />

          <div className="rounded-xl bg-slate-800 p-4 text-sm text-slate-200">
            <div className="mb-2 flex items-center gap-2 font-semibold"><Bot size={16} /> AI Assistant</div>
            <p>{explanation}</p>
          </div>
        </div>

        <div className="space-y-4 rounded-2xl border border-purple-500/30 bg-slate-900/70 p-6">
          <h2 className="flex items-center gap-2 text-2xl font-semibold"><Sparkles size={20} /> Live Workflow Preview</h2>
          <ol className="space-y-2">
            {workflow.nodes.map((node, i) => (
              <li key={node.id} className="rounded-lg border border-slate-700 p-3">
                <span className="text-cyan-300">{i + 1}. {node.name}</span>
                <p className="text-xs text-slate-400">{node.description}</p>
              </li>
            ))}
          </ol>

          <div className="grid gap-3 rounded-xl bg-slate-800 p-4 sm:grid-cols-3">
            <Stat icon={<LineChart size={15} />} label="Monthly value" value={`$${roi.monthlyValue.toLocaleString()}`} />
            <Stat icon={<LineChart size={15} />} label="Yearly value" value={`$${roi.yearlyValue.toLocaleString()}`} />
            <Stat icon={<LineChart size={15} />} label="Estimated ROI" value={`${roi.roiPercent}%`} />
          </div>

          <button
            onClick={() => exportWorkflowJson(workflow)}
            className="inline-flex items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 font-medium text-slate-950 hover:bg-cyan-400"
          >
            <Download size={16} /> Download n8n JSON
          </button>
        </div>
      </section>
    </main>
  );
}

function Input({ label, value, onChange, type = 'text' }) {
  return (
    <label className="block">
      <span className="mb-1 block text-sm text-slate-300">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-slate-700 bg-slate-800 px-3 py-2 outline-none focus:border-cyan-500"
      />
    </label>
  );
}

function Stat({ icon, label, value }) {
  return (
    <div className="rounded-lg border border-slate-700 p-3">
      <div className="mb-1 flex items-center gap-1 text-xs text-slate-400">{icon} {label}</div>
      <div className="text-lg font-semibold">{value}</div>
    </div>
  );
}
