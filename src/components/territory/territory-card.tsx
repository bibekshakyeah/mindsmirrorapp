import React from 'react';
import { Pressable } from 'react-native';
import { Text, View } from '@/components/ui';
import type { Territory, TerritoryCategory, EmotionType, LocationCoordinates } from '@/api/posts/types';
import { formatCoordinates, formatDistance, calculateDistance, getRelativePosition, formatArea, calculateTerritoryArea } from '@/lib/location-utils';

interface TerritoryCardProps {
  territory: Territory;
  currentLocation?: LocationCoordinates | null;
  showLocation?: boolean;
  showDistance?: boolean;
  onPress?: () => void;
}

// Helper function to get category display info
const getCategoryInfo = (category: TerritoryCategory) => {
  const categoryMap = {
    'peaceful-spot': { emoji: '🌸', label: 'Peaceful Spot', color: 'bg-green-500' },
    'energizing-location': { emoji: '⚡', label: 'Energy Boost', color: 'bg-amber-500' },
    'reflection-area': { emoji: '🤔', label: 'Reflection Area', color: 'bg-purple-500' },
    'meditation-space': { emoji: '🧘', label: 'Meditation Space', color: 'bg-cyan-500' },
    'inspiration-point': { emoji: '💡', label: 'Inspiration Point', color: 'bg-red-500' },
    'gratitude-corner': { emoji: '🙏', label: 'Gratitude Corner', color: 'bg-pink-500' },
    'challenge-zone': { emoji: '🏔️', label: 'Challenge Zone', color: 'bg-orange-500' },
    'memory-lane': { emoji: '📚', label: 'Memory Lane', color: 'bg-indigo-500' },
    'custom': { emoji: '📍', label: 'Custom', color: 'bg-gray-500' },
  };
  return categoryMap[category] || categoryMap.custom;
};

// Helper function to get mood color
const getMoodColor = (mood: number): string => {
  if (mood >= 8) return 'border-green-400 bg-green-50';
  if (mood >= 6) return 'border-amber-400 bg-amber-50';
  if (mood >= 4) return 'border-orange-400 bg-orange-50';
  return 'border-red-400 bg-red-50';
};

// Helper function to format emotion tags
const formatEmotions = (emotions: EmotionType[]): string => {
  const emotionEmojis: Record<EmotionType, string> = {
    joy: '😊',
    sadness: '😢', 
    anger: '😤',
    fear: '😰',
    surprise: '😲',
    disgust: '🤢',
    love: '❤️',
    gratitude: '🙏',
    anxiety: '😰',
    excitement: '🎉',
    contentment: '😌',
    frustration: '😤',
    hope: '🌟',
    loneliness: '😔',
    pride: '💪',
    shame: '😳'
  };
  
  return emotions.slice(0, 3).map(emotion => emotionEmojis[emotion]).join(' ');
};

// Helper function to format time ago
const formatTimeAgo = (dateString: string): string => {
  const date = new Date(dateString);
  const now = new Date();
  const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60));
  
  if (diffInHours < 1) return 'Less than an hour ago';
  if (diffInHours < 24) return `${diffInHours} hours ago`;
  
  const diffInDays = Math.floor(diffInHours / 24);
  if (diffInDays < 7) return `${diffInDays} days ago`;
  
  const diffInWeeks = Math.floor(diffInDays / 7);
  if (diffInWeeks < 4) return `${diffInWeeks} weeks ago`;
  
  return date.toLocaleDateString();
};

