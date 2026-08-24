import { useCallback, useEffect, useRef, useState } from 'react';
import { Animated, Easing, Image } from 'react-native';

const SWEEP_DURATION_MS = 1600;

export interface ComparisonOption<Id extends string, Media> {
  id: Id;
  image: Media;
}

interface UseComparisonTutorialOptions<Id extends string, Media> {
  width: number;
  initialImage: Media;
  options: readonly ComparisonOption<Id, Media>[];
  onSelect: (id: Id) => void;
  onComplete: () => void;
}

interface ComparisonTutorialState<Id extends string, Media> {
  leftImage: Media;
  rightImage: Media;
  divider: Animated.Value;
  selectOption: (option: ComparisonOption<Id, Media>) => void;
}

/**
 * Drives an autoplay comparison without resetting the divider.
 *
 * The layer hidden at each edge is replaced before direction reverses. This
 * double-buffering keeps autoplay and manual selection visually uninterrupted.
 */
export const useComparisonTutorial = <Id extends string, Media>({
  width,
  initialImage,
  options,
  onSelect,
  onComplete,
}: UseComparisonTutorialOptions<Id, Media>): ComparisonTutorialState<
  Id,
  Media
> => {
  const firstOption = options[0];
  const [leftImage, setLeftImage] = useState(initialImage);
  const [rightImage, setRightImage] = useState(firstOption.image);
  const [sweepPass, setSweepPass] = useState(0);
  const divider = useRef(new Animated.Value(width)).current;
  const activeOptionIndex = useRef(0);
  const onSelectRef = useRef(onSelect);
  const onCompleteRef = useRef(onComplete);

  onSelectRef.current = onSelect;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    onSelectRef.current(firstOption.id);
    options.forEach(option => {
      if (typeof option.image === 'string') {
        Promise.resolve(Image.prefetch(option.image)).catch(() => false);
      }
    });
  }, [firstOption.id, options]);

  useEffect(() => {
    const movingToLeft = sweepPass % 2 === 0;
    const animation = Animated.timing(divider, {
      toValue: movingToLeft ? 0 : width,
      duration: SWEEP_DURATION_MS,
      easing: Easing.inOut(Easing.ease),
      // The shared viewport animates a clipping-mask width from this value.
      useNativeDriver: false,
    });

    animation.start(({ finished }) => {
      if (!finished) {
        return;
      }

      const nextIndex = activeOptionIndex.current + 1;
      const nextOption = options[nextIndex];
      if (!nextOption) {
        onCompleteRef.current();
        return;
      }

      if (movingToLeft) {
        setLeftImage(nextOption.image);
      } else {
        setRightImage(nextOption.image);
      }
      activeOptionIndex.current = nextIndex;
      onSelectRef.current(nextOption.id);
      setSweepPass(current => current + 1);
    });

    return () => animation.stop();
  }, [divider, options, sweepPass, width]);

  const selectOption = useCallback(
    (option: ComparisonOption<Id, Media>): void => {
      const selectedIndex = options.findIndex(item => item.id === option.id);
      if (selectedIndex < 0) {
        return;
      }

      activeOptionIndex.current = selectedIndex;
      onSelectRef.current(option.id);

      // Update only the layer currently being revealed. Divider position,
      // direction and timing are intentionally left untouched.
      if (sweepPass % 2 === 0) {
        setRightImage(option.image);
      } else {
        setLeftImage(option.image);
      }
    },
    [options, sweepPass],
  );

  return { leftImage, rightImage, divider, selectOption };
};
