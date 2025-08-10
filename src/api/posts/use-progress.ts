import type { AxiosError } from 'axios';
import { createQuery } from 'react-query-kit';

import { client } from '../common';
import type { UserProgress, MoodPattern, UserInsight, AnalyticsTimeframe } from '../../types';

// Get user progress
export const useUserProgress = createQuery<UserProgress, void, AxiosError>({
  queryKey: ['user-progress'],
  fetcher: () => {
    return client
      .get('progress')
      .then((response) => response.data);
  },
});

// Get mood patterns
type GetMoodPatternsVariables = {
  period: 'week' | 'month' | 'quarter';
};

export const useMoodPatterns = createQuery<MoodPattern[], GetMoodPatternsVariables, AxiosError>({
  queryKey: ['mood-patterns'],
  fetcher: (variables) => {
    return client
      .get(`analytics/mood-patterns?period=${variables.period}`)
      .then((response) => response.data.patterns);
  },
});

// Get user insights
type GetUserInsightsVariables = {
  unreadOnly?: boolean;
  limit?: number;
};

export const useUserInsights = createQuery<UserInsight[], GetUserInsightsVariables, AxiosError>({
  queryKey: ['user-insights'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    if (variables?.unreadOnly !== undefined) params.append('unreadOnly', variables.unreadOnly.toString());
    if (variables?.limit) params.append('limit', variables.limit.toString());
    
    return client
      .get(`insights?${params.toString()}`)
      .then((response) => response.data.insights);
  },
});

// Get analytics
type GetAnalyticsVariables = {
  timeframe: AnalyticsTimeframe;
  type?: 'mood' | 'activity' | 'all';
};

export const useAnalytics = createQuery<any, GetAnalyticsVariables, AxiosError>({
  queryKey: ['analytics'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    params.append('timeframe', variables.timeframe);
    if (variables.type) params.append('type', variables.type);
    
    return client
      .get(`analytics?${params.toString()}`)
      .then((response) => response.data);
  },
});

// Get weekly report
type GetWeeklyReportVariables = {
  weekOf?: string; // ISO date string, defaults to current week
};

export const useWeeklyReport = createQuery<any, GetWeeklyReportVariables, AxiosError>({
  queryKey: ['weekly-report'],
  fetcher: (variables) => {
    const params = new URLSearchParams();
    if (variables?.weekOf) params.append('weekOf', variables.weekOf);
    
    return client
      .get(`reports/weekly?${params.toString()}`)
      .then((response) => response.data);
  },
});