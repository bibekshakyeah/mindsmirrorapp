import type { AxiosError } from 'axios';
import { createMutation } from 'react-query-kit';

import { client } from '../common';
import type { JournalEntry, EmotionType, MoodScale, EnergyLevel } from './types';

type Variables = {
  title?: string;
  content: string;
  mood: MoodScale;
  emotions: EmotionType[];
  energyLevel: EnergyLevel;
  tags: string[];
  isPrivate: boolean;
  weather?: string;
  location?: string;
};
type Response = JournalEntry;

export const useAddJournalEntry = createMutation<Response, Variables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'journal/entries',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});

// Legacy alias for backward compatibility
export const useAddPost = useAddJournalEntry;
