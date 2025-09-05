import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-assignment.ts';
import '@/ai/flows/generate-security-privacy-compliance-prompts.ts';
import '@/ai/flows/identify-stakeholders.ts';
import '@/ai/flows/predict-kpis.ts';
import '@/ai/flows/generate-problem-evidence.ts';
import '@/ai/flows/generate-multistep-usecase.ts';
import '@/ai/flows/generate-development-approach.ts';
import '@/ai/flows/generate-failure-modes.ts';
import '@/ai/flows/generate-rollout-plan.ts';
