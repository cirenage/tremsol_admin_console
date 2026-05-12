import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-reports-flow.ts';
import '@/ai/flows/ai-generate-product-description-flow.ts';
import '@/ai/flows/ai-generate-marketing-content.ts';