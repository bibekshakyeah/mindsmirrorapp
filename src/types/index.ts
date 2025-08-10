// Re-export types from API modules
export type {
  EmotionType,
  MoodScale,
  EnergyLevel,
  JournalEntry,
  JournalAttachment,
  MoodEntry,
  MindfulnessType,
  MindfulnessTechnique,
  MindfulnessSession,
  ReflectionCategory,
  ReflectionPrompt,
  ReflectionEntry,
  StreakType,
  UserStreak,
  MoodPattern,
  InsightType,
  UserInsight,
  UserProgress,
  // Territory and Location Types
  LocationCoordinates,
  TerritoryCategory,
  TerritoryVisibility,
  TerritoryMarker,
  Territory,
  TerritorySessionStatus,
  TerritorySession,
  TerritoryInsightType,
  TerritoryInsight,
  TerritoryChallengeType,
  TerritoryChallengeStatus,
  TerritoryChallengeReward,
  TerritoryChallenge,
  UserTerritoryChallenge,
  TerritoryStats,
  TerritoryExportData,
  EnhancedWalkSession,
} from '../api/posts/types';

export type { PaginateQuery } from '../api/types';

// Territory utility types (re-exported from separate file to avoid circular dependencies)
export type {
  TerritoryFilterParams,
  TerritorySortField,
  TerritorySearchParams,
  TerritoryFormData,
  TerritoryMarkerFormData,
  TerritorySessionFormData,
  TerritoryValidationErrors,
  TerritoryMarkerValidationErrors,
  UseTerritoryReturn,
  UseTerritorySessionReturn,
  UseTerritoryInsightsReturn,
  UseTerritoryChallengesReturn,
  MapRegion,
  TerritoryMapMarker,
  RoutePoint,
  GeofenceEvent,
  TerritoryNotificationType,
  TerritoryNotification,
  TerritoryActivity,
  TerritoryHeatmapPoint,
  TerritoryRoute,
  TerritoryShare,
  TerritoryComment,
  TerritoryAchievementProgress,
  TerritoryBadge,
  TerritoryImportData,
  TerritoryBackupFormat,
} from './territory';

// Application-specific utility types
export type DateRange = {
  startDate: string; // ISO date string
  endDate: string; // ISO date string
};

export type TimeOfDay = 'morning' | 'afternoon' | 'evening' | 'night';

export type WeekDay = 'monday' | 'tuesday' | 'wednesday' | 'thursday' | 'friday' | 'saturday' | 'sunday';

// User preferences and settings
export type NotificationSettings = {
  journalReminders: boolean;
  moodCheckIns: boolean;
  mindfulnessReminders: boolean;
  weeklyReports: boolean;
  insightNotifications: boolean;
  reminderTimes: {
    journal?: string; // HH:MM format
    moodCheckIn?: string[];
    mindfulness?: string;
  };
};

export type PrivacySettings = {
  shareProgress: boolean;
  shareInsights: boolean;
  allowAnalytics: boolean;
  backupData: boolean;
};

export type DisplaySettings = {
  theme: 'light' | 'dark' | 'system';
  colorScheme: 'blue' | 'green' | 'purple' | 'orange';
  fontSize: 'small' | 'medium' | 'large';
  showEmojis: boolean;
  compactMode: boolean;
};

export type UserSettings = {
  notifications: NotificationSettings;
  privacy: PrivacySettings;
  display: DisplaySettings;
  timezone: string;
  language: string;
};

// User profile and account types
export type UserProfile = {
  id: string;
  email: string;
  username?: string;
  displayName?: string;
  avatar?: string;
  bio?: string;
  joinDate: string;
  timezone: string;
  settings: UserSettings;
  subscription?: SubscriptionTier;
};

export type SubscriptionTier = 'free' | 'premium' | 'pro';

// Goal and habit tracking types
export type GoalCategory = 'mindfulness' | 'journaling' | 'mood' | 'wellness' | 'custom';

export type GoalFrequency = 'daily' | 'weekly' | 'monthly';

export type Goal = {
  id: string;
  userId: string;
  title: string;
  description?: string;
  category: GoalCategory;
  frequency: GoalFrequency;
  targetValue: number;
  currentProgress: number;
  unit: string; // 'entries', 'minutes', 'sessions', etc.
  startDate: string;
  endDate?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
};

export type GoalProgress = {
  goalId: string;
  date: string;
  progress: number;
  notes?: string;
};

// Achievement system types
export type AchievementCategory = 'streak' | 'milestone' | 'consistency' | 'exploration' | 'social';

export type Achievement = {
  id: string;
  title: string;
  description: string;
  category: AchievementCategory;
  icon: string;
  requirements: Record<string, unknown>;
  points: number;
  isHidden: boolean; // Hidden until unlocked
};

export type UserAchievement = {
  achievementId: string;
  achievement: Achievement;
  unlockedAt: string;
  progress?: number; // For progressive achievements
};

// Export and backup types
export type ExportFormat = 'json' | 'csv' | 'pdf';

export type ExportRequest = {
  format: ExportFormat;
  dateRange?: DateRange;
  includeTypes: ('journal' | 'mood' | 'mindfulness' | 'reflections' | 'progress')[];
  includePrivate: boolean;
};

