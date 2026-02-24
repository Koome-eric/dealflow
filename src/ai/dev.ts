import { config } from 'dotenv';
config();

import '@/ai/flows/extract-contract-details-flow.ts';
import '@/ai/flows/generate-transaction-checklist-flow.ts';
import '@/ai/flows/compose-transaction-email-flow.ts';