import type { LocationCoordinates } from '@/api/posts/types';

/**
 * Location utility functions for territory and location-based features
 * Includes distance calculations, formatting, and validation
 */

// Earth's radius in kilometers
const EARTH_RADIUS_KM = 6371;

/**
 * Calculate the distance between two coordinates using the Haversine formula
 * @param coord1 First coordinate
 * @param coord2 Second coordinate
 * @returns Distance in kilometers
 */
export function calculateDistance(
  coord1: LocationCoordinates,
  coord2: LocationCoordinates
): number {
  const lat1Rad = toRadians(coord1.latitude);
  const lat2Rad = toRadians(coord2.latitude);
  const deltaLatRad = toRadians(coord2.latitude - coord1.latitude);
  const deltaLngRad = toRadians(coord2.longitude - coord1.longitude);

  const a = 
    Math.sin(deltaLatRad / 2) * Math.sin(deltaLatRad / 2) +
    Math.cos(lat1Rad) * Math.cos(lat2Rad) *
    Math.sin(deltaLngRad / 2) * Math.sin(deltaLngRad / 2);
  
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  
  return EARTH_RADIUS_KM * c;
}

/**
 * Calculate the distance between multiple points (path/route)
 * @param coordinates Array of coordinates representing a path
 * @returns Total distance in kilometers
 */
export function calculatePathDistance(coordinates: LocationCoordinates[]): number {
  if (coordinates.length < 2) return 0;
  
  let totalDistance = 0;
  for (let i = 1; i < coordinates.length; i++) {
    totalDistance += calculateDistance(coordinates[i - 1], coordinates[i]);
  }
  
  return totalDistance;
}

/**
 * Format distance for display
 * @param distanceKm Distance in kilometers
 * @param precision Number of decimal places (default: 2)
 * @returns Formatted distance string with appropriate unit
 */
export function formatDistance(distanceKm: number, precision: number = 2): string {
  if (distanceKm < 0.001) {
    return '< 1m';
  } else if (distanceKm < 1) {
    const meters = Math.round(distanceKm * 1000);
    return `${meters}m`;
  } else if (distanceKm < 10) {
    return `${distanceKm.toFixed(precision)}km`;
  } else {
    return `${distanceKm.toFixed(1)}km`;
  }
}

/**
 * Format coordinates for display
 * @param coordinates Location coordinates
 * @param precision Number of decimal places (default: 6)
 * @returns Formatted coordinate string
 */
export function formatCoordinates(
  coordinates: LocationCoordinates, 
  precision: number = 6
): string {
  const lat = coordinates.latitude.toFixed(precision);
  const lng = coordinates.longitude.toFixed(precision);
  return `${lat}, ${lng}`;
}

/**
 * Format coordinates as degrees, minutes, seconds (DMS)
 * @param coordinates Location coordinates
 * @returns DMS formatted string
 */
export function formatCoordinatesDMS(coordinates: LocationCoordinates): string {
  const latDMS = convertToDMS(coordinates.latitude, true);
  const lngDMS = convertToDMS(coordinates.longitude, false);
  return `${latDMS}, ${lngDMS}`;
}

/**
 * Format GPS accuracy for display
 * @param accuracy Accuracy in meters
 * @returns Formatted accuracy string with quality indicator
 */
export function formatAccuracy(accuracy: number | null | undefined): string {
  if (!accuracy) return 'Unknown';
  
  const rounded = Math.round(accuracy);
  let quality = '';
  
  if (accuracy <= 5) {
    quality = 'Excellent';
  } else if (accuracy <= 10) {
    quality = 'Good';
  } else if (accuracy <= 20) {
    quality = 'Fair';
  } else {
    quality = 'Poor';
  }
  
  return `±${rounded}m (${quality})`;
}

/**
 * Get accuracy quality color for UI
 * @param accuracy Accuracy in meters
 * @returns Color string for UI components
 */
export function getAccuracyColor(accuracy: number | null | undefined): string {
  if (!accuracy) return 'text-gray-500';
  
  if (accuracy <= 5) return 'text-green-600';
  if (accuracy <= 10) return 'text-blue-600';
  if (accuracy <= 20) return 'text-yellow-600';
  return 'text-red-600';
}

