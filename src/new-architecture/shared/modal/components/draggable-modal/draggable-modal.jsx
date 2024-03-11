import { motion, useAnimation, useDragControls } from 'framer-motion';
import React, { useEffect, useRef } from 'react';

import { ClosePopupLine } from '../../../../../assets/svgs/close-popup-line';
import { px } from '../../../../utils';
import { ModalHeader } from './modal-header';

const simulateMouseEvent = (type, elem) => {
  elem.dispatchEvent(
    new MouseEvent(type, {
      view: window,
      bubbles: true,
      cancelable: true,
    }),
  );
  return elem; // make it chainable
};

const tryClick = e => {
  const { clientX, clientY } = e;
  const element = document.elementFromPoint(clientX, clientY);
  if (element.classList.contains('clickable')) {
    element.hidden = true;
    tryClick(e);
    element.hidden = false;
  } else {
    setTimeout(() => {
      simulateMouseEvent('click', element);
      element?.focus?.();
    }, []);
  }
};

export const DraggableModal = ({
  children,
  onClose,
  isDragControls = true,
  title,
  isLine,
  customHeader,
  customHeaderProps,
}) => {
  const dragControls = useDragControls();
  const controls = useAnimation();
  const CustomHeader = customHeader;
  const prevMousePos = useRef();

  useEffect(() => {
    controls.start({ y: 0 });
  }, []);

  return (
    <motion.div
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
        className="clickable absolute z-50 w-full"
        style={{
          touchAction: 'auto',
          height: px(60),
        }}
        onPointerDown={e => {
          dragControls.start(e);
          prevMousePos.current = e.clientY;
        }}
        onPointerUp={e => {
          if (Math.abs(prevMousePos.current - e.clientY) < 10) {
            tryClick(e);
          }
        }}
      />
      <ClosePopupLine />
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
