import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
import type { JournalEntry } from './types';

type Response = JournalEntry[];
type Variables = void; // as react-query-kit is strongly typed, we need to specify the type of the variables as void in case we don't need them

export const useJournalEntries = createQuery<Response, Variables, AxiosError>({
  queryKey: ['journal-entries'],
  fetcher: () => {
    return client.get(`journal/entries`).then((response) => response.data.entries);
  },
});

// Legacy alias for backward compatibility
export const usePosts = useJournalEntries;
