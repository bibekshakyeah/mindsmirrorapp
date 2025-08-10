// Base types for emotions and moods
export type EmotionType = 
  | 'joy' 
  | 'sadness' 
  | 'anger' 
  | 'fear' 
  | 'surprise' 
  | 'disgust' 
  | 'love' 
  | 'gratitude' 
  | 'anxiety' 
  | 'excitement' 
  | 'contentment' 
  | 'frustration' 
  | 'hope' 
  | 'loneliness' 
  | 'pride' 
  | 'shame';

export type MoodScale = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10;

export type EnergyLevel = 
  | 'very-low' 
  | 'low' 
  | 'moderate' 
  | 'high' 
  | 'very-high';

// Journal Entry Types
export type JournalEntry = {
  id: string;
  userId: string;
  title?: string;
  content: string;
  mood: MoodScale;
  emotions: EmotionType[];
  energyLevel: EnergyLevel;
  tags: string[];
  createdAt: string; // ISO date string
  updatedAt: string; // ISO date string
  isPrivate: boolean;
  weather?: string;
  location?: string;
  attachments?: JournalAttachment[];
};

export type JournalAttachment = {
  id: string;
  type: 'image' | 'audio' | 'video';
  url: string;
  caption?: string;
};

// Mood Entry Types
export type MoodEntry = {
  id: string;
  userId: string;
  mood: MoodScale;
  energyLevel: EnergyLevel;
  emotions: EmotionType[];
  notes?: string;
  timestamp: string; // ISO date string
  triggers?: string[];
  activities?: string[];
};

// Mindfulness Session Types
export type MindfulnessType = 
  | 'meditation' 
  | 'breathing' 
  | 'body-scan' 
  | 'loving-kindness' 
  | 'mindful-walking' 
  | 'visualization' 
  | 'mantra' 
  | 'progressive-relaxation';

export type MindfulnessTechnique = {
  id: string;
  name: string;
  description: string;
  type: MindfulnessType;
};

export type MindfulnessSession = {
  id: string;
  userId: string;
  type: MindfulnessType;
  duration: number; // in minutes
  techniques: string[]; // technique IDs
  completedAt: string; // ISO date string
  rating?: MoodScale; // 1-10 how the session felt
  notes?: string;
  guidedSession?: {
    id: string;
    title: string;
    instructor?: string;
  };
};

// Reflection Types
export type ReflectionCategory = 
  | 'daily' 
  | 'weekly' 
  | 'monthly' 
  | 'gratitude' 
  | 'growth' 
  | 'relationships' 
  | 'goals' 
  | 'challenges' 
  | 'achievements';

export type ReflectionPrompt = {
  id: string;
  question: string;
  category: ReflectionCategory;
  isActive: boolean;
  createdAt: string;
};

export type ReflectionEntry = {
  id: string;
  userId: string;
  promptId: string;
  prompt: ReflectionPrompt;
  response: string;
  createdAt: string;
  updatedAt: string;
  isBookmarked: boolean;
};

// User Progress Types
export type StreakType = 
  | 'journaling' 
  | 'meditation' 
  | 'mood-tracking' 
  | 'reflection';

export type UserStreak = {
  type: StreakType;
  current: number;
  longest: number;
  lastActivity: string; // ISO date string
};

export type MoodPattern = {
  period: 'week' | 'month' | 'quarter';
  averageMood: number;
  mostCommonEmotions: EmotionType[];
  moodTrend: 'improving' | 'declining' | 'stable';
  data: Array<{
    date: string;
    mood: MoodScale;
    emotions: EmotionType[];
  }>;
};

export type InsightType = 
  | 'mood-trigger' 
  | 'emotional-pattern' 
  | 'activity-correlation' 
  | 'time-pattern' 
  | 'progress-milestone';

export type UserInsight = {
  id: string;
  type: InsightType;
  title: string;
  description: string;
  data: Record<string, unknown>; // Flexible data structure for different insight types
  generatedAt: string;
  isRead: boolean;
  confidence: number; // 0-1, how confident the system is in this insight
};

