/* eslint-disable no-restricted-syntax */
import React, { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import Truncate from 'react-truncate';

import { numberPx, px } from '../../constants/Px';
import { useDidMountLayoutEffect } from '../../new-architecture/hooks/use-did-mount-effect';

export const GuideTruncate = ({ fixTruncateKey, title, linesQuantity, spanClass }) => {
  const titleRef = useRef();

  useLayoutEffect(() => {
    console.log('%%% data', 'test');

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
