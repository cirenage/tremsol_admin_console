'use server';
/**
 * @fileOverview An AI agent for summarizing report data.
 *
 * - summarizeReports - A function that generates an AI-powered summary of report data.
 * - SummarizeReportsInput - The input type for the summarizeReports function.
 * - SummarizeReportsOutput - The return type for the summarizeReports function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const SummarizeReportsInputSchema = z.object({
  reportContent: z
    .string()
    .describe('The full content of the report data to be summarized.'),
});
export type SummarizeReportsInput = z.infer<typeof SummarizeReportsInputSchema>;

const SummarizeReportsOutputSchema = z.object({
  summary: z.string().describe('An AI-generated summary of the report data, highlighting key trends, insights, and anomalies.'),
});
export type SummarizeReportsOutput = z.infer<typeof SummarizeReportsOutputSchema>;

export async function summarizeReports(input: SummarizeReportsInput): Promise<SummarizeReportsOutput> {
  return summarizeReportsFlow(input);
}

const summarizeReportsPrompt = ai.definePrompt({
  name: 'summarizeReportsPrompt',
  input: { schema: SummarizeReportsInputSchema },
  output: { schema: SummarizeReportsOutputSchema },
  prompt: `You are an expert business analyst.

Your task is to analyze the provided report content and generate a concise summary of key trends, insights, or anomalies from the data.
Focus on the most important information that an administrator would need to quickly understand the report without manually sifting through all the details.

Report Content:
{{{reportContent}}}`,
});

const summarizeReportsFlow = ai.defineFlow(
  {
    name: 'summarizeReportsFlow',
    inputSchema: SummarizeReportsInputSchema,
    outputSchema: SummarizeReportsOutputSchema,
  },
  async (input) => {
    const { output } = await summarizeReportsPrompt(input);
    return output!;
  }
);
