import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
import type { JournalEntry } from './types';

type Variables = { id: string };
type Response = JournalEntry;

export const useJournalEntry = createQuery<Response, Variables, AxiosError>({
  queryKey: ['journal-entries'],
  fetcher: (variables) => {
    return client
      .get(`journal/entries/${variables.id}`)
      .then((response) => response.data);
  },
});

// Legacy alias for backward compatibility
export const usePost = useJournalEntry;
