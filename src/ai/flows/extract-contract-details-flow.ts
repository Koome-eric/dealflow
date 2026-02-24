'use server';
/**
 * @fileOverview A Genkit flow for extracting critical dates and key terms from a contract document.
 *
 * - extractContractDetails - A function that handles the contract details extraction process.
 * - ExtractContractDetailsInput - The input type for the extractContractDetails function.
 * - ExtractContractDetailsOutput - The return type for the extractContractDetails function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const ExtractContractDetailsInputSchema = z.object({
  contractDataUri: z
    .string()
    .describe(
      "A contract document, as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractContractDetailsInput = z.infer<typeof ExtractContractDetailsInputSchema>;

const DateStringSchema = z
  .string()
  .datetime()
  .nullable()
  .describe('The date in ISO 8601 format (YYYY-MM-DDTHH:mm:ssZ) or null if not found.');

const ExtractContractDetailsOutputSchema = z.object({
  closingDate: DateStringSchema.describe('The official closing date of the transaction.'),
  dueDiligenceDeadline: DateStringSchema.describe(
    "The deadline for the buyer's due diligence period."
  ),
  earnestMoneyDeadline: DateStringSchema.describe(
    'The deadline for depositing earnest money.'
  ),
  keyTerms: z
    .record(z.string(), z.string())
    .optional()
    .describe(
      'A dictionary of other important key terms and their values extracted from the contract. Examples: {"Property Address": "123 Main St", "Purchase Price": "$500,000"}'
    ),
});
export type ExtractContractDetailsOutput = z.infer<typeof ExtractContractDetailsOutputSchema>;

export async function extractContractDetails(
  input: ExtractContractDetailsInput
): Promise<ExtractContractDetailsOutput> {
  return extractContractDetailsFlow(input);
}

const extractContractDetailsPrompt = ai.definePrompt({
  name: 'extractContractDetailsPrompt',
  input: { schema: ExtractContractDetailsInputSchema },
  output: { schema: ExtractContractDetailsOutputSchema },
  prompt: `You are an expert real estate paralegal. Your task is to meticulously review the provided contract document and extract the following critical information:

1.  **Closing Date**: The date when the property ownership officially transfers. If not explicitly stated or unclear, return null.
2.  **Due Diligence Deadline**: The deadline by which the buyer must complete their inspections and investigations. If not explicitly stated or unclear, return null.
3.  **Earnest Money Deadline**: The deadline by which the earnest money must be deposited. If not explicitly stated or unclear, return null.
4.  **Key Terms**: Any other important terms or clauses in the contract that are relevant to the transaction, presented as a key-value pair dictionary. Examples might include "Property Address", "Purchase Price", "Seller Name", "Buyer Name", "Escrow Agent", etc. Only extract terms that are clearly defined and important.

Please return the dates in ISO 8601 format (e.g., "YYYY-MM-DDTHH:mm:ssZ") and ensure they are nullable if not found.

Contract Document: {{media url=contractDataUri}}`,
});

const extractContractDetailsFlow = ai.defineFlow(
  {
    name: 'extractContractDetailsFlow',
    inputSchema: ExtractContractDetailsInputSchema,
    outputSchema: ExtractContractDetailsOutputSchema,
  },
  async (input) => {
    const { output } = await extractContractDetailsPrompt(input);
    return output!;
  }
);
