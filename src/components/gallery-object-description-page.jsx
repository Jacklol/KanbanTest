import React, { useEffect, useState } from 'react';
import { px } from '../constants/Px';
//import { objectDescriptionPageSliders } from '../constants/Component';
import { Icon } from './Icon';
import { TypesIcon } from '../types/TypesIcon';
import Slider from './slider';
import { useSelector } from 'react-redux';
import { eventObjectSelector, imagesObjectSelector } from '../selectors/get-event';

export const GalleryObjectDescriptionPage = () => {
  const data = useSelector(eventObjectSelector);
  const images = useSelector(imagesObjectSelector);
  //const [img, setImg] = useState([]);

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
  ]

  /* useEffect(() => {
    const Images = [];
  
  Images[0] = data?.EventAttachment?.filter(i => i.type === 'LOGO')[0] ?
    data?.EventAttachment?.filter(i => i.type === 'LOGO').map(i => ({id: i.id, src: 'https://spx.yudgin.com' + i.imageUrl, type: i.type})) :
    [{ id: 1, src: '', type: 'blueBg' }];
    setImg(Images)
  }, [data]) */

  /* const Images = [];
  
  Images[0] = data?.EventAttachment?.filter(i => i.type === 'LOGO')[0] ?
    data?.EventAttachment?.filter(i => i.type === 'LOGO').map(i => ({id: i.id, src: 'https://spx.yudgin.com' + i.imageUrl, type: i.type})) :
    { id: 1, src: '', type: 'blueBg' }; */

  /* const data = useSelector(eventObjectSelector);

  const Images = data?.EventAttachment?.map(item => ({
    id: item.id,
    src: item.imageUrl,
    type: item.type,
  }));

  export const objectDescriptionPageSliders = [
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
        // {id:000, src:scr?src:'', type:src?'img':'blueBg'}
        { id: 1, src: '', type: 'blueBg' },
        { id: 2, src: '', type: 'blueBg' },
        { id: 3, src: '', type: 'blueBg' },
        { id: 4, src: '', type: 'blueBg' },
        { id: 5, src: '', type: 'blueBg' },
        { id: 6, src: '', type: 'blueBg' },
      ],
    },
  ]; */

  return (
    <>
      <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
        <p className='font-normal' style={{ fontSize: px(20), lineHeight: px(26) }}>
          Логотип. Открытка, …
        </p>
        <p className='font-normal' style={{ fontSize: px(15), lineHeight: px(20) }}>
          Редактируйте по вашему усмотрению
        </p>
      </div>

      {objectDescriptionPageSliders.map((item) => (
        <>
          <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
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
          </div>

          <div className='w-full '>
            <Slider images={images} sliderInRegistrationCard />
          </div>
        </>
      ))}
    </>
  );
};

export default GalleryObjectDescriptionPage;
