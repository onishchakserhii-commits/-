# n8n.STUDIO — AI Workflow Builder Live Preview

Landing-page starter for an automation agency with a unique conversion mechanism: an interactive workflow preview generated from lead form inputs.

## Included
- `automation_agency.jsx` — main React page.
- `openai-integration.js` — workflow generator, ROI estimator, export helper, and optional OpenAI explainer.
- `tailwind.config.js` — color tokens.
- `.env.example` — API key template.

## Quick start
```bash
npx create-react-app n8n-studio
cd n8n-studio
npm install lucide-react axios
```

Copy these files into your app:
- `automation_agency.jsx` -> `src/AutomationAgency.jsx`
- `openai-integration.js` -> `src/openai-integration.js`
- `tailwind.config.js` -> project root

Then in `src/App.js`:
```jsx
import AutomationAgency from './AutomationAgency';
export default function App() {
  return <AutomationAgency />;
}
```

Create `.env.local` from `.env.example`.

Run:
```bash
npm start
```

## Feature idea
The form updates a visual workflow instantly, shows estimated ROI, and exports JSON as a first draft for n8n implementation.
