import { useMemo } from 'react';

import { px } from '../constants/Px';
import { CircleButton } from '../new-architecture/shared';
import { TypesIcon } from '../types/TypesIcon';

export const ScrollUpToTopArrow = ({ scrollActive, handleScrollToTop }) => {
  const icon = useMemo(
    () => ({
      type: TypesIcon.ARROW_TOP,
      viewBox: '0 0 14 21',
      width: px(14),
      height: px(21),
    }),
    []
  );

  const containerClass = `scroll-up-to-top-container ${
    scrollActive ? 'scroll-active' : 'scroll-no-active'
  }`;

  return (
    <button
      type="button"
      className={containerClass}
      onClick={handleScrollToTop}
      aria-label="Прокрутить наверх"
    >
      <CircleButton icon={icon} className="text-[#0A84FE]" />
    </button>
  );
};

export default ScrollUpToTopArrow;
