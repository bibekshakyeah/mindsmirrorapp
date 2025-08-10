import React, { useState, useEffect } from 'react';
import { ScrollView, Alert, Pressable } from 'react-native';
import * as Location from 'expo-location';

import { FocusAwareStatusBar, Text, View, Button } from '@/components/ui';
import type { Territory, TerritoryMarker, TerritoryStats, MoodScale, EmotionType, EnergyLevel, TerritoryCategory } from '@/api/posts/types';
import { TerritoryCard } from '@/components/territory/territory-card';
import { TerritoryMarkerForm } from '@/components/territory/territory-marker-form';
import { TerritoryStatsComponent } from '@/components/territory/territory-stats';
import { TerritoryMapView } from '@/components/territory/territory-map-view';

// Mock data for development
const mockTerritories: Territory[] = [
  {
    id: '1',
    userId: 'user1',
    name: 'Morning Meditation Garden',
    description: 'A peaceful corner where I start my days with mindfulness',
    category: 'meditation-space',
    coordinates: { latitude: 37.78825, longitude: -122.4324 },
    radius: 50,
    markers: [],
    createdAt: '2024-01-15T08:00:00Z',
    updatedAt: '2024-01-20T09:30:00Z',
    firstVisitDate: '2024-01-15T08:00:00Z',
    lastVisitDate: '2024-01-20T09:30:00Z',
    totalVisits: 12,
    averageMood: 8.2,
    dominantEmotions: ['contentment', 'gratitude', 'joy'],
    visibility: 'private',
    isArchived: false,
    personalRating: 9,
    reminderEnabled: true,
    color: '#22C55E',
    tags: ['morning', 'meditation', 'peaceful'],
  },
  {
    id: '2',
    userId: 'user1',
    name: 'Energy Boost Hill',
    description: 'Where I go to recharge and feel alive',
    category: 'energizing-location',
    coordinates: { latitude: 37.7949, longitude: -122.4194 },
    radius: 75,
    markers: [],
    createdAt: '2024-01-10T14:00:00Z',
    updatedAt: '2024-01-22T16:45:00Z',
    firstVisitDate: '2024-01-10T14:00:00Z',
    lastVisitDate: '2024-01-22T16:45:00Z',
    totalVisits: 8,
    averageMood: 7.8,
    dominantEmotions: ['excitement', 'joy', 'pride'],
    visibility: 'friends',
    isArchived: false,
    personalRating: 8,
    reminderEnabled: false,
    color: '#F59E0B',
    tags: ['energy', 'workout', 'hill'],
  },
  {
    id: '3',
    userId: 'user1',
    name: 'Reflection Bench',
    description: 'My thinking spot for life\'s big questions',
    category: 'reflection-area',
    coordinates: { latitude: 37.7849, longitude: -122.4094 },
    radius: 30,
    markers: [],
    createdAt: '2024-01-05T19:00:00Z',
    updatedAt: '2024-01-25T20:15:00Z',
    firstVisitDate: '2024-01-05T19:00:00Z',
    lastVisitDate: '2024-01-25T20:15:00Z',
    totalVisits: 15,
    averageMood: 6.8,
    dominantEmotions: ['contentment', 'hope', 'gratitude'],
    visibility: 'private',
    isArchived: false,
    personalRating: 10,
    reminderEnabled: true,
    color: '#8B5CF6',
    tags: ['evening', 'reflection', 'quiet'],
  },
];

const mockStats: TerritoryStats = {
  userId: 'user1',
  totalTerritories: 3,
  territoriesByCategory: {
    'peaceful-spot': 0,
    'energizing-location': 1,
    'reflection-area': 1,
    'meditation-space': 1,
    'inspiration-point': 0,
    'gratitude-corner': 0,
    'challenge-zone': 0,
    'memory-lane': 0,
    'custom': 0,
  },
  totalMarkers: 35,
  totalDistanceExplored: 12.4,
  averageSessionDuration: 28,
  favoriteCategory: 'meditation-space',
  moodImprovementRate: 23.5,
  explorationRadius: 2.1,
  longestStreak: 12,
  currentStreak: 5,
  territoriesThisWeek: 2,
  territoriesThisMonth: 8,
  uniqueLocationsVisited: 3,
  revisitRate: 87.5,
  socialShares: 2,
  challengesCompleted: 1,
  achievementsUnlocked: 4,
  lastExplorationDate: '2024-01-25T20:15:00Z',
  firstTerritoryDate: '2024-01-05T19:00:00Z',
  mostProductiveTimeOfDay: 'morning',
  averageMoodImprovement: 1.8,
};

