# Copilot Instructions for Angular 22 Tutorial Project

## Architecture Overview

This is an Angular 22 standalone application with Server-Side Rendering (SSR) using `@angular/ssr`.

- **Bootstrap**: Uses standalone component architecture via `bootstrapApplication()` in [src/main.ts](../src/main.ts)
- **Components**: All components use standalone imports (no NgModule). See [app.component.ts](../src/app/app.component.ts) for reference
- **SSR Setup**: Server rendering configured with Express server in [src/server.ts](../src/server.ts) and `AngularNodeAppEngine`
- **Configuration Split**: Client config in [app.config.ts](../src/app/app.config.ts), server config in [app.config.server.ts](../src/app/app.config.server.ts)

## Key Conventions

### Component Generation
- Use `ng generate component component-name` for scaffolding
- Components are standalone by default (no NgModule declarations needed)
- Imports array in `@Component()` decorator for dependencies instead of module imports
- Default style: SCSS (configured in [angular.json](../angular.json))
- Component selector prefix: `app-` (e.g., `app-root`)

### Styling
- Global styles: [src/styles.scss](../src/styles.scss)
- Component styles: Use `styleUrl` (singular) not `styleUrls`
- SCSS is the project standard

### Routing
- File-based route configuration in [src/app/app.routes.ts](../src/app/app.routes.ts)
- Server-specific routes in [src/app/app.routes.server.ts](../src/app/app.routes.server.ts)
- Use `provideRouter(routes)` in app config, not RouterModule

### TypeScript Configuration
- Strict mode enabled with `noImplicitReturns`, `noFallthroughCasesInSwitch`
- Angular strict templates enabled in [tsconfig.json](../tsconfig.json)
- Target: ES2022 with bundler module resolution

## Development Workflows

### Running the Application
- **Dev server**: `npm start` or `ng serve` → http://localhost:4200
- **SSR mode**: Build first with `ng build`, then `npm run serve:ssr:Angular_22_tutorial`
- **Watch mode**: `npm run watch` for continuous development builds
- **Tests**: `npm test` runs Karma/Jasmine unit tests

### SSR Development
- Express server serves from `dist/angular-22-tutorial/server/server.mjs` after build
- Add REST API endpoints in [src/server.ts](../src/server.ts) before the Angular catch-all route
- Server handles both static files (`/browser`) and SSR rendering

### Build Output
- Output directory: `dist/angular-22-tutorial/`
- Browser bundle: `dist/angular-22-tutorial/browser/`
- Server bundle: `dist/angular-22-tutorial/server/`
- Budget limits: 500kB warning, 1MB error for initial bundle

## Angular 22 Specific Features

### Change Detection
- Angular 22 defaults components to OnPush. Existing components set `changeDetection: ChangeDetectionStrategy.Eager` to keep the pre-22 behavior.
- New components get OnPush by default: use signals (or `ChangeDetectionStrategy.Eager`) when plain class properties must refresh the view.

### Event Replay (Hydration)
- Enabled via `provideClientHydration(withEventReplay(), withNoIncrementalHydration())` in [app.config.ts](../src/app/app.config.ts)
- Captures user events during SSR hydration and replays them after app becomes interactive
- `withNoIncrementalHydration()` opts out of incremental hydration, keeping the pre-22 behavior

### Zone Coalescing
- `provideZoneChangeDetection({ eventCoalescing: true })` optimizes change detection by batching events

## Project Structure
```
src/
├── app/                      # Application code
│   ├── app.component.*      # Root component
│   ├── app.config.ts        # Client-side providers
│   ├── app.config.server.ts # Server-side providers
│   ├── app.routes.ts        # Client routes
│   └── app.routes.server.ts # Server routes
├── main.ts                  # Client bootstrap
├── main.server.ts           # Server bootstrap
├── server.ts                # Express SSR server
└── styles.scss              # Global styles
```
