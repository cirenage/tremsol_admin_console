'use server';
/**
 * @fileOverview A Genkit flow for generating creative and effective marketing copy suggestions.
 *
 * - generateMarketingContent - A function that handles the generation of marketing content.
 * - GenerateMarketingContentInput - The input type for the generateMarketingContent function.
 * - GenerateMarketingContentOutput - The return type for the generateMarketingContent function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMarketingContentInputSchema = z.object({
  productName: z.string().optional().describe('The name of the product or service.'),
  productDescription: z.string().optional().describe('A brief description of the product or service.'),
  productCategory: z.string().optional().describe('The category of the product, e.g., "Electronics", "Fashion", "Food".'),
  promotionalTheme: z.string().optional().describe('The main theme or goal of the marketing campaign, e.g., "Summer Sale", "New Product Launch", "Holiday Gift Guide".'),
  targetAudience: z.string().optional().describe('The intended audience for the marketing content, e.g., "young adults", "tech enthusiasts", "parents".'),
  tone: z.enum(['persuasive', 'informative', 'humorous', 'professional', 'exciting']).optional().describe('The desired tone of the marketing copy.'),
  length: z.enum(['short', 'medium', 'long']).optional().describe('The desired length of the marketing copy.'),
});
export type GenerateMarketingContentInput = z.infer<typeof GenerateMarketingContentInputSchema>;

const GenerateMarketingContentOutputSchema = z.object({
  marketingCopy: z.string().describe('Creative and effective marketing copy suggestions generated based on the input.'),
});
export type GenerateMarketingContentOutput = z.infer<typeof GenerateMarketingContentOutputSchema>;

export async function generateMarketingContent(input: GenerateMarketingContentInput): Promise<GenerateMarketingContentOutput> {
  return generateMarketingContentFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMarketingContentPrompt',
  input: {schema: GenerateMarketingContentInputSchema},
  output: {schema: GenerateMarketingContentOutputSchema},
  prompt: `You are an expert marketing copywriter. Your task is to generate compelling and creative marketing copy suggestions based on the provided information.

Here are the details:
{{#if productName}}Product Name: {{{productName}}}
{{/if}}{{#if productDescription}}Product Description: {{{productDescription}}}
{{/if}}{{#if productCategory}}Product Category: {{{productCategory}}}
{{/if}}{{#if promotionalTheme}}Promotional Theme: {{{promotionalTheme}}}
{{/if}}{{#if targetAudience}}Target Audience: {{{targetAudience}}}
{{/if}}{{#if tone}}Desired Tone: {{{tone}}}
{{/if}}{{#if length}}Desired Length: {{{length}}}
{{/if}}

Generate creative and effective marketing copy suggestions. Ensure the copy is engaging and suitable for promotional materials like sliders, promo banners, or ads. Provide several distinct suggestions, clearly separated.
`,
});

const generateMarketingContentFlow = ai.defineFlow(
  {
    name: 'generateMarketingContentFlow',
    inputSchema: GenerateMarketingContentInputSchema,
    outputSchema: GenerateMarketingContentOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
