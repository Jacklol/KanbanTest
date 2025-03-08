import React, { useEffect, useRef, useState } from 'react';

import { px } from '../new-architecture/utils';

export const TruncatedComponent = ({ text, style }) => {
  const [expanded, setExpanded] = useState(false);
  const [isTruncated, setIsTruncated] = useState(false);
  const textRef = useRef(null);

  useEffect(() => {
    if (textRef.current) {
      if (textRef.current.scrollHeight > textRef.current.clientHeight) {
        setIsTruncated(true);
      } else {
        setIsTruncated(false);
      }
    }
  }, [text]);

  return (
    <>
      {!expanded && (
        <div
          style={{
            position: 'relative',
            fontSize: px(20),
            lineHeight: px(24),
            fontWeight: 400,
            whiteSpace: 'pre-wrap',
            overflowWrap: 'break-word',
            ...style,
          }}
        >
          <span
            ref={textRef}
            style={{
              overflow: 'hidden',
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: expanded ? 0 : 4,
            }}
          >
            <span style={{ display: 'inline' }}>{text}</span>
          </span>
          {isTruncated && (
            <span
              style={{
                position: 'absolute',
                bottom: 0,
                right: 0,
                background: 'white',
                paddingLeft: px(4),
                whiteSpace: 'nowrap',
                fontSize: px(20),
                lineHeight: px(24),
              }}
            >
              <span style={{ fontWeight: 'bold' }}>...</span>{' '}
              <span
                aria-hidden
                onClick={() => setExpanded(true)}
                style={{ cursor: 'pointer', textDecoration: 'underline' }}
              >
                далее
              </span>
            </span>
          )}
        </div>
      )}
      {expanded && (
        <div
          style={{
            fontSize: px(20),
            lineHeight: px(24),
            fontWeight: 400,
            ...style,
          }}
        >
          {text}
          <span
            aria-hidden
            onClick={() => setExpanded(false)}
            style={{ cursor: 'pointer', textDecoration: 'underline' }}
          >
            скрыть
          </span>
        </div>
      )}
    </>
  );
};

export default TruncatedComponent;
