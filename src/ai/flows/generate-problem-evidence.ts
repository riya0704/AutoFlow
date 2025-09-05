'use server';

/**
 * @fileOverview Generates a problem description and finds evidence for it.
 *
 * - generateProblemAndEvidence - A function that generates the problem and evidence.
 * - GenerateProblemAndEvidenceInput - The input type for the generateProblemAndEvidence function.
 * - GenerateProblemAndEvidenceOutput - The return type for the generateProblemAndEvidence function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateProblemAndEvidenceInputSchema = z.object({
  assignmentDetails: z.string().describe('The details of the assignment.'),
});
export type GenerateProblemAndEvidenceInput = z.infer<typeof GenerateProblemAndEvidenceInputSchema>;

const GenerateProblemAndEvidenceOutputSchema = z.object({
  problem: z.string().describe('A detailed description of the pain point.'),
  evidence: z.string().describe('A URL to a stat, report, or interview note that serves as proof of the problem.'),
});
export type GenerateProblemAndEvidenceOutput = z.infer<typeof GenerateProblemAndEvidenceOutputSchema>;

export async function generateProblemAndEvidence(
  input: GenerateProblemAndEvidenceInput
): Promise<GenerateProblemAndEvidenceOutput> {
  return generateProblemAndEvidenceFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateProblemAndEvidencePrompt',
  input: {schema: GenerateProblemAndEvidenceInputSchema},
  output: {schema: GenerateProblemAndEvidenceOutputSchema},
  prompt: `You are an expert business analyst.
Based on the assignment details provided, describe the pain point in detail.
Then, provide a URL to a relevant statistic, report, or article that provides evidence for this problem. The URL must be a real, accessible link.

Assignment Details: {{{assignmentDetails}}}
`,
});

const generateProblemAndEvidenceFlow = ai.defineFlow(
  {
    name: 'generateProblemAndEvidenceFlow',
    inputSchema: GenerateProblemAndEvidenceInputSchema,
    outputSchema: GenerateProblemAndEvidenceOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
