
'use server';
/**
 * @fileOverview A Genkit flow for automatically generating a tailored task checklist based on high-level deal characteristics.
 *
 * - generateTransactionChecklist - A function that generates the task checklist.
 * - GenerateTransactionChecklistInput - The input type for the generateTransactionChecklist function.
 * - GenerateTransactionChecklistOutput - The return type for the generateTransactionChecklist function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CriticalDatesSchema = z.object({
  listingDate: z.string().describe('The listing date of the property (YYYY-MM-DD).'),
  bindingDate: z.string().describe('The binding date of the contract (YYYY-MM-DD).'),
  closingDate: z.string().describe('The estimated closing date of the transaction (YYYY-MM-DD).'),
  dueDiligenceDeadline: z.string().describe('The due diligence deadline (YYYY-MM-DD).'),
  earnestMoneyDeadline: z.string().describe('The earnest money deposit deadline (YYYY-MM-DD).'),
  appraisalDeadline: z.string().nullable().describe('The appraisal deadline (YYYY-MM-DD), can be null.'),
});

const GenerateTransactionChecklistInputSchema = z.object({
  dealType: z.enum(['cash', 'financing']).describe('The type of deal.'),
  propertyType: z.enum(['residential', 'commercial']).describe('The type of property.'),
  transactionContext: z.string().describe('A free-form description of the transaction, e.g., "30-day quick closing", "standard sale".'),
  criticalDates: CriticalDatesSchema.describe('Key dates for the transaction to help set task deadlines.'),
});
export type GenerateTransactionChecklistInput = z.infer<typeof GenerateTransactionChecklistInputSchema>;

const TaskSchema = z.object({
  title: z.string().describe('The title of the task.'),
  description: z.string().describe('A detailed description of the task.'),
  offsetFromDate: z.object({
    dateReference: z.enum([
      'listingDate',
      'bindingDate',
      'closingDate',
      'dueDiligenceDeadline',
      'earnestMoneyDeadline',
      'appraisalDeadline',
    ]).describe('The critical date this task\'s deadline is relative to.'),
    offsetDays: z.number().describe('Number of days offset from the dateReference. Positive for days AFTER the date, negative for days BEFORE the date.'),
  }).describe('Describes how the task\'s due date is calculated relative to a critical transaction date.'),
  assignedRole: z.enum([
    'Seller',
    'Buyer',
    'Listing Agent',
    'Buyer Agent',
    'Attorney',
    'Coordinator',
  ]).describe('The role responsible for completing this task.'),
});

const GenerateTransactionChecklistOutputSchema = z.object({
  tasks: z.array(TaskSchema).describe('A tailored list of tasks for the transaction, with suggested due dates and assigned roles.'),
});
export type GenerateTransactionChecklistOutput = z.infer<typeof GenerateTransactionChecklistOutputSchema>;

export async function generateTransactionChecklist(input: GenerateTransactionChecklistInput): Promise<GenerateTransactionChecklistOutput> {
  return generateTransactionChecklistFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateTransactionChecklistPrompt',
  input: { schema: GenerateTransactionChecklistInputSchema },
  output: { schema: GenerateTransactionChecklistOutputSchema },
  prompt: `You are an AI assistant specialized in real estate transaction management. Your task is to generate a concise and tailored task checklist for a real estate transaction.

Consider the following details:
Deal Type: {{{dealType}}}
Property Type: {{{propertyType}}}
Transaction Context: {{{transactionContext}}}

Critical Dates for reference:
- Listing Date: {{{criticalDates.listingDate}}}
- Binding Date: {{{criticalDates.bindingDate}}}
- Closing Date: {{{criticalDates.closingDate}}}
- Due Diligence Deadline: {{{criticalDates.dueDiligenceDeadline}}}
- Earnest Money Deadline: {{{criticalDates.earnestMoneyDeadline}}}
- Appraisal Deadline: {{{criticalDates.appraisalDeadline}}}

When creating tasks:
1.  Generate exactly 5-8 essential tasks that are critical for this specific deal type.
2.  Assign each task a 'title' and 'description'.
3.  Specify 'offsetFromDate.dateReference' using one of the exact names provided above.
4.  Specify 'offsetFromDate.offsetDays' (negative for before, positive for after).
5.  Assign to a role: 'Seller', 'Buyer', 'Listing Agent', 'Buyer Agent', 'Attorney', 'Coordinator'.

Example:
{
  "title": "Review Earnest Money Receipt",
  "description": "Ensure the escrow agent has confirmed receipt of EM.",
  "offsetFromDate": {
    "dateReference": "earnestMoneyDeadline",
    "offsetDays": 1
  },
  "assignedRole": "Coordinator"
}

Keep descriptions brief and professional.`,
});

const generateTransactionChecklistFlow = ai.defineFlow(
  {
    name: 'generateTransactionChecklistFlow',
    inputSchema: GenerateTransactionChecklistInputSchema,
    outputSchema: GenerateTransactionChecklistOutputSchema,
  },
  async (input) => {
    const {output} = await prompt(input);
    if (!output) {
      throw new Error('Failed to generate task checklist.');
    }
    return output;
  }
);
