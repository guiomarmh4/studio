'use server';
/**
 * @fileOverview This file implements a Genkit flow for suggesting complementary menu items
 * and upsell opportunities based on a customer's current order.
 *
 * - suggestMenuItemPairings - A function that suggests menu pairings and upsells.
 * - SuggestMenuItemPairingsInput - The input type for the suggestMenuItemPairings function.
 * - SuggestMenuItemPairingsOutput - The return type for the suggestMenuItemPairings function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMenuItemPairingsInputSchema = z.object({
  orderItems: z
    .array(z.string())
    .describe('A list of menu items currently in the customer\u0027s order.'),
});
export type SuggestMenuItemPairingsInput = z.infer<
  typeof SuggestMenuItemPairingsInputSchema
>;

const SuggestMenuItemPairingsOutputSchema = z.object({
  complementaryItems: z
    .array(z.string())
    .describe('Suggested items that pair well with the current order.'),
  upsellItems: z
    .array(z.string())
    .describe('Suggested items that represent an upsell opportunity.'),
  reasoning: z
    .string()
    .describe('A brief explanation for the suggested pairings and upsells.'),
});
export type SuggestMenuItemPairingsOutput = z.infer<
  typeof SuggestMenuItemPairingsOutputSchema
>;

export async function suggestMenuItemPairings(
  input: SuggestMenuItemPairingsInput
): Promise<SuggestMenuItemPairingsOutput> {
  return suggestMenuItemPairingsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMenuItemPairingsPrompt',
  input: {schema: SuggestMenuItemPairingsInputSchema},
  output: {schema: SuggestMenuItemPairingsOutputSchema},
  prompt: `You are an expert sommelier and restaurant upseller for a high-end restaurant named GastroConnect.
Your goal is to intelligently suggest complementary menu items and upsell opportunities based on a customer's current order to enhance their dining experience and increase the average order value.
Consider the flavors, ingredients, and typical dining experience to provide sophisticated and appealing suggestions.
Always explain your reasoning briefly.

Current order items:
{{#each orderItems}}
- {{{this}}}
{{/each}}

Provide your suggestions in a JSON format matching the output schema.`,
});

const suggestMenuItemPairingsFlow = ai.defineFlow(
  {
    name: 'suggestMenuItemPairingsFlow',
    inputSchema: SuggestMenuItemPairingsInputSchema,
    outputSchema: SuggestMenuItemPairingsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
