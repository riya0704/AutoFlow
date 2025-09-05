'use server';

/**
 * @fileOverview Generates a multi-step use case description and workflow stages.
 *
 * - generateMultistepUsecase - A function that generates the use case.
 * - GenerateMultistepUsecaseInput - The input type for the generateMultistepUsecase function.
 * - GenerateMultistepUsecaseOutput - The return type for the generateMultistepUsecase function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMultistepUsecaseInputSchema = z.object({
  assignmentDetails: z.string().describe('The details of the assignment.'),
});
export type GenerateMultistepUsecaseInput = z.infer<typeof GenerateMultistepUsecaseInputSchema>;

const GenerateMultistepUsecaseOutputSchema = z.object({
    description: z.string().describe('A detailed description of the full workflow.'),
    stages: z.array(z.string()).describe('An array of workflow stages. Should be between 3 and 5 stages.')
});
export type GenerateMultistepUsecaseOutput = z.infer<typeof GenerateMultistepUsecaseOutputSchema>;

export async function generateMultistepUsecase(
  input: GenerateMultistepUsecaseInput
): Promise<GenerateMultistepUsecaseOutput> {
  return generateMultistepUsecaseFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMultistepUsecasePrompt',
  input: {schema: GenerateMultistepUsecaseInputSchema},
  output: {schema: GenerateMultistepUsecaseOutputSchema},
  prompt: `You are an expert in business process modeling.
Based on the assignment details provided, describe the full workflow, its stages, and the systems involved.
Break the workflow down into 3-5 distinct stages and list them.

Assignment Details: {{{assignmentDetails}}}
`,
});

const generateMultistepUsecaseFlow = ai.defineFlow(
  {
    name: 'generateMultistepUsecaseFlow',
    inputSchema: GenerateMultistepUsecaseInputSchema,
    outputSchema: GenerateMultistepUsecaseOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