/**
 * Check if a location is within a territory boundary
 * @param location Location to check
 * @param territoryCenter Center of the territory
 * @param radiusKm Territory radius in kilometers
 * @returns True if location is within territory
 */
export function isWithinTerritory(
  location: LocationCoordinates,
  territoryCenter: LocationCoordinates,
  radiusKm: number
): boolean {
  const distance = calculateDistance(location, territoryCenter);
  return distance <= radiusKm;
}

/**
 * Find the closest territory to a given location
 * @param location Current location
 * @param territories Array of territories with coordinates
 * @returns Closest territory with distance, or null if none
 */
export function findClosestTerritory<T extends { coordinates: LocationCoordinates }>(
  location: LocationCoordinates,
  territories: T[]
): { territory: T; distance: number } | null {
  if (territories.length === 0) return null;
  
  let closest = territories[0];
  let minDistance = calculateDistance(location, closest.coordinates);
  
  for (let i = 1; i < territories.length; i++) {
    const distance = calculateDistance(location, territories[i].coordinates);
    if (distance < minDistance) {
      minDistance = distance;
      closest = territories[i];
    }
  }
  
  return { territory: closest, distance: minDistance };
}

/**
 * Calculate the bounding box for a set of coordinates
 * @param coordinates Array of coordinates
 * @param paddingKm Optional padding in kilometers
 * @returns Bounding box with min/max lat/lng
 */
export function calculateBounds(
  coordinates: LocationCoordinates[],
  paddingKm: number = 0.1
): {
  minLatitude: number;
  maxLatitude: number;
  minLongitude: number;
  maxLongitude: number;
} {
  if (coordinates.length === 0) {
    return {
      minLatitude: 0,
      maxLatitude: 0,
      minLongitude: 0,
      maxLongitude: 0,
    };
  }
  
  const latitudes = coordinates.map(c => c.latitude);
  const longitudes = coordinates.map(c => c.longitude);
  
  const minLat = Math.min(...latitudes);
  const maxLat = Math.max(...latitudes);
  const minLng = Math.min(...longitudes);
  const maxLng = Math.max(...longitudes);
  
  // Convert padding from km to degrees (rough approximation)
  const latPadding = paddingKm / 111; // 1 degree ≈ 111 km
  const lngPadding = paddingKm / (111 * Math.cos(toRadians((minLat + maxLat) / 2)));
  
  return {
    minLatitude: minLat - latPadding,
    maxLatitude: maxLat + latPadding,
    minLongitude: minLng - lngPadding,
    maxLongitude: maxLng + lngPadding,
  };
}

/**
 * Calculate territory area (circle area)
 * @param radiusKm Territory radius in kilometers
 * @returns Area in square kilometers
 */
export function calculateTerritoryArea(radiusKm: number): number {
  return Math.PI * radiusKm * radiusKm;
}

/**
 * Format territory area for display
 * @param areaKm2 Area in square kilometers
 * @returns Formatted area string
 */
export function formatArea(areaKm2: number): string {
  if (areaKm2 < 0.01) {
    const m2 = Math.round(areaKm2 * 1000000);
    return `${m2}m²`;
  } else if (areaKm2 < 1) {
    return `${(areaKm2 * 100).toFixed(1)} hectares`;
  } else {
    return `${areaKm2.toFixed(2)}km²`;
  }
}

/**
 * Validate if coordinates are valid
 * @param coordinates Location coordinates
 * @returns True if coordinates are valid
 */
export function isValidCoordinates(coordinates: LocationCoordinates): boolean {
  const { latitude, longitude } = coordinates;
  
  return (
    typeof latitude === 'number' &&
    typeof longitude === 'number' &&
    latitude >= -90 &&
    latitude <= 90 &&
    longitude >= -180 &&
    longitude <= 180 &&
    !isNaN(latitude) &&
    !isNaN(longitude)
  );
}

/**
 * Calculate bearing between two points
 * @param start Starting coordinates
 * @param end Ending coordinates
 * @returns Bearing in degrees (0-360)
 */
export function calculateBearing(
  start: LocationCoordinates,
  end: LocationCoordinates
): number {
  const lat1 = toRadians(start.latitude);
  const lat2 = toRadians(end.latitude);
  const deltaLng = toRadians(end.longitude - start.longitude);
  
  const x = Math.sin(deltaLng) * Math.cos(lat2);
  const y = Math.cos(lat1) * Math.sin(lat2) - Math.sin(lat1) * Math.cos(lat2) * Math.cos(deltaLng);
  
  const bearing = toDegrees(Math.atan2(x, y));
  return (bearing + 360) % 360;
}

