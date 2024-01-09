import React, { useContext, useEffect, useState } from 'react';
import { ClosePopupLine } from '../assets/svgs/close-popup-line';
import { AnimatePresence, motion, useAnimation } from 'framer-motion';
import { StateContext } from './state-provider';

export const DraggableModal = ({ children, show, onClose, isDragControls = true, isIndex }) => {
  const { dragControls } = useContext(StateContext);
  const controls = useAnimation();

  const [dragging, setDragging] = useState(false);

  useEffect(() => {
    show && controls.start({ y: 0 });
  }, [show]);
  console.log('isIndex', isIndex);
  return (
    <AnimatePresence>
      {show && (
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
              onClose && onClose();
            } else {
              controls.start({
                y: 0,
              });
            }
            setDragging(false);
          }}
          onDragStart={() => setDragging(true)}
          dragConstraints={{
            top: 0,
            bottom: window.innerHeight,
          }}
          transition={{ ease: 'easeInOut' }}
          className={`draggable-modal-container ${isIndex && 'z-100'}`}
          style={{
            zIndex: isIndex && 289,
          }}
        >
          <ClosePopupLine
            style={{
              touchAction: 'auto',
            }}
            onPointerDown={e => {
              dragControls.start(e);
            }}
          />
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default DraggableModal;
