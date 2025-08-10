// Example usage and utility functions for Territory types
// This file demonstrates how the territory types can be used in practice

import type {
  Territory,
  TerritoryCategory,
  TerritoryMarker,
  TerritorySession,
  TerritoryInsight,
  TerritoryChallenge,
  UserTerritoryChallenge,
  LocationCoordinates,
  MoodScale,
  EmotionType,
  EnergyLevel,
} from '../api/posts/types';

import type {
  TerritoryFormData,
  TerritoryMarkerFormData,
  TerritorySessionFormData,
  UseTerritoryReturn,
  TerritoryMapMarker,
  TerritoryRoute,
} from './territory';

/**
 * Example Territory creation data
 */
export const exampleTerritoryData: TerritoryFormData = {
  name: "Morning Meditation Spot",
  description: "A peaceful corner of the park where I start my day with mindfulness",
  category: 'meditation-space',
  coordinates: {
    latitude: 37.7749,
    longitude: -122.4194,
    accuracy: 5
  },
  radius: 25, // 25 meter radius
  visibility: 'private',
  personalRating: 9,
  reminderEnabled: true,
  color: '#4CAF50',
  tags: ['morning', 'meditation', 'peaceful', 'nature']
};

/**
 * Example Territory marker data
 */
export const exampleMarkerData: TerritoryMarkerFormData = {
  coordinates: {
    latitude: 37.7749,
    longitude: -122.4194,
    accuracy: 3
  },
  emotions: ['contentment', 'gratitude', 'joy'],
  moodAtMarking: 8,
  energyLevel: 'moderate',
  notes: "Beautiful sunrise this morning. Felt deeply connected to nature.",
  tags: ['sunrise', 'gratitude', 'nature-connection'],
  isSignificant: true
};

/**
 * Example Territory session data
 */
export const exampleSessionData: TerritorySessionFormData = {
  type: 'exploration',
  goalTerritoriesCount: 3,
  moodBefore: 6,
  energyBefore: 'moderate',
  sessionNotes: "Planning to explore the new hiking trail and find peaceful spots",
  companionType: 'solo'
};

/**
 * Example Territory Challenge
 */
export const exampleChallenge: TerritoryChallenge = {
  id: 'challenge_001',
  title: "Mindful Explorer",
  description: "Discover and mark 5 new peaceful territories in your area within 30 days",
  type: 'explorer',
  difficulty: 'beginner',
  duration: 30,
  requirements: {
    territoriesCount: 5,
    categoriesRequired: ['peaceful-spot', 'reflection-area', 'meditation-space'],
    moodThreshold: 7
  },
  rewards: [
    {
      type: 'badge',
      value: 'mindful_explorer_bronze',
      description: 'Bronze Mindful Explorer badge'
    },
    {
      type: 'insight',
      value: 'territorial_mood_analysis',
      description: 'Personalized analysis of your mood patterns across territories'
    }
  ],
  startDate: '2025-01-01T00:00:00Z',
  endDate: '2025-01-31T23:59:59Z',
  currentParticipants: 42,
  isRecurring: true,
  recurringPattern: 'monthly',
  tags: ['mindfulness', 'exploration', 'beginner-friendly']
};

/**
 * Example Territory Insight
 */
export const exampleInsight: TerritoryInsight = {
  id: 'insight_001',
  userId: 'user_123',
  type: 'mood-territory-correlation',
  title: "Your Nature Territories Boost Mood by 23%",
  description: "We've noticed that visits to your nature-category territories consistently improve your mood.",
  insights: [
    "Your mood improves by an average of 2.3 points when visiting nature territories",
    "Morning visits (6-9 AM) show the strongest positive impact",
    "Territories with water features correlate with 15% higher contentment levels"
  ],
  data: {
    correlations: [
      {
        factor: "Nature territories",
        strength: 0.78,
        description: "Strong positive correlation between nature visits and mood improvement"
      },
      {
        factor: "Morning timing",
        strength: 0.65,
        description: "Morning visits show stronger mood benefits"
      }
    ],
    trends: [
      {
        period: "Last 30 days",
        metric: "Mood improvement",
        value: 2.3,
        change: 12 // 12% increase from previous period
      }
    ],
    recommendations: [
      "Continue your morning nature visits - they're your strongest mood enhancer",
      "Consider exploring territories near water features",
      "Try marking territories during your highest energy times"
    ]
  },
  confidence: 0.85,
  generatedAt: '2025-01-15T10:30:00Z',
  isActionable: true,
  isRead: false,
  isFavorited: false
};

/**
 * Utility function to calculate distance between two coordinates
 */
