/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable jsx-a11y/media-has-caption */
/* eslint-disable consistent-return */
/* eslint-disable sonarjs/no-nested-template-literals */
/* eslint-disable import/no-unresolved */
import map1 from '@assets/images/apples-maps.png';
import map4 from '@assets/images/google-maps.png';
import map3 from '@assets/images/yandex-maps.png';
import map2 from '@assets/images/yandex-nav.png';
import { Header, Slider, SliderMaps, SliderNews, Tabs } from '@components';
import { Map, YMaps } from '@pbe/react-yandex-maps';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';

import { addFavourites, deleteFavourites, getFavourites } from '../../actions/favourites';
import { getGuideCabinet, getGuideReview } from '../../actions/guide';
import { StateContext } from '../../components/state-provider';
import { px } from '../../constants/Px';
import { authSelector } from '../../selectors/auth';
import { favouritesSelector } from '../../selectors/favourites';
import {
  guideGallerySelector,
  guideNewsSelector,
  guideReviewSelector,
} from '../../selectors/guide';
import { TypesIcon } from '../../types/TypesIcon';
import { GetDirectionsModal } from '../object/components/get-directions-modal';
import { CircleButton, Icon } from '../shared';
import { useGuide } from './hooks';

export const GuidePage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { id } = useParams();
  const { showSearch, setShowSearch } = useContext(StateContext);
  const reviews = useSelector(guideReviewSelector);
  const [showAdPopup, setShowAdPopup] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const auth = useSelector(authSelector);
  const favouritesCards = useSelector(favouritesSelector);
  const dispatch = useDispatch();
  const videoRef = useRef(null);
  const [showVideo, setShowVideo] = useState(false);
  const [video, setVideo] = useState(false);

  const {
    data: { cabinet },
  } = useGuide();

  const gallery = useSelector(guideGallerySelector);
  const news = useSelector(guideNewsSelector);
  const toggleLockClass = () => {
    setIsLocked(!isLocked);
  };

  const handleFavourites = () => {
    if (auth) {
      if (favouritesCards?.some(item => item?.guideId === cabinet?.id))
        dispatch(
          deleteFavourites({
            id: favouritesCards.find(item => item.guideId === cabinet?.id)?.id,
          }),
        );
      else dispatch(addFavourites({ ...cabinet, guideId: cabinet?.id }));
    } else {
      navigate('/login');
    }
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    dispatch(getFavourites());
  }, []);

  useEffect(() => {
    dispatch(getGuideCabinet({ id }));
    dispatch(getGuideReview({ id }));
  }, [id]);

  const openBooking = () => {
    if (auth === false) {
      navigate('/login');
      return;
    }

    navigate(`/guide/offers/${id}`);
  };

  const [offersOpen, setOffersOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('');

  const directions = [
    { id: 1, imageSrc: map1, label: 'Apple Maps', link: '...' },
    { id: 2, imageSrc: map2, label: 'Яндекс Навигатор', link: '...' },
    { id: 3, imageSrc: map3, label: 'Яндекс Карты', link: '...' },
    { id: 4, imageSrc: map4, label: 'Google Maps', link: '...' },
  ];

  if (cabinet && cabinet?.status === 'BLOCKED')
    navigate('/holiday', {
      state: { blockMessage: cabinet?.blockMessage || '', endDate: cabinet?.blockEndsAt },
    });

  if (cabinet && cabinet?.status === 'ACTIVE')
    return (
      <main>
        <div className="global-container">
          {!(showAdPopup || offersOpen) && (
            <Header
              menuToggleOpen={menuToggleOpen}
              setMenuToggleOpen={setMenuToggleOpen}
              showFilter={showFilter}
              setShowFilter={setShowFilter}
              showSearch={showSearch}
              setShowSearch={setShowSearch}
              toggleLockClass={toggleLockClass}
              showAdd={showAdd}
              setShowAdd={setShowAdd}
            />
          )}

          <main>
            <div className="relative" style={{ marginBottom: px(75) }}>
              <div>
                {cabinet && cabinet?.attachments?.find(image => image.type === 'BANNER') ? (
                  <img
                    src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                      cabinet?.attachments?.find(image => image.type === 'BANNER')?.url
                    }`}
                    alt="heroImage"
                    className="w-full"
                  />
                ) : (
                  <div style={{ height: px(183), width: '100%' }} />
                )}
              </div>
              <div
                className="absolute z-10 overflow-hidden bg-white shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)]"
                style={{
                  left: `calc(50% - ${px(65)})`,
                  bottom: `${px(-65)}`,
                  height: px(130),
                  width: px(130),
                  borderRadius: px(15),
                  border: `1px solid rgba(0, 0, 0, 0.16)`,
                }}
              >
                {cabinet && cabinet?.attachments?.find(image => image.type === 'LOGO') && (
                  <img
                    src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                      cabinet?.attachments?.find(image => image.type === 'LOGO')?.url
                    }`}
                    alt="logo"
                    className="w-full"
                  />
                )}
              </div>
            </div>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                paddingLeft: px(15),
                paddingRight: px(15),
              }}
              className="... overflow-hidden text-ellipsis whitespace-nowrap text-center font-normal"
            >
              {cabinet?.name || ''}
            </p>
            {cabinet?.contact?.country && (
              <p
                className="... overflow-hidden text-ellipsis whitespace-nowrap text-center"
                style={{
                  marginBottom: px(10),
                  fontSize: px(15),
                  lineHeight: px(20),
                  paddingLeft: px(15),
                  paddingRight: px(15),
                  textAlign: 'center',
                }}
              >
                <span>{cabinet?.contact?.country || ''}</span>
                {cabinet?.contact?.country && cabinet?.contact?.district && <span> / </span>}
                <span>{cabinet?.contact?.district || ''}</span>
              </p>
            )}
            <div
              className="flex items-center justify-center font-normal text-[#39CA1C]"
              style={{
                marginBottom: px(20),
                fontSize: px(20),
                lineHeight: px(26),
                gap: px(11),
              }}
            >
              <div
                className="flex flex-row"
                style={{ gap: px(4.7) }}
                aria-hidden
                onClick={() => {
                  navigate(`/guide-feedback/${cabinet?.id}`);
                }}
              >
                {[1, 2, 3, 4, 5].map(e => (
                  <Icon
                    key={e}
                    type={
                      reviews?.map(item => item.totalRating).reduce((acc, curr) => acc + curr, 0) /
                        reviews?.length >=
                      e - 0.5
                        ? TypesIcon.LITTLEFEEDBACKSTARFILL
                        : TypesIcon.LITTLEFEEDBACKSTARBORDER
                    }
                    width={px(15)}
                    height={px(16)}
                    viewBox="0 0 15 16"
                  />
                ))}
              </div>
              <p>{reviews?.length}</p>
              <p>Отзывов</p>
            </div>
            <div
              className="flex items-center justify-center"
              style={{ gap: px(10), marginBottom: px(20) }}
            >
              <button
                type="button"
                className="flex cursor-pointer items-center overflow-hidden border-[1px] border-[#0A84FE] bg-white font-normal text-[#0A84FE]"
                style={{
                  height: px(50),
                  fontSize: px(20),
                  borderRadius: px(100),
                  opacity: auth === false ? true : cabinet?.offers?.length > 0 ? 1 : 0.5,
                }}
                onClick={openBooking}
                disabled={auth === false ? false : cabinet.offers.length === 0}
              >
                <span
                  className="flex h-full items-center bg-[#0A84FE]"
                  style={{ paddingRight: px(9), paddingLeft: px(13) }}
                >
                  <Icon
                    type={TypesIcon.CHAIR}
                    width={px(24.1)}
                    height={px(26.8)}
                    viewBox="0 0 24.1 26.8"
                  />
                </span>
                <span style={{ paddingRight: px(10), paddingLeft: px(10) }}>Бронировать</span>
              </button>
              <div>
                <CircleButton
                  onClick={handleFavourites}
                  icon={{
                    type: TypesIcon.STAR,
                    viewBox: '0 0 27.5 26.233',
                    width: px(27.5),
                    height: px(26.233),
                    fill: favouritesCards?.some(item => item?.guideId === cabinet?.id)
                      ? 'white'
                      : '#0a84fe',
                  }}
                  className={`${
                    favouritesCards?.some(item => item?.guideId === cabinet?.id)
                      ? '!bg-[#39CA1C]'
                      : ''
                  }`}
                />
              </div>
            </div>

            <Tabs
              setActiveTab={setActiveTab}
              tabsArray={[
                {
                  title: 'Описание',
                  body: (
                    <div className="container">
                      {cabinet?.description && (
                        <p
                          style={{
                            marginBottom: px(9),
                            fontSize: px(32),
                            lineHeight: px(43),
                          }}
                        >
                          Описание
                        </p>
                      )}
                      {cabinet?.description && (
                        <p
                          className="break-words"
                          style={{
                            marginBottom: px(27),
                            fontSize: px(20),
                            lineHeight: px(26),
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: cabinet?.description?.replace('\n', '&#10;'),
                          }}
                        />
                      )}
                    </div>
                  ),
                },
                gallery &&
                  gallery.some(image => image.src) && {
                    title: 'Галерея',
                    body: (
                      <div
                        className="cursor-pointer"
                        style={{
                          marginBottom: px(20),
                          minHeight: activeTab === 'Галерея' ? `calc(100dvh - ${px(60)})` : '0',
                        }}
                      >
                        <p
                          className="container"
                          style={{
                            marginBottom: px(9),
                            fontSize: px(32),
                            lineHeight: px(43),
                          }}
                        >
                          Галерея
                        </p>
                        <Slider
                          images={cabinet?.attachments
                            ?.filter(item => item.type === 'GALLERY')
                            ?.sort((a, b) => a.priority - b.priority)
                            ?.map(image => ({
                              type: 'image',
                              src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${image?.url}`,
                            }))}
                          setShowSearch={setShowSearch}
                          sliderInRegistrationCard
                        />
                        {/* <Slider
                          images={gallery?.map(image => ({ type: 'image', src: image.src }))}
                          setShowSearch={setShowSearch}
                          sliderInRegistrationCard
                        /> */}
                      </div>
                    ),
                  },
                news?.filter?.(item => item.status === 'ACTIVE')?.length > 0 && {
                  title: 'Новости',
                  body: (
                    <div
                      className="cursor-pointer"
                      style={{
                        marginBottom: px(20),
                        minHeight: activeTab === 'Новости' ? `calc(100dvh - ${px(60)})` : '0',
                      }}
                    >
                      {news?.filter?.(item => item.status === 'ACTIVE')?.length > 0 && (
                        <p
                          className="container"
                          style={{
                            marginBottom: px(9),
                            fontSize: px(32),
                            lineHeight: px(43),
                          }}
                        >
                          Новости
                        </p>
                      )}
                      <SliderNews
                        images={news
                          ?.filter?.(item => item.status === 'ACTIVE')
                          ?.map(image => ({
                            type: 'image',
                            title: image.title,
                            subtitle: image.subtitle,
                            body: image.body,
                            src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                              image.images[0].url
                            }`,
                          }))}
                      />
                    </div>
                  ),
                },
                cabinet?.attachments &&
                  cabinet?.attachments?.some(image => image.type === 'SCHEMA') && {
                    title: 'Карты, Схемы',
                    body: (
                      <div
                        className="container cursor-pointer"
                        style={{
                          paddingRight: px(10),
                          marginBottom: px(40),
                          minHeight:
                            activeTab === 'Карты, Схемы' ? `calc(100dvh - ${px(60)})` : '0',
                        }}
                      >
                        <p
                          style={{
                            marginBottom: px(9),
                            fontSize: px(32),
                            lineHeight: px(43),
                          }}
                        >
                          Карты, Схемы
                        </p>
                        {cabinet?.attachments &&
                          cabinet?.attachments?.some(image => image.type === 'SCHEMA') && (
                            <SliderMaps
                              setVideo={setVideo}
                              setShowVideo={setShowVideo}
                              images={cabinet?.attachments
                                ?.filter(item => item.type === 'SCHEMA')
                                ?.map(item => ({
                                  title: item.title,
                                  src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${item?.url}`,
                                  file: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                                    item?.textFileUrl
                                  }`,
                                  name: item?.textFileName,
                                }))}
                            />
                          )}
                      </div>
                    ),
                  },
                cabinet?.attachments &&
                  cabinet?.attachments?.some(image => image.type === 'PROTOCOL') && {
                    title: 'Протоколы',
                    body: (
                      <div
                        className="container cursor-pointer"
                        style={{
                          marginBottom: px(40),
                          minHeight: activeTab === 'Протоколы' ? `calc(100dvh - ${px(60)})` : '0',
                        }}
                      >
                        {cabinet?.attachments &&
                          cabinet?.attachments?.some(image => image.type === 'PROTOCOL') && (
                            <SliderMaps
                              setVideo={setVideo}
                              setShowVideo={setShowVideo}
                              images={cabinet?.attachments
                                ?.filter(item => item.type === 'PROTOCOL')
                                ?.map(item => ({
                                  title: item.title,
                                  src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${item?.url}`,
                                  file: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                                    item?.textFileUrl
                                  }`,
                                  name: item?.textFileName,
                                }))}
                            />
                          )}
                      </div>
                    ),
                  },
                {
                  title: 'Контакты',
                  body: (
                    <div style={{ marginBottom: px(20) }} className="relative w-full">
                      <p
                        style={{
                          marginBottom: px(9),
                          fontSize: px(32),
                          lineHeight: px(43),
                          paddingLeft: px(15),
                        }}
                      >
                        Контакты
                      </p>
                      {(cabinet?.contact?.country ||
                        cabinet?.contact?.region ||
                        cabinet?.contact?.district ||
                        cabinet?.contact?.town ||
                        cabinet?.contact?.street) && (
                        <p
                          style={{
                            fontSize: px(20),
                            lineHeight: px(26),
                            paddingLeft: px(15),
                            paddingRight: px(15),
                            fontWeight: 400,
                            marginBottom: px(19),
                          }}
                          className="line-clamp-3"
                        >
                          {`${cabinet?.contact?.country ? `${cabinet?.contact?.country}, ` : ''}${
                            cabinet?.contact?.region ? `${cabinet?.contact?.region} регион, ` : ''
                          }
                        ${cabinet?.contact?.district ? `${cabinet?.contact?.district}, ` : ''}
                        ${cabinet?.contact?.town ? `${cabinet?.contact?.town}, ` : ''}
                        ${cabinet?.contact?.street || ''}
                        `}
                        </p>
                      )}
                      <p
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                          paddingLeft: px(19),
                          fontWeight: 400,
                          marginBottom: px(10),
                        }}
                      >
                        Карта местности
                      </p>
                      <div className="relative">
                        <div
                          className="absolute flex"
                          style={{ left: px(105), gap: px(10), top: px(116), zIndex: 5 }}
                        >
                          <CircleButton
                            onClick={() => setShowAdPopup(true)}
                            icon={{
                              type: TypesIcon.DIRECTION,
                              viewBox: '0 0 23.4 23.4',
                              width: px(23.4),
                              height: px(23.4),
                              fill: '#0A84FE',
                            }}
                          />
                          <CircleButton
                            onClick={handleFavourites}
                            icon={{
                              type: TypesIcon.STAR,
                              viewBox: '0 0 27.5 26.233',
                              width: px(27.5),
                              height: px(26.233),
                              fill: favouritesCards?.some(item => item?.guideId === cabinet?.id)
                                ? 'white'
                                : '#0a84fe',
                            }}
                            className={`${
                              favouritesCards?.some(item => item?.guideId === cabinet?.id)
                                ? '!bg-[#39CA1C]'
                                : ''
                            }`}
                          />
                        </div>
                      </div>
                      <YMaps className="w-full" style={{ height: px(290) }}>
                        <div style={{ height: px(290) }}>
                          <Map
                            style={{ height: px(290) }}
                            defaultState={{
                              center: [
                                cabinet?.contact?.coordinates?.[0],
                                cabinet?.contact?.coordinates?.[1],
                              ],
                              zoom: 8,
                            }}
                            behaviors={{ disable: ['drag'] }}
                          />
                        </div>
                      </YMaps>
                      <div
                        className="flex flex-col"
                        style={{
                          paddingBottom: px(80),
                          paddingTop: px(19),
                          paddingLeft: px(15),
                          gap: px(18),
                        }}
                      >
                        <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                          ID кабинета: {id}
                        </p>
                        {cabinet?.contact?.mainPhone && (
                          <div>
                            <p
                              className="opacity-50"
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                              }}
                            >
                              <span className="inline-block" style={{ width: px(118) }}>
                                Телефон 1
                              </span>
                              {cabinet?.contact?.mainPhoneStartTime &&
                                cabinet?.contact?.mainPhoneEndTime &&
                                cabinet?.contact?.mainPhoneStartTime !== '-' &&
                                cabinet?.contact?.mainPhoneEndTime !== '-' && (
                                  <span className="inline-block">{`${
                                    cabinet?.contact?.mainPhoneStartTime === 'Время.' ||
                                    cabinet?.contact?.mainPhoneEndTime === 'Круглосуточно'
                                      ? ''
                                      : cabinet?.contact?.mainPhoneStartTime
                                  } ${
                                    cabinet?.contact?.mainPhoneStartTime === 'Время.' ||
                                    cabinet?.contact?.mainPhoneEndTime === 'Период' ||
                                    cabinet?.contact?.mainPhoneEndTime === 'Круглосуточно' ||
                                    cabinet?.contact?.mainPhoneStartTime === 'Круглосуточно'
                                      ? ''
                                      : '-'
                                  } ${
                                    cabinet?.contact?.mainPhoneEndTime === 'Период' ||
                                    cabinet?.contact?.mainPhoneStartTime === 'Круглосуточно'
                                      ? ''
                                      : cabinet?.contact?.mainPhoneEndTime
                                  }`}</span>
                                )}
                            </p>
                            <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                              {cabinet?.contact?.mainPhone}
                            </p>
                          </div>
                        )}

                        {cabinet?.contact?.secondaryPhone && (
                          <div>
                            <p
                              className="opacity-50"
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                              }}
                            >
                              <span className="inline-block" style={{ width: px(118) }}>
                                Телефон 2
                              </span>
                              {cabinet?.contact?.secondaryPhoneStartTime &&
                                cabinet?.contact?.secondaryPhoneEndTime &&
                                cabinet?.contact?.secondaryPhoneStartTime !== '-' &&
                                cabinet?.contact?.secondaryPhoneEndTime !== '-' && (
                                  <span className="inline-block">{`${
                                    cabinet?.contact?.secondaryPhoneStartTime === 'Время.' ||
                                    cabinet?.contact?.secondaryPhoneEndTime === 'Круглосуточно'
                                      ? ''
                                      : cabinet?.contact?.secondaryPhoneStartTime
                                  } ${
                                    cabinet?.contact?.secondaryPhoneStartTime === 'Время.' ||
                                    cabinet?.contact?.secondaryPhoneEndTime === 'Период' ||
                                    cabinet?.contact?.secondaryPhoneEndTime === 'Круглосуточно' ||
                                    cabinet?.contact?.secondaryPhoneStartTime === 'Круглосуточно'
                                      ? ''
                                      : '-'
                                  } ${
                                    cabinet?.contact?.secondaryPhoneEndTime === 'Период' ||
                                    cabinet?.contact?.secondaryPhoneStartTime === 'Круглосуточно'
                                      ? ''
                                      : cabinet?.contact?.secondaryPhoneEndTime
                                  }`}</span>
                                )}
                            </p>
                            <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                              {cabinet?.contact?.secondaryPhone}
                            </p>
                          </div>
                        )}

                        {cabinet?.contact?.email && (
                          <div>
                            <p
                              className="opacity-50"
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                              }}
                            >
                              Почта электронная
                            </p>
                            <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                              {cabinet?.contact?.email}
                            </p>
                          </div>
                        )}

                        {cabinet?.contact?.websiteLink && (
                          <div>
                            <p
                              className="opacity-50"
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                              }}
                            >
                              Web-страница сайта
                            </p>
                            <a
                              href={cabinet?.contact?.websiteLink}
                              className="line-clamp-1 text-ellipsis break-words"
                              style={{
                                width: px(290),
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                                color: '#0A84FE',
                              }}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {cabinet?.contact?.websiteLink}
                            </a>
                          </div>
                        )}

                        {cabinet?.contact?.socialPageLink && (
                          <div>
                            <p
                              className="opacity-50"
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                              }}
                            >
                              Страница в соц. сети
                            </p>
                            <a
                              href={cabinet?.contact?.socialPageLink}
                              className="line-clamp-1 text-ellipsis break-words"
                              style={{
                                width: px(290),
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                                color: '#0A84FE',
                              }}
                              target="_blank"
                              rel="noreferrer"
                            >
                              {cabinet?.contact?.socialPageLink}
                            </a>
                          </div>
                        )}

                        <div
                          className="flex justify-center"
                          style={{ gap: px(46), width: px(290), paddingTop: px(10) }}
                        >
                          {cabinet?.contact?.whatsAppLink && (
                            <a
                              href={cabinet?.contact?.whatsAppLink}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Icon
                                width={px(50)}
                                height={px(50)}
                                viewBox="0 0 50 50"
                                type={TypesIcon.WHATSUP}
                              />
                            </a>
                          )}
                          {cabinet?.contact?.telegramLink && (
                            <a
                              href={cabinet?.contact?.telegramLink}
                              target="_blank"
                              rel="noreferrer"
                            >
                              <Icon
                                width={px(51)}
                                height={px(51)}
                                viewBox="0 0 51 51"
                                type={TypesIcon.TELEGRAM}
                              />
                            </a>
                          )}
                          {cabinet?.contact?.viberLink && (
                            <a href={cabinet?.contact?.viberLink} target="_blank" rel="noreferrer">
                              <Icon
                                width={px(50)}
                                height={px(54)}
                                viewBox="0 0 28.814 31.106"
                                type={TypesIcon.VIBERSMALL}
                              />
                            </a>
                          )}
                        </div>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </main>
        </div>
        <GetDirectionsModal
          show={showAdPopup}
          onClose={() => setShowAdPopup(false)}
          title="Проложить маршрут"
          directions={directions}
          contacts={cabinet?.contact}
        />
        {showVideo && video && (
          <video
            ref={videoRef}
            onEnded={() => {
              videoRef?.current?.webkitExitFullScreen();
              setShowVideo(false);
              setVideo();
            }}
            autoPlay
            playsInline
            onLoadedData={e => {
              if (e?.target?.webkitEnterFullScreen) e?.target?.webkitEnterFullScreen();
              if (e?.target?.requestFullscreen) e?.target?.requestFullscreen();
              if (!e.target.playing) e.target.play();

              const handleFullscreen = () => {
                if (
                  !document.fullscreen &&
                  !document.mozFullScreen &&
                  !document.webkitIsFullScreen
                ) {
                  e.target.pause();
                  e.target.currentTime = 0;
                  setShowVideo(false);
                  setVideo();
                }
              };

              e.target?.addEventListener?.('fullscreenchange', handleFullscreen);
              e.target?.addEventListener?.('mozfullscreenchange', handleFullscreen);
              e.target?.addEventListener?.('webkitfullscreenchange', handleFullscreen);
              e.target?.addEventListener?.('webkitendfullscreen', handleFullscreen);
            }}
            controls
          >
            <source src={video} type="video/mp4" />
          </video>
        )}
      </main>
    );
};

export default GuidePage;
