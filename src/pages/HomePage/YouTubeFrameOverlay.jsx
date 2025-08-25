import { px } from '@/constants/Px';
import TypesIcon from '@/types/TypesIcon';

const YouTubeFrameOverlay = ({ showFrame, setShowFrame, videoLink, frameRef }) => {
  if (!showFrame) return null;
  return (
    <div
      className="fixed z-[100] flex flex-col justify-center bg-black"
      style={{ height: '100dvh', width: px(320) }}
    >
      <div
        style={{ top: px(19), right: px(28) }}
        className="absolute z-[70]"
        aria-hidden
        onClick={() => setShowFrame(false)}
        onKeyDown={() => setShowFrame(false)}
      >
        <Icon
          type={TypesIcon.CROSS}
          width={px(17)}
          height={px(17)}
          viewBox="0 0 17 17"
          color="white"
          fill="white"
        />
      </div>
      <div>
        <iframe
          style={{ width: '100%', height: px(320) }}
          ref={frameRef}
          title="video"
          id="player"
          type="text/html"
          width="320"
          height="320"
          allow="autoplay"
          playing="true"
          allowFullScreen
          src={`https://www.youtube.com/embed/${videoLink}?enablejsapi=1&origin=http://example.com&autoplay=1`}
          frameBorder="0"
        />
      </div>
    </div>
  );
};

export default YouTubeFrameOverlay;
