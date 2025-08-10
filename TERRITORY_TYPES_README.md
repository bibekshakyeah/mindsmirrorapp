# Territory Types Implementation

## Overview

This document describes the comprehensive TypeScript type system created for the "Mark Your Territory" feature in the Mind Mirror mindfulness app. The feature allows users to mark meaningful locations during their walks or mindfulness sessions.

## File Structure

```
src/
├── api/posts/types.ts          # Core territory types
├── types/
│   ├── index.ts               # Main type exports
│   ├── territory.ts           # Territory utility types
│   └── territory-examples.ts  # Usage examples and utilities
```

## Core Types

### 1. **Territory** (`Territory`)
The main entity representing a marked location with emotional significance.

**Key Features:**
- Location coordinates with GPS accuracy
- Category-based organization (peaceful-spot, meditation-space, etc.)
- Privacy controls (private, friends, community, public)
- Mood and emotion tracking
- Visit statistics and patterns
- Customizable appearance (icons, colors)

### 2. **TerritoryMarker** (`TerritoryMarker`)
Individual markers/pins within territories representing specific moments.

**Key Features:**
- Precise coordinate tracking
- Emotional state capture (mood, emotions, energy)
- Photo attachments
- Time-of-day tracking
- Significance flagging for important moments
- Custom tags and notes

### 3. **TerritorySession** (`TerritorySession`)
Active sessions when users are exploring or claiming territory.

**Key Features:**
- Multiple session types (exploration, claiming, revisit, guided-discovery)
- Route tracking with GPS coordinates
- Goal setting and progress tracking
- Mood comparison (before/after)
- Integration with walk/fitness data
- Challenge participation

### 4. **TerritoryInsight** (`TerritoryInsight`)
AI-generated insights about user patterns and correlations.

**Key Features:**
- Pattern recognition (mood-territory correlations, time preferences)
- Statistical analysis with confidence levels
- Actionable recommendations
- Trend analysis over time
- Integration with challenges

### 5. **TerritoryChallenge** (`TerritoryChallenge`)
Gamification elements to encourage exploration and engagement.

**Key Features:**
- Multiple challenge types (explorer, mood-mapper, streak-builder)
- Difficulty levels with progressive requirements
- Reward systems (badges, insights, customizations)
- Social features with leaderboards
- Recurring challenges

## Integration with Existing Systems

### Enhanced Walk Sessions
- Extends existing `WalkSession` type from `trails.tsx`
- Adds territory discovery tracking
- Integrates mood and emotional data
- Connects to achievement system

### Mood and Emotion System
- Leverages existing `EmotionType` and `MoodScale` types
- Adds location-based emotional tracking
- Creates mood-geography correlations
- Supports emotional journey mapping

### User Progress Integration
- Connects with existing streak and achievement systems
- Adds territory-specific progress metrics
- Creates comprehensive user analytics
- Supports export and backup functionality

## Usage Examples

### Creating a Territory
```typescript
import type { TerritoryFormData } from '@/types/territory';

const newTerritory: TerritoryFormData = {
  name: "Morning Meditation Spot",
  category: 'meditation-space',
  coordinates: { latitude: 37.7749, longitude: -122.4194 },
  radius: 25,
  visibility: 'private',
  reminderEnabled: true,
  tags: ['morning', 'meditation', 'peaceful']
};
```

### Adding a Marker
```typescript
import type { TerritoryMarkerFormData } from '@/types/territory';

const newMarker: TerritoryMarkerFormData = {
  coordinates: { latitude: 37.7749, longitude: -122.4194 },
  emotions: ['contentment', 'gratitude'],
  moodAtMarking: 8,
  energyLevel: 'moderate',
  notes: "Beautiful sunrise meditation session",
  isSignificant: true
};
```

### Starting a Territory Session
```typescript
import type { TerritorySessionFormData } from '@/types/territory';

const sessionData: TerritorySessionFormData = {
  type: 'exploration',
  goalTerritoriesCount: 3,
  moodBefore: 6,
  companionType: 'solo'
};
```

## Type Safety Features

### Form Validation
- Comprehensive validation types for all forms
- Error handling with detailed field-specific messages
- Type-safe form state management

### Hook Types
- Strongly typed custom hooks for territory management
- Proper loading and error state handling
- Type-safe API integration

### Map Integration
- Type-safe coordinate handling
- Map marker formatting utilities
- Route calculation with proper typing

## Advanced Features

### Geofencing
- Type-safe geofence event handling
- Territory boundary detection
- Automatic marking capabilities

### Analytics
- Comprehensive stats tracking
- Heatmap data generation
- Pattern analysis with confidence metrics

### Social Features
- Territory sharing with privacy controls
- Comment and rating systems
- Community challenge participation

### Import/Export
- Type-safe data backup and restore
- Multiple export formats
- Data migration utilities

## Best Practices

1. **Type Safety**: All types use strict TypeScript with proper null handling
2. **Modularity**: Types are organized in separate files to avoid circular dependencies
3. **Integration**: New types integrate seamlessly with existing app architecture
4. **Extensibility**: Design allows for future feature additions
5. **Documentation**: Comprehensive examples and utility functions provided

## Development Usage

### Import Core Types
```typescript
import type {
  Territory,
  TerritoryMarker,
  TerritorySession,
  TerritoryChallenge
} from '@/types';
```

### Import Utility Types
```typescript
import type {
  TerritoryFormData,
  UseTerritoryReturn,
  TerritoryMapMarker
} from '@/types/territory';
```

### Import Examples and Utils
```typescript
import {
  calculateDistance,
  isWithinTerritory,
  getMoodColor,
  validateTerritoryForm
} from '@/types/territory-examples';
```

## Future Enhancements

The type system is designed to support future features such as:
- AI-powered territory recommendations
- Weather integration for territory marking
- Integration with wearable devices
- Advanced social features
- Territory collaboration tools
- Augmented reality territory visualization

---

This comprehensive type system provides a solid foundation for the "Mark Your Territory" feature while maintaining type safety, code organization, and integration with the existing Mind Mirror app architecture.