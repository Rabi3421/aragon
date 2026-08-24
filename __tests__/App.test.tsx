/**
 * @format
 */

import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import AppFlow from '../src/navigation/AppFlow';
import type { OnboardingEvent } from '../src/analytics/onboardingEvents';

test('requires a selfie before both personalized comparison tutorials', async () => {
  let renderer: ReactTestRenderer.ReactTestRenderer | null = null;

  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<AppFlow />);
  });

  expect(renderer).not.toBeNull();
  const root = renderer!.root;
  const hasText = (value: string): boolean =>
    root.findAll(node => node.children.includes(value)).length > 0;

  expect(hasText('Welcome to Aragon')).toBe(true);

  const continueButton = root.findAllByProps({
    accessibilityRole: 'button',
  })[0];
  await ReactTestRenderer.act(() => continueButton.props.onPress());

  expect(hasText('Start with one great selfie')).toBe(true);

  const disabledContinue = root.findByProps({
    accessibilityLabel: 'Continue',
  });
  expect(disabledContinue.props.accessibilityState.disabled).toBe(true);

  const choosePhoto = root.findByProps({
    accessibilityLabel: 'Choose a photo',
  });
  await ReactTestRenderer.act(() => choosePhoto.props.onPress());

  expect(hasText('Selfie uploaded')).toBe(true);

  const photoContinue = root.findByProps({
    accessibilityLabel: 'Continue',
  });
  expect(photoContinue.props.accessibilityState.disabled).toBe(false);
  await ReactTestRenderer.act(() => photoContinue.props.onPress());

  expect(hasText('Adjust your lip color, eye makeup look, etc')).toBe(true);

  const plumSwatch = root.findByProps({ accessibilityLabel: 'Plum shade' });
  await ReactTestRenderer.act(() => plumSwatch.props.onPress());

  expect(
    root.findByProps({ accessibilityLabel: 'Plum shade' }).props
      .accessibilityState.selected,
  ).toBe(true);

  const skipLabel = root.findAll(node => node.children.includes('SKIP'))[0];
  let skipButton: ReactTestRenderer.ReactTestInstance | null = skipLabel;
  while (skipButton && typeof skipButton.props.onPress !== 'function') {
    skipButton = skipButton.parent;
  }
  expect(skipButton).not.toBeNull();
  await ReactTestRenderer.act(() => skipButton!.props.onPress());

  expect(
    root.findByProps({
      accessibilityLabel: 'Visualize yourself in different backgrounds',
      accessibilityRole: 'header',
    }),
  ).toBeTruthy();

  const cityOption = root.findByProps({
    accessibilityLabel: 'City background',
  });
  await ReactTestRenderer.act(() => cityOption.props.onPress());

  expect(
    root.findByProps({ accessibilityLabel: 'City background' }).props
      .accessibilityState.selected,
  ).toBe(true);

  const nextLabel = root.findAll(node => node.children.includes('Next'))[0];
  let nextButton: ReactTestRenderer.ReactTestInstance | null = nextLabel;
  while (nextButton && typeof nextButton.props.onPress !== 'function') {
    nextButton = nextButton.parent;
  }
  expect(nextButton).not.toBeNull();
  await ReactTestRenderer.act(() => nextButton!.props.onPress());

  expect(
    root.findByProps({
      accessibilityLabel: 'Preview of Aragon editing tools',
      accessibilityRole: 'image',
    }),
  ).toBeTruthy();

  await ReactTestRenderer.act(() => renderer!.unmount());
});

test('exposes the conversion funnel through an injectable analytics boundary', async () => {
  const events: OnboardingEvent[] = [];
  let renderer: ReactTestRenderer.ReactTestRenderer | null = null;

  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(
      <AppFlow analytics={{ track: event => events.push(event) }} />,
    );
  });

  const continueButton = renderer!.root.findAllByProps({
    accessibilityRole: 'button',
  })[0];
  await ReactTestRenderer.act(() => continueButton.props.onPress());

  expect(events).toEqual(
    expect.arrayContaining([
      { name: 'screen_viewed', screen: 'welcome' },
      { name: 'onboarding_started' },
      { name: 'screen_viewed', screen: 'photoGuide' },
    ]),
  );

  await ReactTestRenderer.act(() => renderer!.unmount());
});
