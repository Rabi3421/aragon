import { BACKGROUNDS, SHADES } from '../data/content';
import type { BackgroundId, GoalId, LookId, Screen, ShadeId } from '../types';

export interface AppFlowState {
  screen: Screen;
  shade: ShadeId;
  background: BackgroundId;
  goal: GoalId | null;
  photoAdded: boolean;
  look: LookId | null;
  email: string;
}

export type AppFlowAction =
  | { type: 'navigate'; screen: Screen }
  | { type: 'selectShade'; shade: ShadeId }
  | { type: 'selectBackground'; background: BackgroundId }
  | { type: 'selectGoal'; goal: GoalId }
  | { type: 'markPhotoAdded' }
  | { type: 'selectLook'; look: LookId }
  | { type: 'setEmail'; email: string };

export const initialAppFlowState: AppFlowState = {
  screen: 'welcome',
  shade: SHADES[0].id,
  background: BACKGROUNDS[0].id,
  goal: null,
  photoAdded: false,
  look: null,
  email: '',
};

export const appFlowReducer = (
  state: AppFlowState,
  action: AppFlowAction,
): AppFlowState => {
  switch (action.type) {
    case 'navigate':
      return { ...state, screen: action.screen };
    case 'selectShade':
      return { ...state, shade: action.shade };
    case 'selectBackground':
      return { ...state, background: action.background };
    case 'selectGoal':
      return { ...state, goal: action.goal };
    case 'markPhotoAdded':
      return { ...state, photoAdded: true };
    case 'selectLook':
      return { ...state, look: action.look };
    case 'setEmail':
      return { ...state, email: action.email };
  }
};
