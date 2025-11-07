# Deskbird Frontend

This is an Angular application built with Angular 20.1.0, featuring state management with NgRx and UI components from PrimeNG.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher recommended)
- **npm** (comes with Node.js)
- **Angular CLI** (v20.1.1): Install globally with `npm install -g @angular/cli`

## Project Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd deskbird/frontend
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:

- Angular 20.1.0
- NgRx for state management
- PrimeNG for UI components
- RxJS for reactive programming

### 3. Environment Configuration

Configure your environment settings in:

- `src/environments/environment.development.ts` - for development
- `src/environments/environment.ts` - for production

### 4. Start Development Server

```bash
npm start
# or
ng serve
```

Navigate to `http://localhost:4200/`. The application will automatically reload when you change source files.

## Available Scripts

- `npm start` - Start development server
- `npm run build` - Build the project for production
- `npm test` - Run unit tests with Karma
- `npm run watch` - Build in watch mode for development

## Folder Structure

```text
frontend/
├── angular.json              # Angular CLI configuration
├── package.json              # Project dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── tsconfig.app.json        # TypeScript config for the app
├── tsconfig.spec.json       # TypeScript config for tests
├── README.md                # This file
│
├── public/                  # Static assets served directly
│   └── i18n/               # Internationalization files
│
└── src/                    # Source code
    ├── index.html          # Main HTML file
    ├── main.ts             # Application entry point
    ├── styles.scss         # Global styles
    │
    ├── app/                # Application root
    │   ├── app.config.ts   # App configuration (providers, etc.)
    │   ├── app.routes.ts   # Application routing configuration
    │   ├── app.ts          # Root component
    │   ├── app.html        # Root component template
    │   ├── app.scss        # Root component styles
    │   │
    │   ├── core/           # Core module (singleton services, guards)
    │   │   ├── components/ # Shared core components
    │   │   │   ├── base.component.ts      # Base component class
    │   │   │   └── header/                # Header component
    │   │   │
    │   │   ├── guards/     # Route guards
    │   │   │   ├── admin.guard.ts         # Admin route protection
    │   │   │   └── auth.guard.ts          # Authentication guard
    │   │   │
    │   │   ├── models/     # Data models/interfaces
    │   │   │   ├── auth.model.ts          # Authentication models
    │   │   │   └── user.model.ts          # User models
    │   │   │
    │   │   └── services/   # Core services
    │   │       └── http/   # HTTP communication layer
    │   │           ├── api-config.service.ts     # API configuration
    │   │           ├── http.service.ts           # HTTP client wrapper
    │   │           └── api-endpoints/            # API endpoint definitions
    │   │               ├── auth-api-endpoints.service.ts
    │   │               └── authenticated/        # Authenticated endpoints
    │   │                   ├── authenticated-api-endpoints.ts
    │   │                   └── user-api-endpoints.service.ts
    │   │
    │   ├── features/       # Feature modules (lazy-loaded)
    │   │   ├── auth/       # Authentication feature
    │   │   │   └── login/  # Login component
    │   │   │
    │   │   └── user/       # User management feature
    │   │       ├── user.service.ts        # User feature service
    │   │       └── user-list/             # User list component
    │   │
    │   └── store/          # NgRx state management
    │       ├── index.ts    # Store barrel exports
    │       └── auth/       # Authentication state
    │           ├── auth.actions.ts        # Actions
    │           ├── auth.effects.ts        # Side effects
    │           ├── auth.reducer.ts        # Reducers
    │           ├── auth.selectors.ts      # Selectors
    │           ├── auth.state.ts          # State interface
    │           └── index.ts               # Auth store exports
    │
    └── environments/       # Environment configurations
        ├── environment.development.ts     # Development config
        └── environment.ts                 # Production config
```

## Architecture Overview

### Core Module

Contains singleton services, guards, and shared core components that are used throughout the application:

- **Guards**: Protect routes based on authentication and authorization
- **Models**: TypeScript interfaces and types
- **Services**: HTTP communication and API endpoint management

### Features Module

Feature-specific modules organized by domain:

- **Auth**: User authentication (login, logout)
- **User**: User management functionality

Each feature follows a consistent structure with components, services, and tests.

### Store (NgRx)

Centralized state management using NgRx pattern:

- **Actions**: Define state changes
- **Reducers**: Handle state transformations
- **Effects**: Manage side effects (API calls, routing)
- **Selectors**: Query state slices

## Development Guidelines

### Component Structure

Each component typically includes:

- `.ts` - Component logic
- `.html` - Template
- `.scss` - Styles
- `.spec.ts` - Unit tests
- `index.ts` - Barrel export

### Code Scaffolding

Generate new components:


```bash
ng generate component features/feature-name/component-name
```

Generate new services:
```bash
ng generate service features/feature-name/service-name
```

For more scaffolding options:
```bash
ng generate --help
```

## Building

Build for production:
```bash
ng build
```

Build artifacts will be stored in the `dist/` directory.

## Testing

Run unit tests:
```bash
ng test
```

Tests are executed via [Karma](https://karma-runner.github.io) with Jasmine framework.

## Technologies Used

- **Angular 20.1.0** - Web application framework
- **NgRx 20.1.0** - State management
- **PrimeNG 20.3.0** - UI component library
- **RxJS 7.8.0** - Reactive programming
- **TypeScript** - Programming language
- **SCSS** - Styling
