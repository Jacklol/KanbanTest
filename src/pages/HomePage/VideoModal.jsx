import { lazy, Suspense } from 'react';

import { Modal } from '@/components/portals';
import { px } from '@/constants/Px';
const LogoIcon = lazy(() => import('@/new-architecture/icons/logo'));

const VideoModal = ({ isVideoModalOpen, onClose, onPlay }) => {
  return (
    <Modal isOpen={isVideoModalOpen} onClose={onClose}>
      <div className="flex h-full flex-col items-center justify-center">
        <button
          type="button"
          className="play-button flex items-center justify-center"
          onClick={onPlay}
          style={{
            fontSize: '4rem',
            width: px(50),
            height: px(50),
            borderRadius: '50%',
            border: '1px solid #00000029',
            boxShadow: '2px 4px 6px 0 #00000029',
          }}
        >
          <div className="flex h-full w-full items-center justify-center">
            <Suspense fallback={null}>
              <LogoIcon style={{ width: px(23), height: px(26), margin: 0, padding: 0 }} />
            </Suspense>
          </div>
        </button>
      </div>
    </Modal>
  );
};

export default VideoModal;
