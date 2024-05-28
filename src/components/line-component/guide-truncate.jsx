/* eslint-disable no-restricted-syntax */
import React, { useLayoutEffect, useRef } from 'react';

import { px } from '../../constants/Px';

export const GuideTruncate = ({ title }) => {
  const titleRef = useRef();

  useLayoutEffect(() => {
    if (titleRef?.current) {
      const titleArray = title.split(' ');

      const spanEl = document.createElement('span');
      titleRef.current.innerHTML = '';
      titleRef.current.append(spanEl);

      const blockWidth = titleRef?.current?.offsetWidth;

      for (const [index, word] of titleArray.entries()) {
        spanEl.innerHTML += `<span class="${
          index === 0 ? 'break-all whitespace-nowrap' : ''
        }">${word}&nbsp;</span>`;

        if (blockWidth - spanEl.offsetWidth < 0) {
          if (index === 0) spanEl.lastElementChild.classList.remove('whitespace-nowrap');
          else spanEl.insertBefore(document.createElement('br'), spanEl.lastElementChild);

          spanEl.innerHTML += `<span class="break-all">${titleArray
            .slice(index + 1)
            .join(' ')}</span>`;

          break;
        }
      }
    }
  }, []);

  return (
    <p
      ref={titleRef}
      style={{
        fontSize: px(20),
        height: px(40),
        lineHeight: px(20),
      }}
      className="line-clamp-2 font-bold opacity-100"
    />
  );
};
