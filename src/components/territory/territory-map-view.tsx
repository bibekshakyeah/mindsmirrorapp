import React from 'react';
import { Pressable } from 'react-native';
import { Text, View } from '@/components/ui';
import type { Territory, TerritoryCategory, LocationCoordinates } from '@/api/posts/types';
import { calculateDistance, formatDistance, getRelativePosition } from '@/lib/location-utils';

interface TerritoryMapViewProps {
  territories: Territory[];
  currentLocation: LocationCoordinates | null;
  onTerritorySelect?: (territory: Territory) => void;
  showDistances?: boolean;
}

// Helper to get category colors for map markers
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

// Helper to get category emoji
const getCategoryEmoji = (category: TerritoryCategory): string => {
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
  return categoryEmojis[category] || '📍';
};

// Function to calculate relative position for map display
const getMapPosition = (
  territory: LocationCoordinates, 
  center: LocationCoordinates
) => {
  // Simple calculation for demo purposes - in real app would use proper map projection
  const latDiff = (territory.latitude - center.latitude) * 100000;
  const lngDiff = (territory.longitude - center.longitude) * 100000;
  
  // Convert to percentage position within the map view (centered)
  const x = Math.max(10, Math.min(90, 50 + (lngDiff * 0.5)));
  const y = Math.max(10, Math.min(90, 50 - (latDiff * 0.5))); // Invert Y for screen coordinates
  
  return { x, y };
};