export default function Territories() {
  const [territories, setTerritories] = useState<Territory[]>(mockTerritories);
  const [stats, setStats] = useState<TerritoryStats>(mockStats);
  const [showMarkerForm, setShowMarkerForm] = useState(false);
  const [showMap, setShowMap] = useState(false);
  const [selectedTerritory, setSelectedTerritory] = useState<Territory | null>(null);
  const [locationPermission, setLocationPermission] = useState(false);
  const [currentLocation, setCurrentLocation] = useState<{latitude: number, longitude: number} | null>(null);

  // Check permissions on mount
  useEffect(() => {
    checkLocationPermission();
  }, []);

  const checkLocationPermission = async () => {
    try {
      // Temporarily disable location to prevent crashes (same as trails.tsx)
      setLocationPermission(false);
      console.log('📍 Location temporarily disabled to prevent crashes');
      
      // Set mock location for development
      setCurrentLocation({ latitude: 37.78825, longitude: -122.4324 });
    } catch (error) {
      console.error('Error checking location permission:', error);
    }
  };

  const handleMarkCurrentLocation = () => {
    if (!locationPermission) {
      Alert.alert(
        'Location Disabled',
        'Location services are temporarily disabled. Using mock location for development.',
        [
          { text: 'OK', onPress: () => setShowMarkerForm(true) }
        ]
      );
    } else {
      setShowMarkerForm(true);
    }
  };

  const handleCreateMarker = (markerData: any) => {
    console.log('Creating marker:', markerData);
    // In real implementation, this would call the API
    Alert.alert('Territory Marked!', 'Your emotional territory has been created successfully.');
    setShowMarkerForm(false);
  };

  const getCategoryColor = (category: TerritoryCategory): string => {
    const categoryColors = {
      'peaceful-spot': '#22C55E',
      'energizing-location': '#F59E0B', 
      'reflection-area': '#8B5CF6',
      'meditation-space': '#06B6D4',
      'inspiration-point': '#EF4444',
      'gratitude-corner': '#EC4899',
      'challenge-zone': '#F97316',
      'memory-lane': '#6366F1',
      'custom': '#6B7280',
    };
    return categoryColors[category] || '#6B7280';
  };

  const getMoodColor = (mood: number): string => {
    if (mood >= 8) return '#22C55E'; // Green for great mood
    if (mood >= 6) return '#F59E0B'; // Amber for good mood
    if (mood >= 4) return '#EF4444'; // Red for low mood
    return '#6B7280'; // Gray for very low mood
  };

  return (
    <View className="flex-1 bg-white">
      <FocusAwareStatusBar />
      
      {/* Header */}
      <View className="bg-gradient-to-r from-green-600 to-blue-600 px-4 pt-12 pb-6">
        <View className="flex-row items-center justify-between">
          <View className="flex-1">
            <Text className="text-white text-2xl font-bold">Your Territories</Text>
            <Text className="text-green-100 text-sm">Mark & Explore Emotional Spaces</Text>
          </View>
          <View className="flex-row items-center space-x-3">
            <View className="w-8 h-8 bg-white/20 rounded-full items-center justify-center">
              <Text className="text-white text-lg">🗺️</Text>
            </View>
          </View>
        </View>
        
        {/* Quick Stats */}
        <View className="mt-4 bg-white/10 rounded-lg p-3">
          <View className="flex-row justify-between items-center">
            <View className="items-center">
              <Text className="text-white text-lg font-bold">{stats.totalTerritories}</Text>
              <Text className="text-green-100 text-xs">Territories</Text>
            </View>
            <View className="items-center">
              <Text className="text-white text-lg font-bold">{stats.currentStreak}</Text>
              <Text className="text-green-100 text-xs">Day Streak</Text>
            </View>
            <View className="items-center">
              <Text className="text-white text-lg font-bold">{stats.totalMarkers}</Text>
              <Text className="text-green-100 text-xs">Markers</Text>
            </View>
            <View className="items-center">
              <Text className="text-white text-lg font-bold">{stats.averageMoodImprovement.toFixed(1)}</Text>
              <Text className="text-green-100 text-xs">Mood ↑</Text>
            </View>
          </View>
        </View>
      </View>
      
      <ScrollView className="flex-1 p-4">
        {/* Quick Actions */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">Quick Actions</Text>
          <View className="flex-row space-x-3 mb-3">
            <Button
              label="Mark Current Spot"
              onPress={handleMarkCurrentLocation}
              className="flex-1 bg-green-500"
            />
            <Button
              label={showMap ? "Hide Map" : "Show Map"}
              onPress={() => setShowMap(!showMap)}
              className="flex-1 bg-blue-500"
            />
          </View>
          
          <View className="bg-blue-50 rounded-lg p-3">
            <Text className="text-center text-blue-800 font-medium text-sm">
              📍 Location: {locationPermission ? '✅ Available' : '⚠️ Using Mock Data'}
            </Text>
          </View>
        </View>

        {/* Territory Stats Component */}
        <TerritoryStatsComponent stats={stats} />

        {/* Map View */}
        {showMap && (
          <TerritoryMapView 
            territories={territories}
            currentLocation={currentLocation}
            onTerritorySelect={setSelectedTerritory}
          />
        )}

        {/* Your Territories */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">Your Territories</Text>
          {territories.length === 0 ? (
            <View className="bg-gray-50 rounded-lg p-6 items-center">
              <Text className="text-gray-500 text-center mb-2">No territories marked yet</Text>
              <Text className="text-gray-400 text-sm text-center">Start exploring and mark your first emotional territory!</Text>
            </View>
          ) : (
            <View className="space-y-3">
              {territories.map((territory) => (
                <TerritoryCard
                  key={territory.id}
                  territory={territory}
                  onPress={() => setSelectedTerritory(territory)}
                />
              ))}
            </View>
          )}
        </View>

        {/* Recent Activity */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">Recent Activity</Text>
          <View className="space-y-2">
            <View className="bg-green-50 rounded-lg p-3 flex-row items-center">
              <View className="w-8 h-8 bg-green-500 rounded-full items-center justify-center mr-3">
                <Text className="text-white text-xs">📍</Text>
              </View>
              <View className="flex-1">
                <Text className="font-medium text-gray-900">Visited Reflection Bench</Text>
                <Text className="text-sm text-gray-600">2 hours ago • Mood improved by +2</Text>
              </View>
            </View>
            
            <View className="bg-blue-50 rounded-lg p-3 flex-row items-center">
              <View className="w-8 h-8 bg-blue-500 rounded-full items-center justify-center mr-3">
                <Text className="text-white text-xs">⭐</Text>
              </View>
              <View className="flex-1">
                <Text className="font-medium text-gray-900">5-day streak achieved!</Text>
                <Text className="text-sm text-gray-600">Yesterday • Keep exploring daily</Text>
              </View>
            </View>
            
            <View className="bg-purple-50 rounded-lg p-3 flex-row items-center">
              <View className="w-8 h-8 bg-purple-500 rounded-full items-center justify-center mr-3">
                <Text className="text-white text-xs">🏆</Text>
              </View>
              <View className="flex-1">
                <Text className="font-medium text-gray-900">Territory Explorer badge earned</Text>
                <Text className="text-sm text-gray-600">3 days ago • First 3 territories marked</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Mindful Tips */}
        <View className="bg-gray-50 rounded-lg p-4 mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-2">💡 Territory Tip</Text>
          <Text className="text-gray-700">
            Notice how different locations affect your mood and energy. Your emotional geography reveals patterns that can guide better daily choices.
          </Text>
        </View>
      </ScrollView>

      {/* Marker Form Modal */}
      {showMarkerForm && (
        <TerritoryMarkerForm
          visible={showMarkerForm}
          currentLocation={currentLocation}
          onSubmit={handleCreateMarker}
          onClose={() => setShowMarkerForm(false)}
        />
      )}
    </View>
  );
}