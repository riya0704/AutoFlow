'use server';

/**
 * @fileOverview Generates a development approach for a given assignment.
 *
 * - generateDevelopmentApproach - A function that generates the development approach.
 * - GenerateDevelopmentApproachInput - The input type for the generateDevelopmentApproach function.
 * - GenerateDevelopmentApproachOutput - The return type for the generateDevelopmentApproach function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateDevelopmentApproachInputSchema = z.object({
  assignmentDetails: z.string().describe('The details of the assignment.'),
});
export type GenerateDevelopmentApproachInput = z.infer<typeof GenerateDevelopmentApproachInputSchema>;

const GenerateDevelopmentApproachOutputSchema = z.object({
  approach: z.string().describe('A step-by-step explanation of how to build the solution, including APIs, integrations, or tools.'),
});
export type GenerateDevelopmentApproachOutput = z.infer<typeof GenerateDevelopmentApproachOutputSchema>;

export async function generateDevelopmentApproach(
  input: GenerateDevelopmentApproachInput
): Promise<GenerateDevelopmentApproachOutput> {
  return generateDevelopmentApproachFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateDevelopmentApproachPrompt',
  input: {schema: GenerateDevelopmentApproachInputSchema},
  output: {schema: GenerateDevelopmentApproachOutputSchema},
  prompt: `You are an expert in software development and system architecture.
Based on the assignment details provided, explain how you would build the solution step by step.
Mention any APIs, integrations, or tools that would be necessary. Describe how data flows and how people would interact with the system.

Assignment Details: {{{assignmentDetails}}}
`,
});

const generateDevelopmentApproachFlow = ai.defineFlow(
  {
    name: 'generateDevelopmentApproachFlow',
    inputSchema: GenerateDevelopmentApproachInputSchema,
    outputSchema: GenerateDevelopmentApproachOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
