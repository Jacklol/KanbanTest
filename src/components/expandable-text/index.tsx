import { px } from '@/constants/Px';
import React, { useEffect, useMemo, useRef, useState } from 'react';

type ExpandableTextProps = {
  text: string;
  lines?: number;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  style?: React.CSSProperties;
  buttonWrapperClassName?: string;
  buttonClassName?: string;
  moreLabel?: string;
  lessLabel?: string;
  weight?: React.CSSProperties['fontWeight'];
  overlayBg?: string;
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
  overlayBg = '#fff',
}) => {
  const Element = as as any;
  const ref = useRef<HTMLElement | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [clamped, setClamped] = useState(false);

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
    if (!el) return;
    if (expanded) {
      setClamped(true);
      return;
    }

    setClamped(el.scrollHeight > el.clientHeight + 1);
  };

  useEffect(() => {
    const id = setTimeout(() => {
      measure();
    }, 0);
    return () => clearTimeout(id);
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
      <Element
        ref={ref}
        className={className}
        style={{ fontWeight: weight, ...(style || {}), ...collapsedStyles }}
      >
        {text}
      </Element>

      {clamped && (
        <button
          type="button"
          onClick={() => setExpanded(v => !v)}
          className={buttonClassName || 'text-[#0A84FE] font-normal'}
          style={{
            position: 'absolute',
            right: 0,
            bottom: 0,
            background: overlayBg,
            padding: '0 6px',
            border: 'none',
            borderRadius: 4,
            cursor: 'pointer',
            whiteSpace: 'nowrap',
            transform: 'translateY(12%)',
            fontSize: px(20),
            lineHeight: px(26),
            marginBottom: px(3),
            color: '#000',
          }}
        >
          {expanded ? (
            <span className="underline">{lessLabel}</span>
          ) : (
            <>
              … <span className="underline">{moreLabel}</span>
            </>
          )}
        </button>
      )}
    </div>
  );
};

export default ExpandableText;