export type UserProgress = {
  userId: string;
  streaks: UserStreak[];
  totalJournalEntries: number;
  totalMindfulnessMinutes: number;
  totalMoodEntries: number;
  memberSince: string;
  lastActivity: string;
  moodPatterns: MoodPattern[];
  insights: UserInsight[];
  achievements: string[]; // achievement IDs
};

// Territory and Location Types for "Mark Your Territory" feature
export type LocationCoordinates = {
  latitude: number;
  longitude: number;
  altitude?: number;
  accuracy?: number; // GPS accuracy in meters
};

export type TerritoryCategory = 
  | 'peaceful-spot' 
  | 'energizing-location' 
  | 'reflection-area' 
  | 'meditation-space' 
  | 'inspiration-point' 
  | 'gratitude-corner' 
  | 'challenge-zone' 
  | 'memory-lane' 
  | 'custom';

export type TerritoryVisibility = 'private' | 'friends' | 'community' | 'public';

export type TerritoryMarker = {
  id: string;
  territoryId: string;
  userId: string;
  coordinates: LocationCoordinates;
  markedAt: string; // ISO date string
  emotions: EmotionType[];
  moodAtMarking: MoodScale;
  energyLevel: EnergyLevel;
  notes?: string;
  photos?: string[]; // Array of photo URLs/paths
  weatherCondition?: string;
  timeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  isSignificant: boolean; // User can mark special moments
  tags: string[];
};

export type Territory = {
  id: string;
  userId: string;
  name: string;
  description?: string;
  category: TerritoryCategory;
  coordinates: LocationCoordinates; // Center point of the territory
  radius: number; // Territory boundary radius in meters
  markers: TerritoryMarker[];
  createdAt: string;
  updatedAt: string;
  firstVisitDate: string;
  lastVisitDate: string;
  totalVisits: number;
  averageMood: number; // Calculated from all markers
  dominantEmotions: EmotionType[]; // Most common emotions felt here
  visibility: TerritoryVisibility;
  isArchived: boolean;
  personalRating: MoodScale; // How much user values this territory
  reminderEnabled: boolean; // Notify when nearby
  customIcon?: string;
  color?: string; // For map visualization
  tags: string[]; // Custom tags for searching and categorization
};

export type TerritorySessionStatus = 
  | 'planning' 
  | 'active' 
  | 'paused' 
  | 'completed' 
  | 'abandoned';

export type TerritorySession = {
  id: string;
  userId: string;
  type: 'exploration' | 'claiming' | 'revisit' | 'guided-discovery';
  status: TerritorySessionStatus;
  startTime: string; // ISO date string
  endTime?: string;
  plannedRoute?: LocationCoordinates[]; // Planned path
  actualRoute: LocationCoordinates[]; // GPS tracked path
  territoriesDiscovered: string[]; // Territory IDs
  markersCreated: string[]; // Marker IDs created during session
  totalDistance: number; // in kilometers
  duration: number; // in minutes
  steps: number;
  calories: number;
  averagePace?: number; // km/h
  goalTerritoriesCount?: number; // Target number to discover
  completedGoal: boolean;
  sessionNotes?: string;
  moodBefore?: MoodScale;
  moodAfter?: MoodScale;
  energyBefore?: EnergyLevel;
  energyAfter?: EnergyLevel;
  weatherCondition?: string;
  companionType?: 'solo' | 'friends' | 'family' | 'group';
  challengeId?: string; // If part of a challenge
  achievements: string[]; // Achievement IDs unlocked during session
};

export type TerritoryInsightType = 
  | 'mood-territory-correlation' 
  | 'favorite-categories' 
  | 'exploration-pattern' 
  | 'time-preference' 
  | 'seasonal-behavior' 
  | 'emotional-geography' 
  | 'comfort-zone-expansion';