export function TerritoryMapView({ 
  territories, 
  currentLocation, 
  onTerritorySelect, 
  showDistances = true 
}: TerritoryMapViewProps) {
  const mapCenter = currentLocation || { latitude: 37.78825, longitude: -122.4324 };

  // Sort territories by distance if current location is available
  const sortedTerritories = currentLocation 
    ? [...territories].sort((a, b) => {
        const distanceA = calculateDistance(currentLocation, a.coordinates);
        const distanceB = calculateDistance(currentLocation, b.coordinates);
        return distanceA - distanceB;
      })
    : territories;

  return (
    <View className="mb-6">
      <Text className="text-lg font-semibold text-gray-900 mb-3">Territory Map</Text>
      
      <View className="h-80 bg-gradient-to-br from-blue-50 to-green-50 rounded-lg border-2 border-blue-200 relative overflow-hidden">
        {/* Map Background Pattern */}
        <View className="absolute inset-0">
          {/* Grid lines for map feel */}
          <View className="absolute inset-0 opacity-10">
            {[...Array(8)].map((_, i) => (
              <View key={`h-${i}`} className="absolute w-full h-0.5 bg-blue-300" style={{ top: `${i * 12.5}%` }} />
            ))}
            {[...Array(6)].map((_, i) => (
              <View key={`v-${i}`} className="absolute h-full w-0.5 bg-blue-300" style={{ left: `${i * 16.67}%` }} />
            ))}
          </View>
          
          {/* Map Legend */}
          <View className="absolute top-3 left-3 bg-white/90 rounded-lg p-2 shadow-sm">
            <Text className="text-xs font-medium text-gray-700">🗺️ Your Territory Map</Text>
          </View>
          
          {/* Scale indicator */}
          <View className="absolute bottom-3 left-3 bg-white/90 rounded-lg p-2 shadow-sm">
            <View className="flex-row items-center">
              <View className="w-8 h-0.5 bg-gray-600 mr-2" />
              <Text className="text-xs text-gray-600">~200m</Text>
            </View>
          </View>
        </View>

        {/* Current Location */}
        {currentLocation && (
          <View className="absolute" style={{ left: '50%', top: '50%', transform: [{ translateX: -8 }, { translateY: -8 }] }}>
            <View className="w-4 h-4 bg-blue-600 rounded-full border-2 border-white shadow-lg">
              <View className="w-full h-full rounded-full bg-blue-400 animate-pulse" />
            </View>
            <Text className="text-xs text-blue-700 font-medium text-center mt-1">You</Text>
          </View>
        )}

        {/* Territory Markers */}
        {sortedTerritories.map((territory) => {
          const position = getMapPosition(territory.coordinates, mapCenter);
          const categoryColor = getCategoryColor(territory.category);
          const categoryEmoji = getCategoryEmoji(territory.category);
          const distance = currentLocation ? calculateDistance(currentLocation, territory.coordinates) : null;
          
          return (
            <Pressable
              key={territory.id}
              onPress={() => onTerritorySelect?.(territory)}
              className="absolute"
              style={{ 
                left: `${position.x}%`, 
                top: `${position.y}%`,
                transform: [{ translateX: -12 }, { translateY: -12 }]
              }}
            >
              {/* Territory Radius Circle */}
              <View 
                className="absolute rounded-full border border-gray-300 opacity-30"
                style={{
                  width: Math.max(24, territory.radius * 0.3),
                  height: Math.max(24, territory.radius * 0.3),
                  backgroundColor: categoryColor + '20',
                  borderColor: categoryColor,
                  transform: [
                    { translateX: -(Math.max(24, territory.radius * 0.3) / 2) + 12 }, 
                    { translateY: -(Math.max(24, territory.radius * 0.3) / 2) + 12 }
                  ]
                }}
              />
              
              {/* Territory Marker */}
              <View 
                className="w-6 h-6 rounded-full border-2 border-white shadow-lg items-center justify-center"
                style={{ backgroundColor: categoryColor }}
              >
                <Text className="text-xs text-white">{categoryEmoji}</Text>
              </View>
              
              {/* Territory Label */}
              <View className="absolute top-7 left-1/2 transform -translate-x-1/2 bg-white/90 rounded px-2 py-1 shadow-sm min-w-[60px]">
                <Text className="text-xs font-medium text-gray-800 text-center" numberOfLines={1}>
                  {territory.name}
                </Text>
                <View className="flex-row items-center justify-center mt-1">
                  <Text className="text-xs text-gray-600">
                    {territory.averageMood.toFixed(1)} 
                  </Text>
                  <View className="w-1 h-1 bg-gray-400 rounded-full mx-1" />
                  <Text className="text-xs text-gray-600">
                    {territory.totalVisits}
                  </Text>
                  {showDistances && distance && (
                    <>
                      <View className="w-1 h-1 bg-gray-400 rounded-full mx-1" />
                      <Text className="text-xs text-blue-600">
                        {formatDistance(distance)}
                      </Text>
                    </>
                  )}
                </View>
              </View>
            </Pressable>
          );
        })}

        {/* Empty State */}
        {territories.length === 0 && (
          <View className="absolute inset-0 items-center justify-center">
            <Text className="text-6xl mb-2">🗺️</Text>
            <Text className="text-gray-500 font-medium">No territories yet</Text>
            <Text className="text-gray-400 text-sm text-center px-4">
              Start exploring and marking your emotional spaces
            </Text>
          </View>
        )}

        {/* Compass */}
        <View className="absolute top-3 right-3 w-8 h-8 bg-white/90 rounded-full items-center justify-center shadow-sm">
          <Text className="text-sm">🧭</Text>
        </View>
      </View>

      {/* Map Info */}
      <View className="mt-3 flex-row justify-between items-center">
        <View className="flex-1">
          <Text className="text-sm text-gray-600">
            {territories.length} {territories.length === 1 ? 'territory' : 'territories'} in view
          </Text>
          {/* Closest Territory Info */}
          {currentLocation && territories.length > 0 && (
            <Text className="text-xs text-blue-600 mt-1">
              Closest: {sortedTerritories[0].name} • {formatDistance(calculateDistance(currentLocation, sortedTerritories[0].coordinates))}
            </Text>
          )}
        </View>
        
        <View className="flex-row items-center ml-2">
          <View className="w-3 h-3 bg-blue-600 rounded-full mr-2" />
          <Text className="text-xs text-gray-600">You</Text>
        </View>
      </View>

      {/* Category Legend */}
      {territories.length > 0 && (
        <View className="mt-3 bg-white border border-gray-200 rounded-lg p-3">
          <Text className="text-sm font-medium text-gray-900 mb-2">Territory Types</Text>
          <View className="flex-row flex-wrap">
            {Array.from(new Set(territories.map(t => t.category))).map((category) => {
              const categoryColor = getCategoryColor(category);
              const categoryEmoji = getCategoryEmoji(category);
              const count = territories.filter(t => t.category === category).length;
              
              return (
                <View key={category} className="flex-row items-center mr-4 mb-2">
                  <View 
                    className="w-3 h-3 rounded-full mr-2 border border-white"
                    style={{ backgroundColor: categoryColor }}
                  />
                  <Text className="text-xs text-gray-600">
                    {categoryEmoji} {category.replace('-', ' ')} ({count})
                  </Text>
                </View>
              );
            })}
          </View>
        </View>
      )}

      {/* Map Controls Hint */}
      <View className="mt-2">
        <Text className="text-xs text-gray-500 text-center">
          💡 Tap territory markers to see details • Actual map integration coming soon
        </Text>
      </View>
    </View>
  );
}