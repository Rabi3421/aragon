# Aragon onboarding prototype

A React Native implementation of a value-first onboarding journey for an AI
photo product. The flow demonstrates image customization, collects a user's
goal and preferred style, simulates generation, and presents account creation
only after a personalized preview is available.

The product reasoning, observed baseline, trade-offs, measurement plan, and
experiment design are documented in [PRODUCT_STRATEGY.md](PRODUCT_STRATEGY.md).

## Running the project

Requirements follow the standard React Native CLI environment setup.

```bash
npm install
npm start
```

In a second terminal:

```bash
npm run ios
# or
npm run android
```

## Quality checks

```bash
npm run lint
npm run typecheck
npm run test:ci
npm run format:check
```

## Architecture

```text
App.tsx                       Native shell and safe-area boundary
src/
  components/                 Reusable UI primitives
  analytics/                  Typed, vendor-neutral funnel event contract
  data/                       Product copy and prototype image data
  navigation/                 Typed flow state and screen composition
  hooks/                      Reusable comparison-tutorial controller
  screens/                    Feature-owned screens and local styles
  styles/                     Shared layout typography and spacing
  theme/                      Visual design tokens and platform insets
  utils/                      Pure, testable input utilities
```

The prototype deliberately uses a small reducer instead of a navigation
dependency. The journey is linear, has no deep links, and does not need a
navigation stack yet. Screen state that affects the full journey lives in the
flow reducer; transient UI state—such as verification digits, preview mode, and
animation progress—stays with the screen that owns it.

The color and background tutorials share a two-buffer comparison controller.
When the divider reaches an edge, the fully hidden image is replaced before
direction reverses. This preserves a continuous left-to-right/right-to-left
rhythm while supporting both autoplay and manual option selection.

## Production follow-ups

- Replace prototype Unsplash URLs with uploaded and generated media from the
  product API and persistent image cache.
- Connect the photo picker, authentication, verification, and credits APIs.
- Add analytics at flow boundaries and accessibility/device integration tests.
- Introduce a navigation library when deep linking or non-linear navigation is
  required.
