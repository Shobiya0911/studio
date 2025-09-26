'use server';

/**
 * @fileOverview AI-assisted semen dose quality assessment flow.
 *
 * - assessSemenDoseQuality - A function that handles the semen dose quality assessment process.
 * - AssessSemenDoseQualityInput - The input type for the assessSemenDoseQuality function.
 * - AssessSemenDoseQualityOutput - The return type for the assessSemenDoseQuality function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssessSemenDoseQualityInputSchema = z.object({
  imageDataUri: z
    .string()
    .describe(
      'A photo of a semen dose, as a data URI that must include a MIME type and use Base64 encoding. Expected format: \'data:<mimetype>;base64,<encoded_data>\'.' // Corrected typo here
    ),
  semenDetails: z
    .string()
    .describe('The description of the semen dose, including source, date, and any available quality metrics.'),
});
export type AssessSemenDoseQualityInput = z.infer<typeof AssessSemenDoseQualityInputSchema>;

const AssessSemenDoseQualityOutputSchema = z.object({
  qualityAssessment: z.object({
    viability: z.string().describe('The viability of the semen dose (e.g., high, medium, low).'),
    anomalies: z.string().describe('Any anomalies detected in the semen dose.'),
    recommendations: z.string().describe('Recommendations for improving storage practices.'),
  }),
});
export type AssessSemenDoseQualityOutput = z.infer<typeof AssessSemenDoseQualityOutputSchema>;

export async function assessSemenDoseQuality(input: AssessSemenDoseQualityInput): Promise<AssessSemenDoseQualityOutput> {
  return assessSemenDoseQualityFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assessSemenDoseQualityPrompt',
  input: {schema: AssessSemenDoseQualityInputSchema},
  output: {schema: AssessSemenDoseQualityOutputSchema},
  prompt: `You are an expert in assessing the quality and viability of semen doses.

You will use the provided information, including a description and an image of the semen dose, to determine its quality, identify any anomalies, and provide recommendations for improving storage practices.

Semen Dose Details: {{{semenDetails}}}
Image: {{media url=imageDataUri}}

Based on the image and details, provide a quality assessment including viability, anomalies, and recommendations.
`,
});

const assessSemenDoseQualityFlow = ai.defineFlow(
  {
    name: 'assessSemenDoseQualityFlow',
    inputSchema: AssessSemenDoseQualityInputSchema,
    outputSchema: AssessSemenDoseQualityOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
