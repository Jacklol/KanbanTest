import map1 from '@assets/images/apples-maps.png';
import glory from '@assets/images/glory.png';
import map4 from '@assets/images/google-maps.png';
import im1 from '@assets/images/im1.png';
import im2 from '@assets/images/im2.png';
import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
  default as sliderImage5,
} from '@assets/images/slider/1.png';
import map3 from '@assets/images/yandex-maps.png';
import map2 from '@assets/images/yandex-nav.png';
import { Header, Slider, SliderMaps, SliderNews, Tabs } from '@components';
import DraggableModal from '@components/draggable-modal';
import React, { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { Map, YMaps } from 'react-yandex-maps';

import { getEvent } from '../../actions/event';
import { getObjectFeedback } from '../../actions/event-review/thunks/get-object-feedback';
import { addFavourites, deleteFavourites, getFavourites } from '../../actions/favourites';
import { RoundedButton } from '../../components';
import { Icon } from '../../components/Icon';
import { ObjectOffersModal } from '../../components/object-offers-modal';
import { Modal } from '../../components/portals';
import { StateContext } from '../../components/state-provider';
import { px } from '../../constants/Px';
import { authSelector } from '../../selectors/auth';
import { eventSelector } from '../../selectors/event';
import { feedbackRatingSelector, feedbackSelector } from '../../selectors/event-review';
import { favouritesSelector } from '../../selectors/favourites';
import { galleryObjectSelector, imagesObjectSelector } from '../../selectors/get-event';
import { TypesIcon } from '../../types/TypesIcon';
import { useObject } from './hooks';

export const ObjectPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { id } = useParams();
  const { showSearch, setShowSearch } = useContext(StateContext);

  const [showAdPopup, setShowAdPopup] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const auth = useSelector(authSelector);
  const favouritesCards = useSelector(favouritesSelector);
  const dispatch = useDispatch();
  const event = useSelector(eventSelector);
  const images = useSelector(imagesObjectSelector);
  const feedback = useSelector(feedbackSelector);
  const rating = useSelector(feedbackRatingSelector);
  const gallery = useSelector(galleryObjectSelector);
  const [eventType, setEventType] = useState();
  const toggleLockClass = () => {
    setIsLocked(!isLocked);
  };

  const {
    data: { locations },
  } = useObject();

  console.log('locations', locations);

  const handleFavourites = () => {
    if (auth) {
      if (favouritesCards?.some(item => item?.eventId === event?.id))
        dispatch(deleteFavourites({ id: event?.id }));
      else dispatch(addFavourites({ ...event, eventId: event?.id }));
    } else {
      navigate('/login');
    }
  };

  const openBooking = () => {
    navigate('/booking');
  };

  /* useEffect(() => {
    const handleScroll = () => {
      const scrollTop = document.documentElement.scrollTop;
      if (scrollTop > prevScrollTop.current) {
        setScrollActive(false);
      } else if (scrollTop < prevScrollTop.current) {
        setScrollActive(true);
      }
      prevScrollTop.current = scrollTop;

      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollActiveBottom(window.scrollY >= scrollableHeight - 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []); */

  useEffect(() => {
    if (window.location.hash === '#ad') {
      toggleLockClass();
      setShowAdPopup(true);
    }
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    dispatch(getFavourites());
    dispatch(getObjectFeedback({ id }));
  }, []);

  useEffect(() => {
    dispatch(getEvent({ id }));
  }, [id]);
  useEffect(() => {
    console.log('EVENT:', event);
  }, [event]);
  const [offersOpen, setOffersOpen] = useState(false);
  const [activeLocation, setActiveLocation] = useState(0);
  const sectors = [
    { id: 1, number: '44P' },
    { id: 2, number: '54B' },
    { id: 3, number: '63C' },
    { id: 4, number: '79' },
    { id: 5, number: '81D' },
  ];
  const locationDropdownList = eventType === 'FISHING' && event?.Location;

  const icons = ['shore', 'canopy', 'house', 'free', 'ice'];
  return (
    <>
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
          <div className="relative mb-[65px]">
            <div>
              {images ? (
                <img src={images[2]?.src} alt="heroImage" className="w-full" />
              ) : (
                <div
                  style={{
                    height: px(183),
                  }}
                />
              )}
            </div>
            <div
              className="absolute bottom-[-65px] z-10 h-[130px] w-[130px] overflow-hidden rounded-[15px] border-[1px] border-[#707070] bg-white"
              style={{ left: 'calc(50% - 65px)' }}
            >
              {images ? <img src={images[0]?.src} alt="heroImage" className="w-full" /> : <div />}
            </div>
          </div>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className="text-center font-normal"
          >
            {event?.name || ''}
          </p>
          {event?.EventContact?.country && event?.address && (
            <p
              style={{
                marginBottom: px(10),
                gap: px(5),
                fontSize: px(15),
                lineHeight: px(20),
              }}
              className="flex justify-center"
            >
              <span>{event?.EventContact?.country || ''}</span>
              <span>/</span>
              <span>{event?.address || ''}</span>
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
            onClick={() => navigate('/object-feedback')}
            aria-hidden
          >
            <div className="flex flex-row" style={{ gap: px(4.7) }}>
              {[1, 2, 3, 4, 5].map(e => (
                <Icon
                  key={e}
                  type={
                    rating >= e - 0.5
                      ? TypesIcon.LITTLEFEEDBACKSTARFILL
                      : TypesIcon.LITTLEFEEDBACKSTARBORDER
                  }
                  width={px(15)}
                  height={px(16)}
                  viewBox="0 0 15 16"
                />
              ))}
            </div>
            <p>{feedback?.length}</p>
            <p>Отзывов</p>
          </div>
          <div
            className="flex items-center justify-center"
            style={{ gap: px(10), marginBottom: px(20) }}
          >
            <button
              type="button"
              className="flex cursor-pointer items-center overflow-hidden rounded-[100px] border-[1px] border-[#0A84FE] bg-white font-normal text-[#0A84FE]"
              style={{ height: px(50), fontSize: px(20) }}
              onClick={openBooking}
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
              <span style={{ paddingRight: px(5), paddingLeft: px(10) }}>Бронировать</span>
            </button>
            <div>
              <RoundedButton
                style={{
                  position: 'relative',
                  margin: 'auto',
                  cursor: auth ? 'pointer' : 'default',
                }}
                bgColor={
                  favouritesCards?.some(item => item?.eventId === event?.id) ? '#39CA1C' : 'white'
                }
                bgShadow
                onClick={handleFavourites}
              >
                <Icon
                  fill={
                    favouritesCards?.some(item => item?.eventId === event?.id) ? 'white' : '#0a84fe'
                  }
                  type={TypesIcon.STAR}
                  width={px(27.5)}
                  height={px(26.233)}
                  viewBox="0 0 27.5 26.233"
                />
              </RoundedButton>
            </div>
          </div>

          <Tabs
            tabsArray={[
              {
                title: 'Описание',
                body: (
                  <div className="container">
                    {event?.description && (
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
                    {event?.description && (
                      <p
                        style={{
                          marginBottom: px(27),
                          fontSize: px(20),
                          lineHeight: px(26),
                        }}
                      >
                        {event?.description}
                      </p>
                    )}
                  </div>
                ),
              },
              {
                title: 'Предложения',
                body: (
                  <div className="container">
                    <p
                      style={{
                        marginBottom: px(9),
                        fontSize: px(32),
                        lineHeight: px(43),
                      }}
                    >
                      Предложения
                    </p>
                    <div className="mb-[22px] grid grid-cols-2" style={{ gap: px(8) }}>
                      <div
                        aria-hidden
                        onClick={() => {
                          setEventType('FISHING');
                          setOffersOpen(true);
                        }}
                        className="cursor-pointer overflow-hidden rounded-[15px] shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)]"
                        style={{ height: px(192), width: px(141) }}
                      >
                        <div>
                          {images && (
                            <img
                              src={images[3]?.src}
                              alt="Рыбалка"
                              className="w-full"
                              style={{ height: px(110) }}
                            />
                          )}
                        </div>
                        <p
                          className="text-center font-normal"
                          style={{ paddingTop: px(20), fontSize: px(15), lineHeight: px(20) }}
                        >
                          Рыбалка
                        </p>
                      </div>
                      <div
                        aria-hidden
                        onClick={() => {
                          setEventType('REST');
                          setOffersOpen(true);
                        }}
                        className="cursor-pointer overflow-hidden shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)]"
                        style={{ height: px(192), width: px(141), borderRadius: px(15) }}
                      >
                        <div>
                          {images && (
                            <img
                              src={images[4]?.src}
                              alt="Игра"
                              className="w-full"
                              style={{ height: px(110) }}
                            />
                          )}
                        </div>
                        <p
                          className="text-center font-normal"
                          style={{ paddingTop: px(20), fontSize: px(15), lineHeight: px(20) }}
                        >
                          Отдых
                        </p>
                      </div>
                      <div
                        aria-hidden
                        onClick={() => {
                          setEventType('SERVICES');
                          setOffersOpen(true);
                        }}
                        className="cursor-pointer overflow-hidden shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)]"
                        style={{ height: px(192), width: px(141), borderRadius: px(15) }}
                      >
                        <div>
                          {images && (
                            <img
                              src={images[5]?.src}
                              alt="Игра"
                              className="w-full"
                              style={{ height: px(110) }}
                            />
                          )}
                        </div>
                        <p
                          className="text-center font-normal"
                          style={{ paddingTop: px(20), fontSize: px(15), lineHeight: px(20) }}
                        >
                          Услуги
                        </p>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                title: 'Галерея',
                body: gallery && (
                  <div style={{ marginBottom: px(20) }}>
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
                      images={gallery?.map(image => ({ type: 'image', src: image.src }))}
                      setShowSearch={setShowSearch}
                      sliderInRegistrationCard
                    />
                  </div>
                ),
              },
              {
                title: 'Новости',
                body: (
                  <div style={{ marginBottom: px(20) }}>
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
                    <SliderNews
                      images={[
                        { type: 'image', src: sliderImage1 },
                        { type: 'image', src: sliderImage2 },
                        { type: 'image', src: sliderImage3 },
                        { type: 'image', src: sliderImage4 },
                        { type: 'image', src: sliderImage5 },
                      ]}
                      setShowSearch={setShowSearch}
                      sliderInRegistrationCard
                    />
                  </div>
                ),
              },
              {
                title: 'Условия и правила',
                body: (
                  <div className="container" style={{ marginBottom: px(20) }}>
                    <p
                      className="font-normal"
                      style={{
                        marginBottom: px(10),
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                    >
                      Посещение Гольф-Клуба:
                    </p>
                    <div style={{ paddingRight: px(2) }}>
                      <p style={{ fontSize: px(15), lineHeight: px(20) }}>
                        - Часы работы Клуба устанавливаются Администрацией Стандартное время работы
                        Клуба: с Пн по Пт: 9.00-21.00, Сб-Вс: 08.00–20.00
                      </p>
                      <p style={{ fontSize: px(15), lineHeight: px(20) }}>
                        - Члены Клуба и Гости обязаны соблюдать чистоту во всех помещениях. Гости
                        несут материальную ответственность.
                      </p>
                      <p style={{ fontSize: px(15), lineHeight: px(20) }}>
                        - В связи с тем, что гольф-курорт находится в лесной зоне, и на его
                        территории встречаются различные животные, такие как косули, лоси, зайцы,
                        лисы, а порой и змеи, игроки и Гости Клуба должны соблюдать осторожность.
                      </p>
                    </div>
                  </div>
                ),
              },
              {
                title: 'Карты, Схемы',
                body: (
                  <div className="container" style={{ marginBottom: px(40) }}>
                    <SliderMaps
                      images={[
                        { type: 'image', src: im1 },
                        { type: 'image', src: im2 },
                        { type: 'image', src: im1 },
                        { type: 'image', src: im2 },
                        { type: 'image', src: im1 },
                      ]}
                      setShowSearch={setShowSearch}
                      sliderInRegistrationCard
                    />
                  </div>
                ),
              },
              {
                title: 'Статистика',
                body: (
                  <div className="container" style={{ marginBottom: px(20) }}>
                    <div
                      className="rounded-[50%] bg-[#A1C935]"
                      style={{ margin: '0 auto 20px auto', width: px(250), height: px(250) }}
                    />
                    <p className="mb-[28px] text-center text-[15px] font-normal leading-[20px]">
                      Аналитика. Опыт. Исследования
                    </p>
                    <p className="text-center text-[15px] font-normal leading-[20px] text-[#0A84FE]">
                      Доступна в Текущих и Прошлых Бронях
                    </p>
                  </div>
                ),
              },
              {
                title: 'Зал славы',
                body: (
                  <div className="container" style={{ marginBottom: px(20) }}>
                    <img src={glory} alt="glory" style={{ width: '100%' }} />
                  </div>
                ),
              },
              {
                title: 'Контакты',
                body: (
                  <div
                    style={{ marginBottom: px(20), height: px(290) }}
                    className="relative w-full"
                  >
                    <YMaps className="w-full" style={{ height: px(290) }}>
                      <div style={{ height: px(290) }}>
                        <Map
                          style={{ height: px(290) }}
                          defaultState={{
                            center: [event?.coordinates[0], event?.coordinates[1]],
                            zoom: 8,
                          }}
                          behaviors={{ disable: ['drag'] }}
                        />
                      </div>
                    </YMaps>
                    <div
                      className="absolute flex"
                      style={{ left: px(75), gap: px(10), top: px(116) }}
                    >
                      <div>
                        <RoundedButton
                          style={{
                            position: 'relative',
                            margin: 'auto',
                          }}
                          bgColor="#0A84FE"
                          bgShadow
                          onClick={openBooking}
                        >
                          <Icon
                            type={TypesIcon.CHAIR}
                            width={px(24.1)}
                            height={px(26.8)}
                            viewBox="0 0 24.1 26.8"
                          />
                        </RoundedButton>
                      </div>
                      <div>
                        <RoundedButton
                          style={{
                            position: 'relative',
                            margin: 'auto',
                          }}
                          bgColor="white"
                          bgShadow
                          onClick={() => setShowAdPopup(true)}
                        >
                          <Icon
                            type={TypesIcon.DIRECTION}
                            width={px(23.4)}
                            height={px(23.4)}
                            viewBox="0 0 23.4 23.4"
                            fill="#0A84FE"
                          />
                        </RoundedButton>
                      </div>
                      <div>
                        <RoundedButton
                          style={{
                            position: 'relative',
                            margin: 'auto',
                            cursor: auth ? 'pointer' : 'default',
                          }}
                          bgColor={
                            favouritesCards?.some(item => item?.eventId === event?.id)
                              ? '#39CA1C'
                              : 'white'
                          }
                          bgShadow
                          onClick={handleFavourites}
                        >
                          <Icon
                            fill={
                              favouritesCards?.some(item => item?.eventId === event?.id)
                                ? 'white'
                                : '#0a84fe'
                            }
                            type={TypesIcon.STAR}
                            width={px(27.5)}
                            height={px(26.233)}
                            viewBox="0 0 27.5 26.233"
                          />
                        </RoundedButton>
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          />
        </main>

        {/* <ScrollUpToTopArrow
          scrollActive={scrollActiveBottom}
          handleScrollToTop={handleScrollToTop}
        />
        <div
          className={`bottom_overlay-buttons ${
            scrollActive ? 'scroll-active' : 'scroll-no-active'
          }`}
        >
          <SettingsButton showSearch={showSearch} setShowSearch={setShowSearch} />
          <MapButton onClick={handleNavigateMap} />
        </div>

        {showAdPopup && (
          <DraggableModal setShowAdPopup={setShowAdPopup} toggleLockClass={toggleLockClass}>
            <div className='home__ad-container-overflow'>
              <div className='home__ad home__ad--5'>
                <div className='container'>
                  <Link to='https://yudginstudio.by'>
                    <img src={ad5Image} className='home__ad-image' alt='home-ad-1' />
                  </Link>
                </div>
              </div>
            </div>
          </DraggableModal>
        )} */}
      </div>

      {showAdPopup && (
        <DraggableModal
          setShowAdPopup={setShowAdPopup}
          toggleLockClass={toggleLockClass}
          show={showAdPopup}
          onClose={() => {
            setShowAdPopup(false);
          }}
        >
          <div>
            <p className="mb-[20px] border-b-[1px] border-b-[#B1B1B1] pb-[12px] pt-[5px] text-center">
              Проложить маршрут
            </p>
            <div className="container">
              <p className="mb-[40px] pl-[2px] pr-[1px] text-center text-[20px] font-normal leading-[26px]">
                Московская обл., п. Нахабино, Какая-нибудь улица, 32 ….
              </p>
              <div className="mb-[5px] flex justify-center gap-[13px]">
                <div>
                  <img src={map1} alt="apple-maps" />
                </div>
                <div>
                  <img src={map2} alt="yandex-nav" />
                </div>
                <div>
                  <img src={map3} alt="yandex-maps" />
                </div>
                <div>
                  <img src={map4} alt="google-maps" />
                </div>
              </div>
              <div className="flex justify-center">
                <p className="mr-[4px] w-[55px] text-center text-[15px] font-normal leading-[20px]">
                  Apple Maps
                </p>
                <p className="mr-[2px] w-[76px] text-center text-[15px] font-normal leading-[20px]">
                  Яндекс Навигатор
                </p>
                <p className="mr-[14px] w-[61px] text-center text-[15px] font-normal leading-[20px]">
                  Яндекс Карты
                </p>
                <p className="w-[55px] text-center text-[15px] font-normal leading-[20px]">
                  Google Maps
                </p>
              </div>
            </div>
          </div>
        </DraggableModal>
      )}
      {offersOpen && (
        <Modal
          isOpen={offersOpen}
          onClose={() => {
            setOffersOpen(false);
          }}
          title={`${
            eventType === 'FISHING' ? 'Рыбалка' : eventType === 'REST' ? 'Отдых' : 'Услуги'
          }`}
        >
          <ObjectOffersModal
            sectors={sectors}
            icons={icons}
            activeLocation={activeLocation}
            setActiveLocation={setActiveLocation}
            activeTarifIndex={1}
            setShowSearch={setShowSearch}
            event={event}
            locations={locationDropdownList}
          />
        </Modal>
      )}
    </>
  );
};
