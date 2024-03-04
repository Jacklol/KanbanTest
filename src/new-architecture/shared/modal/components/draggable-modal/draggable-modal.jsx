import { motion, useAnimation, useDragControls } from 'framer-motion';
import React, { useEffect } from 'react';

import { ClosePopupLine } from '../../../../../assets/svgs/close-popup-line';
import { ModalHeader } from './modal-header';

export const DraggableModal = ({
  children,
  show,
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
      <ClosePopupLine
        style={{
          touchAction: 'auto',
        }}
        onPointerDown={e => {
          dragControls.start(e);
        }}
      />
      {customHeader ? (
        <CustomHeader {...customHeaderProps} isLine={isLine} dragControls={dragControls} />
      ) : (
        title && (
          <ModalHeader
            title={title}
            isLine={isLine}
            onPointerDown={e => {
              dragControls.start(e);
            }}
          />
        )
      )}

      {children}
    </motion.div>
  );
};

export default DraggableModal;