export type TerritoryInsight = {
  id: string;
  userId: string;
  type: TerritoryInsightType;
  title: string;
  description: string;
  insights: string[];
  data: {
    territories?: Territory[];
    correlations?: Array<{
      factor: string;
      strength: number; // -1 to 1
      description: string;
    }>;
    trends?: Array<{
      period: string;
      metric: string;
      value: number;
      change: number; // percentage change
    }>;
    recommendations?: string[];
  };
  confidence: number; // 0-1
  generatedAt: string;
  isActionable: boolean;
  relatedChallengeId?: string;
  isRead: boolean;
  isFavorited: boolean;
};

export type TerritoryChallengeType = 
  | 'explorer' 
  | 'mood-mapper' 
  | 'distance-walker' 
  | 'category-collector' 
  | 'streak-builder' 
  | 'social-discoverer' 
  | 'mindful-wanderer';

export type TerritoryChallengeStatus = 
  | 'available' 
  | 'active' 
  | 'completed' 
  | 'expired' 
  | 'locked';

export type TerritoryChallengeReward = {
  type: 'badge' | 'insight' | 'feature-unlock' | 'customization';
  value: string;
  description: string;
};

export type TerritoryChallenge = {
  id: string;
  title: string;
  description: string;
  type: TerritoryChallengeType;
  difficulty: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  duration: number; // in days
  requirements: {
    territoriesCount?: number;
    categoriesRequired?: TerritoryCategory[];
    distanceTarget?: number; // in km
    moodThreshold?: MoodScale;
    streakDays?: number;
    specificConditions?: string[];
  };
  rewards: TerritoryChallengeReward[];
  startDate: string;
  endDate: string;
  maxParticipants?: number;
  currentParticipants: number;
  isRecurring: boolean;
  recurringPattern?: 'daily' | 'weekly' | 'monthly';
  prerequisiteChallenges?: string[];
  tags: string[];
};

export type UserTerritoryChallenge = {
  challengeId: string;
  challenge: TerritoryChallenge;
  userId: string;
  status: TerritoryChallengeStatus;
  progress: {
    territoriesMarked: number;
    categoriesCompleted: TerritoryCategory[];
    distanceCovered: number;
    streakDays: number;
    currentStreak: number;
    customMetrics: Record<string, number>;
  };
  startedAt: string;
  completedAt?: string;
  rewardsUnlocked: TerritoryChallengeReward[];
  isAbandoned: boolean;
  abandonedAt?: string;
  abandonReason?: string;
};

export type TerritoryStats = {
  userId: string;
  totalTerritories: number;
  territoriesByCategory: Record<TerritoryCategory, number>;
  totalMarkers: number;
  totalDistanceExplored: number; // in km
  averageSessionDuration: number; // in minutes
  favoriteCategory: TerritoryCategory;
  moodImprovementRate: number; // percentage
  explorationRadius: number; // km from user's center
  longestStreak: number; // consecutive days marking territories
  currentStreak: number;
  territoriesThisWeek: number;
  territoriesThisMonth: number;
  uniqueLocationsVisited: number;
  revisitRate: number; // percentage of territories revisited
  socialShares: number;
  challengesCompleted: number;
  achievementsUnlocked: number;
  lastExplorationDate: string;
  firstTerritoryDate: string;
  mostProductiveTimeOfDay: 'morning' | 'afternoon' | 'evening' | 'night';
  averageMoodImprovement: number; // before vs after sessions
};

export type TerritoryExportData = {
  territories: Territory[];
  markers: TerritoryMarker[];
  sessions: TerritorySession[];
  insights: TerritoryInsight[];
  challenges: UserTerritoryChallenge[];
  stats: TerritoryStats;
  exportedAt: string;
  version: string;
};

// Integration with existing WalkSession from trails.tsx
export type EnhancedWalkSession = {
  id: string;
  startTime: Date;
  endTime?: Date;
  steps: number;
  distance: number;
  duration: number;
  calories: number;
  // Territory enhancements
  territorySessionId?: string;
  territoriesDiscovered: number;
  markersCreated: number;
  moodBefore?: MoodScale;
  moodAfter?: MoodScale;
  route?: LocationCoordinates[];
  weatherCondition?: string;
  companions?: string[]; // User IDs of companions
  achievements: string[];
};

// Legacy type alias for backward compatibility
export type Post = JournalEntry;
