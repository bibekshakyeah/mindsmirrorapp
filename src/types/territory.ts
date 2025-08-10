// Territory-specific utility types and hooks
// This file contains types that depend on the main territory types from api/posts/types.ts

import type {
  Territory,
  TerritoryCategory,
  TerritoryVisibility,
  TerritoryMarker,
  TerritorySession,
  TerritoryInsight,
  TerritoryStats,
  TerritoryChallenge,
  UserTerritoryChallenge,
  TerritoryExportData,
  LocationCoordinates,
  MoodScale,
  EmotionType,
  EnergyLevel,
} from '../api/posts/types';
import type { DateRange, SortOrder, AnalyticsTimeframe, ExportRequest } from './index';

// Filter and search types
export type TerritoryFilterParams = {
  categories?: TerritoryCategory[];
  visibility?: TerritoryVisibility[];
  dateRange?: DateRange;
  moodRange?: {
    min: MoodScale;
    max: MoodScale;
  };
  tags?: string[];
  location?: {
    center: LocationCoordinates;
    radius: number; // in kilometers
  };
  isArchived?: boolean;
  hasMarkers?: boolean;
  visitedAfter?: string;
  ratingRange?: {
    min: MoodScale;
    max: MoodScale;
  };
};

export type TerritorySortField = 
  | 'createdAt' 
  | 'lastVisitDate' 
  | 'totalVisits' 
  | 'averageMood' 
  | 'personalRating' 
  | 'name' 
  | 'distance';

export type TerritorySearchParams = {
  query?: string;
  sortBy?: TerritorySortField;
  sortOrder?: SortOrder;
  filter?: TerritoryFilterParams;
  page?: number;
  limit?: number;
};

// Form data types
export type TerritoryFormData = {
  name: string;
  description?: string;
  category: TerritoryCategory;
  coordinates: LocationCoordinates;
  radius: number;
  visibility: TerritoryVisibility;
  personalRating?: MoodScale;
  reminderEnabled: boolean;
  customIcon?: string;
  color?: string;
  tags: string[];
};

export type TerritoryMarkerFormData = {
  coordinates: LocationCoordinates;
  emotions: EmotionType[];
  moodAtMarking: MoodScale;
  energyLevel: EnergyLevel;
  notes?: string;
  photos?: File[]; // For form uploads
  tags: string[];
  isSignificant: boolean;
};

export type TerritorySessionFormData = {
  type: 'exploration' | 'claiming' | 'revisit' | 'guided-discovery';
  goalTerritoriesCount?: number;
  plannedRoute?: LocationCoordinates[];
  moodBefore?: MoodScale;
  energyBefore?: EnergyLevel;
  sessionNotes?: string;
  companionType?: 'solo' | 'friends' | 'family' | 'group';
  challengeId?: string;
};

// Validation error types
export type TerritoryValidationErrors = {
  name?: string[];
  coordinates?: string[];
  radius?: string[];
  category?: string[];
  visibility?: string[];
};

export type TerritoryMarkerValidationErrors = {
  coordinates?: string[];
  emotions?: string[];
  moodAtMarking?: string[];
  energyLevel?: string[];
};

// Hook return types
export type UseTerritoryReturn = {
  territories: Territory[];
  currentTerritory: Territory | null;
  loading: boolean;
  error: string | null;
  createTerritory: (data: TerritoryFormData) => Promise<Territory>;
  updateTerritory: (id: string, data: Partial<TerritoryFormData>) => Promise<Territory>;
  deleteTerritory: (id: string) => Promise<void>;
  archiveTerritory: (id: string) => Promise<void>;
  unarchiveTerritory: (id: string) => Promise<void>;
  addMarker: (territoryId: string, data: TerritoryMarkerFormData) => Promise<TerritoryMarker>;
  removeMarker: (markerId: string) => Promise<void>;
  searchTerritories: (params: TerritorySearchParams) => Promise<Territory[]>;
  getTerritoriesNearby: (location: LocationCoordinates, radius: number) => Promise<Territory[]>;
  refresh: () => Promise<void>;
};

export type UseTerritorySessionReturn = {
  currentSession: TerritorySession | null;
  sessions: TerritorySession[];
  loading: boolean;
  error: string | null;
  startSession: (data: TerritorySessionFormData) => Promise<TerritorySession>;
  pauseSession: () => Promise<void>;
  resumeSession: () => Promise<void>;
  endSession: (moodAfter?: MoodScale, energyAfter?: EnergyLevel) => Promise<TerritorySession>;
  abandonSession: () => Promise<void>;
  addSessionMarker: (data: TerritoryMarkerFormData) => Promise<TerritoryMarker>;
  updateRoute: (coordinates: LocationCoordinates) => Promise<void>;
  getSessionHistory: (dateRange?: DateRange) => Promise<TerritorySession[]>;
};

export type UseTerritoryInsightsReturn = {
  insights: TerritoryInsight[];
  stats: TerritoryStats | null;
  loading: boolean;
  error: string | null;
  generateInsights: () => Promise<TerritoryInsight[]>;
  markInsightAsRead: (insightId: string) => Promise<void>;
  favoriteInsight: (insightId: string) => Promise<void>;
  getStatsForPeriod: (period: AnalyticsTimeframe) => Promise<TerritoryStats>;
  exportTerritoryData: (options: ExportRequest) => Promise<TerritoryExportData>;
};

