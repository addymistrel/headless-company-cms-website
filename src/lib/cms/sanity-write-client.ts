import { createClient } from 'next-sanity';

import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from '@/lib/cms/cms-config';
import type { SanityClient } from '@/lib/cms/sanity-client';

let sanityWriteClient: SanityClient | undefined;

export function isWriteClientConfigured(): boolean {
  return Boolean(process.env.SANITY_API_WRITE_TOKEN);
}

export function getSanityWriteClient(): SanityClient {
  if (sanityWriteClient) {
    return sanityWriteClient;
  }

  sanityWriteClient = createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    token: process.env.SANITY_API_WRITE_TOKEN,
    useCdn: false,
    perspective: 'raw',
  });

  return sanityWriteClient;
}
