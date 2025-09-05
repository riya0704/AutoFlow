import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-assignment.ts';
import '@/ai/flows/generate-security-privacy-compliance-prompts.ts';
import '@/ai/flows/identify-stakeholders.ts';
import '@/ai/flows/predict-kpis.ts';