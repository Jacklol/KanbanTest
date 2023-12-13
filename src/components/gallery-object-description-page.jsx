import React from 'react';
import { px } from '../constants/Px';
import { objectDescriptionPageSliders } from '../constants/Component';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import Slider from './slider';

export const GalleryObjectDescriptionPage = () => {
  return (
    <>
      <p className='font-normal' style={{ fontSize: px(20), lineHeight: px(26) }}>
        Логотип. Открытка, …
      </p>
      <p className='font-normal' style={{ fontSize: px(15), lineHeight: px(20) }}>
        Редактируйте по вашему усмотрению
      </p>

      {objectDescriptionPageSliders.map((item) => (
        <>
          <div
            className='flex flex-row items-center'
            style={{ gap: px(16.86), marginTop: px(item.top), marginBottom: px(item.bottom) }}
          >
            <Icon
              type={TypesIcon.GALLERY}
              viewBox={'0 0 26.827 24'}
              width={px(31.14)}
              height={px(27.74)}
            />

            <p className='font-normal' style={{ fontSize: px(20), lineHeight: px(26) }}>
              {item.title}
            </p>
          </div>
          <div style={{ marginRight: px(-15), marginLeft: px(-15) }}>
            <Slider images={item.images} sliderInRegistrationCard />
          </div>
        </>
      ))}
    </>
  );
};

export default GalleryObjectDescriptionPage;