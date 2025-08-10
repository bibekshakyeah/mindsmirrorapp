import type { AxiosError } from 'axios';
import { createMutation, createQuery } from 'react-query-kit';

import { client } from '../common';
import type { ReflectionEntry, ReflectionPrompt, ReflectionCategory } from './types';

// Add reflection entry
type AddReflectionEntryVariables = {
  promptId: string;
  response: string;
};

export const useAddReflectionEntry = createMutation<ReflectionEntry, AddReflectionEntryVariables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'reflections/entries',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});

// Update reflection entry
type UpdateReflectionEntryVariables = {
  id: string;
  response?: string;
  isBookmarked?: boolean;
};

export const useUpdateReflectionEntry = createMutation<ReflectionEntry, UpdateReflectionEntryVariables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: `reflections/entries/${variables.id}`,
      method: 'PATCH',
      data: {
        response: variables.response,
        isBookmarked: variables.isBookmarked,
      },
    }).then((response) => response.data),
});

// Get reflection entries
type GetReflectionEntriesVariables = {
  category?: ReflectionCategory;
  isBookmarked?: boolean;
  startDate?: string;
  endDate?: string;
  limit?: number;
};

export const useReflectionEntries = createQuery<ReflectionEntry[], GetReflectionEntriesVariables, AxiosError>({
  queryKey: ['reflection-entries'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    if (variables?.category) params.append('category', variables.category);
    if (variables?.isBookmarked !== undefined) params.append('isBookmarked', variables.isBookmarked.toString());
    if (variables?.startDate) params.append('startDate', variables.startDate);
    if (variables?.endDate) params.append('endDate', variables.endDate);
    if (variables?.limit) params.append('limit', variables.limit.toString());
    
    return client
      .get(`reflections/entries?${params.toString()}`)
      .then((response) => response.data.entries);
  },
});

// Get single reflection entry
type GetReflectionEntryVariables = { id: string };

export const useReflectionEntry = createQuery<ReflectionEntry, GetReflectionEntryVariables, AxiosError>({
  queryKey: ['reflection-entry'],
  fetcher: (variables) => {
    return client
      .get(`reflections/entries/${variables.id}`)
      .then((response) => response.data);
  },
});

// Get reflection prompts
type GetReflectionPromptsVariables = {
  category?: ReflectionCategory;
  isActive?: boolean;
};

export const useReflectionPrompts = createQuery<ReflectionPrompt[], GetReflectionPromptsVariables, AxiosError>({
  queryKey: ['reflection-prompts'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    if (variables?.category) params.append('category', variables.category);
    if (variables?.isActive !== undefined) params.append('isActive', variables.isActive.toString());
    
    return client
      .get(`reflections/prompts?${params.toString()}`)
      .then((response) => response.data.prompts);
  },
});

// Get daily reflection prompt
export const useDailyReflectionPrompt = createQuery<ReflectionPrompt, void, AxiosError>({
  queryKey: ['daily-reflection-prompt'],
  fetcher: () => {
    return client
      .get('reflections/prompts/daily')
      .then((response) => response.data);
  },
});