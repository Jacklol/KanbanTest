import { useLockBodyScroll } from '../hooks/useLockBodyScroll';

export const LoaderComponent = ({ transparent = false, backgroundColor } = {}) => {
  useLockBodyScroll();
  const overlayColor =
    backgroundColor !== undefined
      ? backgroundColor
      : transparent
        ? 'transparent'
        : 'rgba(0, 0, 0, 0.1)';
  return (
    <div
      style={{
        height: `calc(100dvh)`,
        backgroundColor: overlayColor,
        zIndex: 105,
      }}
      className="fixed bottom-0 left-0 right-0 top-0 flex items-center justify-center"
    >
      <div className="loader" />
    </div>
  );
};

export default LoaderComponent;
