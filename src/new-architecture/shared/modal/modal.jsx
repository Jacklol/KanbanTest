import { AnimatePresence } from 'framer-motion';
import React, { useEffect } from 'react';
import ReactDOM from 'react-dom';

import { DraggableModal } from './components/draggable-modal';

export const Modal = ({
  show,
  onClose,
  noDraggable,
  children,
  title,
  isLine,
  customHeader,
  customHeaderProps,
  additionalModal,
  style,
  className,
  popupLineStyle,
  isShowClosePopupLine = true,
}) => {
  const modalRoot = document.querySelector('#modal');

  useEffect(() => {
    if (show) {
      const { scrollY } = window;
      document.body.style.position = 'fixed';
      document.body.style.top = `-${scrollY}px`;
      document.body.style.width = '100%';

      return () => {
        document.body.style.position = '';
        document.body.style.top = '';
        window.scrollTo(0, scrollY);
      };
    }
  }, [show]);

  return modalRoot
    ? noDraggable
      ? ReactDOM.createPortal(
          <AnimatePresence>
            {show && (
              <div className={className} style={style}>
                {children}
              </div>
            )}
          </AnimatePresence>,
          modalRoot,
        )
      : ReactDOM.createPortal(
          <AnimatePresence>
            {show && (
              <DraggableModal
                isShowClosePopupLine={isShowClosePopupLine}
                additionalModal={additionalModal}
                onClose={onClose}
                title={title}
                isLine={isLine}
                customHeader={customHeader}
                customHeaderProps={customHeaderProps}
                style={style}
                popupLineStyle={popupLineStyle}
              >
                {children}
              </DraggableModal>
            )}
          </AnimatePresence>,
          modalRoot,
        )
    : undefined;
};
