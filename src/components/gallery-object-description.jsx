import React from 'react';
import { useSelector } from 'react-redux';

import { px } from '../constants/Px';
import { galleryObjectSelector, imagesObjectSelector } from '../selectors/get-event';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { Slider } from './slider';

export const GalleryObjectDescription = ({
  index,
  setIndex,
  title,
  subTitle,
  data,
  styledComponent,
  setStyledComponent,
  galleryIndex,
  setGalleryIndex,
  setAddSlide,
}) => {
  const images = useSelector(imagesObjectSelector);
  const gallery = useSelector(galleryObjectSelector);
  const IMAGES = [images, gallery];

  return (
    <>
      <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
        {title && (
          <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
            {title}
          </p>
        )}
        {subTitle && (
          <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
            {subTitle}
          </p>
        )}
      </div>

      {data?.map((item, ind) => (
        <>
          {item?.title && (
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
                  {item?.title}
                </p>
              </div>
            </div>
          )}

          <div className="w-full ">
            <Slider
              images={IMAGES[ind]}
              sliderInRegistrationCard
              index={ind === 0 ? index : galleryIndex}
              setIndex={ind === 0 ? setIndex : setGalleryIndex}
              gallery={ind !== 0}
              setStyledComponent={setStyledComponent}
              setAddSlide={setAddSlide}
            />
          </div>
          {item?.subTitle && (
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
                  {item?.subTitle}
                </p>
              </div>
            </div>
          )}
        </>
      ))}
    </>
  );
};

export default GalleryObjectDescription;
