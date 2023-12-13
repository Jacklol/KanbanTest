import React from 'react';
import { px } from '../constants/Px';
import Slider from './slider';
import ObjectDescriptionTitles from './object-description-titles';

export const MapsObjectDescriptionPage = () => {
  return (
    <>
      <ObjectDescriptionTitles
        text={'Дополнительные материалы\nулучшат привлекательность и сервис'}
        title={'Карты. Схемы. …'}
        titleLineHeight={43}
      />
      <div
        style={{
          marginRight: px(-15),
          marginLeft: px(-15),
          marginTop: px(20),
          marginBottom: px(40),
        }}
      >
        <Slider
          images={[
            { id: 1, src: '', type: 'blueBg' },
            { id: 2, src: '', type: 'blueBg' },
            { id: 3, src: '', type: 'blueBg' },
            { id: 4, src: '', type: 'blueBg' },
            { id: 5, src: '', type: 'blueBg' },
            { id: 6, src: '', type: 'blueBg' },
          ]}
          sliderInRegistrationCard
        />
      </div>
    </>
  );
};

export default MapsObjectDescriptionPage;