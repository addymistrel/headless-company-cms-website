import { createClient } from 'next-sanity';

import { SANITY_API_VERSION, SANITY_DATASET, SANITY_PROJECT_ID } from '@/lib/cms/cms-config';

export type SanityClient = ReturnType<typeof createClient>;

let sanityClient: SanityClient | undefined;

export function getSanityClient(): SanityClient {
  if (sanityClient) {
    return sanityClient;
  }

  sanityClient = createClient({
    projectId: SANITY_PROJECT_ID,
    dataset: SANITY_DATASET,
    apiVersion: SANITY_API_VERSION,
    useCdn: false,
    perspective: 'published',
  });

  return sanityClient;
}
