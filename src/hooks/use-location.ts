import { useState, useEffect, useCallback, useRef } from 'react';
import * as Location from 'expo-location';
import type { LocationCoordinates } from '@/api/posts/types';

export interface LocationError {
  code: 'PERMISSION_DENIED' | 'LOCATION_UNAVAILABLE' | 'TIMEOUT' | 'UNKNOWN';
  message: string;
}

export interface LocationState {
  // Current location data
  currentLocation: LocationCoordinates | null;
  isLoading: boolean;
  error: LocationError | null;
  
  // Permission state
  hasPermission: boolean;
  permissionStatus: Location.LocationPermissionResponse | null;
  
  // Location accuracy and reliability
  accuracy: number | null; // in meters
  timestamp: number | null;
  isStale: boolean; // true if location is older than 2 minutes
  
  // Methods
  getCurrentLocation: (options?: LocationOptions) => Promise<LocationCoordinates | null>;
  requestPermission: () => Promise<boolean>;
  clearError: () => void;
  refresh: () => Promise<void>;
}

export interface LocationOptions {
  accuracy?: Location.LocationAccuracy;
  distanceInterval?: number;
}

const DEFAULT_OPTIONS: LocationOptions = {
  accuracy: Location.LocationAccuracy.Balanced,
};

export function useLocation(options: LocationOptions = {}): LocationState {
  const [currentLocation, setCurrentLocation] = useState<LocationCoordinates | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<LocationError | null>(null);
  const [hasPermission, setHasPermission] = useState(false);
  const [permissionStatus, setPermissionStatus] = useState<Location.LocationPermissionResponse | null>(null);
  const [accuracy, setAccuracy] = useState<number | null>(null);
  const [timestamp, setTimestamp] = useState<number | null>(null);
  
  const locationOptions = { ...DEFAULT_OPTIONS, ...options };
  const watchSubscription = useRef<Location.LocationSubscription | null>(null);

  // Check if location is stale (older than 2 minutes)
  const isStale = timestamp ? Date.now() - timestamp > 120000 : false;

  // Clear any existing error
  const clearError = useCallback(() => {
    setError(null);
  }, []);

  // Request location permission
  const requestPermission = useCallback(async (): Promise<boolean> => {
    try {
      setIsLoading(true);
      setError(null);

      console.log('📍 Requesting location permission...');
      
      // Check if location services are enabled
      const serviceEnabled = await Location.hasServicesEnabledAsync();
      if (!serviceEnabled) {
        const errorMsg = 'Location services are disabled. Please enable them in your device settings.';
        setError({ code: 'LOCATION_UNAVAILABLE', message: errorMsg });
        console.log('❌ Location services disabled');
        return false;
      }

      // Request foreground permission
      const { status, granted, canAskAgain } = await Location.requestForegroundPermissionsAsync();
      const permission = { status, granted, canAskAgain } as Location.LocationPermissionResponse;
      
      setPermissionStatus(permission);
      setHasPermission(granted);

      console.log('📍 Location permission result:', { status, granted, canAskAgain });

      if (!granted) {
        const errorMsg = canAskAgain 
          ? 'Location permission was denied. Please allow location access to use this feature.'
          : 'Location permission was permanently denied. Please enable it in your device settings.';
        
        setError({ code: 'PERMISSION_DENIED', message: errorMsg });
        console.log('❌ Location permission denied');
        return false;
      }

      console.log('✅ Location permission granted');
      return true;
    } catch (err) {
      console.error('❌ Error requesting location permission:', err);
      setError({
        code: 'UNKNOWN',
        message: 'Failed to request location permission. Please try again.'
      });
      return false;
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Get current location
  const getCurrentLocation = useCallback(async (customOptions?: LocationOptions): Promise<LocationCoordinates | null> => {
    const finalOptions = { ...locationOptions, ...customOptions };
    
    try {
      setIsLoading(true);
      setError(null);

      console.log('📍 Getting current location with options:', finalOptions);

      // Check permission first
      if (!hasPermission) {
        const permissionGranted = await requestPermission();
        if (!permissionGranted) {
          return null;
        }
      }

      // Get location
      const location = await Location.getCurrentPositionAsync({
        accuracy: finalOptions.accuracy,
      });

      const coords: LocationCoordinates = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        altitude: location.coords.altitude || undefined,
        accuracy: location.coords.accuracy || undefined,
      };

      setCurrentLocation(coords);
      setAccuracy(location.coords.accuracy || null);
      setTimestamp(location.timestamp);

      console.log('✅ Location obtained:', {
        lat: coords.latitude.toFixed(6),
        lng: coords.longitude.toFixed(6),
        accuracy: coords.accuracy ? `${coords.accuracy.toFixed(0)}m` : 'unknown'
      });

      return coords;
    } catch (err: any) {
      console.error('❌ Error getting location:', err);
      
      let errorCode: LocationError['code'] = 'UNKNOWN';
      let errorMessage = 'Failed to get your location. Please try again.';

      if (err?.code) {
        switch (err.code) {
          case 'TIMEOUT':
            errorCode = 'TIMEOUT';
            errorMessage = 'Location request timed out. Please try again.';
            break;
          case 'PERMISSION_DENIED':
            errorCode = 'PERMISSION_DENIED';
            errorMessage = 'Location permission was denied.';
            break;
          case 'LOCATION_UNAVAILABLE':
            errorCode = 'LOCATION_UNAVAILABLE';
            errorMessage = 'Location is currently unavailable.';
            break;
        }
      }

      setError({ code: errorCode, message: errorMessage });
      return null;
    } finally {
      setIsLoading(false);
    }
  }, [hasPermission, requestPermission, locationOptions]);

  // Refresh current location
  const refresh = useCallback(async (): Promise<void> => {
    await getCurrentLocation();
  }, [getCurrentLocation]);

  // Check initial permission status
  useEffect(() => {
    const checkInitialPermissions = async () => {
      try {
        console.log('📍 Checking initial location permissions...');
        
        const { status, granted, canAskAgain } = await Location.getForegroundPermissionsAsync();
        const permission = { status, granted, canAskAgain } as Location.LocationPermissionResponse;
        
        setPermissionStatus(permission);
        setHasPermission(granted);
        
        console.log('📍 Initial permission status:', { status, granted, canAskAgain });

        // If we have permission, get initial location
        if (granted) {
          await getCurrentLocation();
        }
      } catch (err) {
        console.error('❌ Error checking initial permissions:', err);
        setError({
          code: 'UNKNOWN',
          message: 'Failed to check location permissions.'
        });
      }
    };

    checkInitialPermissions();
  }, []);

  // Cleanup location subscription on unmount
  useEffect(() => {
    return () => {
      if (watchSubscription.current) {
        watchSubscription.current.remove();
        watchSubscription.current = null;
      }
    };
  }, []);

  return {
    currentLocation,
    isLoading,
    error,
    hasPermission,
    permissionStatus,
    accuracy,
    timestamp,
    isStale,
    getCurrentLocation,
    requestPermission,
    clearError,
    refresh,
  };
}

// Additional utility hook for watching location changes
export interface LocationWatchOptions extends LocationOptions {
  timeInterval?: number; // minimum time interval in milliseconds
}

export function useLocationWatch(options: LocationWatchOptions = {}) {
  const [locations, setLocations] = useState<LocationCoordinates[]>([]);
  const [isWatching, setIsWatching] = useState(false);
  
  const watchOptions = {
    ...DEFAULT_OPTIONS,
    distanceInterval: 5, // 5 meters
    timeInterval: 5000, // 5 seconds
    ...options
  };
  
  const watchSubscription = useRef<Location.LocationSubscription | null>(null);
  
  const startWatching = useCallback(async (): Promise<boolean> => {
    try {
      console.log('📍 Starting location watch...');
      setIsWatching(true);
      
      // Check permission first
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        console.log('❌ Location permission not granted');
        setIsWatching(false);
        return false;
      }
      
      // Start watching
      watchSubscription.current = await Location.watchPositionAsync(
        {
          accuracy: watchOptions.accuracy,
          timeInterval: watchOptions.timeInterval,
          distanceInterval: watchOptions.distanceInterval,
        },
        (location) => {
          const coords: LocationCoordinates = {
            latitude: location.coords.latitude,
            longitude: location.coords.longitude,
            altitude: location.coords.altitude || undefined,
            accuracy: location.coords.accuracy || undefined,
          };
          
          console.log('📍 Location update:', {
            lat: coords.latitude.toFixed(6),
            lng: coords.longitude.toFixed(6),
            accuracy: coords.accuracy ? `${coords.accuracy.toFixed(0)}m` : 'unknown'
          });
          
          setLocations(prev => [...prev, coords]);
        }
      );
      
      console.log('✅ Location watch started');
      return true;
    } catch (err) {
      console.error('❌ Error starting location watch:', err);
      setIsWatching(false);
      return false;
    }
  }, [watchOptions]);
  
  const stopWatching = useCallback(() => {
    if (watchSubscription.current) {
      watchSubscription.current.remove();
      watchSubscription.current = null;
    }
    setIsWatching(false);
    console.log('⏹️ Location watch stopped');
  }, []);
  
  const clearLocations = useCallback(() => {
    setLocations([]);
  }, []);
  
  // Cleanup on unmount
  useEffect(() => {
    return () => {
      stopWatching();
    };
  }, [stopWatching]);
  
  return {
    locations,
    isWatching,
    startWatching,
    stopWatching,
    clearLocations,
  };
}