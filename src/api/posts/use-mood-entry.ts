import type { AxiosError } from 'axios';
import { createMutation, createQuery } from 'react-query-kit';

import { client } from '../common';
import type { MoodEntry, EmotionType, MoodScale, EnergyLevel } from './types';

// Add mood entry
type AddMoodVariables = {
  mood: MoodScale;
  energyLevel: EnergyLevel;
  emotions: EmotionType[];
  notes?: string;
  triggers?: string[];
  activities?: string[];
};

export const useAddMoodEntry = createMutation<MoodEntry, AddMoodVariables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'mood/entries',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});

// Get mood entries
type GetMoodEntriesVariables = {
  startDate?: string;
  endDate?: string;
  limit?: number;
};

export const useMoodEntries = createQuery<MoodEntry[], GetMoodEntriesVariables, AxiosError>({
  queryKey: ['mood-entries'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    if (variables?.startDate) params.append('startDate', variables.startDate);
    if (variables?.endDate) params.append('endDate', variables.endDate);
    if (variables?.limit) params.append('limit', variables.limit.toString());
    
    return client
      .get(`mood/entries?${params.toString()}`)
      .then((response) => response.data.entries);
  },
});

// Get single mood entry
type GetMoodEntryVariables = { id: string };

export const useMoodEntry = createQuery<MoodEntry, GetMoodEntryVariables, AxiosError>({
  queryKey: ['mood-entry'],
  fetcher: (variables) => {
    return client
      .get(`mood/entries/${variables.id}`)
      .then((response) => response.data);
  },
});