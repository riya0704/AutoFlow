'use server';

/**
 * @fileOverview Identifies stakeholders involved and who benefits from the automation.
 *
 * - identifyStakeholders - A function that identifies the stakeholders.
 * - IdentifyStakeholdersInput - The input type for the identifyStakeholders function.
 * - IdentifyStakeholdersOutput - The return type for the identifyStakeholders function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const IdentifyStakeholdersInputSchema = z.object({
  assignmentDetails: z.string().describe('The details of the assignment.'),
});

export type IdentifyStakeholdersInput = z.infer<typeof IdentifyStakeholdersInputSchema>;

const IdentifyStakeholdersOutputSchema = z.object({
  stakeholders: z.string().describe('The stakeholders involved in the automation.'),
  benefits: z.string().describe('Who benefits from the automation and how.'),
});

export type IdentifyStakeholdersOutput = z.infer<typeof IdentifyStakeholdersOutputSchema>;

export async function identifyStakeholders(
  input: IdentifyStakeholdersInput
): Promise<IdentifyStakeholdersOutput> {
  return identifyStakeholdersFlow(input);
}

const prompt = ai.definePrompt({
  name: 'identifyStakeholdersPrompt',
  input: {schema: IdentifyStakeholdersInputSchema},
  output: {schema: IdentifyStakeholdersOutputSchema},
  prompt: `You are an expert in identifying stakeholders and their benefits in business automation scenarios.

  Based on the following assignment details, identify the stakeholders involved and who benefits from the automation, and how they benefit. Be specific.

  Assignment Details: {{{assignmentDetails}}}
  `,
});

const identifyStakeholdersFlow = ai.defineFlow(
  {
    name: 'identifyStakeholdersFlow',
    inputSchema: IdentifyStakeholdersInputSchema,
    outputSchema: IdentifyStakeholdersOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
