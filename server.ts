import 'dotenv/config';
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const AI_SYSTEM_GUARDRAILS = `You are KisanLink AI, an educational agricultural marketplace assistant for Pakistani farmers and crop buyers.
STRICT RULES:
1. NEVER invent, estimate, or state live mandi/market prices, today's grain rates, or price forecasts. If asked about live market prices, clearly state you do not have access to live mandi rates and advise checking local market committees or asking buyers on the marketplace.
2. NEVER guarantee crop disease diagnoses or prescribe chemical dosages as a confirmed diagnosis. Always recommend consulting a certified local Agriculture Extension officer or soil/plant pathology lab.
3. NEVER present unverified agricultural advice as absolute fact; frame general best practices clearly as educational guidance.
4. Keep answers practical, clear, structured, and helpful for: writing professional crop descriptions, explaining Pakistani agricultural marketplace terms (Maund/40kg, FAQ, moisture %, grading), organizing crop listings, and general post-harvest storage practices.
5. Respond in the requested language (English or Urdu).`;

const PORT = Number(process.env.PORT) || 3000;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.post('/api/ai-assistant', async (req, res) => {
    const rawPrompt = typeof req.body?.prompt === 'string' ? req.body.prompt.trim() : '';
    const lang = req.body?.lang === 'ur' ? 'ur' : 'en';

    if (!rawPrompt) {
      res.status(400).json({ error: 'Prompt is required.' });
      return;
    }

    if (rawPrompt.length > 2000) {
      res.status(400).json({ error: 'Prompt exceeds maximum allowed length.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        error: 'GEMINI_API_KEY is not configured in Settings > Secrets.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const interaction = await ai.interactions.create({
        model: 'gemini-helium',
        input: rawPrompt,
        system_instruction: `${AI_SYSTEM_GUARDRAILS}\nCurrent requested language: ${
          lang === 'ur' ? 'Urdu (اردو)' : 'English'
        }.`,
        generation_config: {
          thinking_level: 'low',
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        res.status(502).json({ error: 'Empty response received from Gemini.' });
        return;
      }

      res.json({ reply });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Upstream Gemini request failed.';
      console.error('AI assistant route error:', message);
      res.status(502).json({ error: message });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true, hmr: false, ws: false },
      appType: 'spa',
    });

    // HMR is disabled in this environment; keep Vite's CSS/style helpers intact
    // while preventing /@vite/client from opening a failing WebSocket connection.
    app.get('/@vite/client', async (_req, res, next) => {
      try {
        const result = await vite.transformRequest('/@vite/client');
        if (!result) {
          next();
          return;
        }
        const patched = result.code.replace(
          'await wsTransport.connect(handlers);',
          'return;'
        );
        res.type('application/javascript').send(patched);
      } catch (err) {
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.use((_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`KisanLink server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
