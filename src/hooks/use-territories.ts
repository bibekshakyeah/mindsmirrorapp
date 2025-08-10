import { useState, useCallback } from 'react';
import type { Territory, TerritoryMarker } from '@/types';
import type { 
  TerritoryFormData, 
  TerritoryMarkerFormData, 
  UseTerritoryReturn 
} from '@/types/territory';

// Mock data for development
const mockTerritories: Territory[] = [
  {
    id: 'territory_1',
    userId: 'user_123',
    name: 'Morning Meditation Spot',
    description: 'Peaceful corner of the park where I start my day',
    category: 'meditation-space',
    coordinates: {
      latitude: 37.7749,
      longitude: -122.4194,
      accuracy: 5
    },
    radius: 25,
    markers: [],
    createdAt: '2025-01-01T08:00:00Z',
    updatedAt: '2025-01-10T08:30:00Z',
    firstVisitDate: '2025-01-01T08:00:00Z',
    lastVisitDate: '2025-01-10T08:30:00Z',
    totalVisits: 12,
    averageMood: 8.2,
    dominantEmotions: ['contentment', 'gratitude'],
    visibility: 'private',
    isArchived: false,
    personalRating: 9,
    reminderEnabled: true,
    color: '#4CAF50',
    tags: ['morning', 'meditation', 'peaceful', 'nature']
  },
  {
    id: 'territory_2',
    userId: 'user_123',
    name: 'Sunset Hill',
    description: 'Beautiful spot for evening reflection and gratitude',
    category: 'reflection-area',
    coordinates: {
      latitude: 37.7849,
      longitude: -122.4094,
      accuracy: 8
    },
    radius: 30,
    markers: [],
    createdAt: '2025-01-03T18:30:00Z',
    updatedAt: '2025-01-09T19:00:00Z',
    firstVisitDate: '2025-01-03T18:30:00Z',
    lastVisitDate: '2025-01-09T19:00:00Z',
    totalVisits: 8,
    averageMood: 7.8,
    dominantEmotions: ['gratitude', 'joy'],
    visibility: 'friends',
    isArchived: false,
    personalRating: 8,
    reminderEnabled: false,
    color: '#3B82F6',
    tags: ['evening', 'sunset', 'gratitude', 'nature']
  },
  {
    id: 'territory_3',
    userId: 'user_123',
    name: 'Coffee Shop Corner',
    description: 'My favorite reading and journaling spot downtown',
    category: 'inspiration-point',
    coordinates: {
      latitude: 37.7949,
      longitude: -122.3994,
      accuracy: 3
    },
    radius: 15,
    markers: [],
    createdAt: '2024-12-15T14:30:00Z',
    updatedAt: '2025-01-08T15:45:00Z',
    firstVisitDate: '2024-12-15T14:30:00Z',
    lastVisitDate: '2025-01-08T15:45:00Z',
    totalVisits: 24,
    averageMood: 7.4,
    dominantEmotions: ['contentment', 'hope', 'excitement'],
    visibility: 'community',
    isArchived: false,
    personalRating: 7,
    reminderEnabled: true,
    color: '#EC4899',
    tags: ['reading', 'journaling', 'coffee', 'inspiration', 'downtown']
  }
];

// Simulate API delays
const simulateApiCall = <T>(data: T, delay: number = 1000): Promise<T> => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(data), delay);
  });
};

/**
 * Custom hook for managing territories
 * This is a mock implementation that will be replaced with actual API calls
 */
