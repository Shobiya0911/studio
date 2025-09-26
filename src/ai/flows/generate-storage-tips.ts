'use server';

/**
 * @fileOverview Generates tailored recommendations on optimal storage conditions and practices for semen doses.
 *
 * - generateStorageTips - A function that generates storage tips based on input data.
 * - GenerateStorageTipsInput - The input type for the generateStorageTips function.
 * - GenerateStorageTipsOutput - The return type for the generateStorageTips function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateStorageTipsInputSchema = z.object({
  source: z.string().describe('The source of the semen dose.'),
  date: z.string().describe('The date when the semen dose was collected.'),
  qualityMetrics: z.string().describe('The quality metrics of the semen dose, such as motility and concentration.'),
});
export type GenerateStorageTipsInput = z.infer<typeof GenerateStorageTipsInputSchema>;

const GenerateStorageTipsOutputSchema = z.object({
  storageTips: z.string().describe('Tailored recommendations on optimal storage conditions and practices.'),
});
export type GenerateStorageTipsOutput = z.infer<typeof GenerateStorageTipsOutputSchema>;

export async function generateStorageTips(input: GenerateStorageTipsInput): Promise<GenerateStorageTipsOutput> {
  return generateStorageTipsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateStorageTipsPrompt',
  input: {schema: GenerateStorageTipsInputSchema},
  output: {schema: GenerateStorageTipsOutputSchema},
  prompt: `You are an expert in semen dose storage and preservation. Based on the following information, provide tailored recommendations on optimal storage conditions and practices to maximize viability and minimize waste.\n\nSource: {{{source}}}\nDate: {{{date}}}\nQuality Metrics: {{{qualityMetrics}}}\n\nProvide detailed and actionable storage tips specific to the provided information, covering aspects such as temperature, handling, and monitoring. Focus on maximizing viability and minimizing waste for long-term storage.`,
});

const generateStorageTipsFlow = ai.defineFlow(
  {
    name: 'generateStorageTipsFlow',
    inputSchema: GenerateStorageTipsInputSchema,
    outputSchema: GenerateStorageTipsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
