# Deployment Guide (UK)

## Vercel
1. Push repository to GitHub.
2. Import in Vercel.
3. Set environment variable `REACT_APP_OPENAI_KEY`.
4. Deploy.

## Netlify
1. Build command: `npm run build`.
2. Publish directory: `build`.
3. Add env var in site settings.

## Security checklist
- Do not expose privileged API keys on client side for production usage.
- Move OpenAI calls to backend serverless function before launch.
- Enable analytics and error tracking.