export type UseTerritoryChallengesReturn = {
  availableChallenges: TerritoryChallenge[];
  activeChallenges: UserTerritoryChallenge[];
  completedChallenges: UserTerritoryChallenge[];
  loading: boolean;
  error: string | null;
  joinChallenge: (challengeId: string) => Promise<UserTerritoryChallenge>;
  abandonChallenge: (challengeId: string, reason?: string) => Promise<void>;
  updateProgress: (challengeId: string, progress: Partial<UserTerritoryChallenge['progress']>) => Promise<void>;
  getChallengeLeaderboard: (challengeId: string) => Promise<Array<{
    userId: string;
    progress: UserTerritoryChallenge['progress'];
    rank: number;
  }>>;
};

// Map and location utility types
export type MapRegion = {
  latitude: number;
  longitude: number;
  latitudeDelta: number;
  longitudeDelta: number;
};

export type TerritoryMapMarker = {
  id: string;
  coordinate: LocationCoordinates;
  title: string;
  description?: string;
  category: TerritoryCategory;
  color: string;
  isVisited: boolean;
  lastVisited?: string;
  mood?: MoodScale;
};

export type RoutePoint = LocationCoordinates & {
  timestamp: string;
  accuracy?: number;
  speed?: number;
  heading?: number;
};

export type GeofenceEvent = {
  type: 'enter' | 'exit';
  territoryId: string;
  territory: Territory;
  coordinates: LocationCoordinates;
  timestamp: string;
  accuracy?: number;
};

// Notification types for territory features
export type TerritoryNotificationType = 
  | 'nearby-territory'
  | 'territory-reminder'
  | 'challenge-progress'
  | 'new-insight'
  | 'streak-milestone'
  | 'social-activity';

export type TerritoryNotification = {
  id: string;
  type: TerritoryNotificationType;
  title: string;
  message: string;
  data?: {
    territoryId?: string;
    challengeId?: string;
    insightId?: string;
    coordinates?: LocationCoordinates;
  };
  isRead: boolean;
  createdAt: string;
  scheduledFor?: string;
};

// Activity and analytics types
export type TerritoryActivity = {
  id: string;
  userId: string;
  type: 'created' | 'visited' | 'marked' | 'shared' | 'completed_challenge' | 'earned_insight';
  entityId: string; // territory, marker, or challenge ID
  description: string;
  timestamp: string;
  metadata?: Record<string, unknown>;
};

export type TerritoryHeatmapPoint = LocationCoordinates & {
  weight: number; // 0-1, based on visit frequency and mood
  category: TerritoryCategory;
  moodAverage: number;
};

export type TerritoryRoute = {
  id: string;
  name: string;
  description?: string;
  path: LocationCoordinates[];
  territories: string[]; // territory IDs along the route
  difficulty: 'easy' | 'moderate' | 'hard';
  estimatedDuration: number; // in minutes
  estimatedDistance: number; // in kilometers
  createdBy: string; // user ID
  tags: string[];
  rating: number; // 0-5 stars
  completionCount: number;
};

// Social and sharing types
export type TerritoryShare = {
  id: string;
  userId: string;
  territoryId: string;
  territory: Territory;
  message?: string;
  sharedAt: string;
  platform?: 'app' | 'social_media' | 'direct_link';
  visibility: 'friends' | 'community' | 'public';
  likes: number;
  comments: number;
};

export type TerritoryComment = {
  id: string;
  territoryId: string;
  userId: string;
  userDisplayName: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
  likes: number;
  replies?: TerritoryComment[];
  isEdited: boolean;
};

// Achievement and gamification types
export type TerritoryAchievementProgress = {
  achievementId: string;
  currentValue: number;
  targetValue: number;
  isCompleted: boolean;
  completedAt?: string;
  milestones: Array<{
    value: number;
    unlockedAt: string;
    reward?: string;
  }>;
};

export type TerritoryBadge = {
  id: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  category: TerritoryCategory | 'general';
  requirements: Record<string, unknown>;
  unlockedBy?: string; // user ID who unlocked it first
  totalUnlocks: number;
};

// Import/Export types
export type TerritoryImportData = {
  territories: Omit<Territory, 'id' | 'userId'>[];
  markers?: Omit<TerritoryMarker, 'id' | 'userId' | 'territoryId'>[];
  preserveIds?: boolean;
  mergeStrategy: 'replace' | 'merge' | 'append';
};

export type TerritoryBackupFormat = {
  version: string;
  exportedAt: string;
  userId: string;
  territories: Territory[];
  markers: TerritoryMarker[];
  sessions: TerritorySession[];
  insights: TerritoryInsight[];
  challenges: UserTerritoryChallenge[];
  stats: TerritoryStats;
  achievements: TerritoryAchievementProgress[];
  settings: {
    defaultVisibility: TerritoryVisibility;
    autoMarkNearby: boolean;
    reminderRadius: number;
    trackingEnabled: boolean;
  };
};