export type BackupData = {
  version: string;
  exportedAt: string;
  userId: string;
  data: {
    profile?: UserProfile;
    journalEntries?: import('../api/posts/types').JournalEntry[];
    moodEntries?: import('../api/posts/types').MoodEntry[];
    mindfulnessSessions?: import('../api/posts/types').MindfulnessSession[];
    reflectionEntries?: import('../api/posts/types').ReflectionEntry[];
    goals?: Goal[];
    achievements?: UserAchievement[];
    settings?: UserSettings;
  };
};

// Analytics and reporting types
export type AnalyticsTimeframe = 'week' | 'month' | 'quarter' | 'year';

export type MoodAnalytics = {
  timeframe: AnalyticsTimeframe;
  averageMood: number;
  moodDistribution: Record<import('../api/posts/types').MoodScale, number>;
  emotionFrequency: Record<import('../api/posts/types').EmotionType, number>;
  trendAnalysis: {
    direction: 'improving' | 'declining' | 'stable';
    significance: number; // 0-1
    factors?: string[];
  };
};

export type ActivityAnalytics = {
  timeframe: AnalyticsTimeframe;
  journalEntries: number;
  moodEntries: number;
  mindfulnessMinutes: number;
  reflectionEntries: number;
  consistency: number; // 0-1, how consistent the user has been
  streakData: import('../api/posts/types').UserStreak[];
};

export type WeeklyReport = {
  weekOf: string;
  moodAnalytics: MoodAnalytics;
  activityAnalytics: ActivityAnalytics;
  insights: import('../api/posts/types').UserInsight[];
  achievements: UserAchievement[];
  recommendations: string[];
};

// API response wrapper types
export type ApiResponse<T> = {
  data: T;
  message?: string;
  timestamp: string;
};

export type ApiError = {
  error: string;
  message: string;
  statusCode: number;
  timestamp: string;
  path?: string;
};

// Form and validation types
export type ValidationError = {
  field: string;
  message: string;
  code: string;
};

export type FormState<T> = {
  data: T;
  errors: ValidationError[];
  isSubmitting: boolean;
  isDirty: boolean;
  isValid: boolean;
};

// Search and filtering types
export type SortOrder = 'asc' | 'desc';

export type JournalSortField = 'createdAt' | 'updatedAt' | 'mood' | 'title';

export type JournalFilter = {
  dateRange?: DateRange;
  emotions?: import('../api/posts/types').EmotionType[];
  moodRange?: {
    min: import('../api/posts/types').MoodScale;
    max: import('../api/posts/types').MoodScale;
  };
  tags?: string[];
  hasAttachments?: boolean;
  isPrivate?: boolean;
};

export type SearchParams = {
  query?: string;
  sortBy?: JournalSortField;
  sortOrder?: SortOrder;
  filter?: JournalFilter;
  page?: number;
  limit?: number;
};

// Utility types for form handling and state management
export type Optional<T, K extends keyof T> = Pick<Partial<T>, K> & Omit<T, K>;

export type RequiredOnly<T, K extends keyof T> = Pick<T, K> & Partial<Omit<T, K>>;

export type WithTimestamps<T> = T & {
  createdAt: string;
  updatedAt: string;
};

export type WithUserId<T> = T & {
  userId: string;
};

// Generic loading and error state types
export type AsyncState<T> = {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  lastUpdated?: string;
};

export type LoadingState = 'idle' | 'loading' | 'success' | 'error';

// Navigation and routing types
export type TabRoute = 
  | 'journal' 
  | 'mood' 
  | 'mindfulness' 
  | 'territories'
  | 'insights' 
  | 'settings';

export type AppRoute = 
  | 'onboarding'
  | 'login'
  | 'home'
  | 'journal/list'
  | 'journal/entry'
  | 'journal/new'
  | 'mood/tracker'
  | 'mood/history'
  | 'mindfulness/sessions'
  | 'mindfulness/session'
  | 'territories/map'
  | 'territories/list'
  | 'territories/session'
  | 'territories/territory'
  | 'territories/challenges'
  | 'territories/insights'
  | 'insights/dashboard'
  | 'insights/reports'
  | 'settings/profile'
  | 'settings/notifications'
  | 'settings/privacy'
  | 'settings/export';

// Theme and styling types
export type ColorScheme = {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  error: string;
  warning: string;
  success: string;
  text: {
    primary: string;
    secondary: string;
    disabled: string;
  };
};

export type ThemeMode = 'light' | 'dark';

// Generic type utilities
export type DeepPartial<T> = {
  [P in keyof T]?: T[P] extends object ? DeepPartial<T[P]> : T[P];
};

export type NonEmptyArray<T> = [T, ...T[]];

export type ValueOf<T> = T[keyof T];

export type KeysOfType<T, U> = {
  [K in keyof T]: T[K] extends U ? K : never;
}[keyof T];

// Custom hook return types
export type UseAsyncReturn<T> = {
  data: T | null;
  loading: boolean;
  error: Error | null;
  execute: (...args: any[]) => Promise<T>;
  reset: () => void;
};

export type UsePaginationReturn<T> = {
  items: T[];
  currentPage: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
  loading: boolean;
  error: string | null;
  loadMore: () => Promise<void>;
  refresh: () => Promise<void>;
  goToPage: (page: number) => Promise<void>;
};

