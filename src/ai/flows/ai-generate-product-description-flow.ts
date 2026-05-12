'use server';
/**
 * @fileOverview An AI agent that generates compelling product descriptions.
 *
 * - aiGenerateProductDescription - A function that handles the product description generation process.
 * - AIGenerateProductDescriptionInput - The input type for the aiGenerateProductDescription function.
 * - AIGenerateProductDescriptionOutput - The return type for the aiGenerateProductDescription function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AIGenerateProductDescriptionInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productCategory: z.string().describe('The category of the product.'),
  productSubcategory: z
    .string()
    .optional()
    .describe('The subcategory of the product.'),
  productDescription: z
    .string()
    .optional()
    .describe('An existing short description or bullet points about the product.'),
  productAttributes: z
    .array(z.string())
    .optional()
    .describe('A list of key features or attributes of the product.'),
  targetAudience: z
    .string()
    .optional()
    .describe('The target audience for whom the description should be tailored.'),
});
export type AIGenerateProductDescriptionInput = z.infer<
  typeof AIGenerateProductDescriptionInputSchema
>;

const AIGenerateProductDescriptionOutputSchema = z.object({
  description: z
    .string()
    .describe('A compelling and high-quality product description.'),
});
export type AIGenerateProductDescriptionOutput = z.infer<
  typeof AIGenerateProductDescriptionOutputSchema
>;

export async function aiGenerateProductDescription(
  input: AIGenerateProductDescriptionInput
): Promise<AIGenerateProductDescriptionOutput> {
  return aiGenerateProductDescriptionFlow(input);
}

const prompt = ai.definePrompt({
  name: 'aiGenerateProductDescriptionPrompt',
  input: {schema: AIGenerateProductDescriptionInputSchema},
  output: {schema: AIGenerateProductDescriptionOutputSchema},
  prompt: `You are an expert copywriter specializing in creating compelling and high-quality product descriptions for e-commerce. Your goal is to write a detailed and engaging product description that highlights the product's benefits and features.

Product Name: {{{productName}}}
Category: {{{productCategory}}}{{#if productSubcategory}}
Subcategory: {{{productSubcategory}}}{{/if}}{{#if productDescription}}
Existing Description/Notes: {{{productDescription}}}{{/if}}{{#if productAttributes}}
Key Features/Attributes:{{#each productAttributes}}
- {{{this}}}{{/each}}{{/if}}{{#if targetAudience}}
Target Audience: {{{targetAudience}}}{{/if}}

Based on the information above, generate a compelling product description. Focus on engaging the reader, highlighting unique selling points, and encouraging purchase. The description should be well-structured and easy to read.`,
});

const aiGenerateProductDescriptionFlow = ai.defineFlow(
  {
    name: 'aiGenerateProductDescriptionFlow',
    inputSchema: AIGenerateProductDescriptionInputSchema,
    outputSchema: AIGenerateProductDescriptionOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
