import React, { useState, useEffect } from 'react';
import { ScrollView, Alert, Dimensions } from 'react-native';
import * as Location from 'expo-location';
import { Pedometer } from 'expo-sensors';

import { FocusAwareStatusBar, Text, View, Button, SafeAreaView } from '@/components/ui';

type WalkSession = {
  id: string;
  startTime: Date;
  endTime?: Date;
  steps: number;
  distance: number;
  duration: number;
  calories: number;
};

export default function Trails() {
  const [isTracking, setIsTracking] = useState(false);
  const [currentSteps, setCurrentSteps] = useState(0);
  const [currentDistance, setCurrentDistance] = useState(0);
  const [currentDuration, setCurrentDuration] = useState(0);
  const [currentCalories, setCurrentCalories] = useState(0);
  const [locationPermission, setLocationPermission] = useState(false);
  const [pedometerPermission, setPedometerPermission] = useState(false);
  const [pedometerAvailable, setPedometerAvailable] = useState(false);
  const [walkSessions, setWalkSessions] = useState<WalkSession[]>([]);
  const [debugInfo, setDebugInfo] = useState<string>('');
  const [routeCoordinates, setRouteCoordinates] = useState<Array<{latitude: number, longitude: number}>>([]);
  const [currentLocation, setCurrentLocation] = useState<{latitude: number, longitude: number} | null>(null);
  const [showMap, setShowMap] = useState(false);

  // Check permissions and sensor availability on mount
  useEffect(() => {
    checkSensors();
  }, []);

  const checkSensors = async () => {
    try {
      // Temporarily disable location to prevent crashes
      setLocationPermission(false);
      console.log('📍 Location temporarily disabled to prevent crashes');

      // Check pedometer availability and permission
      try {
        const isAvailable = await Pedometer.isAvailableAsync();
        setPedometerAvailable(isAvailable);
        console.log('👟 Pedometer available:', isAvailable);

        if (isAvailable) {
          const { status: pedometerStatus } = await Pedometer.requestPermissionsAsync();
          setPedometerPermission(pedometerStatus === 'granted');
          console.log('👟 Pedometer permission:', pedometerStatus);
        }
      } catch (pedometerError) {
        console.log('👟 Pedometer error:', pedometerError);
        setPedometerAvailable(false);
        setPedometerPermission(false);
      }

      setDebugInfo(`Location: Disabled, Pedometer: ${pedometerAvailable ? 'Available' : 'Not Available'}`);
    } catch (error) {
      console.error('Error checking sensors:', error);
    }
  };

  const startWalk = async () => {
    try {
      setIsTracking(true);
      setCurrentSteps(0);
      setCurrentDistance(0);
      setCurrentDuration(0);
      setCurrentCalories(0);

      console.log('🚶‍♂️ Starting walk with sensors...');
      console.log('📍 Location permission:', locationPermission);
      console.log('👟 Pedometer available:', pedometerAvailable);
      console.log('👟 Pedometer permission:', pedometerPermission);

      // Start real pedometer if available
      if (pedometerAvailable && pedometerPermission) {
        try {
          const subscription = Pedometer.watchStepCount((result) => {
            console.log('👟 Real step detected:', result.steps);
            setCurrentSteps(result.steps);
            setCurrentCalories(Math.round(result.steps * 0.04));
          });
          console.log('✅ Real pedometer started successfully');
        } catch (pedometerError) {
          console.error('❌ Pedometer error:', pedometerError);
        }
      } else {
        console.log('📱 Using simulated steps (pedometer not available)');
      }

      // Location tracking temporarily disabled
      console.log('📱 Location tracking temporarily disabled');
      // Simulate distance based on steps
      setCurrentDistance(currentSteps * 0.0008); // Rough estimate: 1 step ≈ 0.8 meters
      
      // Simulate route for testing
      const startLat = 37.78825;
      const startLng = -122.4324;
      setCurrentLocation({ latitude: startLat, longitude: startLng });
      setRouteCoordinates([{ latitude: startLat, longitude: startLng }]);

      Alert.alert('Walk Started!', 'Check console for sensor updates!');
    } catch (error) {
      console.error('Error starting walk:', error);
      Alert.alert('Error', 'Unable to start walk tracking. Please try again.');
      setIsTracking(false);
    }
  };

  const stopWalk = () => {
    try {
      setIsTracking(false);
      
      // Save walk session
      const session: WalkSession = {
        id: Date.now().toString(),
        startTime: new Date(Date.now() - currentDuration * 1000),
        endTime: new Date(),
        steps: currentSteps,
        distance: currentDistance,
        duration: currentDuration,
        calories: currentCalories,
      };

      setWalkSessions(prev => [session, ...prev]);
      
      // Reset current values
      setCurrentSteps(0);
      setCurrentDuration(0);
      setCurrentCalories(0);
      
      console.log('⏹️ Walk stopped successfully');
      console.log('📊 Session saved:', {
        steps: session.steps,
        duration: formatTime(session.duration),
        calories: session.calories
      });
      Alert.alert('Walk Completed!', `Great job! You walked ${session.steps} steps in ${formatTime(session.duration)}`);
    } catch (error) {
      console.error('Error stopping walk:', error);
    }
  };

  // Update duration and simulate steps when tracking
  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTracking) {
      interval = setInterval(() => {
        setCurrentDuration(prev => prev + 1);
        // Simulate step counting (1 step every 2 seconds)
        setCurrentSteps(prev => {
          const newSteps = prev + 1;
          console.log(`👟 Step ${newSteps} taken! Duration: ${formatTime(currentDuration + 1)}`);
          // Update distance based on steps
          setCurrentDistance(newSteps * 0.0008); // 1 step ≈ 0.8 meters
          
          // Simulate route progression
          if (currentLocation) {
            const newLat = currentLocation.latitude + (Math.random() - 0.5) * 0.0001;
            const newLng = currentLocation.longitude + (Math.random() - 0.5) * 0.0001;
            const newCoord = { latitude: newLat, longitude: newLng };
            setCurrentLocation(newCoord);
            setRouteCoordinates(prev => [...prev, newCoord]);
          }
          
          return newSteps;
        });
        setCurrentCalories(prev => Math.round((prev + 1) * 0.04));
      }, 2000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTracking, currentDuration]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getWeeklyProgress = () => {
    const thisWeek = walkSessions.filter(session => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return session.startTime > weekAgo;
    });
    return thisWeek.length;
  };

  return (
    <SafeAreaView className="flex-1 bg-white">
      <FocusAwareStatusBar />
      <ScrollView className="flex-1 p-4">
        {/* Header */}
        <View className="mb-6">
          <Text className="text-2xl font-bold text-gray-900">Your Walk</Text>
          <Text className="text-gray-600 mt-1">Track your daily activity</Text>
        </View>

        {/* Debug Info */}
        <View className="bg-gray-100 rounded-lg p-3 mb-4">
          <Text className="text-sm font-medium text-gray-800 mb-1">🔧 Sensor Status:</Text>
          <Text className="text-xs text-gray-600">
            📍 Location: {locationPermission ? '✅ Granted' : '❌ Denied'}
          </Text>
          <Text className="text-xs text-gray-600">
            👟 Pedometer: {pedometerAvailable ? (pedometerPermission ? '✅ Available & Granted' : '⚠️ Available but Denied') : '❌ Not Available'}
          </Text>
          <Text className="text-xs text-gray-600 mt-1">
            💡 Check console for real-time sensor updates
          </Text>
        </View>

        {/* Today's Stats */}
        <View className="bg-blue-50 rounded-lg p-4 mb-6">
          <Text className="text-lg font-semibold text-blue-900 mb-2">Today's Progress</Text>
          <View className="flex-row justify-between">
            <View className="items-center">
              <Text className="text-3xl font-bold text-blue-600">{currentSteps}</Text>
              <Text className="text-sm text-blue-700">Steps</Text>
            </View>
            <View className="items-center">
              <Text className="text-3xl font-bold text-blue-600">{formatTime(currentDuration)}</Text>
              <Text className="text-sm text-blue-700">Minutes</Text>
            </View>
            <View className="items-center">
              <Text className="text-3xl font-bold text-blue-600">{currentDistance.toFixed(2)}</Text>
              <Text className="text-sm text-blue-700">km</Text>
            </View>
            <View className="items-center">
              <Text className="text-3xl font-bold text-blue-600">{currentCalories}</Text>
              <Text className="text-sm text-blue-700">Calories</Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-900 mb-3">Quick Start</Text>
          <View className="flex-row space-x-3">
            <Button
              label={isTracking ? "Stop Walk" : "Start Walk"}
              onPress={isTracking ? stopWalk : startWalk}
              className={`flex-1 ${isTracking ? 'bg-red-500' : 'bg-green-500'}`}
            />
            <Button
              label={showMap ? "Hide Map" : "Show Map"}
              onPress={() => setShowMap(!showMap)}
              className="flex-1 bg-blue-500"
            />
          </View>
          {isTracking && (
            <View className="mt-3 bg-green-100 rounded-lg p-3">
              <Text className="text-center text-green-800 font-medium">
                🟢 ACTIVE - Walk tracking in progress...
              </Text>
              <Text className="text-center text-green-600 text-sm mt-1">
                Check console for real-time updates
              </Text>
            </View>
          )}
        </View>



        {/* Route Visualization */}
        {showMap && (
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-3">Walk Route</Text>
            <View className="h-64 bg-gray-100 rounded-lg p-4 items-center justify-center">
              <View className="w-full h-full bg-white rounded-lg border-2 border-blue-200 relative">
                {/* Route Path */}
                {routeCoordinates.length > 1 && (
                  <View className="absolute inset-0">
                    <View className="w-full h-full bg-blue-50 rounded-lg">
                      <Text className="text-center text-blue-600 font-medium mt-4">
                        🗺️ Route Visualization
                      </Text>
                      <View className="flex-row justify-center mt-2">
                        <View className="w-2 h-2 bg-blue-500 rounded-full mx-1" />
                        <View className="w-2 h-2 bg-blue-500 rounded-full mx-1" />
                        <View className="w-2 h-2 bg-blue-500 rounded-full mx-1" />
                        <Text className="text-blue-600 text-xs ml-2">Route Points</Text>
                      </View>
                    </View>
                  </View>
                )}
                
                {/* Current Position */}
                {currentLocation && (
                  <View className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                    <View className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-lg" />
                    <Text className="text-xs text-gray-600 text-center mt-1">You</Text>
                  </View>
                )}
                
                {/* Route Info */}
                <View className="absolute bottom-2 left-2 right-2">
                  <View className="bg-white rounded-lg p-2 shadow-sm">
                    <Text className="text-xs text-gray-600 text-center">
                      {routeCoordinates.length > 0 
                        ? `📍 ${routeCoordinates.length} points tracked • ${currentDistance.toFixed(2)} km`
                        : "Start walking to see your route"
                      }
                    </Text>
                  </View>
                </View>
              </View>
            </View>
            <Text className="text-sm text-gray-600 mt-2 text-center">
              {routeCoordinates.length > 0 
                ? `Route: ${routeCoordinates.length} points tracked`
                : "Start walking to see your route visualization"
              }
            </Text>
          </View>
        )}

        {/* Weekly Goal */}
        <View className="bg-purple-50 rounded-lg p-4 mb-6">
          <Text className="text-lg font-semibold text-purple-900 mb-2">Weekly Goal</Text>
          <View className="mb-2">
            <View className="flex-row justify-between mb-1">
              <Text className="text-sm text-purple-700">Progress</Text>
              <Text className="text-sm text-purple-700">{getWeeklyProgress()}/5 days</Text>
            </View>
            <View className="bg-purple-200 rounded-full h-2">
              <View 
                className="bg-purple-600 rounded-full h-2" 
                style={{ width: `${Math.min((getWeeklyProgress() / 5) * 100, 100)}%` }}
              />
            </View>
          </View>
          <Text className="text-sm text-purple-600">Walk 30 minutes, 5 days this week</Text>
        </View>

        {/* Recent Walks */}
        {walkSessions.length > 0 && (
          <View className="mb-6">
            <Text className="text-lg font-semibold text-gray-900 mb-3">Recent Walks</Text>
            {walkSessions.slice(0, 3).map((session) => (
              <View key={session.id} className="bg-gray-50 rounded-lg p-3 mb-2">
                <View className="flex-row justify-between items-center">
                  <Text className="font-medium text-gray-900">
                    {session.startTime.toLocaleDateString()}
                  </Text>
                  <Text className="text-sm text-gray-600">
                    {formatTime(session.duration)}
                  </Text>
                </View>
                <View className="flex-row justify-between mt-1">
                  <Text className="text-sm text-gray-600">{session.steps} steps</Text>
                  <Text className="text-sm text-gray-600">{session.calories} cal</Text>
                </View>
              </View>
            ))}
          </View>
        )}

        {/* Tips */}
        <View className="bg-gray-50 rounded-lg p-4">
          <Text className="text-lg font-semibold text-gray-900 mb-2">💡 Daily Tip</Text>
          <Text className="text-gray-700">
            {isTracking 
              ? "Great job! Keep moving to reach your daily goals."
              : "Start with a 10-minute walk and gradually increase. Even small steps count towards your health goals!"
            }
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
