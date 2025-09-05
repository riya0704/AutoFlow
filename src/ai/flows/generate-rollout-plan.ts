'use server';

/**
 * @fileOverview Generates a phased rollout plan for a given assignment.
 *
 * - generateRolloutPlan - A function that generates the rollout plan.
 * - GenerateRolloutPlanInput - The input type for the generateRolloutPlan function.
 * - GenerateRolloutPlanOutput - The return type for the generateRolloutPlan function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateRolloutPlanInputSchema = z.object({
  assignmentDetails: z.string().describe('The details of the assignment.'),
});
export type GenerateRolloutPlanInput = z.infer<typeof GenerateRolloutPlanInputSchema>;

const PhaseSchema = z.object({
    title: z.string().describe("The title of the rollout phase (e.g., 'Phase 1: Pilot Program')."),
    description: z.string().describe("A brief description of what this phase entails.")
});

const GenerateRolloutPlanOutputSchema = z.object({
  plan: z.string().describe('A summary of how this could be implemented in phases.'),
  phases: z.array(PhaseSchema).describe('An array of 3 phases for the rollout plan.'),
});
export type GenerateRolloutPlanOutput = z.infer<typeof GenerateRolloutPlanOutputSchema>;

export async function generateRolloutPlan(
  input: GenerateRolloutPlanInput
): Promise<GenerateRolloutPlanOutput> {
  return generateRolloutPlanFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateRolloutPlanPrompt',
  input: {schema: GenerateRolloutPlanInputSchema},
  output: {schema: GenerateRolloutPlanOutputSchema},
  prompt: `You are an expert in project management and software deployment.
Based on the assignment details provided, create a brief, high-level, three-phase rollout plan.
Provide an overall summary and then details for each of the three phases.

Assignment Details: {{{assignmentDetails}}}
`,
});

const generateRolloutPlanFlow = ai.defineFlow(
  {
    name: 'generateRolloutPlanFlow',
    inputSchema: GenerateRolloutPlanInputSchema,
    outputSchema: GenerateRolloutPlanOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
