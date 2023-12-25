import React from "react";
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

export const ScrollUpToTopArrow = ({ scrollActive, handleScrollToTop }) => {
    const containerClass = `scroll-up-to-top-container ${
        scrollActive ? "scroll-active" : "scroll-no-active"
    }`

    return (
      <div className={containerClass} onClick={handleScrollToTop}>
        <div className='scroll-up-to-top-bg'>
          <Icon type={TypesIcon.ARROWTOP} width={px(14)} height={px(21)} viewBox={'0 0 14 21'} />
        </div>
      </div>
    );
}

export default ScrollUpToTopArrow
