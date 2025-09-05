// Predict KPIs Flow
'use server';
/**
 * @fileOverview Predicts measurable improvements (KPIs) based on the proposed automation.
 *
 * - predictKpis - A function that predicts KPIs based on the input document.
 * - PredictKpisInput - The input type for the predictKpis function.
 * - PredictKpisOutput - The return type for the predictKpis function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PredictKpisInputSchema = z.object({
  assignmentDetails: z
    .string()
    .describe('The assignment details, including the problem, proposed automation, and stakeholders.'),
});
export type PredictKpisInput = z.infer<typeof PredictKpisInputSchema>;

const PredictKpisOutputSchema = z.object({
  kpis: z
    .array(z.string())
    .describe('An array of predicted KPIs, such as hours saved, errors reduced, or cost avoided.'),
});
export type PredictKpisOutput = z.infer<typeof PredictKpisOutputSchema>;

export async function predictKpis(input: PredictKpisInput): Promise<PredictKpisOutput> {
  return predictKpisFlow(input);
}

const prompt = ai.definePrompt({
  name: 'predictKpisPrompt',
  input: {schema: PredictKpisInputSchema},
  output: {schema: PredictKpisOutputSchema},
  prompt: `You are an expert in business process automation and key performance indicators (KPIs).

  Based on the following assignment details, predict 2-3 measurable improvements (KPIs) that would result from the proposed automation.  Provide a brief description of how each KPI would be measured.

  Assignment Details: {{{assignmentDetails}}}

  Format your response as a JSON array of strings.
  `,
});

const predictKpisFlow = ai.defineFlow(
  {
    name: 'predictKpisFlow',
    inputSchema: PredictKpisInputSchema,
    outputSchema: PredictKpisOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
