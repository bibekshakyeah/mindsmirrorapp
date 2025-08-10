import React from 'react';
import { Text, View } from '@/components/ui';
import type { TerritoryStats, LocationCoordinates } from '@/api/posts/types';
import { formatDistance as utilFormatDistance, formatArea, calculateTerritoryArea } from '@/lib/location-utils';

interface TerritoryStatsProps {
  stats: TerritoryStats;
  currentLocation?: LocationCoordinates | null;
  showLocationInsights?: boolean;
}

// Helper to format numbers with appropriate units (using our utility)
const formatDistance = utilFormatDistance;

const formatDuration = (minutes: number): string => {
  if (minutes < 60) return `${minutes}min`;
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return `${hours}h ${mins}min`;
};

const formatPercentage = (value: number): string => {
  return `${value.toFixed(1)}%`;
};

// Helper to get time of day emoji
const getTimeEmoji = (timeOfDay: string): string => {
  const timeEmojis = {
    morning: '🌅',
    afternoon: '☀️', 
    evening: '🌅',
    night: '🌙'
  };
  return timeEmojis[timeOfDay as keyof typeof timeEmojis] || '⏰';
};

// Helper to get category emoji
const getCategoryEmoji = (category: string): string => {
  const categoryEmojis = {
    'peaceful-spot': '🌸',
    'energizing-location': '⚡',
    'reflection-area': '🤔',
    'meditation-space': '🧘',
    'inspiration-point': '💡',
    'gratitude-corner': '🙏',
    'challenge-zone': '🏔️',
    'memory-lane': '📚',
    'custom': '📍',
  };
  return categoryEmojis[category as keyof typeof categoryEmojis] || '📍';
};

