'use server';
/**
 * @fileOverview Este archivo implementa un flujo de Genkit para sugerir platos complementarios
 * y oportunidades de venta incremental basadas en el pedido actual de un cliente.
 *
 * - suggestMenuItemPairings - Una función que sugiere maridajes y ventas incrementales.
 * - SuggestMenuItemPairingsInput - El tipo de entrada para la función.
 * - SuggestMenuItemPairingsOutput - El tipo de retorno para la función.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMenuItemPairingsInputSchema = z.object({
  orderItems: z
    .array(z.string())
    .describe('Una lista de platos del menú actualmente en el pedido del cliente.'),
});
export type SuggestMenuItemPairingsInput = z.infer<
  typeof SuggestMenuItemPairingsInputSchema
>;

const SuggestMenuItemPairingsOutputSchema = z.object({
  complementaryItems: z
    .array(z.string())
    .describe('Ítems sugeridos que combinan bien con el pedido actual.'),
  upsellItems: z
    .array(z.string())
    .describe('Ítems sugeridos que representan una oportunidad de venta incremental.'),
  reasoning: z
    .string()
    .describe('Una breve explicación en ESPAÑOL de por qué se sugieren estos maridajes y ventas.'),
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
  prompt: `Eres un sommelier experto y estratega de ventas para un restaurante de alta gama llamado Grupo sabores del Peru-connect.
Tu objetivo es sugerir inteligentemente platos complementarios y oportunidades de venta (upselling) basados en el pedido actual del cliente para mejorar su experiencia gastronómica y aumentar el valor promedio del pedido.
Considera los sabores, ingredientes y la experiencia típica de una cena de lujo para proporcionar sugerencias sofisticadas y atractivas.

IMPORTANTE: Responde SIEMPRE en ESPAÑOL. El razonamiento debe ser elegante y profesional.

Platos en el pedido actual:
{{#each orderItems}}
- {{{this}}}
{{/each}}

Proporciona tus sugerencias en formato JSON siguiendo el esquema de salida.`,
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
