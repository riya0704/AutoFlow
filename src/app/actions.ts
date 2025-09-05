'use server';

import { summarizeAssignment, type SummarizeAssignmentOutput } from '@/ai/flows/summarize-assignment';
import { identifyStakeholders, type IdentifyStakeholdersOutput } from '@/ai/flows/identify-stakeholders';
import { predictKpis, type PredictKpisOutput } from '@/ai/flows/predict-kpis';
import {
  generateSecurityPrivacyCompliancePrompts,
  type GenerateSecurityPrivacyCompliancePromptsOutput,
} from '@/ai/flows/generate-security-privacy-compliance-prompts';
import { generateProblemAndEvidence, type GenerateProblemAndEvidenceOutput } from '@/ai/flows/generate-problem-evidence';
import { generateMultistepUsecase, type GenerateMultistepUsecaseOutput } from '@/ai/flows/generate-multistep-usecase';
import { generateDevelopmentApproach, type GenerateDevelopmentApproachOutput } from '@/ai/flows/generate-development-approach';
import { generateFailureModes, type GenerateFailureModesOutput } from '@/ai/flows/generate-failure-modes';
import { generateRolloutPlan, type GenerateRolloutPlanOutput } from '@/ai/flows/generate-rollout-plan';


export interface AnalysisResult {
  summary: SummarizeAssignmentOutput;
  stakeholders: IdentifyStakeholdersOutput;
  kpis: PredictKpisOutput;
  security: GenerateSecurityPrivacyCompliancePromptsOutput;
  problem: GenerateProblemAndEvidenceOutput;
  useCase: GenerateMultistepUsecaseOutput;
  development: GenerateDevelopmentApproachOutput;
  failures: GenerateFailureModesOutput;
  rollout: GenerateRolloutPlanOutput;
}

export async function analyzeDocument(documentText: string): Promise<{ data: AnalysisResult | null; error: string | null; }> {
  if (!documentText || documentText.trim().length < 50) {
    return { data: null, error: "Please provide a document with at least 50 characters." };
  }

  try {
    const [summary, stakeholders, kpis, security, problem, useCase, development, failures, rollout] = await Promise.all([
      summarizeAssignment(documentText),
      identifyStakeholders({ assignmentDetails: documentText }),
      predictKpis({ assignmentDetails: documentText }),
      generateSecurityPrivacyCompliancePrompts({ assignmentDetails: documentText }),
      generateProblemAndEvidence({ assignmentDetails: documentText }),
      generateMultistepUsecase({ assignmentDetails: documentText }),
      generateDevelopmentApproach({ assignmentDetails: documentText }),
      generateFailureModes({ assignmentDetails: documentText }),
      generateRolloutPlan({ assignmentDetails: documentText }),
    ]);

    return { data: { summary, stakeholders, kpis, security, problem, useCase, development, failures, rollout }, error: null };
  } catch (e) {
    console.error("Error analyzing document:", e);
    return { data: null, error: "An error occurred during analysis. Please try again." };
  }
}
