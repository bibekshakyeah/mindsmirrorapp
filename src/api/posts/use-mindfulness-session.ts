import type { AxiosError } from 'axios';
import { createMutation, createQuery } from 'react-query-kit';

import { client } from '../common';
import type { MindfulnessSession, MindfulnessType, MoodScale } from './types';

// Add mindfulness session
type AddMindfulnessSessionVariables = {
  type: MindfulnessType;
  duration: number;
  techniques: string[];
  rating?: MoodScale;
  notes?: string;
  guidedSession?: {
    id: string;
    title: string;
    instructor?: string;
  };
};

export const useAddMindfulnessSession = createMutation<MindfulnessSession, AddMindfulnessSessionVariables, AxiosError>({
  mutationFn: async (variables) =>
    client({
      url: 'mindfulness/sessions',
      method: 'POST',
      data: variables,
    }).then((response) => response.data),
});

// Get mindfulness sessions
type GetMindfulnessSessionsVariables = {
  type?: MindfulnessType;
  startDate?: string;
  endDate?: string;
  limit?: number;
};

export const useMindfulnessSessions = createQuery<MindfulnessSession[], GetMindfulnessSessionsVariables, AxiosError>({
  queryKey: ['mindfulness-sessions'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    if (variables?.type) params.append('type', variables.type);
    if (variables?.startDate) params.append('startDate', variables.startDate);
    if (variables?.endDate) params.append('endDate', variables.endDate);
    if (variables?.limit) params.append('limit', variables.limit.toString());
    
    return client
      .get(`mindfulness/sessions?${params.toString()}`)
      .then((response) => response.data.sessions);
  },
});

// Get single mindfulness session
type GetMindfulnessSessionVariables = { id: string };

export const useMindfulnessSession = createQuery<MindfulnessSession, GetMindfulnessSessionVariables, AxiosError>({
  queryKey: ['mindfulness-session'],
  fetcher: (variables) => {
    return client
      .get(`mindfulness/sessions/${variables.id}`)
      .then((response) => response.data);
  },
});

// Get mindfulness techniques
type GetMindfulnessTechniquesVariables = {
  type?: MindfulnessType;
};

export const useMindfulnessTechniques = createQuery<any[], GetMindfulnessTechniquesVariables, AxiosError>({
  queryKey: ['mindfulness-techniques'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    if (variables?.type) params.append('type', variables.type);
    
    return client
      .get(`mindfulness/techniques?${params.toString()}`)
      .then((response) => response.data.techniques);
  },
});