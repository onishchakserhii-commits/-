export function buildWorkflowPreview({ niche, stack }) {
  return {
    name: `${niche} Lead Automation`,
    nodes: [
      { id: 'trigger', name: 'Webhook Trigger', description: 'Capture lead from form or ad platform.' },
      { id: 'enrich', name: 'AI Enrichment', description: `Use OpenAI to classify and enrich incoming lead intent.` },
      { id: 'score', name: 'Lead Scoring', description: 'Prioritize leads using business rules and AI confidence.' },
      { id: 'sync', name: 'CRM Sync', description: `Push qualified lead to ${stack}.` },
      { id: 'notify', name: 'Team Notification', description: 'Send instant update to Telegram/Slack for fast response.' },
    ],
  };
}

export function estimateROI({ monthlyLeads, avgDeal, hoursSaved }) {
  const conservativeCloseRateLift = 0.02;
  const extraRevenue = monthlyLeads * avgDeal * conservativeCloseRateLift;
  const timeValue = hoursSaved * 35;
  const monthlyValue = Math.round(extraRevenue + timeValue);
  const yearlyValue = monthlyValue * 12;
  const implementationCost = 3000;
  const roiPercent = Math.max(0, Math.round(((yearlyValue - implementationCost) / implementationCost) * 100));

  return { monthlyValue, yearlyValue, roiPercent };
}

export function exportWorkflowJson(workflow) {
  const json = JSON.stringify(workflow, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${workflow.name.toLowerCase().replace(/\s+/g, '-')}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

export async function explainWorkflowStep(step, apiKey) {
  const response = await fetch('https://api.openai.com/v1/responses', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: 'gpt-4.1-mini',
      input: `Explain this n8n workflow step in plain language for business owners: ${step}`,
    }),
  });

  if (!response.ok) {
    throw new Error('Failed to fetch OpenAI explanation');
  }

  const data = await response.json();
  return data.output_text || 'No explanation returned.';
}
