import React from 'react';
import ReactTestRenderer from 'react-test-renderer';
import SignupScreen from '../src/screens/SignupScreen';

test('exposes every authentication method from the reference flow', async () => {
  const handlers = {
    onGoogle: jest.fn(),
    onFacebook: jest.fn(),
    onApple: jest.fn(),
    onEmail: jest.fn(),
  };
  let renderer: ReactTestRenderer.ReactTestRenderer | null = null;

  await ReactTestRenderer.act(() => {
    renderer = ReactTestRenderer.create(<SignupScreen {...handlers} />);
  });

  const root = renderer!.root;
  const actions = [
    ['Continue with Google', handlers.onGoogle],
    ['Continue with Facebook', handlers.onFacebook],
    ['Continue with Apple', handlers.onApple],
    ['Continue with Email', handlers.onEmail],
  ] as const;

  for (const [label, handler] of actions) {
    await ReactTestRenderer.act(() =>
      root.findByProps({ accessibilityLabel: label }).props.onPress(),
    );
    expect(handler).toHaveBeenCalledTimes(1);
  }

  await ReactTestRenderer.act(() => renderer!.unmount());
});