export const useTerritories = (): UseTerritoryReturn => {
  const [territories, setTerritories] = useState<Territory[]>(mockTerritories);
  const [currentTerritory, setCurrentTerritory] = useState<Territory | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const createTerritory = useCallback(async (data: TerritoryFormData): Promise<Territory> => {
    setLoading(true);
    setError(null);
    
    try {
      // Simulate API call
      await simulateApiCall(null, 1500);
      
      const newTerritory: Territory = {
        id: `territory_${Date.now()}`,
        userId: 'user_123', // This would come from auth context
        name: data.name,
        description: data.description,
        category: data.category,
        coordinates: data.coordinates,
        radius: data.radius,
        markers: [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        firstVisitDate: new Date().toISOString(),
        lastVisitDate: new Date().toISOString(),
        totalVisits: 1,
        averageMood: data.personalRating || 5,
        dominantEmotions: [],
        visibility: data.visibility,
        isArchived: false,
        personalRating: data.personalRating || 5,
        reminderEnabled: data.reminderEnabled,
        customIcon: data.customIcon,
        color: data.color || '#4CAF50',
        tags: data.tags
      };
      
      setTerritories(prev => [newTerritory, ...prev]);
      return newTerritory;
    } catch (err) {
      const errorMessage = 'Failed to create territory';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const updateTerritory = useCallback(async (id: string, data: Partial<TerritoryFormData>): Promise<Territory> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 1000);
      
      setTerritories(prev => 
        prev.map(territory => 
          territory.id === id 
            ? { 
                ...territory, 
                ...data,
                updatedAt: new Date().toISOString()
              }
            : territory
        )
      );
      
      const updatedTerritory = territories.find(t => t.id === id);
      if (!updatedTerritory) {
        throw new Error('Territory not found');
      }
      
      return { ...updatedTerritory, ...data, updatedAt: new Date().toISOString() };
    } catch (err) {
      const errorMessage = 'Failed to update territory';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [territories]);

  const deleteTerritory = useCallback(async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 800);
      setTerritories(prev => prev.filter(territory => territory.id !== id));
      if (currentTerritory?.id === id) {
        setCurrentTerritory(null);
      }
    } catch (err) {
      const errorMessage = 'Failed to delete territory';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [currentTerritory?.id]);

  const archiveTerritory = useCallback(async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 600);
      setTerritories(prev => 
        prev.map(territory => 
          territory.id === id 
            ? { ...territory, isArchived: true, updatedAt: new Date().toISOString() }
            : territory
        )
      );
    } catch (err) {
      const errorMessage = 'Failed to archive territory';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const unarchiveTerritory = useCallback(async (id: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 600);
      setTerritories(prev => 
        prev.map(territory => 
          territory.id === id 
            ? { ...territory, isArchived: false, updatedAt: new Date().toISOString() }
            : territory
        )
      );
    } catch (err) {
      const errorMessage = 'Failed to unarchive territory';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const addMarker = useCallback(async (territoryId: string, data: TerritoryMarkerFormData): Promise<TerritoryMarker> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 1200);
      
      const newMarker: TerritoryMarker = {
        id: `marker_${Date.now()}`,
        territoryId,
        userId: 'user_123',
        coordinates: data.coordinates,
        markedAt: new Date().toISOString(),
        emotions: data.emotions,
        moodAtMarking: data.moodAtMarking,
        energyLevel: data.energyLevel,
        notes: data.notes,
        photos: [], // In real implementation, this would handle file uploads
        weatherCondition: undefined,
        timeOfDay: getTimeOfDay(),
        isSignificant: data.isSignificant,
        tags: data.tags
      };
      
      setTerritories(prev => 
        prev.map(territory => 
          territory.id === territoryId 
            ? { 
                ...territory, 
                markers: [...territory.markers, newMarker],
                totalVisits: territory.totalVisits + 1,
                lastVisitDate: new Date().toISOString(),
                // Recalculate average mood
                averageMood: (territory.averageMood * territory.totalVisits + data.moodAtMarking) / (territory.totalVisits + 1),
                updatedAt: new Date().toISOString()
              }
            : territory
        )
      );
      
      return newMarker;
    } catch (err) {
      const errorMessage = 'Failed to add marker';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const removeMarker = useCallback(async (markerId: string): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 600);
      
      setTerritories(prev => 
        prev.map(territory => ({
          ...territory,
          markers: territory.markers.filter(marker => marker.id !== markerId),
          updatedAt: new Date().toISOString()
        }))
      );
    } catch (err) {
      const errorMessage = 'Failed to remove marker';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  const searchTerritories = useCallback(async (params: any): Promise<Territory[]> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 800);
      // Simple mock search - in real implementation, this would be server-side
      let filtered = [...territories];
      
      if (params.query) {
        const query = params.query.toLowerCase();
        filtered = filtered.filter(t => 
          t.name.toLowerCase().includes(query) ||
          t.description?.toLowerCase().includes(query) ||
          t.tags?.some((tag: string) => tag.toLowerCase().includes(query))
        );
      }
      
      if (params.filter?.categories?.length) {
        filtered = filtered.filter(t => params.filter.categories.includes(t.category));
      }
      
      return filtered;
    } catch (err) {
      const errorMessage = 'Failed to search territories';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [territories]);

  const getTerritoriesNearby = useCallback(async (location: any, radius: number): Promise<Territory[]> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 600);
      // Mock nearby search - in real implementation, this would use geospatial queries
      const nearby = territories.filter(territory => {
        const distance = calculateDistance(location, territory.coordinates);
        return distance <= radius;
      });
      
      return nearby;
    } catch (err) {
      const errorMessage = 'Failed to find nearby territories';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, [territories]);

  const refresh = useCallback(async (): Promise<void> => {
    setLoading(true);
    setError(null);
    
    try {
      await simulateApiCall(null, 1000);
      // In real implementation, this would refetch from API
      setTerritories([...mockTerritories]);
    } catch (err) {
      const errorMessage = 'Failed to refresh territories';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  }, []);

  return {
    territories: territories.filter(t => !t.isArchived), // Filter out archived by default
    currentTerritory,
    loading,
    error,
    createTerritory,
    updateTerritory,
    deleteTerritory,
    archiveTerritory,
    unarchiveTerritory,
    addMarker,
    removeMarker,
    searchTerritories,
    getTerritoriesNearby,
    refresh
  };
};

// Helper functions
function getTimeOfDay(): 'morning' | 'afternoon' | 'evening' | 'night' {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return 'morning';
  if (hour >= 12 && hour < 17) return 'afternoon';
  if (hour >= 17 && hour < 21) return 'evening';
  return 'night';
}

function calculateDistance(coord1: any, coord2: any): number {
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