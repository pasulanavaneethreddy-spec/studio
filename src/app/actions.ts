'use server';

import { generateMustangHistory, GenerateMustangHistoryInput } from '@/ai/flows/generate-mustang-history';

export async function getHistoryAction(input: GenerateMustangHistoryInput) {
  try {
    const output = await generateMustangHistory(input);
    return { success: true, history: output.history };
  } catch (error) {
    console.error(error);
    return { success: false, error: 'Failed to generate history. Please try again.' };
  }
}
