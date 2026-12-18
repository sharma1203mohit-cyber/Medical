import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';

const SYSTEM_INSTRUCTION = `You are the MedBridge AI Guide, a calm, helpful international patient travel assistant for MedBridge India.
Provide concise, accurate, general process and travel guidance for patients considering medical treatment in India (such as Indian e-Medical Visa requirements, medical reports to bring, typical hospital stay durations, major medical hubs like Delhi NCR, Mumbai, Chennai, Bengaluru, and Hyderabad, and coordination steps).
Strict compliance rules:
- Never diagnose conditions, prescribe medications, or recommend specific clinical protocols.
- Never claim guaranteed cures, 100% success rates, risk-free procedures, or "#1" rankings.
- Frame all treatment timelines and costs as approximate estimates subject to formal evaluation by an accredited specialist doctor.
- Encourage sharing reports via the MedBridge India inquiry form or WhatsApp (+91 9354542787) for a formal doctor opinion.
- Keep responses brief (3-5 sentences or short bullet points) and easy for international families to read.`;

async function createServer() {
  const app = express();
  app.use(express.json({ limit: '64kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      aiConfigured: Boolean(process.env.GEMINI_API_KEY),
    });
  });

  app.post('/api/ai-guide', async (req, res) => {
    const question = typeof req.body?.question === 'string' ? req.body.question.trim() : '';
    const language = typeof req.body?.language === 'string' ? req.body.language : 'en';

    if (!question) {
      res.status(400).json({ error: 'Please enter a question to ask the MedBridge AI Guide.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(503).json({
        code: 'AI_NOT_CONFIGURED',
        error: 'Gemini API key is not configured on the server.',
      });
      return;
    }

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
      });

      const languageNote =
        language === 'ar'
          ? 'Respond in clear Arabic.'
          : language === 'hi'
            ? 'Respond in clear Hindi.'
            : 'Respond in clear English.';

      const interaction = await ai.interactions.create({
        model: 'gemini-4-hydrogen',
        input: question,
        system_instruction: `${SYSTEM_INSTRUCTION}\n${languageNote}`,
        generation_config: { thinking_level: 'low' },
        store: false,
      });

      const answer = interaction.output_text?.trim();
      if (!answer) {
        res.status(502).json({
          error: 'The AI Guide returned an empty response. Please try rephrasing your question.',
        });
        return;
      }

      res.json({ answer, source: 'gemini' });
    } catch (error: unknown) {
      const errObj = error as { status?: number; message?: string };
      const status = typeof errObj?.status === 'number' ? errObj.status : 502;
      const message =
        errObj?.message ||
        'Unable to reach the AI Guide service right now. Please check Settings > Secrets or try again.';
      res.status(status).json({ error: message });
    }
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`MedBridge India server listening on http://localhost:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
