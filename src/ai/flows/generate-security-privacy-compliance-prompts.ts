'use server';

/**
 * @fileOverview Generates security and privacy compliance prompts to identify data sensitivity issues, data handling procedures, and recovery methods.
 *
 * - generateSecurityPrivacyCompliancePrompts - A function that generates the security and privacy prompts.
 * - GenerateSecurityPrivacyCompliancePromptsInput - The input type for the generateSecurityPrivacyCompliancePrompts function.
 * - GenerateSecurityPrivacyCompliancePromptsOutput - The return type for the generateSecurityPrivacyCompliancePrompts function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateSecurityPrivacyCompliancePromptsInputSchema = z.object({
  assignmentDetails: z
    .string()
    .describe('The details of the assignment, including data handling and storage procedures.'),
});
export type GenerateSecurityPrivacyCompliancePromptsInput = z.infer<typeof GenerateSecurityPrivacyCompliancePromptsInputSchema>;

const GenerateSecurityPrivacyCompliancePromptsOutputSchema = z.object({
  dataSensitivityIssues: z
    .string()
    .describe('Identified data sensitivity issues based on the assignment details.'),
  dataHandlingProcedures: z
    .string()
    .describe('Suggested data handling procedures to ensure compliance.'),
  recoveryMethods: z
    .string()
    .describe('Potential recovery methods in case of data breaches or compliance violations.'),
});
export type GenerateSecurityPrivacyCompliancePromptsOutput = z.infer<typeof GenerateSecurityPrivacyCompliancePromptsOutputSchema>;

export async function generateSecurityPrivacyCompliancePrompts(
  input: GenerateSecurityPrivacyCompliancePromptsInput
): Promise<GenerateSecurityPrivacyCompliancePromptsOutput> {
  return generateSecurityPrivacyCompliancePromptsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateSecurityPrivacyCompliancePromptsPrompt',
  input: {schema: GenerateSecurityPrivacyCompliancePromptsInputSchema},
  output: {schema: GenerateSecurityPrivacyCompliancePromptsOutputSchema},
  prompt: `You are an AI assistant specializing in data security and privacy compliance.
  Based on the assignment details provided, identify potential data sensitivity issues, suggest data handling procedures, and recommend recovery methods to ensure compliance with relevant regulations.

Assignment Details: {{{assignmentDetails}}}

Consider aspects like data storage, access control, encryption, and potential vulnerabilities.

Output should contain the following:
1.  dataSensitivityIssues: Identified data sensitivity issues based on the assignment details.
2.  dataHandlingProcedures: Suggested data handling procedures to ensure compliance.
3.  recoveryMethods: Potential recovery methods in case of data breaches or compliance violations.`,
});

const generateSecurityPrivacyCompliancePromptsFlow = ai.defineFlow(
  {
    name: 'generateSecurityPrivacyCompliancePromptsFlow',
    inputSchema: GenerateSecurityPrivacyCompliancePromptsInputSchema,
    outputSchema: GenerateSecurityPrivacyCompliancePromptsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
