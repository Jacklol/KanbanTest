import React from 'react';
import { useSelector } from 'react-redux';

import { px } from '../constants/Px';
import { galleryObjectSelector, imagesObjectSelector } from '../selectors/get-event';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { Slider } from './slider';

export const GalleryObjectDescriptionPage = ({ index, setIndex }) => {
  const images = useSelector(imagesObjectSelector);
  const gallery = useSelector(galleryObjectSelector);
  const IMAGES = [images, gallery];

  const objectDescriptionPageSliders = [
    {
      id: 1,
      title: ' Логотип. Открытка, …',
      top: 33,
      bottom: 26.26,
      images: [
        { id: 1, src: '', type: 'blueBg' },
        { id: 2, src: '', type: 'blueBg' },
        { id: 3, src: '', type: 'blueBg' },
        { id: 4, src: '', type: 'blueBg' },
        { id: 5, src: '', type: 'blueBg' },
        { id: 6, src: '', type: 'blueBg' },
      ],
    },
    {
      id: 2,
      title: ' Галерея',
      top: 26,
      bottom: 23.26,
      images: [
        { id: 1, src: '', type: 'blueBg' },
        { id: 2, src: '', type: 'blueBg' },
        { id: 3, src: '', type: 'blueBg' },
        { id: 4, src: '', type: 'blueBg' },
        { id: 5, src: '', type: 'blueBg' },
        { id: 6, src: '', type: 'blueBg' },
      ],
    },
  ];

  return (
    <>
      <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
        <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
          Логотип. Открытка, …
        </p>
        <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
          Редактируйте по вашему усмотрению
        </p>
      </div>

      {objectDescriptionPageSliders.map((item, ind) => (
        <>
          <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
            <div
              className="flex flex-row items-center"
              style={{ gap: px(16.86), marginTop: px(item.top), marginBottom: px(item.bottom) }}
            >
              <Icon
                type={TypesIcon.GALLERY}
                viewBox="0 0 26.827 24"
                width={px(31.14)}
                height={px(27.74)}
              />

              <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
                {item.title}
              </p>
            </div>
          </div>

          <div className="w-full ">
            <Slider
              images={IMAGES[ind]}
              sliderInRegistrationCard
              index={index}
              setIndex={setIndex}
            />
          </div>
        </>
      ))}
    </>
  );
};

export default GalleryObjectDescriptionPage;
