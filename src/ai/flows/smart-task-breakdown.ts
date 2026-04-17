'use server';
/**
 * @fileOverview An AI agent that assists users by suggesting ways to break down larger, complex tasks into smaller, more manageable sub-tasks.
 *
 * - smartTaskBreakdown - A function that handles the task breakdown process.
 * - SmartTaskBreakdownInput - The input type for the smartTaskBreakdown function.
 * - SmartTaskBreakdownOutput - The return type for the smartTaskBreakdown function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SmartTaskBreakdownInputSchema = z.object({
  task: z
    .string()
    .describe('The larger, complex task that needs to be broken down.'),
});
export type SmartTaskBreakdownInput = z.infer<
  typeof SmartTaskBreakdownInputSchema
>;

const SmartTaskBreakdownOutputSchema = z.object({
  subTasks: z
    .array(z.string())
    .describe('A list of smaller, actionable sub-tasks derived from the main task.'),
});
export type SmartTaskBreakdownOutput = z.infer<
  typeof SmartTaskBreakdownOutputSchema
>;

export async function smartTaskBreakdown(
  input: SmartTaskBreakdownInput
): Promise<SmartTaskBreakdownOutput> {
  return smartTaskBreakdownFlow(input);
}

const prompt = ai.definePrompt({
  name: 'smartTaskBreakdownPrompt',
  input: {schema: SmartTaskBreakdownInputSchema},
  output: {schema: SmartTaskBreakdownOutputSchema},
  prompt: `You are an AI assistant designed to help users break down complex tasks into smaller, more manageable sub-tasks.
The user will provide a complex task. Your goal is to generate a list of 5 to 10 actionable, clear, and distinct sub-tasks that, when completed, will achieve the main task.
Each sub-task should be a single, concise sentence, and presented in a logical order.

Main Task: {{{task}}}

Please provide the sub-tasks in a JSON array format, for example:
{
  "subTasks": [
    "Sub-task 1",
    "Sub-task 2",
    "Sub-task 3"
  ]
}`,
});

const smartTaskBreakdownFlow = ai.defineFlow(
  {
    name: 'smartTaskBreakdownFlow',
    inputSchema: SmartTaskBreakdownInputSchema,
    outputSchema: SmartTaskBreakdownOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    return output!;
  }
);