export function TerritoryStatsComponent({ 
  stats, 
  currentLocation, 
  showLocationInsights = true 
}: TerritoryStatsProps) {
  const favoriteEmoji = getCategoryEmoji(stats.favoriteCategory);
  const timeEmoji = getTimeEmoji(stats.mostProductiveTimeOfDay);

  // Calculate total territory area covered
  const totalAreaCovered = stats.totalTerritories > 0 
    ? formatArea(calculateTerritoryArea(stats.explorationRadius))
    : '0m²';

  return (
    <View className="mb-6">
      <Text className="text-lg font-semibold text-gray-900 mb-3">Your Progress</Text>
      
      {/* Key Metrics Grid */}
      <View className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg p-4 mb-4">
        <View className="flex-row justify-between mb-3">
          <View className="items-center flex-1">
            <Text className="text-2xl font-bold text-blue-600">{stats.totalTerritories}</Text>
            <Text className="text-sm text-blue-700">Territories</Text>
          </View>
          <View className="items-center flex-1">
            <Text className="text-2xl font-bold text-purple-600">{stats.totalMarkers}</Text>
            <Text className="text-sm text-purple-700">Markers</Text>
          </View>
          <View className="items-center flex-1">
            <Text className="text-2xl font-bold text-green-600">{stats.currentStreak}</Text>
            <Text className="text-sm text-green-700">Day Streak</Text>
          </View>
        </View>
        
        <View className="flex-row justify-between">
          <View className="items-center flex-1">
            <Text className="text-xl font-bold text-amber-600">{formatDistance(stats.totalDistanceExplored)}</Text>
            <Text className="text-xs text-amber-700">Explored</Text>
          </View>
          <View className="items-center flex-1">
            <Text className="text-xl font-bold text-red-600">{formatPercentage(stats.moodImprovementRate)}</Text>
            <Text className="text-xs text-red-700">Mood ↑</Text>
          </View>
          <View className="items-center flex-1">
            <Text className="text-xl font-bold text-indigo-600">{formatPercentage(stats.revisitRate)}</Text>
            <Text className="text-xs text-indigo-700">Revisit Rate</Text>
          </View>
        </View>
      </View>

      {/* Weekly & Monthly Progress */}
      <View className="flex-row space-x-3 mb-4">
        <View className="flex-1 bg-green-50 rounded-lg p-3">
          <Text className="text-green-800 font-medium mb-1">This Week</Text>
          <Text className="text-2xl font-bold text-green-600">{stats.territoriesThisWeek}</Text>
          <Text className="text-xs text-green-700">territories marked</Text>
        </View>
        
        <View className="flex-1 bg-blue-50 rounded-lg p-3">
          <Text className="text-blue-800 font-medium mb-1">This Month</Text>
          <Text className="text-2xl font-bold text-blue-600">{stats.territoriesThisMonth}</Text>
          <Text className="text-xs text-blue-700">territories marked</Text>
        </View>
      </View>

      {/* Insights Row */}
      <View className="space-y-3">
        {/* Favorite Category */}
        <View className="bg-white border border-gray-200 rounded-lg p-3 flex-row items-center">
          <View className="w-10 h-10 bg-purple-100 rounded-full items-center justify-center mr-3">
            <Text className="text-lg">{favoriteEmoji}</Text>
          </View>
          <View className="flex-1">
            <Text className="font-medium text-gray-900">Favorite Territory Type</Text>
            <Text className="text-sm text-gray-600 capitalize">
              {stats.favoriteCategory.replace('-', ' ')}
            </Text>
          </View>
        </View>

        {/* Peak Activity Time */}
        <View className="bg-white border border-gray-200 rounded-lg p-3 flex-row items-center">
          <View className="w-10 h-10 bg-amber-100 rounded-full items-center justify-center mr-3">
            <Text className="text-lg">{timeEmoji}</Text>
          </View>
          <View className="flex-1">
            <Text className="font-medium text-gray-900">Most Active Time</Text>
            <Text className="text-sm text-gray-600 capitalize">
              {stats.mostProductiveTimeOfDay} explorer
            </Text>
          </View>
        </View>

        {/* Exploration Radius */}
        <View className="bg-white border border-gray-200 rounded-lg p-3 flex-row items-center">
          <View className="w-10 h-10 bg-green-100 rounded-full items-center justify-center mr-3">
            <Text className="text-lg">🌍</Text>
          </View>
          <View className="flex-1">
            <Text className="font-medium text-gray-900">Exploration Area</Text>
            <Text className="text-sm text-gray-600">
              Radius: {formatDistance(stats.explorationRadius)}
            </Text>
            <Text className="text-xs text-gray-500">
              Total area: {totalAreaCovered}
            </Text>
          </View>
        </View>

        {/* Achievements & Social */}
        <View className="flex-row space-x-3">
          <View className="flex-1 bg-yellow-50 rounded-lg p-3 items-center">
            <Text className="text-2xl">🏆</Text>
            <Text className="font-bold text-yellow-800 text-lg">{stats.achievementsUnlocked}</Text>
            <Text className="text-xs text-yellow-700 text-center">achievements</Text>
          </View>
          
          <View className="flex-1 bg-pink-50 rounded-lg p-3 items-center">
            <Text className="text-2xl">👥</Text>
            <Text className="font-bold text-pink-800 text-lg">{stats.socialShares}</Text>
            <Text className="text-xs text-pink-700 text-center">shares</Text>
          </View>
          
          <View className="flex-1 bg-blue-50 rounded-lg p-3 items-center">
            <Text className="text-2xl">🎯</Text>
            <Text className="font-bold text-blue-800 text-lg">{stats.challengesCompleted}</Text>
            <Text className="text-xs text-blue-700 text-center">challenges</Text>
          </View>
        </View>
      </View>

      {/* Streak Info */}
      {stats.currentStreak > 0 && (
        <View className="bg-gradient-to-r from-orange-50 to-red-50 rounded-lg p-4 mt-4">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="font-bold text-orange-800">🔥 {stats.currentStreak} Day Streak</Text>
              <Text className="text-sm text-orange-600">
                Longest: {stats.longestStreak} days
              </Text>
            </View>
            <View className="items-center">
              <Text className="text-2xl">
                {stats.currentStreak >= 7 ? '🏆' : 
                 stats.currentStreak >= 3 ? '🌟' : '⭐'}
              </Text>
            </View>
          </View>
          
          {/* Streak motivation */}
          <View className="mt-3 bg-white/50 rounded-lg p-2">
            <Text className="text-xs text-orange-700 text-center">
              {stats.currentStreak === 1 && "Great start! Keep exploring to build your streak."}
              {stats.currentStreak >= 2 && stats.currentStreak < 5 && "You're building momentum! Keep going."}
              {stats.currentStreak >= 5 && stats.currentStreak < 10 && "Amazing progress! You're on fire! 🔥"}
              {stats.currentStreak >= 10 && "Incredible dedication! You're a territory master! 🎖️"}
            </Text>
          </View>
        </View>
      )}

      {/* Average Mood Improvement */}
      {stats.averageMoodImprovement > 0 && (
        <View className="bg-green-50 rounded-lg p-4 mt-4">
          <View className="flex-row items-center">
            <View className="w-10 h-10 bg-green-500 rounded-full items-center justify-center mr-3">
              <Text className="text-white font-bold">+{stats.averageMoodImprovement.toFixed(1)}</Text>
            </View>
            <View className="flex-1">
              <Text className="font-medium text-green-900">Average Mood Boost</Text>
              <Text className="text-sm text-green-700">
                Your territories consistently improve your wellbeing
              </Text>
            </View>
            <Text className="text-2xl">😊</Text>
          </View>
        </View>
      )}

      {/* Location-based insights */}
      {showLocationInsights && currentLocation && (
        <View className="bg-blue-50 rounded-lg p-4 mt-4">
          <View className="flex-row items-center mb-3">
            <Text className="text-lg">📍</Text>
            <Text className="font-medium text-blue-900 ml-2">Location Insights</Text>
          </View>
          
          <View className="space-y-2">
            <View className="flex-row justify-between">
              <Text className="text-sm text-blue-700">Unique locations visited:</Text>
              <Text className="text-sm font-medium text-blue-800">{stats.uniqueLocationsVisited}</Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text className="text-sm text-blue-700">Total distance explored:</Text>
              <Text className="text-sm font-medium text-blue-800">
                {formatDistance(stats.totalDistanceExplored)}
              </Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text className="text-sm text-blue-700">Average session distance:</Text>
              <Text className="text-sm font-medium text-blue-800">
                {stats.totalMarkers > 0 
                  ? formatDistance(stats.totalDistanceExplored / stats.totalMarkers)
                  : '0km'
                }
              </Text>
            </View>
            
            <View className="flex-row justify-between">
              <Text className="text-sm text-blue-700">Territory density:</Text>
              <Text className="text-sm font-medium text-blue-800">
                {stats.explorationRadius > 0 
                  ? (stats.totalTerritories / calculateTerritoryArea(stats.explorationRadius)).toFixed(2)
                  : '0'
                } per km²
              </Text>
            </View>
          </View>
        </View>
      )}
    </View>
  );
}