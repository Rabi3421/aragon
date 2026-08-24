import {
  appFlowReducer,
  initialAppFlowState,
} from '../src/navigation/appFlowReducer';

describe('appFlowReducer', () => {
  test('navigates without discarding personalization state', () => {
    const personalized = appFlowReducer(initialAppFlowState, {
      type: 'selectGoal',
      goal: 'creator',
    });
    const next = appFlowReducer(personalized, {
      type: 'navigate',
      screen: 'photoGuide',
    });

    expect(next).toMatchObject({
      screen: 'photoGuide',
      goal: 'creator',
    });
  });

  test('updates each user-owned field independently', () => {
    const withShade = appFlowReducer(initialAppFlowState, {
      type: 'selectShade',
      shade: 'plum',
    });
    const withPhoto = appFlowReducer(withShade, { type: 'markPhotoAdded' });
    const withBackground = appFlowReducer(withPhoto, {
      type: 'selectBackground',
      background: 'city',
    });
    const withLook = appFlowReducer(withBackground, {
      type: 'selectLook',
      look: 'professional',
    });
    const withEmail = appFlowReducer(withLook, {
      type: 'setEmail',
      email: 'alex@example.com',
    });

    expect(withEmail).toMatchObject({
      shade: 'plum',
      background: 'city',
      photoAdded: true,
      look: 'professional',
      email: 'alex@example.com',
    });
  });
});
