/* eslint-disable sonarjs/cognitive-complexity */
/* eslint-disable no-unused-expressions */
/* eslint-disable unicorn/no-null */
/* eslint-disable import/no-unresolved */
import 'swiper/scss';

import React, { useState } from 'react';
import { Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { RoundedButton } from '../../../components/rounded-button';
import { TypesIcon } from '../../../types/TypesIcon';
import { useDidMountEffect } from '../../hooks';
import { px } from '../../utils';
import { Icon } from '../icon';
import { ImageLoaderModal } from '../image-loader-modal';
import emptyImage from '../image-loader-modal/images/empty.png';

export const DynamicImageSlider = ({
  items: defaultItems,
  onChange,
  noFirst,
  crop: defaultCrop,
}) => {
  const [slider, setSlider] = useState();
  const [showLoaderModal, setShowLoaderModal] = useState(false);
  const [items, setItems] = useState(defaultItems || []);
  const [imageLoaderController, setImageLoaderController] = useState();

  useDidMountEffect(() => {
    slider?.slideTo?.(items?.length);
  }, [items?.length]);

  useDidMountEffect(() => {
    setItems(defaultItems);
  }, [JSON.stringify(defaultItems)]);

  useDidMountEffect(() => {
    if (onChange) onChange(items);
  }, [JSON.stringify(items)]);

  const handleAddImage = () => {
    const newItems = [...items, undefined];

    setItems(newItems);
    imageLoaderController?.setCurrentKey(newItems.length - 1 || 0);
    setShowLoaderModal(true);
  };

  return (
    <>
      <Swiper
        onSwiper={setSlider}
        spaceBetween={0}
        modules={[Navigation, Pagination]}
        pagination={{ clickable: true }}
        navigation={{
          prevEl: '.swiper-button-prev',
          nextEl: '.swiper-button-next',
        }}
        className="home_page-hero"
      >
        {items?.length ? (
          items?.map((item, index_) => (
            // eslint-disable-next-line react/no-array-index-key
            <SwiperSlide key={index_}>
              <div
                className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
                style={{ height: px(290) }}
              >
                <img
                  src={item?.src || emptyImage}
                  className="slider__image"
                  alt={`slider-${index_}`}
                  aria-hidden
                />
                <div className="absolute flex" style={{ gap: px(10) }}>
                  <RoundedButton bgShadow>
                    <Icon
                      onClick={() => {
                        imageLoaderController?.setCurrentKey(index_);
                        setShowLoaderModal(true);
                      }}
                      type={TypesIcon.PENSIL}
                      viewBox="0 0 18.51 23.873"
                      width={px(18.51)}
                      height={px(23.873)}
                      fill="#0A84FE"
                    />
                  </RoundedButton>
                  <RoundedButton bgShadow>
                    <Icon
                      onClick={handleAddImage}
                      type={TypesIcon.ADDPLUS}
                      viewBox="0 0 26.95 26.95"
                      width={px(26.95)}
                      height={px(26.95)}
                      fill="#0A84FE"
                    />
                  </RoundedButton>
                </div>
              </div>
            </SwiperSlide>
          ))
        ) : (
          <SwiperSlide>
            <div
              className="relative flex w-full items-center justify-center bg-[#B6DAFD]"
              style={{ height: px(290) }}
            >
              <div className="absolute flex">
                <RoundedButton bgShadow>
                  <Icon
                    onClick={handleAddImage}
                    type={TypesIcon.ADDPLUS}
                    viewBox="0 0 26.95 26.95"
                    width={px(26.95)}
                    height={px(26.95)}
                    fill="#0A84FE"
                  />
                </RoundedButton>
              </div>
            </div>
          </SwiperSlide>
        )}
      </Swiper>
      <ImageLoaderModal
        onController={setImageLoaderController}
        show={showLoaderModal}
        onClose={() => setShowLoaderModal(false)}
        onChange={v => {
          setItems(
            Object.values(v)
              ?.filter(i => i)
              ?.sort?.((a, b) => Number(b.first) - Number(a.first)),
          );
        }}
        canBeFirst={!noFirst}
        items={items?.map((image, key) => ({
          label: 'Фото',
          key,
          image,
          crop: defaultCrop || {
            width: 320,
            height: 290,
          },
        }))}
      />
    </>
  );
};

export default DynamicImageSlider;
