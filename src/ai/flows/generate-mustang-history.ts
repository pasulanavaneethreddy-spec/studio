'use server';

/**
 * @fileOverview Generates historical information about the Mustang car.
 *
 * - generateMustangHistory - A function that generates historical information about the Mustang.
 * - GenerateMustangHistoryInput - The input type for the generateMustangHistory function.
 * - GenerateMustangHistoryOutput - The return type for the generateMustangHistory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMustangHistoryInputSchema = z.object({
  model: z.string().describe('The Mustang model to get history for.'),
});
export type GenerateMustangHistoryInput = z.infer<typeof GenerateMustangHistoryInputSchema>;

const GenerateMustangHistoryOutputSchema = z.object({
  history: z.string().describe('Detailed historical information about the Mustang model.'),
});
export type GenerateMustangHistoryOutput = z.infer<typeof GenerateMustangHistoryOutputSchema>;

export async function generateMustangHistory(input: GenerateMustangHistoryInput): Promise<GenerateMustangHistoryOutput> {
  return generateMustangHistoryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateMustangHistoryPrompt',
  input: {schema: GenerateMustangHistoryInputSchema},
  output: {schema: GenerateMustangHistoryOutputSchema},
  prompt: `You are an expert on the Ford Mustang.  Provide a detailed history of the {{{model}}} model, including specifications and key milestones.`,
});

const generateMustangHistoryFlow = ai.defineFlow(
  {
    name: 'generateMustangHistoryFlow',
    inputSchema: GenerateMustangHistoryInputSchema,
    outputSchema: GenerateMustangHistoryOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