export function TerritoryCard({ 
  territory, 
  currentLocation, 
  showLocation = true, 
  showDistance = true, 
  onPress 
}: TerritoryCardProps) {
  const categoryInfo = getCategoryInfo(territory.category);
  const moodColorClass = getMoodColor(territory.averageMood);
  const emotionString = formatEmotions(territory.dominantEmotions);
  const timeAgo = formatTimeAgo(territory.lastVisitDate);

  // Calculate distance and relative position if current location is available
  const distanceInfo = currentLocation && showDistance 
    ? getRelativePosition(currentLocation, territory.coordinates)
    : null;
  
  const territoryArea = formatArea(calculateTerritoryArea(territory.radius / 1000)); // radius is in meters, convert to km

  return (
    <Pressable
      onPress={onPress}
      className={`border-2 ${moodColorClass} rounded-lg p-4 mb-3 active:scale-95 transition-transform`}
    >
      {/* Header with category and mood */}
      <View className="flex-row items-center justify-between mb-3">
        <View className="flex-row items-center">
          <View className={`w-8 h-8 ${categoryInfo.color} rounded-full items-center justify-center mr-3`}>
            <Text className="text-white text-sm">{categoryInfo.emoji}</Text>
          </View>
          <View className="flex-1">
            <Text className="font-bold text-gray-900 text-lg">{territory.name}</Text>
            <Text className="text-sm text-gray-600">{categoryInfo.label}</Text>
          </View>
        </View>
        
        {/* Mood indicator */}
        <View className="items-center">
          <View className="bg-white rounded-full px-2 py-1 shadow-sm">
            <Text className="font-bold text-gray-800">{territory.averageMood.toFixed(1)}</Text>
          </View>
          <Text className="text-xs text-gray-500 mt-1">mood</Text>
        </View>
      </View>

      {/* Description */}
      {territory.description && (
        <Text className="text-gray-700 text-sm mb-3 leading-5">
          {territory.description}
        </Text>
      )}

      {/* Emotions row */}
      {territory.dominantEmotions.length > 0 && (
        <View className="flex-row items-center mb-3">
          <Text className="text-lg mr-2">{emotionString}</Text>
          <Text className="text-sm text-gray-600">
            Most felt: {territory.dominantEmotions.slice(0, 2).join(', ')}
          </Text>
        </View>
      )}

      {/* Location info */}
      {showLocation && (
        <View className="bg-gray-50 rounded-lg p-2 mb-3">
          <View className="flex-row items-center justify-between">
            <View className="flex-1">
              <Text className="text-xs text-gray-600 mb-1">
                📍 {formatCoordinates(territory.coordinates, 4)}
              </Text>
              <Text className="text-xs text-gray-500">
                Area: {territoryArea} • Radius: {territory.radius}m
              </Text>
            </View>
            
            {distanceInfo && (
              <View className="items-end ml-2">
                <Text className="text-sm font-medium text-blue-600">
                  {distanceInfo.distance}
                </Text>
                <Text className="text-xs text-gray-500">
                  {distanceInfo.direction}
                </Text>
              </View>
            )}
          </View>
        </View>
      )}

      {/* Stats row */}
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center space-x-4">
          <View className="flex-row items-center">
            <Text className="text-xs text-gray-500 mr-1">🚶</Text>
            <Text className="text-sm font-medium text-gray-700">{territory.totalVisits} visits</Text>
          </View>
          
          <View className="flex-row items-center">
            <Text className="text-xs text-gray-500 mr-1">⭐</Text>
            <Text className="text-sm font-medium text-gray-700">{territory.personalRating}/10</Text>
          </View>
          
          {territory.reminderEnabled && (
            <View className="flex-row items-center">
              <Text className="text-xs text-blue-500">🔔</Text>
            </View>
          )}
        </View>

        <Text className="text-xs text-gray-500">
          {timeAgo}
        </Text>
      </View>

      {/* Tags */}
      {territory.tags.length > 0 && (
        <View className="flex-row flex-wrap mt-3">
          {territory.tags.slice(0, 3).map((tag, index) => (
            <View key={index} className="bg-white rounded-full px-2 py-1 mr-2 mb-1 shadow-sm">
              <Text className="text-xs text-gray-600">#{tag}</Text>
            </View>
          ))}
          {territory.tags.length > 3 && (
            <View className="bg-gray-100 rounded-full px-2 py-1">
              <Text className="text-xs text-gray-500">+{territory.tags.length - 3} more</Text>
            </View>
          )}
        </View>
      )}

      {/* Visibility indicator */}
      {territory.visibility !== 'private' && (
        <View className="absolute top-2 right-2">
          <View className="bg-blue-500 rounded-full px-2 py-1">
            <Text className="text-white text-xs">
              {territory.visibility === 'public' ? '🌍' : 
               territory.visibility === 'friends' ? '👥' : 
               territory.visibility === 'community' ? '🏘️' : '🔒'}
            </Text>
          </View>
        </View>
      )}
    </Pressable>
  );
}