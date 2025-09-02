import { Link } from 'react-router-dom';

import { DraggableModal } from '@/new-architecture/shared/modal';

const AdDraggable = ({ showAdPopup, setShowAdPopup, toggleLockClass }) => {
  if (!showAdPopup) return null;
  return (
    <DraggableModal setShowAdPopup={setShowAdPopup} toggleLockClass={toggleLockClass}>
      <div className="home__ad-container-overflow">
        <div className="home__ad home__ad--5">
          <div className="container">
            <Link to="/" target="_blank">
              <img
                loading="lazy"
                src={'/assets/images/ads/5.webp'}
                className="home__ad-image"
                alt="home-ad-1"
              />
            </Link>
          </div>
        </div>
      </div>
    </DraggableModal>
  );
};

export default AdDraggable;
