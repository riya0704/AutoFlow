'use server';

/**
 * @fileOverview Generates potential failure modes and recovery methods for a given assignment.
 *
 * - generateFailureModes - A function that generates failure modes.
 * - GenerateFailureModesInput - The input type for the generateFailureModes function.
 * - GenerateFailureModesOutput - The return type for the generateFailureModes function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateFailureModesInputSchema = z.object({
  assignmentDetails: z.string().describe('The details of the assignment.'),
});
export type GenerateFailureModesInput = z.infer<typeof GenerateFailureModesInputSchema>;

const FailureModeSchema = z.object({
  mode: z.string().describe('The potential failure mode.'),
  recovery: z.string().describe('The method to recover from this failure.'),
});

const GenerateFailureModesOutputSchema = z.object({
  failureModes: z.array(FailureModeSchema).describe('An array of at least two potential failure modes and their recovery methods.'),
});
export type GenerateFailureModesOutput = z.infer<typeof GenerateFailureModesOutputSchema>;

export async function generateFailureModes(
  input: GenerateFailureModesInput
): Promise<GenerateFailureModesOutput> {
  return generateFailureModesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateFailureModesPrompt',
  input: {schema: GenerateFailureModesInputSchema},
  output: {schema: GenerateFailureModesOutputSchema},
  prompt: `You are an expert in system reliability and risk management.
Based on the assignment details provided, identify at least two things that can go wrong (e.g., API downtime, missing data) and describe how to recover from each.

Assignment Details: {{{assignmentDetails}}}
`,
});

const generateFailureModesFlow = ai.defineFlow(
  {
    name: 'generateFailureModesFlow',
    inputSchema: GenerateFailureModesInputSchema,
    outputSchema: GenerateFailureModesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
