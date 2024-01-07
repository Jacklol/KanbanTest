import React from 'react';

import { px } from '../constants/Px';
import { ObjectDescriptionTitles } from './object-description-titles';
import { SingleSlider } from './single-slider';

export const MapsObjectDescription = () => (
  <>
    <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
      <ObjectDescriptionTitles
        text={'Дополнительные материалы\nулучшат привлекательность и сервис'}
        title="Карты. Схемы. …"
        titleLineHeight={43}
      />
    </div>

    <div
      style={{
        marginTop: px(20),
        marginBottom: px(40),
      }}
    >
      <SingleSlider
        images={[
          { id: 1, src: '', type: 'blueBg' },
          { id: 2, src: '', type: 'blueBg' },
          { id: 3, src: '', type: 'blueBg' },
          { id: 4, src: '', type: 'blueBg' },
        ]}
      />
    </div>
  </>
);

export default MapsObjectDescription;
