/* eslint-disable unicorn/prefer-dom-node-remove */
/* eslint-disable prefer-template */
/* eslint-disable no-restricted-syntax */
import React, { useEffect, useState } from 'react';

import { px } from '../new-architecture/utils';

export const TruncatedComponent = ({ text, style }) => {
  const [clippedText, setClippedText] = useState('');
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const container = document.createElement('div');
    container.style.display = 'block';
    container.style.width = px(290);

    container.style.fontSize = px(15);
    container.style.lineHeight = px(20);
    container.style.fontWeight = 400;

    container.style.maxHeight = px(60);
    container.style.overflow = 'hidden';
    container.textContent = text;

    document.body.append(container);

    if (container.scrollHeight > container.clientHeight) {
      const words = text.split(' ');
      let clippedWords = '';
      for (const word of words) {
        container.textContent = clippedWords + ' ' + word;
        if (container.scrollHeight > container.clientHeight) {
          break;
        }
        clippedWords += ' ' + word;
      }
      setClippedText(clippedWords.trim().slice(0, -10));
    } else {
      setClippedText(text);
    }

    document.body.removeChild(container);
  }, [text]);

  return (
    <>
      {!expanded && (
        <div
          style={{
            fontSize: px(15),
            lineHeight: px(20),
            fontWeight: 400,
            whiteSpace: 'pre-wrap',
            overflowWrap: 'break-word',
            ...style,
          }}
        >
          {clippedText}{' '}
          {clippedText?.length < text?.length && (
            <span aria-hidden onClick={() => setExpanded(true)}>
              &nbsp;...&nbsp;<u>далее</u>
            </span>
          )}
        </div>
      )}
      {expanded && (
        <div style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400, ...style }}>
          {text}{' '}
          <span aria-hidden onClick={() => setExpanded(false)}>
            <u>скрыть</u>
          </span>
        </div>
      )}
    </>
  );
};

export default TruncatedComponent;
