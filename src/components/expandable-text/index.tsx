import { px } from '@/constants/Px';
import React, { useEffect, useMemo, useRef, useState } from 'react';

type ExpandableTextProps = {
  text: string;
  lines?: number;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  buttonClassName?: string;
  moreLabel?: string;
  lessLabel?: string;
  weight?: React.CSSProperties['fontWeight'];
  overlayBg?: string;
  overlayClassName?: string;
  overlayStyle?: React.CSSProperties;
};

const ExpandableText: React.FC<ExpandableTextProps> = ({
  text,
  lines = 15,
  as = 'p',
  className,
  style,
  buttonClassName,
  moreLabel = 'Далее',
  lessLabel = 'Свернуть',
  weight = 300,
  overlayBg,
  overlayClassName,
  overlayStyle,
}) => {
  const Element = as as any;
  const ref = useRef<HTMLElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);
  const wasClampedRef = useRef(false);

  const collapsedStyles = useMemo<React.CSSProperties>(() => {
    if (expanded) return {};
    return {
      display: '-webkit-box',
      WebkitBoxOrient: 'vertical' as any,
      overflow: 'hidden',
      ...({ WebkitLineClamp: lines } as any),
    };
  }, [expanded, lines]);

  const measure = () => {
    const el = ref.current;
    if (!el || expanded) return;
    const isClamped = el.scrollHeight > el.clientHeight + 1;
    setClamped(isClamped);
    wasClampedRef.current = isClamped;
  };

  useEffect(() => {
    const id = requestAnimationFrame(measure);
    return () => cancelAnimationFrame(id);
  }, [text, lines, expanded]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => measure());
      ro.observe(el);
    }
    return () => {
      window.removeEventListener('resize', onResize);
      if (ro) ro.disconnect();
    };
  }, []);

  return (
    <div style={{ position: 'relative' }}>
      {expanded ? (
        <Element
          key="expanded"
          className={className}
          style={{ fontWeight: weight, ...(style || {}), display: 'block', overflow: 'visible' }}
        >
          {text}
        </Element>
      ) : (
        <Element
          key="collapsed"
          ref={ref}
          className={className}
          style={{ fontWeight: weight, ...(style || {}), ...collapsedStyles }}
        >
          {text}
        </Element>
      )}

      {!expanded && clamped && (
        <button
          type="button"
          onClick={() => setExpanded(true)}
          className={`${overlayClassName ?? ''} ${buttonClassName || 'font-normal'}`}
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            zIndex: 2,
            padding: '0 6px',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            fontSize: px(16),
            lineHeight: px(26),
            marginBottom: px(0),
            ...(overlayBg ? { background: overlayBg } : {}),
            ...(overlayStyle || {}),
          }}
          aria-label={moreLabel}
        >
          <>
            … <span className="underline">{moreLabel}</span>
          </>
        </button>
      )}

      {expanded && (clamped || wasClampedRef.current) && (
        <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: px(-30) }}>
          <button
            type="button"
            onClick={() => setExpanded(false)}
            className={buttonClassName || 'font-normal'}
            style={{
              background: 'transparent',
              border: 'none',
              cursor: 'pointer',
              fontSize: px(16),
              lineHeight: px(26),
              ...(overlayBg ? { background: overlayBg } : {}),
              ...(overlayStyle || {}),
            }}
            aria-label={lessLabel}
          >
            <span className="underline">{lessLabel}</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default ExpandableText;
