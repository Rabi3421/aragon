import React, { useCallback, useEffect, useMemo, useReducer } from 'react';
import {
  noopAnalytics,
  type AnalyticsClient,
} from '../analytics/onboardingEvents';
import ScreenTransition from '../components/ScreenTransition';
import { getLook, LOOKS } from '../data/content';
import BackgroundScreen from '../screens/BackgroundScreen';
import ConsentScreen from '../screens/ConsentScreen';
import EmailScreen from '../screens/EmailScreen';
import GeneratingScreen from '../screens/GeneratingScreen';
import GoalScreen from '../screens/GoalScreen';
import LookScreen from '../screens/LookScreen';
import PhotoGuideScreen from '../screens/PhotoGuideScreen';
import PreviewScreen from '../screens/PreviewScreen';
import ShadeScreen from '../screens/ShadeScreen';
import SignupScreen from '../screens/SignupScreen';
import SuccessDashboardScreen from '../screens/SuccessDashboardScreen';
import ToolsScreen from '../screens/ToolsScreen';
import VerificationScreen from '../screens/VerificationScreen';
import WelcomeScreen from '../screens/WelcomeScreen';
import type { LookOption, Screen } from '../types';
import { appFlowReducer, initialAppFlowState } from './appFlowReducer';

interface AppFlowProps {
  analytics?: AnalyticsClient;
}

const AppFlow: React.FC<AppFlowProps> = ({ analytics = noopAnalytics }) => {
  const [state, dispatch] = useReducer(appFlowReducer, initialAppFlowState);
  const selectedLook = useMemo<LookOption>(
    () => getLook(state.look) ?? LOOKS[0],
    [state.look],
  );
  const navigate = useCallback(
    (screen: Screen): void => dispatch({ type: 'navigate', screen }),
    [],
  );
  const goToPreview = useCallback(() => navigate('preview'), [navigate]);

  useEffect(() => {
    analytics.track({ name: 'screen_viewed', screen: state.screen });
  }, [analytics, state.screen]);

  const renderScreen = (): React.ReactNode => {
    switch (state.screen) {
      case 'welcome':
        return (
          <WelcomeScreen
            onStart={() => {
              analytics.track({ name: 'onboarding_started' });
              navigate('photoGuide');
            }}
          />
        );
      case 'photoGuide':
        return (
          <PhotoGuideScreen
            photoAdded={state.photoAdded}
            onAddPhoto={() => {
              dispatch({ type: 'markPhotoAdded' });
              analytics.track({ name: 'photo_added' });
            }}
            onBack={() => navigate('welcome')}
            onContinue={() => navigate('shade')}
          />
        );
      case 'shade':
        return (
          <ShadeScreen
            shade={state.shade}
            onSelect={shade => dispatch({ type: 'selectShade', shade })}
            onBack={() => navigate('photoGuide')}
            onContinue={() => navigate('background')}
            onSkip={() => navigate('background')}
          />
        );
      case 'background':
        return (
          <BackgroundScreen
            background={state.background}
            onSelect={background =>
              dispatch({ type: 'selectBackground', background })
            }
            onBack={() => navigate('shade')}
            onContinue={() => navigate('tools')}
            onSkip={() => navigate('tools')}
          />
        );
      case 'tools':
        return (
          <ToolsScreen
            onBack={() => navigate('background')}
            onContinue={() => navigate('goal')}
            onSkip={() => navigate('goal')}
          />
        );
      case 'goal':
        return (
          <GoalScreen
            goal={state.goal}
            onSelect={goal => {
              dispatch({ type: 'selectGoal', goal });
              analytics.track({ name: 'goal_selected', goal });
            }}
            onBack={() => navigate('tools')}
            onContinue={() => navigate('look')}
            onSkip={() => navigate('look')}
          />
        );
      case 'look':
        return (
          <LookScreen
            look={state.look}
            onSelect={look => {
              dispatch({ type: 'selectLook', look });
              analytics.track({ name: 'look_selected', look });
            }}
            onBack={() => navigate('goal')}
            onContinue={() => navigate('generating')}
            onSkip={() => navigate('generating')}
          />
        );
      case 'generating':
        return <GeneratingScreen look={selectedLook} onDone={goToPreview} />;
      case 'preview':
        return (
          <PreviewScreen
            look={selectedLook}
            onBack={() => navigate('look')}
            onTryAnother={() => navigate('look')}
            onUnlock={() => {
              analytics.track({ name: 'preview_unlock_started' });
              navigate('signup');
            }}
          />
        );
      case 'signup':
        return (
          <SignupScreen
            onGoogle={() => {
              navigate('email');
            }}
            onFacebook={() => {
              navigate('email');
            }}
            onApple={() => {
              navigate('email');
            }}
            onEmail={() => navigate('email')}
          />
        );
      case 'email':
        return (
          <EmailScreen
            email={state.email}
            onChangeEmail={email => dispatch({ type: 'setEmail', email })}
            onBack={() => navigate('signup')}
            onContinue={() => navigate('verification')}
          />
        );
      case 'verification':
        return (
          <VerificationScreen
            email={state.email}
            onBack={() => navigate('email')}
            onVerified={() => {
              analytics.track({ name: 'signup_completed', method: 'email' });
              navigate('consent');
            }}
          />
        );
      case 'consent':
        return <ConsentScreen onContinue={() => navigate('dashboard')} />;
      case 'dashboard':
        return <SuccessDashboardScreen email={state.email} />;
    }
  };

  return (
    <ScreenTransition screenKey={state.screen}>
      {renderScreen()}
    </ScreenTransition>
  );
};

export default AppFlow;
