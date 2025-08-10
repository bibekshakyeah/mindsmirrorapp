# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

### Essential Commands
- `pnpm start` - Start the development server (includes EXPO_NO_DOTENV=1)
- `pnpm android` - Run on Android device/emulator
- `pnpm ios` - Run on iOS device/simulator
- `pnpm web` - Run web version
- `pnpm xcode` - Open iOS project in Xcode

### Environment-Specific Commands
Use these commands with different APP_ENV settings:
- `pnpm start:staging` - Start with staging environment
- `pnpm start:production` - Start with production environment
- `pnpm prebuild:development` - Prebuild for development
- `pnpm prebuild:staging` - Prebuild for staging
- `pnpm prebuild:production` - Prebuild for production

### Build Commands
- `pnpm build:development:ios` - Build development iOS app with EAS
- `pnpm build:development:android` - Build development Android app with EAS
- `pnpm build:staging:ios` - Build staging iOS app with EAS
- `pnpm build:staging:android` - Build staging Android app with EAS
- `pnpm build:production:ios` - Build production iOS app with EAS
- `pnpm build:production:android` - Build production Android app with EAS

### Code Quality Commands
- `pnpm lint` - Run ESLint on the codebase
- `pnpm type-check` - Run TypeScript type checking
- `pnpm lint:translations` - Lint translation JSON files
- `pnpm check-all` - Run all quality checks (lint, type-check, lint:translations, test)

### Testing Commands
- `pnpm test` - Run unit tests with Jest
- `pnpm test:ci` - Run tests with coverage for CI
- `pnpm test:watch` - Run tests in watch mode
- `pnpm e2e-test` - Run end-to-end tests with Maestro

### Package Management
- `npx expo install <package-name>` - Install new packages (preferred method)
- `pnpm preinstall` - Enforces pnpm usage (auto-runs before install)

### Other Utilities
- `pnpm doctor` - Run Expo doctor for project health check
- `pnpm app-release` - Run release process with np

## Project Architecture

### Tech Stack
- **Framework**: Expo SDK ~53.0 with Custom Dev Client
- **Navigation**: Expo Router (file-based routing)
- **Styling**: NativeWind (Tailwind CSS for React Native)
- **State Management**: Zustand for global state, React Query for server state
- **Storage**: React Native MMKV for secure local storage
- **Forms**: React Hook Form with Zod validation
- **Internationalization**: i18next with React i18next
- **Animation**: Moti, React Native Reanimated, Gesture Handler
- **Testing**: Jest with React Native Testing Library, Maestro for E2E

### Project Structure
```
src/
├── api/              # React Query + Axios API layer
│   ├── common/       # API provider, client, utilities
│   └── posts/        # Example API module with hooks
├── app/              # Expo Router file-based routing
│   ├── (app)/        # Main app screens
│   ├── feed/         # Feed-related screens
│   └── [routes]      # Individual route files
├── components/       # Shared React components
│   ├── ui/           # Core UI components (Button, Input, etc.)
│   └── settings/     # Feature-specific components
├── lib/              # Shared utilities and configuration
│   ├── auth/         # Zustand auth store and utilities
│   ├── hooks/        # Custom React hooks
│   ├── i18n/         # Internationalization setup
│   └── storage.tsx   # MMKV storage utilities
├── translations/     # i18n translation files (en.json, ar.json)
└── types/            # Shared TypeScript types
```

### Key Architecture Patterns

**API Layer**: Uses React Query Kit with Axios for type-safe API calls. The API layer is modular with each feature having its own hooks and types.

**Authentication**: Zustand store (`src/lib/auth/index.tsx`) manages auth state with MMKV for token persistence. Auth utilities handle token storage/retrieval.

**Environment Management**: Multi-environment setup (development/staging/production) with `env.js` handling environment variable validation using Zod. Each environment has distinct bundle IDs and configurations.

**Styling System**: Uses NativeWind v4 with custom color system defined in `src/components/ui/colors.js` and extended through `tailwind.config.js`.

**Navigation**: File-based routing with Expo Router. The `(app)` directory represents the main authenticated flow.

### Development Conventions

**File Naming**: Use kebab-case for all files and directories (e.g., `visa-form.tsx`)

**Component Structure**: Components should be under 80 lines, use functional programming patterns, and include TypeScript types defined at the top.

**State Management**: Use Zustand for global state, React Query for server state, and local state for component-specific data.

**Testing**: Unit tests use Jest + React Native Testing Library with `.test.tsx` extension. E2E tests use Maestro.

**Code Style**: Enforced via ESLint with TypeScript, Prettier, and custom rules. Use absolute imports with `@/` prefix.

### Build & Deployment

**EAS Configuration**: Defined in `eas.json` with profiles for development, staging, and production builds.

**Environment Variables**: Managed through `.env.{APP_ENV}` files with Zod validation. Client variables are accessible via `@env`, build-time variables in `app.config.ts`.

**Git Hooks**: Husky + lint-staged ensure code quality on commits. Uses conventional commit format with prefixes (fix:, feat:, etc.).

### Package Manager

**Requirements**: Must use pnpm (enforced via preinstall script). Version specified in package.json as `"pnpm@10.12.3"`.