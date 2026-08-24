import type { GoalId, LookId, Screen } from '../types';

/** Events required to evaluate the onboarding funnel without coupling to an SDK. */
export type OnboardingEvent =
  | { name: 'onboarding_started' }
  | { name: 'screen_viewed'; screen: Screen }
  | { name: 'goal_selected'; goal: GoalId }
  | { name: 'photo_added' }
  | { name: 'look_selected'; look: LookId }
  | { name: 'preview_unlock_started' }
  | {
      name: 'signup_completed';
      method: 'email' | 'google' | 'facebook' | 'apple';
    };

export interface AnalyticsClient {
  track: (event: OnboardingEvent) => void;
}

/** Production can inject Amplitude, Mixpanel, or an internal event pipeline. */
export const noopAnalytics: AnalyticsClient = {
  track: () => undefined,
};
