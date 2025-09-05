'use server';

/**
 * @fileOverview A flow to summarize assignment documents and extract a title and one-line summary.
 *
 * - summarizeAssignment - A function that handles the summarization process.
 * - SummarizeAssignmentInput - The input type for the summarizeAssignment function.
 * - SummarizeAssignmentOutput - The return type for the summarizeAssignment function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAssignmentInputSchema = z.string().describe('The assignment document text.');
export type SummarizeAssignmentInput = z.infer<typeof SummarizeAssignmentInputSchema>;

const SummarizeAssignmentOutputSchema = z.object({
  title: z.string().describe('The title of the assignment.'),
  summary: z.string().describe('A one-line summary of the assignment.'),
  progress: z.string().describe('Progress summary of task execution'),
});
export type SummarizeAssignmentOutput = z.infer<typeof SummarizeAssignmentOutputSchema>;

export async function summarizeAssignment(input: SummarizeAssignmentInput): Promise<SummarizeAssignmentOutput> {
  return summarizeAssignmentFlow(input);
}

const summarizeAssignmentPrompt = ai.definePrompt({
  name: 'summarizeAssignmentPrompt',
  input: {schema: SummarizeAssignmentInputSchema},
  output: {schema: SummarizeAssignmentOutputSchema},
  prompt: `You are an expert at summarizing documents.

  Analyze the following assignment document and extract the title and create a one-line summary of the problem statement.
  Also, add one short, one-sentence summary of what you have generated to the 'progress' field in the output.

  Document: {{{$input}}}`,
});

const summarizeAssignmentFlow = ai.defineFlow(
  {
    name: 'summarizeAssignmentFlow',
    inputSchema: SummarizeAssignmentInputSchema,
    outputSchema: SummarizeAssignmentOutputSchema,
  },
  async input => {
    const {output} = await summarizeAssignmentPrompt(input);
    return output!;
  }
);
