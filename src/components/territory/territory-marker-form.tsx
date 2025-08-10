import React, { useState, useEffect } from 'react';
import { ScrollView, Alert, Pressable, TextInput } from 'react-native';
import { Text, View, Button } from '@/components/ui';
import type { EmotionType, MoodScale, EnergyLevel, TerritoryCategory, LocationCoordinates } from '@/api/posts/types';
import { useLocation } from '@/hooks/use-location';
import { formatCoordinates, formatAccuracy, getAccuracyColor, formatLocationAge, isLocationFresh } from '@/lib/location-utils';

interface TerritoryMarkerFormProps {
  visible: boolean;
  currentLocation?: LocationCoordinates | null; // Made optional since we'll get it from hook
  onSubmit: (data: TerritoryMarkerFormData & { coordinates: LocationCoordinates }) => void;
  onClose: () => void;
}

interface TerritoryMarkerFormData {
  name: string;
  description: string;
  category: TerritoryCategory;
  emotions: EmotionType[];
  mood: MoodScale;
  energyLevel: EnergyLevel;
  notes: string;
  tags: string[];
  isSignificant: boolean;
}

// Emotion options with emojis
const emotionOptions: Array<{value: EmotionType, label: string, emoji: string}> = [
  { value: 'joy', label: 'Joy', emoji: '😊' },
  { value: 'contentment', label: 'Content', emoji: '😌' },
  { value: 'gratitude', label: 'Grateful', emoji: '🙏' },
  { value: 'excitement', label: 'Excited', emoji: '🎉' },
  { value: 'hope', label: 'Hopeful', emoji: '🌟' },
  { value: 'love', label: 'Love', emoji: '❤️' },
  { value: 'pride', label: 'Proud', emoji: '💪' },
  { value: 'surprise', label: 'Surprised', emoji: '😲' },
  { value: 'sadness', label: 'Sad', emoji: '😢' },
  { value: 'anxiety', label: 'Anxious', emoji: '😰' },
  { value: 'fear', label: 'Fearful', emoji: '😨' },
  { value: 'anger', label: 'Angry', emoji: '😤' },
  { value: 'frustration', label: 'Frustrated', emoji: '😖' },
  { value: 'loneliness', label: 'Lonely', emoji: '😔' },
  { value: 'shame', label: 'Ashamed', emoji: '😳' },
  { value: 'disgust', label: 'Disgusted', emoji: '🤢' },
];

// Territory categories
const categoryOptions: Array<{value: TerritoryCategory, label: string, emoji: string, description: string}> = [
  { value: 'peaceful-spot', label: 'Peaceful Spot', emoji: '🌸', description: 'A calm, tranquil place' },
  { value: 'energizing-location', label: 'Energy Boost', emoji: '⚡', description: 'Where you feel recharged' },
  { value: 'reflection-area', label: 'Reflection Space', emoji: '🤔', description: 'For deep thinking & contemplation' },
  { value: 'meditation-space', label: 'Meditation Space', emoji: '🧘', description: 'For mindfulness & meditation' },
  { value: 'inspiration-point', label: 'Inspiration Point', emoji: '💡', description: 'Where creativity flows' },
  { value: 'gratitude-corner', label: 'Gratitude Corner', emoji: '🙏', description: 'For appreciation & thankfulness' },
  { value: 'challenge-zone', label: 'Challenge Zone', emoji: '🏔️', description: 'Where you push your limits' },
  { value: 'memory-lane', label: 'Memory Lane', emoji: '📚', description: 'Connected to special memories' },
];

// Energy levels
const energyLevels: Array<{value: EnergyLevel, label: string, emoji: string}> = [
  { value: 'very-low', label: 'Very Low', emoji: '😴' },
  { value: 'low', label: 'Low', emoji: '😑' },
  { value: 'moderate', label: 'Moderate', emoji: '😐' },
  { value: 'high', label: 'High', emoji: '😊' },
  { value: 'very-high', label: 'Very High', emoji: '🚀' },
];

