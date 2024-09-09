import { useCallback, useMemo, useState } from 'react';

export const useOnPressAnimation = ({ disabled = false }) => {
  const [isPressedIn, setIsPressIn] = useState(false);

  const handlePointerIn = useCallback(() => {
    if (disabled === false) {
      setIsPressIn(true);
    }
  }, [disabled]);

  const handlePointerOut = useCallback(() => {
    if (disabled === false) {
      setIsPressIn(false);
    }
  }, [disabled]);

  const pressAnimationStyles = useMemo(
    () => ({
      opacity: isPressedIn ? 0.7 : null,
      transition: disabled === true ? null : 'opacity 0.2s ease-in-out',
      userSelect: 'none',
    }),
    [disabled, isPressedIn],
  );

  return { isPressedIn, handlePointerIn, handlePointerOut, pressAnimationStyles };
};