export function calculateDistance(coord1: LocationCoordinates, coord2: LocationCoordinates): number {
  const R = 6371; // Earth's radius in kilometers
  const dLat = (coord2.latitude - coord1.latitude) * Math.PI / 180;
  const dLon = (coord2.longitude - coord1.longitude) * Math.PI / 180;
  const a = 
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(coord1.latitude * Math.PI / 180) * Math.cos(coord2.latitude * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c;
}

/**
 * Utility function to check if a coordinate is within territory bounds
 */
export function isWithinTerritory(
  coordinate: LocationCoordinates, 
  territory: Territory
): boolean {
  const distance = calculateDistance(coordinate, territory.coordinates);
  return distance <= (territory.radius / 1000); // Convert radius from meters to kilometers
}

/**
 * Utility function to get mood color for visualization
 */
export function getMoodColor(mood: MoodScale): string {
  const colors: Record<MoodScale, string> = {
    1: '#DC2626', // Red
    2: '#EA580C', // Orange-red
    3: '#F59E0B', // Amber
    4: '#EAB308', // Yellow
    5: '#84CC16', // Lime
    6: '#22C55E', // Green
    7: '#10B981', // Emerald
    8: '#06B6D4', // Cyan
    9: '#3B82F6', // Blue
    10: '#8B5CF6'  // Purple
  };
  return colors[mood];
}

/**
 * Utility function to get category color for map markers
 */
export function getCategoryColor(category: TerritoryCategory): string {
  const colors: Record<TerritoryCategory, string> = {
    'peaceful-spot': '#10B981',     // Emerald
    'energizing-location': '#F59E0B', // Amber
    'reflection-area': '#3B82F6',   // Blue
    'meditation-space': '#8B5CF6',  // Purple
    'inspiration-point': '#EC4899', // Pink
    'gratitude-corner': '#22C55E',  // Green
    'challenge-zone': '#DC2626',    // Red
    'memory-lane': '#6B7280',       // Gray
    'custom': '#374151'             // Dark gray
  };
  return colors[category];
}

/**
 * Utility function to format territory for map display
 */
export function formatTerritoryForMap(territory: Territory): TerritoryMapMarker {
  return {
    id: territory.id,
    coordinate: territory.coordinates,
    title: territory.name,
    description: territory.description,
    category: territory.category,
    color: getCategoryColor(territory.category),
    isVisited: territory.totalVisits > 0,
    lastVisited: territory.lastVisitDate,
    mood: Math.round(territory.averageMood) as MoodScale
  };
}

/**
 * Utility function to validate territory form data
 */
export function validateTerritoryForm(data: Partial<TerritoryFormData>): string[] {
  const errors: string[] = [];
  
  if (!data.name || data.name.trim().length < 2) {
    errors.push('Territory name must be at least 2 characters long');
  }
  
  if (!data.coordinates) {
    errors.push('Territory coordinates are required');
  } else {
    if (Math.abs(data.coordinates.latitude) > 90) {
      errors.push('Invalid latitude: must be between -90 and 90');
    }
    if (Math.abs(data.coordinates.longitude) > 180) {
      errors.push('Invalid longitude: must be between -180 and 180');
    }
  }
  
  if (!data.radius || data.radius < 1 || data.radius > 1000) {
    errors.push('Territory radius must be between 1 and 1000 meters');
  }
  
  if (!data.category) {
    errors.push('Territory category is required');
  }
  
  if (!data.visibility) {
    errors.push('Territory visibility is required');
  }
  
  return errors;
}

/**
 * Utility function to create a suggested route between territories
 */
export function createSuggestedRoute(territories: Territory[]): TerritoryRoute {
  if (territories.length < 2) {
    throw new Error('At least 2 territories required for route creation');
  }
  
  // Simple greedy algorithm to create route (in practice, you'd use a more sophisticated approach)
  const sortedTerritories = [...territories].sort((a, b) => 
    calculateDistance(territories[0].coordinates, a.coordinates) - 
    calculateDistance(territories[0].coordinates, b.coordinates)
  );
  
  const totalDistance = sortedTerritories.reduce((acc, territory, index) => {
    if (index === 0) return acc;
    return acc + calculateDistance(
      sortedTerritories[index - 1].coordinates,
      territory.coordinates
    );
  }, 0);
  
  return {
    id: `route_${Date.now()}`,
    name: `${territories.length} Territory Route`,
    description: `A walking route connecting ${territories.length} meaningful locations`,
    path: sortedTerritories.map(t => t.coordinates),
    territories: sortedTerritories.map(t => t.id),
    difficulty: totalDistance < 2 ? 'easy' : totalDistance < 5 ? 'moderate' : 'hard',
    estimatedDuration: Math.round(totalDistance * 15), // 15 minutes per km
    estimatedDistance: Math.round(totalDistance * 100) / 100,
    createdBy: 'system',
    tags: ['auto-generated', 'multi-territory'],
    rating: 0,
    completionCount: 0
  };
}