export function TerritoryMarkerForm({ visible, currentLocation: propLocation, onSubmit, onClose }: TerritoryMarkerFormProps) {
  const [formData, setFormData] = useState<TerritoryMarkerFormData>({
    name: '',
    description: '',
    category: 'peaceful-spot',
    emotions: [],
    mood: 5,
    energyLevel: 'moderate',
    notes: '',
    tags: [],
    isSignificant: false,
  });

  const [tagInput, setTagInput] = useState('');
  const [useManualLocation, setUseManualLocation] = useState(false);
  const [manualLocation, setManualLocation] = useState<LocationCoordinates | null>(null);

  // Use location hook for real GPS data
  const {
    currentLocation: gpsLocation,
    isLoading: locationLoading,
    error: locationError,
    hasPermission,
    accuracy,
    timestamp,
    isStale,
    getCurrentLocation,
    requestPermission,
    clearError,
  } = useLocation();

  // Determine which location to use
  const effectiveLocation = useManualLocation ? manualLocation : (propLocation || gpsLocation);

  // Auto-refresh location when form becomes visible
  useEffect(() => {
    if (visible && !useManualLocation) {
      getCurrentLocation();
    }
  }, [visible, useManualLocation, getCurrentLocation]);

  if (!visible) return null;

  const handleEmotionToggle = (emotion: EmotionType) => {
    setFormData(prev => ({
      ...prev,
      emotions: prev.emotions.includes(emotion)
        ? prev.emotions.filter(e => e !== emotion)
        : [...prev.emotions, emotion]
    }));
  };

  const handleAddTag = () => {
    if (tagInput.trim() && !formData.tags.includes(tagInput.trim())) {
      setFormData(prev => ({
        ...prev,
        tags: [...prev.tags, tagInput.trim()]
      }));
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  const handleRequestLocation = async () => {
    clearError();
    const success = await requestPermission();
    if (success) {
      await getCurrentLocation();
    }
  };

  const handleRefreshLocation = async () => {
    if (!hasPermission) {
      await handleRequestLocation();
    } else {
      await getCurrentLocation();
    }
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      Alert.alert('Missing Information', 'Please enter a name for your territory.');
      return;
    }

    if (formData.emotions.length === 0) {
      Alert.alert('Missing Information', 'Please select at least one emotion.');
      return;
    }

    if (!effectiveLocation) {
      Alert.alert('Location Error', 'Unable to determine your current location. Please enable location services or enter coordinates manually.');
      return;
    }

    onSubmit({
      ...formData,
      name: formData.name.trim(),
      description: formData.description.trim(),
      notes: formData.notes.trim(),
      coordinates: effectiveLocation,
    });
  };

  return (
    <View className="absolute inset-0 bg-black/50 justify-center items-center px-4">
      <View className="bg-white rounded-lg max-h-[90%] w-full max-w-md">
        {/* Header */}
        <View className="bg-green-500 rounded-t-lg px-4 py-3">
          <View className="flex-row items-center justify-between">
            <Text className="text-white text-lg font-bold">Mark Your Territory</Text>
            <Pressable onPress={onClose} className="w-6 h-6 items-center justify-center">
              <Text className="text-white text-xl">×</Text>
            </Pressable>
          </View>
        </View>

        <ScrollView className="px-4 py-4">
          {/* Location Info */}
          <View className="mb-4">
            {/* Location Status */}
            <View className={`rounded-lg p-3 mb-2 ${
              effectiveLocation ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
            }`}>
              <View className="flex-row items-center justify-between">
                <Text className={`font-medium text-sm ${
                  effectiveLocation ? 'text-green-800' : 'text-red-800'
                }`}>
                  📍 {useManualLocation ? 'Manual Location' : 'GPS Location'}
                </Text>
                
                {/* Location Action Buttons */}
                <View className="flex-row space-x-2">
                  {!useManualLocation && (
                    <Pressable 
                      onPress={handleRefreshLocation}
                      disabled={locationLoading}
                      className="bg-blue-500 px-2 py-1 rounded"
                    >
                      <Text className="text-white text-xs">
                        {locationLoading ? '🔄' : '🔄'}
                      </Text>
                    </Pressable>
                  )}
                  
                  <Pressable 
                    onPress={() => setUseManualLocation(!useManualLocation)}
                    className="bg-gray-500 px-2 py-1 rounded"
                  >
                    <Text className="text-white text-xs">
                      {useManualLocation ? 'GPS' : 'Manual'}
                    </Text>
                  </Pressable>
                </View>
              </View>

              {/* Location Details */}
              {effectiveLocation ? (
                <View className="mt-2">
                  <Text className={`text-xs ${
                    effectiveLocation ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {formatCoordinates(effectiveLocation)}
                  </Text>
                  
                  {/* GPS-specific info */}
                  {!useManualLocation && gpsLocation && (
                    <View className="mt-1">
                      {accuracy && (
                        <Text className={`text-xs ${getAccuracyColor(accuracy)}`}>
                          Accuracy: {formatAccuracy(accuracy)}
                        </Text>
                      )}
                      {timestamp && (
                        <Text className={`text-xs ${
                          isLocationFresh(timestamp) ? 'text-green-600' : 'text-orange-600'
                        }`}>
                          Updated: {formatLocationAge(timestamp)}
                          {isStale && ' (Stale)'}
                        </Text>
                      )}
                    </View>
                  )}
                </View>
              ) : (
                <View className="mt-2">
                  {locationError ? (
                    <View>
                      <Text className="text-red-600 text-xs mb-1">{locationError.message}</Text>
                      {locationError.code === 'PERMISSION_DENIED' && (
                        <Pressable onPress={handleRequestLocation} className="bg-blue-500 px-3 py-1 rounded">
                          <Text className="text-white text-xs">Enable Location</Text>
                        </Pressable>
                      )}
                    </View>
                  ) : (
                    <Text className="text-gray-600 text-xs">Getting location...</Text>
                  )}
                </View>
              )}
            </View>

            {/* Manual Location Input */}
            {useManualLocation && (
              <View className="bg-gray-50 rounded-lg p-3">
                <Text className="text-gray-800 font-medium text-sm mb-2">Enter Coordinates</Text>
                <View className="flex-row space-x-2">
                  <View className="flex-1">
                    <TextInput
                      className="border border-gray-300 rounded px-2 py-1 text-xs"
                      placeholder="Latitude"
                      value={manualLocation?.latitude.toString() || ''}
                      onChangeText={(text) => {
                        const lat = parseFloat(text) || 0;
                        setManualLocation(prev => ({
                          latitude: lat,
                          longitude: prev?.longitude || 0,
                        }));
                      }}
                      keyboardType="numeric"
                    />
                  </View>
                  <View className="flex-1">
                    <TextInput
                      className="border border-gray-300 rounded px-2 py-1 text-xs"
                      placeholder="Longitude"
                      value={manualLocation?.longitude.toString() || ''}
                      onChangeText={(text) => {
                        const lng = parseFloat(text) || 0;
                        setManualLocation(prev => ({
                          latitude: prev?.latitude || 0,
                          longitude: lng,
                        }));
                      }}
                      keyboardType="numeric"
                    />
                  </View>
                </View>
              </View>
            )}
          </View>

          {/* Territory Name */}
          <View className="mb-4">
            <Text className="text-gray-900 font-medium mb-2">Territory Name *</Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              placeholder="e.g. Morning Meditation Spot"
              value={formData.name}
              onChangeText={(text) => setFormData(prev => ({...prev, name: text}))}
            />
          </View>

          {/* Description */}
          <View className="mb-4">
            <Text className="text-gray-900 font-medium mb-2">Description</Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              placeholder="What makes this place special?"
              value={formData.description}
              onChangeText={(text) => setFormData(prev => ({...prev, description: text}))}
              multiline={true}
              numberOfLines={3}
              textAlignVertical="top"
            />
          </View>

          {/* Category Selection */}
          <View className="mb-4">
            <Text className="text-gray-900 font-medium mb-2">Territory Type</Text>
            <View className="flex-row flex-wrap">
              {categoryOptions.map((option) => (
                <Pressable
                  key={option.value}
                  onPress={() => setFormData(prev => ({...prev, category: option.value}))}
                  className={`border rounded-lg p-2 mr-2 mb-2 min-w-[80px] ${
                    formData.category === option.value
                      ? 'border-green-500 bg-green-50'
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  <Text className="text-center text-lg">{option.emoji}</Text>
                  <Text className={`text-xs text-center ${
                    formData.category === option.value ? 'text-green-700' : 'text-gray-600'
                  }`}>
                    {option.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Emotions */}
          <View className="mb-4">
            <Text className="text-gray-900 font-medium mb-2">How do you feel here? *</Text>
            <View className="flex-row flex-wrap">
              {emotionOptions.map((emotion) => (
                <Pressable
                  key={emotion.value}
                  onPress={() => handleEmotionToggle(emotion.value)}
                  className={`border rounded-full px-3 py-1 mr-2 mb-2 ${
                    formData.emotions.includes(emotion.value)
                      ? 'border-blue-500 bg-blue-50'
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  <Text className={`text-sm ${
                    formData.emotions.includes(emotion.value) ? 'text-blue-700' : 'text-gray-600'
                  }`}>
                    {emotion.emoji} {emotion.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Mood Scale */}
          <View className="mb-4">
            <Text className="text-gray-900 font-medium mb-2">Mood Level (1-10)</Text>
            <View className="flex-row items-center justify-between">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                <Pressable
                  key={num}
                  onPress={() => setFormData(prev => ({...prev, mood: num as MoodScale}))}
                  className={`w-8 h-8 rounded-full items-center justify-center ${
                    formData.mood === num
                      ? 'bg-green-500'
                      : 'bg-gray-200'
                  }`}
                >
                  <Text className={`text-sm font-medium ${
                    formData.mood === num ? 'text-white' : 'text-gray-600'
                  }`}>
                    {num}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Energy Level */}
          <View className="mb-4">
            <Text className="text-gray-900 font-medium mb-2">Energy Level</Text>
            <View className="flex-row flex-wrap">
              {energyLevels.map((level) => (
                <Pressable
                  key={level.value}
                  onPress={() => setFormData(prev => ({...prev, energyLevel: level.value}))}
                  className={`border rounded-lg px-3 py-2 mr-2 mb-2 ${
                    formData.energyLevel === level.value
                      ? 'border-orange-500 bg-orange-50'
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  <Text className={`text-sm ${
                    formData.energyLevel === level.value ? 'text-orange-700' : 'text-gray-600'
                  }`}>
                    {level.emoji} {level.label}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>

          {/* Notes */}
          <View className="mb-4">
            <Text className="text-gray-900 font-medium mb-2">Notes (Optional)</Text>
            <TextInput
              className="border border-gray-300 rounded-lg px-3 py-2 text-gray-900"
              placeholder="Any additional thoughts or observations..."
              value={formData.notes}
              onChangeText={(text) => setFormData(prev => ({...prev, notes: text}))}
              multiline={true}
              numberOfLines={2}
              textAlignVertical="top"
            />
          </View>

          {/* Significant Moment Toggle */}
          <View className="mb-4">
            <Pressable
              onPress={() => setFormData(prev => ({...prev, isSignificant: !prev.isSignificant}))}
              className="flex-row items-center"
            >
              <View className={`w-5 h-5 rounded border-2 mr-3 items-center justify-center ${
                formData.isSignificant ? 'bg-purple-500 border-purple-500' : 'border-gray-300'
              }`}>
                {formData.isSignificant && (
                  <Text className="text-white text-xs">✓</Text>
                )}
              </View>
              <Text className="text-gray-900 font-medium">Mark as significant moment ⭐</Text>
            </Pressable>
          </View>

          {/* Submit Buttons */}
          <View className="flex-row space-x-3 mt-4">
            <Button
              label="Cancel"
              onPress={onClose}
              className="flex-1 bg-gray-400"
            />
            <Button
              label="Mark Territory"
              onPress={handleSubmit}
              className="flex-1 bg-green-500"
            />
          </View>
        </ScrollView>
      </View>
    </View>
  );
}