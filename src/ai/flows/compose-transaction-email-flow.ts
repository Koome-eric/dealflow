'use server';
/**
 * @fileOverview This file implements a Genkit flow for drafting context-aware emails related to real estate transactions.
 * It takes a transaction ID and recipient role, fetches transaction details, and uses an AI model to generate a professional email draft.
 *
 * - composeTransactionEmail - A function that handles the email drafting process.
 * - ComposeTransactionEmailInput - The input type for the composeTransactionEmail function.
 * - ComposeTransactionEmailOutput - The return type for the composeTransactionEmail function.
 */

import {z} from 'genkit';

const ComposeTransactionEmailInputSchema = z.object({
  transactionId: z.string().describe('The ID of the transaction for which to compose an email.'),
  recipientRole:
    z.string().describe(
      'The role of the recipient (e.g., Buyer, Seller, Listing Agent, Buyer Agent, Attorney, Coordinator).'
    ),
});
export type ComposeTransactionEmailInput = z.infer<typeof ComposeTransactionEmailInputSchema>;

const ComposeTransactionEmailOutputSchema = z.object({
  emailSubject: z.string().describe('The subject line of the drafted email.'),
  emailBody: z.string().describe('The main body content of the drafted email.'),
});
export type ComposeTransactionEmailOutput = z.infer<typeof ComposeTransactionEmailOutputSchema>;

// Mock function to simulate fetching transaction details from a service (e.g., Firestore)
interface TransactionDetails {
  id: string;
  propertyAddress: string;
  propertyName?: string;
  dealType: 'cash' | 'financing' | 'other';
  listingDate: string; // ISO date string
  bindingDate: string; // ISO date string
  closingDate: string; // ISO date string
  dueDiligenceDeadline: string; // ISO date string
  earnestMoneyDeadline: string; // ISO date string
  appraisalDeadline?: string; // ISO date string, nullable
  status: 'active' | 'closed' | 'cancelled';
  ghlOpportunityId?: string;
  createdBy: string;
  createdAt: string; // ISO date string
}

async function getTransactionDetails(transactionId: string): Promise<TransactionDetails | null> {
  // In a real application, this would fetch data from Firestore or a backend service.
  // For this Genkit flow, we simulate fetching a transaction.
  console.log(`Simulating fetching details for transaction ID: ${transactionId}`);
  // Return a mock transaction object
  return {
    id: transactionId,
    propertyAddress: '123 Elm Street, Springfield, IL 62701',
    propertyName: 'Greenwood Estate',
    dealType: 'financing',
    listingDate: '2023-10-01',
    bindingDate: '2023-10-15',
    closingDate: '2023-12-20',
    dueDiligenceDeadline: '2023-10-25',
    earnestMoneyDeadline: '2023-10-18',
    appraisalDeadline: '2023-11-10',
    status: 'active',
    createdBy: 'agent@example.com',
    createdAt: '2023-09-28T10:00:00Z',
  };
}

// Internal schema for the prompt, combining input and fetched data
const DraftEmailPromptInputSchema = z.object({
  recipientRole: ComposeTransactionEmailInputSchema.shape.recipientRole,
  transactionDetails: z.object({
    propertyAddress: z.string(),
    dealType: z.string(),
    status: z.string(),
    listingDate: z.string(),
    bindingDate: z.string(),
    closingDate: z.string(),
    dueDiligenceDeadline: z.string(),
    earnestMoneyDeadline: z.string(),
    appraisalDeadline: z.string().optional().nullable(),
  }),
});
type DraftEmailPromptInput = z.infer<typeof DraftEmailPromptInputSchema>;

const composeTransactionEmailPrompt = ai.definePrompt({
  name: 'composeTransactionEmailPrompt',
  input: {schema: DraftEmailPromptInputSchema},
  output: {schema: ComposeTransactionEmailOutputSchema},
  prompt: `You are an AI assistant specialized in drafting professional real estate emails.\nYour task is to generate a concise and accurate email based on the provided transaction details and the recipient's role.\n\nConsider the following information:\nRecipient Role: {{{recipientRole}}}\nTransaction Status: {{{transactionDetails.status}}}\nProperty Address: {{{transactionDetails.propertyAddress}}}\nDeal Type: {{{transactionDetails.dealType}}}\nListing Date: {{{transactionDetails.listingDate}}}\nBinding Date: {{{transactionDetails.bindingDate}}}\nClosing Date: {{{transactionDetails.closingDate}}}\nDue Diligence Deadline: {{{transactionDetails.dueDiligenceDeadline}}}\nEarnest Money Deadline: {{{transactionDetails.earnestMoneyDeadline}}}\n{{#if transactionDetails.appraisalDeadline}}\nAppraisal Deadline: {{{transactionDetails.appraisalDeadline}}}\n{{/if}}\n\nDraft a professional email that is context-aware, relevant to the recipient's role, and provides appropriate updates, reminders, or requests based on the transaction's current status and upcoming dates.\nFor example:\n- If the recipient is a Buyer Agent and the Due Diligence Deadline is approaching, remind them to submit reports.\n- If the recipient is a Seller and the Closing Date is near, provide a closing readiness update.\n\nEnsure the tone is professional and friendly. Include a clear subject line.\n\nOutput your response as a JSON object with two fields: 'emailSubject' (string) and 'emailBody' (string).`,
  config: {
    safetySettings: [
      {
        category: 'HARM_CATEGORY_DANGEROUS_CONTENT',
        threshold: 'BLOCK_NONE', // Allow content that might discuss financial terms relevant to real estate.
      },
      {
        category: 'HARM_CATEGORY_HATE_SPEECH',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_SEXUALLY_EXPLICIT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
      {
        category: 'HARM_CATEGORY_HARASSMENT',
        threshold: 'BLOCK_ONLY_HIGH',
      },
    ],
  },
});

const composeTransactionEmailFlow = ai.defineFlow(
  {
    name: 'composeTransactionEmailFlow',
    inputSchema: ComposeTransactionEmailInputSchema,
    outputSchema: ComposeTransactionEmailOutputSchema,
  },
  async input => {
    const transactionDetails = await getTransactionDetails(input.transactionId);

    if (!transactionDetails) {
      throw new Error(`Transaction with ID ${input.transactionId} not found.`);
    }

    const promptInput: DraftEmailPromptInput = {
      recipientRole: input.recipientRole,
      transactionDetails: {
        propertyAddress: transactionDetails.propertyAddress,
        dealType: transactionDetails.dealType,
        status: transactionDetails.status,
        listingDate: transactionDetails.listingDate,
        bindingDate: transactionDetails.bindingDate,
        closingDate: transactionDetails.closingDate,
        dueDiligenceDeadline: transactionDetails.dueDiligenceDeadline,
        earnestMoneyDeadline: transactionDetails.earnestMoneyDeadline,
        appraisalDeadline: transactionDetails.appraisalDeadline,
      },
    };

    const {output} = await composeTransactionEmailPrompt(promptInput);
    if (!output) {
      throw new Error('Failed to generate email output.');
    }
    return output;
  }
);

export async function composeTransactionEmail(
  input: ComposeTransactionEmailInput
): Promise<ComposeTransactionEmailOutput> {
  return composeTransactionEmailFlow(input);
}
