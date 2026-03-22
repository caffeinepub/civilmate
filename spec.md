# CivilMate

## Current State
New project. No existing application files.

## Requested Changes (Diff)

### Add
- Unit Converters: Length, Area, Volume, Stress with real-time conversion
- Engineering Formulas Library with categories: Structural, Geotechnical, Materials, Hydraulics
- Quick Calculators: Beam Load, Stress/Strain, concrete mix, reinforcement calculators
- Bookmark/Save tools stored per user in the backend
- Explanation Panel with pre-written concept explanations, formula breakdowns, example use cases
- Global search bar for tools and formulas
- Category-based navigation: Design, Calculations, Reference, Dashboard
- Dark mode engineering interface
- Sidebar navigation with icons
- Card-based tool layout
- Responsive mobile + desktop design

### Modify
- N/A (new project)

### Remove
- N/A (new project)

## Implementation Plan

### Backend (Motoko)
- Store engineering formulas as structured records (name, equation, variables, description, category)
- CRUD for user bookmarks (toolId, userId)
- Seed data for all formula categories
- Query formulas by category or search term

### Frontend
- App shell: sidebar nav + top header + main content area
- Pages: Dashboard, Design (converters), Calculations (calculators), Reference (formulas)
- Unit converter component: real-time bidirectional, supports Length/Area/Volume/Stress
- Calculator components: BeamLoad, StressStrain, ConcreteMix — each with InputField, ResultCard, CalculatorWrapper
- Formula library: filterable grid with expandable explanation panel
- Bookmark feature: toggle bookmark icon on cards, persist via backend
- Search: global filter across tools + formulas
- All calculation logic in pure TypeScript hooks (offline capable)
- Error handling for invalid/empty inputs
- Smooth transitions between pages and on result display