/**
 * Format bearing as compass direction
 * @param bearing Bearing in degrees
 * @returns Compass direction string
 */
export function formatBearing(bearing: number): string {
  const directions = [
    'N', 'NNE', 'NE', 'ENE', 'E', 'ESE', 'SE', 'SSE',
    'S', 'SSW', 'SW', 'WSW', 'W', 'WNW', 'NW', 'NNW'
  ];
  const index = Math.round(bearing / 22.5) % 16;
  return directions[index];
}

/**
 * Get relative position description
 * @param from Starting location
 * @param to Target location
 * @returns Human-readable position description
 */
export function getRelativePosition(
  from: LocationCoordinates,
  to: LocationCoordinates
): {
  distance: string;
  direction: string;
  bearing: number;
} {
  const distance = calculateDistance(from, to);
  const bearing = calculateBearing(from, to);
  const direction = formatBearing(bearing);
  
  return {
    distance: formatDistance(distance),
    direction,
    bearing,
  };
}

/**
 * Generate territory suggestions based on current location and existing territories
 * @param currentLocation Current user location
 * @param existingTerritories Existing territories
 * @param minDistance Minimum distance between territories (km)
 * @returns Suggested locations for new territories
 */
export function generateTerritorySuggestions(
  currentLocation: LocationCoordinates,
  existingTerritories: LocationCoordinates[],
  minDistance: number = 0.1
): LocationCoordinates[] {
  const suggestions: LocationCoordinates[] = [];
  
  // Generate points in a grid pattern around current location
  const step = minDistance / 2;
  const range = minDistance * 3;
  
  for (let lat = -range; lat <= range; lat += step) {
    for (let lng = -range; lng <= range; lng += step) {
      const suggestion: LocationCoordinates = {
        latitude: currentLocation.latitude + lat / 111,
        longitude: currentLocation.longitude + lng / (111 * Math.cos(toRadians(currentLocation.latitude))),
      };
      
      // Check if suggestion is far enough from existing territories
      const tooClose = existingTerritories.some(territory => 
        calculateDistance(suggestion, territory) < minDistance
      );
      
      if (!tooClose) {
        suggestions.push(suggestion);
      }
    }
  }
  
  return suggestions;
}

// Helper functions

/**
 * Convert degrees to radians
 */
function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}

/**
 * Convert radians to degrees
 */
function toDegrees(radians: number): number {
  return radians * (180 / Math.PI);
}

/**
 * Convert decimal degrees to degrees, minutes, seconds
 */
function convertToDMS(decimal: number, isLatitude: boolean): string {
  const absolute = Math.abs(decimal);
  const degrees = Math.floor(absolute);
  const minutes = Math.floor((absolute - degrees) * 60);
  const seconds = Math.round(((absolute - degrees) * 60 - minutes) * 60);
  
  const direction = isLatitude 
    ? (decimal >= 0 ? 'N' : 'S')
    : (decimal >= 0 ? 'E' : 'W');
  
  return `${degrees}°${minutes}'${seconds}"${direction}`;
}

/**
 * Time-based utilities
 */

/**
 * Format time since location was obtained
 * @param timestamp Timestamp in milliseconds
 * @returns Human-readable time string
 */
export function formatLocationAge(timestamp: number): string {
  const now = Date.now();
  const ageMs = now - timestamp;
  const ageMinutes = Math.floor(ageMs / 60000);
  
  if (ageMinutes < 1) {
    return 'Just now';
  } else if (ageMinutes < 60) {
    return `${ageMinutes}m ago`;
  } else {
    const ageHours = Math.floor(ageMinutes / 60);
    return `${ageHours}h ago`;
  }
}

/**
 * Check if location is considered fresh/current
 * @param timestamp Timestamp in milliseconds
 * @param maxAgeMinutes Maximum age in minutes (default: 2)
 * @returns True if location is fresh
 */
export function isLocationFresh(timestamp: number, maxAgeMinutes: number = 2): boolean {
  const now = Date.now();
  const ageMs = now - timestamp;
  return ageMs <= maxAgeMinutes * 60000;
}