import { COLORS } from '@colors';
import { Icon } from '@components/Icon';
import { px } from '@constants/Px';
import { TypesIcon } from '@types/TypesIcon';
import { debounce } from 'lodash';
import React, { useEffect, useRef, useState } from 'react';
import { TransformComponent, TransformWrapper } from 'react-zoom-pan-pinch';
import { Autoplay, Navigation, Pagination, Zoom } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

// eslint-disable-next-line import/no-cycle
import { Modal } from '@/new-architecture/shared';

export const SliderModal = ({ open, onClose, loop = false, images = [] }) => {
  const [isLandscape, setIsLandscape] = useState(false);
  const [canPan, setCanPan] = useState(false);
  const transformWrapperRef = useRef();
  const [auto, setAuto] = useState(false);

  const handleClose = () => {
    document.body.classList.remove('horizontal');
    onClose();
  };

  useEffect(() => {
    const handleResize = debounce(() => {
      setIsLandscape(window.innerWidth > window.innerHeight);
      document.body.style.backgroundColor =
        window.innerWidth > window.innerHeight ? COLORS.black : '';
      transformWrapperRef?.current?.resetTransform?.();
    }, 100);
    handleResize();

    const onCloseModal = () => {
      window.removeEventListener('resize', handleResize);
      document.body.style.backgroundColor = '';
    };

    if (open) {
      window.addEventListener('resize', handleResize);
    } else {
      onCloseModal();
    }

    return onCloseModal;
  }, [open]);

  const swiper = useRef();

  useEffect(() => {
    swiper?.current?.autoplay?.[auto ? 'start' : 'stop']();
  }, [auto]);

  useEffect(() => {
    setAuto(loop);
  }, [loop]);

  return open === true ? (
    <Modal show={open} noDraggable className="draggable-modal-container">
      <main className={`${isLandscape ? '' : 'global-container'}`}>
        <div className={` ${isLandscape ? 'home_page-hero-popup horizontal' : ''}`}>
          <div
            className="absolute right-0 top-0"
            style={{
              height: isLandscape === false ? px(50) : undefined,
              width: isLandscape === false ? px(50) : undefined,
            }}
            aria-hidden
            onClick={handleClose}
          >
            <div
              className={`${
                isLandscape === true
                  ? 'search-menu-item-preferences-closeHorizontal'
                  : 'search-menu-item-preferences-close'
              }`}
            >
              <Icon type={TypesIcon.CROSS} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
            </div>
          </div>

          <div
            className={`home_page-hero-popup-content ${isLandscape === true ? 'horizontal' : ''}`}
          >
            {isLandscape === false ? <h3>Фото. Видео</h3> : null}
            <TransformWrapper
              panning={{
                disabled: canPan === false,
                velocityDisabled: true,
              }}
              onTransformed={({ state: { scale } }) => setCanPan(scale !== 1)}
              zoomAnimation={{
                disabled: true,
              }}
              doubleClick={{
                disabled: true,
              }}
              centerOnInit
              ref={transformWrapperRef}
            >
              <TransformComponent wrapperClass="!h-full" contentClass="!h-full">
                <div className="h-full w-[100dvw]">
                  <Swiper
                    loop={loop}
                    onSwiper={instance => (swiper.current = instance)}
                    spaceBetween={0}
                    zoom
                    modules={[Navigation, Pagination, Zoom, Autoplay]}
                    pagination={{ clickable: true }}
                    navigation={{
                      prevEl: '.popup-arrow-prev',
                      nextEl: '.popup-arrow-next',
                    }}
                    className="home_page-hero horizontal bg-black"
                    noSwipingClass="swiper-no-swiping"
                    onSlideChange={() => transformWrapperRef?.current?.resetTransform?.()}
                  >
                    {images?.map((img, i) => (
                      <SwiperSlide
                        style={{
                          touchAction: 'none',
                        }}
                        key={img?.src}
                        className={canPan === true ? 'swiper-no-swiping' : ''}
                      >
                        <img
                          src={img.src}
                          className="swiper-zoom-container h-full object-contain"
                          alt={`slider-${i}`}
                        />
                      </SwiperSlide>
                    ))}
                  </Swiper>
                </div>
              </TransformComponent>
            </TransformWrapper>
            <div
              className="swiper-button-prev popup-arrow-prev  "
              style={{
                marginTop: px(0),
                top: isLandscape === true ? '65%' : null,
              }}
            />
            <div
              className="swiper-button-next popup-arrow-next "
              style={{
                marginTop: px(0),
                top: isLandscape === true ? '65%' : null,
              }}
            />
          </div>
        </div>
      </main>
    </Modal>
  ) : null;
};
