import { COLORS } from '@colors';
import { motion, useAnimation, useDragControls } from 'framer-motion';
import { useEffect, useRef } from 'react';

import { ClosePopupLine } from '../../../../../assets/svgs/close-popup-line';
import { px } from '../../../../utils';
import { ModalHeader } from './modal-header';

const simulateMouseEvent = (type, elem) => {
  elem.dispatchEvent(
    new MouseEvent(type, {
      view: window,
      bubbles: true,
      cancelable: true,
    })
  );
  return elem;
};

const tryClick = ({ clientX, clientY, target }) => {
  const el = target;
  const prevPE = el.style.pointerEvents;
  const prevVis = el.style.visibility;

  // Temporarily disable hit-testing for the header without removing it from flow
  el.style.pointerEvents = 'none';
  // If you also need to hide it visually for the probe, uncomment the next line
  // el.style.visibility = 'hidden';

  const newEl = document.elementFromPoint(clientX, clientY);

  // Restore styles on the next frame and dispatch a synthetic click safely
  requestAnimationFrame(() => {
    el.style.pointerEvents = prevPE || 'auto';
    el.style.visibility = prevVis || '';

    if (newEl) {
      simulateMouseEvent('click', newEl);
      if (typeof newEl.focus === 'function') {
        newEl.focus();
      }
    }
  });
};

export const DraggableModal = ({
  children,
  onClose,
  isDragControls = true,
  title,
  isLine,
  stroke = COLORS.black,
  customHeader,
  customHeaderProps,
  additionalModal,
  isShowClosePopupLine = true,
  style,
  popupLineStyle,
}) => {
  const dragControls = useDragControls();
  const controls = useAnimation();
  const CustomHeader = customHeader;
  const prevMousePos = useRef();
  const id = title
    ? `${title
        .replaceAll(/\d/g, '')
        .split('.')[0]
        .split('%')[0]
        .replaceAll(/\s/g, '')}-header-modal`
    : additionalModal
      ? 'additional-hdr'
      : 'header-modal';

  useEffect(() => {
    controls.start({ y: 0 });

    const element = document.querySelector(`#${id}`);
    const onPointerUp = () => {
      if (element) {
        element.style.pointerEvents = 'auto';
        element.style.visibility = '';
      }
    };

    document.addEventListener('pointerup', onPointerUp, { passive: true });

    return () => {
      document.removeEventListener('pointerup', onPointerUp);
    };
  }, []);

  return (
    <motion.div
      style={style}
      initial={{
        y: window.innerHeight,
      }}
      animate={controls}
      exit={{
        y: window.innerHeight,
      }}
      drag="y"
      dragControls={dragControls}
      dragListener={!isDragControls}
      onDragEnd={(event, info) => {
        const { point, velocity } = info || {};
        if (point?.y > window.innerHeight / 2 || velocity?.y > 20) {
          if (onClose) onClose();
        } else {
          controls.start({
            y: 0,
          });
        }
      }}
      dragConstraints={{
        top: 0,
        bottom: window.innerHeight,
      }}
      transition={{ ease: 'easeInOut' }}
      className={`draggable-modal-container `}
    >
      <div
        id={id}
        className="clickable absolute z-50 w-full"
        style={{
          height: px(60),
        }}
        onPointerDown={e => {
          dragControls.start(e);
          if (e.pointerType === 'touch') {
            // Disable hit-testing during the gesture without removing from layout
            e.currentTarget.style.pointerEvents = 'none';
            // If you also need to hide it visually during the probe, uncomment:
            // e.currentTarget.style.visibility = 'hidden';
          }
          prevMousePos.current = e.clientY;
        }}
        onPointerUp={e => {
          // Restore header interactivity immediately on gesture end
          e.currentTarget.style.pointerEvents = 'auto';
          e.currentTarget.style.visibility = '';

          // For small mouse moves treat as click-through probe
          if (Math.abs(prevMousePos.current - e.clientY) < 10 && e.pointerType === 'mouse') {
            tryClick(e);
          }
        }}
      />
      {isShowClosePopupLine && <ClosePopupLine style={popupLineStyle} stroke={stroke} />}

      {customHeader ? (
        <CustomHeader {...customHeaderProps} isLine={isLine} />
      ) : (
        title && <ModalHeader title={title} isLine={isLine} />
      )}

      {children}
    </motion.div>
  );
};

export default DraggableModal;
