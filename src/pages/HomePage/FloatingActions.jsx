import { useNavigate } from 'react-router';

import { px } from '@/constants/Px';
import { CircleButton, ScrollButtonsContainer } from '@/new-architecture/shared';
import TypesIcon from '@/types/TypesIcon';

const FloatingActions = () => {
  const navigate = useNavigate();
  return (
    <ScrollButtonsContainer>
      <CircleButton
        onClick={() => navigate('/filter')}
        icon={{
          type: TypesIcon.SETTINGS_FILTER,
          viewBox: '0 0 20 20',
          width: px(20),
          height: px(20),
          fill: '#ffffff',
          stroke: '#0a84fe',
        }}
      />
      <CircleButton onClick={() => navigate('/map')}>
        <img
          src={'/assets/images/map-btn-img.png'}
          alt="action-map-button"
          className="map-btn-img "
        />
      </CircleButton>
    </ScrollButtonsContainer>
  );
};

export default FloatingActions;
