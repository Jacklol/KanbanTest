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
  target.hidden = true;
  const newEl = document.elementFromPoint(clientX, clientY);
  setTimeout(() => {
    target.hidden = false;
  }, 100);

  simulateMouseEvent('click', newEl).focus();
};

const getViewportHeight = () => window.visualViewport?.height ?? window.innerHeight;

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
    const onMouseUp = () => {
      setTimeout(() => {
        element.hidden = false;
      }, 100);
    };
    const onPointerCancel = () => {
      setTimeout(() => {
        element.hidden = false;
      }, 100);
    };

    document.addEventListener('pointerup', onMouseUp);
    document.addEventListener('pointercancel', onPointerCancel);

    return () => {
      document.removeEventListener('pointerup', onMouseUp);
      document.removeEventListener('pointercancel', onPointerCancel);
    };
  }, []);

  return (
    <motion.div
      style={{ ...style, touchAction: 'none' }}
      initial={{
        y: getViewportHeight(),
      }}
      animate={controls}
      exit={{
        y: getViewportHeight(),
      }}
      drag="y"
      dragControls={dragControls}
      dragListener={!isDragControls}
      onDragEnd={(event, info) => {
        const { point, velocity } = info || {};
        const vh = getViewportHeight();
        if (point?.y > vh / 2 || velocity?.y > 20) {
          if (onClose) onClose();
        } else {
          controls.start({
            y: 0,
          });
        }
      }}
      dragConstraints={{
        top: 0,
        bottom: getViewportHeight(),
      }}
      transition={{ ease: 'easeInOut' }}
      className={`draggable-modal-container `}
    >
      <div
        id={id}
        className="clickable absolute z-50 w-full"
        style={{
          height: px(60),
          touchAction: 'none',
          WebkitUserSelect: 'none',
        }}
        onPointerDown={e => {
          dragControls.start(e);
          if (e.pointerType === 'touch') {
            e.target.hidden = true;
          }

          prevMousePos.current = e.clientY;
        }}
        onPointerUp={e => {
          if (Math.abs(prevMousePos.current - e.clientY) < 10 && e.pointerType === 'mouse') {
            tryClick(e);
          }
        }}
        onPointerCancel={() => {
          const element = document.querySelector(`#${id}`);
          if (element) element.hidden = false;
          controls.start({ y: 0 });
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
