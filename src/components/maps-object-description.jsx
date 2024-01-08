import React from 'react';

import { px } from '../constants/Px';
import { ObjectDescriptionTitles } from './object-description-titles';
import { Slider } from './slider';
import { useSelector } from 'react-redux';
import { schemaObjectSelector } from '../selectors/get-event';
import SingleSlider from './single-slider';

export const MapsObjectDescription = ({
  schemaIndex,
  setSchemaIndex,
  styledComponent,
  setStyledComponent,
  setAddSlide,
}) => {
  const schema = useSelector(schemaObjectSelector);

  return (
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
        <Slider
          images={schema}
          sliderInRegistrationCard
          index={schemaIndex}
          setIndex={setSchemaIndex}
          setStyledComponent={setStyledComponent}
          setAddSlide={setAddSlide}
        />
        {/* <SingleSlider
          images={[
            { id: 1, src: '', type: 'blueBg' },
            { id: 2, src: '', type: 'blueBg' },
            { id: 3, src: '', type: 'blueBg' },
            { id: 4, src: '', type: 'blueBg' },
          ]}
        /> */}
      </div>
    </>
  );
}

export default MapsObjectDescription;
