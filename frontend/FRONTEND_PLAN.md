# Smallest React 19 App Implementation Plan

## Project Overview
Create minimal React 19 application with Vite, Shadcn, and Tailwind v4 - single page with basic functionality.

## Tech Stack
- React 19.1.0 (with new features like `use` hook)
- Vite 7.0.4
- Shadcn/ui components
- Tailwind CSS v4.1.11
- TypeScript 5.8.3

## Implementation Plan

### Phase 1: Single Page Application
**File**: `src/App.tsx`
- Remove placeholder content
- Create minimal welcome page with:
  - Page title
  - Simple greeting message
  - Current date/time display using React 19 features

**Components to use**:
- `Card` component from shadcn/ui for content container
- `Button` component for interactive element

**Utils needed**:
- Date formatting utility in `src/lib/utils.ts` (already exists)

### Phase 2: Basic Interactivity
**File**: `src/App.tsx` (extend existing)
- Add state management for counter/toggle
- Implement click handler using React 19 optimizations
- Display dynamic content

**Components to add**:
- Use existing `Button` component
- Use existing `Badge` component for status display

### Phase 3: Styling Enhancement
**File**: `src/App.tsx` (enhance styling)
- Apply Tailwind v4 classes for layout
- Use CSS Grid/Flexbox for responsive design
- Add hover/focus states

**Styling approach**:
- Tailwind v4 utility classes
- Responsive design with mobile-first approach
- Dark mode support using `next-themes` (already configured)

## File Structure (Minimal)
```
src/
├── App.tsx (main page - only file to modify)
├── lib/utils.ts (use existing utilities)
└── components/ui/ (use existing shadcn components)
    ├── card.tsx
    ├── button.tsx
    └── badge.tsx
```

## API Integration (Optional)
If needed for demo:
- Use existing `src/lib/api.ts` structure
- Implement simple GET request
- Display fetched data in card component

## Key Implementation Notes
- Leverage existing shadcn/ui components (no new components needed)
- Use existing utility functions in `lib/utils.ts`
- Minimal file modifications - focus on `App.tsx` only
- Utilize React 19 features like concurrent rendering
- Apply Tailwind v4 for styling without additional CSS files

## Testing
- Use existing test setup in `src/test/App.test.tsx`
- Add basic interaction tests
- Run with `npm run test`

## Success Criteria
- Single functional page
- Interactive element (button/counter)
- Responsive design
- Type-safe implementation
- Passes existing linting/testing

## Estimated Implementation Time
- Phase 1: 30 minutes
- Phase 2: 30 minutes  
- Phase 3: 30 minutes
- Total: 1.5 hours for complete minimal app