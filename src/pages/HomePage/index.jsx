/* eslint-disable jsx-a11y/media-has-caption */
/* eslint-disable react/no-unknown-property */
import { getProfile } from '@actions/profile';
import { addSubscription } from '@actions/subscription';
import ad5Image from '@assets/images/ads/5.png';
import ad7Image from '@assets/images/ads/7.png';
import ad8Image from '@assets/images/ads/8.png';
import mapBtnImg from '@assets/images/map-btn-img.png';
import {
  Button,
  Checkbox,
  Footer,
  Header,
  ImageBlock,
  Input,
  LoaderComponent,
  Slider,
} from '@components';
import { Banner } from '@components/banner';
import { DraggableModal } from '@components/draggable-modal';
import { EventsCards } from '@components/events-cards';
import { Icon } from '@components/Icon';
import { ScrollUpToTopArrow } from '@components/scroll-up-to-top';
import { StateContext } from '@components/state-provider';
import { profileTypes, regexEmail } from '@constants/Component/index';
import { px } from '@constants/Px';
import { authActiveIdSelector, authActiveType, authSelector } from '@selectors/auth';
import { listOfCompetitionsSelector } from '@selectors/competition';
import { cardsSelector } from '@selectors/event';
import { listOfGuidesSelector } from '@selectors/guide';
import { profileSelector } from '@selectors/profile';
import { subscribeSelector } from '@selectors/subscription';
import { TypesIcon } from '@types/TypesIcon';
import React, { useContext, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { LogoIcon } from '../../new-architecture/icons/logo';
import { CircleButton, Popup, ScrollButtonsContainer } from '../../new-architecture/shared';
import { Modal } from '../../new-architecture/shared/modal';
import { he } from 'date-fns/locale';
import COLORS from '@/new-architecture/theme/colors';

export const HomePage = () => {
  const navigate = useNavigate();
  const { hash } = useLocation();
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);

  const { showSearch, setShowSearch } = useContext(StateContext);
  const prevScrollTop = useRef(0);
  const guideCabinets = useSelector(listOfGuidesSelector);
  const competitionCabinets = useSelector(listOfCompetitionsSelector);
  const profile = useSelector(profileSelector);
  const cards = useSelector(cardsSelector);
  const activeType = useSelector(authActiveType);
  const activeID = useSelector(authActiveIdSelector);
  const auth = useSelector(authSelector);
  const [showAdPopup, setShowAdPopup] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [isChecked, setIsChecked] = useState(false);
  const [scrollActive, setScrollActive] = useState(false);
  const [scrollActiveBottom, setScrollActiveBottom] = useState(false);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [showFilter, setShowFilter] = useState(false);
  const [subscription, setSubscription] = useState('');
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [showAllEventsCards, setShowAllEventsCards] = useState(false);
  const [eventsCardsFilter, setEventsCardsFilter] = useState({
    guides: true,
    competitions: true,
    objects: true,
  });
  const videoRef = useRef(null);
  const frameRef = useRef();
  const [videoLink, setVideoLink] = useState('');
  const [showVideo, setShowVideo] = useState(false);
  const [showFrame, setShowFrame] = useState(false);
  const [sliderImages, setSliderImages] = useState([]);
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [formTitle, setFormTitle] = useState('');
  const [formSubtitle, setFormSubtitle] = useState('');
  const [block, setBlock] = useState([]);
  const [isDynamic, setIsDynamic] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const toggleLockClass = () => {
    setIsLocked(!isLocked);
  };

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  const dispatch = useDispatch();
  const isSubscribed = useSelector(subscribeSelector);

  const handleSubmit = e => {
    e.preventDefault();

    dispatch(addSubscription({ email: subscription }));
    setIsChecked(isSubscribed);
    setShowSubscriptionPopup(true);
  };

  const handleChangeEmail = e => {
    setSubscription(e);

    setIsValidEmail(regexEmail.test(e));
  };

  useEffect(() => {
    const handleScroll = () => {
      const { scrollTop, scrollHeight } = document.documentElement;
      if (scrollTop > prevScrollTop.current + 3) {
        setScrollActive(false);
      } else if (scrollTop < prevScrollTop.current - 1) {
        setScrollActive(true);
      }
      prevScrollTop.current = scrollTop;

      const scrollableHeight = scrollHeight - window.innerHeight;
      setScrollActiveBottom(window.scrollY >= scrollableHeight - 800);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (window.location.hash === '#ad') {
      toggleLockClass();
      setShowAdPopup(true);
    }

    if (window.location.hash === '#video-modal') {
      setIsVideoModalOpen(true);
    }
  }, []);

  useEffect(() => {
    if (subscription.trim() === '') {
      setIsChecked(false);
    }
  }, [subscription]);

  useEffect(() => {
    if (isLocked) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }
    return () => {
      document.documentElement.classList.remove('lock');
    };
  }, [isLocked]);

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (hash.includes('#privacy')) {
      window.scrollTo(0, document.body.scrollHeight);
      // eslint-disable-next-line no-restricted-globals
      history.pushState('', document.title, window.location.pathname + window.location.search);
    }
  }, [JSON.stringify(cards)]);

  useEffect(() => {
    if (showSearch) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }
  }, [showSearch]);

  useEffect(() => {
    const fetchReq = async () => {
      try {
        setIsLoading(true);
        await fetch(`${import.meta.env.VITE_REACT_APP_API_ADMIN}/api/main-page?populate=deep`)
          .then(response => response.json())
          .then(data => {
            setSliderImages(
              data?.data?.attributes?.slider?.images?.data?.map(item => ({
                type: 'image',
                src: `${item?.attributes?.url}`,
              })),
            );
            setIsDynamic(data?.data?.attributes?.slider?.isDynamic);
            setTitle(data?.data?.attributes?.title_subtitle?.title);
            setSubtitle(data?.data?.attributes?.title_subtitle?.subtitle);
            setFormTitle(data?.data?.attributes?.newslettter_form?.title);
            setFormSubtitle(data?.data?.attributes?.newslettter_form?.subtitle);
            setBlock(data?.data?.attributes?.blocks);
          })
          .then(() => setIsLoading(false));
      } catch (error) {
        console.log(error);
      }
    };
    fetchReq();
  }, []);

  if (
    auth &&
    (activeType === profileTypes.OBJECT || activeType === profileTypes.ADMINISTERED_OBJECT)
  )
    navigate(`/object/${activeID}`);

  if (
    auth &&
    (activeType === profileTypes.COMPETITION ||
      activeType === profileTypes.ADMINISTERED_COMPETITION)
  )
    navigate(`/competition/${activeID}`);

  if (auth && (activeType === profileTypes.GUIDE || activeType === profileTypes.ADMINISTERED_GUIDE))
    navigate(`/guide/${activeID}`);

  const arrayCompetition = useMemo(() => {
    if (cards !== undefined && competitionCabinets !== undefined && guideCabinets !== undefined) {
      return [
        ...(eventsCardsFilter.objects ? cards : []),
        ...(eventsCardsFilter.competitions ? competitionCabinets : []),
        ...(eventsCardsFilter.guides ? guideCabinets : []),
      ];
    }
    return [];
  }, [
    cards,
    competitionCabinets,
    eventsCardsFilter.competitions,
    eventsCardsFilter.guides,
    eventsCardsFilter.objects,
    guideCabinets,
  ]);

  if (!auth || activeType === undefined || activeType === profileTypes.ADMINISTERED_PROFILE)
    return (
      <>
        {isLoading && <LoaderComponent />}
        {!menuToggleOpen && !isLoading && <Banner style={{ maxWidth: 768 }} />}
        {!isLoading && (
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
            profile={profile}
          />
        )}
        {!isLoading && (
          <div className="global-container">
            <main>
              <div className="cursor-pointer">
                <Slider images={sliderImages} setShowSearch={setShowSearch} loop={isDynamic} />
              </div>
              <section>
                <div className="container">
                  <h1
                    style={{
                      marginTop: px(20),
                    }}
                    className="home_page_main-title"
                  >
                    {title}
                  </h1>
                  <h2
                    style={{
                      marginTop: px(5),
                      marginLeft: 'auto',
                      marginRight: 'auto',
                      width: px(239),
                    }}
                    className="home_page_main-title"
                  >
                    {subtitle}
                  </h2>
                </div>
              </section>
              <section
                className="container flex flex-wrap"
                style={{ gap: px(8), marginTop: px(20), marginBottom: px(10) }}
              >
                {block
                  ?.sort((a, b) => a.priority - b.priority)
                  ?.filter((_, index) => index === 0 || index > 3)
                  ?.map(item => (
                    <ImageBlock
                      key={item.id}
                      className="cursor-pointer"
                      video={item.isVideoLink}
                      onClick={() => {
                        if (item.link === '[booking]') setShowVideo(true);
                        else if (item.isVideoLink && item.link) {
                          const url = new URL(item.link);
                          const searchParams = url.searchParams.get('v');
                          setVideoLink(searchParams);
                          setShowFrame(true);
                        }
                      }}
                      style={{
                        width: item.width === 'half' ? px(141) : px(290),
                        height: px(item.height),
                        borderRadius: item.border === 'rounded' ? px(20) : px(0),
                      }}
                      src={`${item?.image?.data?.attributes?.url}`}
                      adLink={item.isVideoLink || item.link}
                    />
                  ))}
              </section>
              <section
                style={{
                  paddingTop: px(10),
                  paddingBottom: px(20),
                  backgroundColor: 'rgba(11, 131, 254, 0.3)',
                }}
              >
                <div className="container">
                  <img
                    src="/seven.webp"
                    style={{
                      width: px(173),
                      margin: '0 auto',
                      marginBottom: px(22),
                      marginTop: px(28),
                    }}
                    alt="Великолепный семёрка"
                  />
                  <div
                    className={`row ${cards?.length >= 7 && 'events-cards-container'} ${
                      showAllEventsCards && 'show-all'
                    }`}
                  >
                    <EventsCards
                      cards={
                        cards &&
                        competitionCabinets &&
                        guideCabinets &&
                        arrayCompetition
                          .sort(function (a, b) {
                            if (b.updatedAt > a.updatedAt) {
                              return 1;
                            }
                            if (b.updatedAt < a.updatedAt) {
                              return -1;
                            }
                            return 0;
                          })
                          .filter(card => {
                            console.log(card);
                            return true;
                          })
                      }
                      setShowAllEventsCards={setShowAllEventsCards}
                      showAllEventsCards={showAllEventsCards}
                    />
                  </div>
                  {showAllEventsCards === false && arrayCompetition?.length > 7 && (
                    <div
                      className="cursor-pointer whitespace-nowrap rounded-full  border-[1px] border-solid"
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'max-content minmax(0,1fr)',
                        gap: px(5),
                        marginTop: px(2),
                        borderColor:
                          !eventsCardsFilter.competitions &&
                          !eventsCardsFilter.guides &&
                          !eventsCardsFilter.objects
                            ? 'rgba(10, 132, 254, 0.3)'
                            : '#0a84fe',
                      }}
                    >
                      <div style={{ display: 'flex', gap: px(10), padding: px(5) }}>
                        <Button
                          onClick={() => {
                            setEventsCardsFilter({
                              ...eventsCardsFilter,
                              objects: !eventsCardsFilter.objects,
                            });
                          }}
                          style={{
                            height: px(50),
                            opacity: eventsCardsFilter.objects ? 1 : 0.5,
                            width: px(50),
                            padding: 0,
                            boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.25)',
                          }}
                        >
                          <Icon
                            type={TypesIcon.CHAIR}
                            width={px(24.1)}
                            height={px(26.8)}
                            viewBox="0 0 24.1 26.8"
                            currentColor={COLORS.white}
                          />
                        </Button>
                        <Button
                          onClick={() => {
                            setEventsCardsFilter({
                              ...eventsCardsFilter,
                              guides: !eventsCardsFilter.guides,
                            });
                          }}
                          style={{
                            opacity: eventsCardsFilter.guides ? 1 : 0.5,
                            height: px(50),
                            width: px(50),
                            padding: 0,
                            boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.25)',
                          }}
                        >
                          <Icon
                            type={TypesIcon.EDUCATION}
                            width={px(26.34)}
                            height={px(26.34)}
                            viewBox="0 0 26.34 26.34"
                            currentColor={COLORS.white}
                          />
                        </Button>
                        <Button
                          onClick={() => {
                            setEventsCardsFilter({
                              ...eventsCardsFilter,
                              competitions: !eventsCardsFilter.competitions,
                            });
                          }}
                          style={{
                            opacity: eventsCardsFilter.competitions ? 1 : 0.5,
                            height: px(50),
                            width: px(50),
                            padding: 0,
                            boxShadow: '0px 3px 6px rgba(0, 0, 0, 0.25)',
                          }}
                        >
                          <Icon
                            type={TypesIcon.COMPETITION}
                            width={px(29.26)}
                            height={px(26.34)}
                            viewBox="0 0 29.26 26.34"
                            currentColor={COLORS.white}
                          />
                        </Button>
                      </div>

                      <Button
                        style={{
                          opacity:
                            !eventsCardsFilter.competitions &&
                            !eventsCardsFilter.guides &&
                            !eventsCardsFilter.objects
                              ? 0.5
                              : 1,

                          height: '100%',
                          borderRadius: ` 0 9999px 9999px 0`,
                          padding: `0 ${px(32)}`,
                          fontWeight: 400,
                        }}
                        onClick={() => setShowAllEventsCards(true)}
                        disabled={
                          !eventsCardsFilter.competitions &&
                          !eventsCardsFilter.guides &&
                          !eventsCardsFilter.objects
                        }
                      >
                        Ещё
                      </Button>
                    </div>
                  )}
                </div>
              </section>
              <section
                className="container flex flex-wrap"
                style={{ gap: px(8), marginTop: px(20), marginBottom: px(10) }}
              >
                {block
                  ?.sort((a, b) => a.priority - b.priority)
                  ?.slice(1, 4)
                  ?.map(item => (
                    <ImageBlock
                      key={item.id}
                      className="cursor-pointer"
                      video={item.isVideoLink}
                      onClick={() => {
                        if (item.link === '[booking]') setShowVideo(true);
                        else if (item.isVideoLink && item.link) {
                          const url = new URL(item.link);
                          const searchParams = url.searchParams.get('v');
                          setVideoLink(searchParams);
                          setShowFrame(true);
                        }
                      }}
                      style={{
                        width: item.width === 'half' ? px(141) : px(290),
                        height: px(item.height),
                        borderRadius: item.border === 'rounded' ? px(20) : px(0),
                      }}
                      src={`${item?.image?.data?.attributes?.url}`}
                      adLink={item.isVideoLink || item.link}
                    />
                  ))}
              </section>
              <section className="home__ad home__ad--2">
                <div className="container ">
                  <Link to="/" target="_blank" className="pointer-events-none">
                    <img loading="lazy" src={ad7Image} className="home__ad-image" alt="home-ad-2" />
                  </Link>
                </div>
              </section>

              <section
                style={{
                  paddingTop: px(10),
                  paddingBottom: px(20),
                  backgroundColor: 'rgba(11, 131, 254, 0.3)',
                }}
              >
                <div className="container ">
                  <p
                    style={{
                      marginBottom: px(10),
                      fontSize: px(20),
                      lineHeight: px(25),
                    }}
                    className="text-center font-normal"
                  >
                    <strong>{formTitle}</strong>
                  </p>
                  <p
                    className="text-center font-light"
                    style={{
                      fontSize: px(20),
                      lineHeight: px(25),
                      marginLeft: 'auto',
                      marginRight: 'auto',
                      width: px(274),
                    }}
                  >
                    {formSubtitle}
                  </p>
                  <form onSubmit={handleSubmit}>
                    <Input
                      style={{
                        marginTop: px(10),
                        marginBottom: px(25),
                      }}
                      className={`${!isValidEmail && 'error'}`}
                      placeholder="E-mail"
                      onChange={e => handleChangeEmail(e.target.value)}
                      value={subscription}
                    />
                    <div className="flex flex-row">
                      <Checkbox
                        onChange={e => setIsChecked(e.target.checked)}
                        checked={isChecked}
                        isChecked={isChecked}
                        style={{
                          marginBottom: px(20),
                        }}
                      />
                      <p
                        className={`${isChecked && 'text-[#0A84FE]'}`}
                        style={{
                          fontSize: px(15),
                          lineHeight: px(20),
                        }}
                      >
                        Принимаю условия
                        <br />
                        <a
                          href="/privacy"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                          }}
                        >
                          <u
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                            }}
                            className={` ${isChecked ? 'text-[#0A84FE]' : 'text-[#000]'}`}
                          >{`политики конфиденциальности\n`}</u>
                        </a>
                        и<br />
                        даю согласие на обработку персональных данных
                      </p>
                    </div>

                    <div
                      className="m-auto"
                      style={{
                        width: px(183),
                      }}
                    >
                      <Button
                        aria-hidden
                        marginTop={20}
                        bgcolorhover="#0a84fe"
                        type="submit"
                        disabled={!isChecked || !isValidEmail || !subscription}
                        className="flex flex-row "
                        style={{
                          gap: px(9.6),
                        }}
                      >
                        <Icon
                          type={TypesIcon.MAILSUBSCRIBE}
                          width={px(19.393)}
                          height={px(12.929)}
                          viewBox="0 0 19.393 12.929"
                        />
                        Подписаться
                      </Button>
                    </div>
                  </form>
                  {showSubscriptionPopup && (
                    <Popup
                      data={{
                        single: true,
                        title: 'Спасибо за подписку на рассылку',
                        buttonLeftText: 'Ок',
                      }}
                      onClose={() => setShowSubscriptionPopup(false)}
                    />
                  )}
                </div>
              </section>
              <section className="home__ad home__ad--3 ip-0 cursor-pointer">
                <img src={ad8Image} className="home__ad-image" alt="home-ad-3" />
              </section>
            </main>
            <Footer />
            <ScrollUpToTopArrow
              scrollActive={scrollActiveBottom}
              handleScrollToTop={handleScrollToTop}
            />
            <ScrollButtonsContainer>
              <CircleButton
                onClick={() => {
                  navigate('/filter');
                }}
                icon={{
                  type: TypesIcon.SETTINGSFILTER,
                  viewBox: '0 0 20 20',
                  width: px(20),
                  height: px(20),
                  fill: '#ffffff',
                  stroke: '#0a84fe',
                }}
              />
              <CircleButton
                onClick={() => {
                  navigate('/map');
                }}
              >
                <img src={mapBtnImg} alt="action-map-button" className="map-btn-img " />
              </CircleButton>
            </ScrollButtonsContainer>
            <Modal show={isVideoModalOpen} onClose={() => setIsVideoModalOpen(false)}>
              <div className="flex h-full flex-col items-center justify-center">
                <button
                  type="button"
                  className="play-button flex items-center justify-center"
                  onClick={() => setShowVideo(true)}
                  style={{
                    fontSize: '4rem',
                    width: px(50),
                    height: px(50),
                    borderRadius: '50%',
                    border: '1px solid #00000029',
                    boxShadow: '2px 4px 6px 0 #00000029',
                  }}
                >
                  <div className="flex h-full w-full items-center justify-center">
                    <LogoIcon
                      style={{
                        width: px(23),
                        height: px(26),
                        margin: 0,
                        padding: 0,
                      }}
                    />
                  </div>
                </button>
              </div>
            </Modal>
            {showAdPopup && (
              <DraggableModal setShowAdPopup={setShowAdPopup} toggleLockClass={toggleLockClass}>
                <div className="home__ad-container-overflow">
                  <div className="home__ad home__ad--5">
                    <div className="container">
                      <Link to="/" target="_blank">
                        <img
                          loading="lazy"
                          src={ad5Image}
                          className="home__ad-image"
                          alt="home-ad-1"
                        />
                      </Link>
                    </div>
                  </div>
                </div>
              </DraggableModal>
            )}
            {showVideo && (
              <video
                ref={videoRef}
                onEnded={() => {
                  videoRef?.current?.webkitExitFullScreen();
                  setShowVideo(false);
                }}
                autoPlay
                playsInline
                onLoadedData={e => {
                  if (e?.target?.webkitEnterFullScreen) e?.target?.webkitEnterFullScreen();
                  if (e?.target?.requestFullscreen) e?.target?.requestFullscreen();
                  if (!e.target.playing) e.target.play();
                  setIsVideoModalOpen(false);

                  const handleFullscreen = () => {
                    if (
                      !document.fullscreen &&
                      !document.mozFullScreen &&
                      !document.webkitIsFullScreen
                    ) {
                      e.target.pause();
                      e.target.currentTime = 0;
                      setShowVideo(false);
                    }
                  };

                  e.target?.addEventListener?.('fullscreenchange', handleFullscreen);
                  e.target?.addEventListener?.('mozfullscreenchange', handleFullscreen);
                  e.target?.addEventListener?.('webkitfullscreenchange', handleFullscreen);
                  e.target?.addEventListener?.('webkitendfullscreen', handleFullscreen);
                }}
                controls
              >
                <source src="/home-video.mp4" type="video/mp4" />
              </video>
            )}
            {showFrame && (
              <div
                className="fixed z-[100] flex flex-col justify-center bg-black"
                style={{ height: '100dvh', width: px(320) }}
              >
                <div
                  style={{ top: px(19), right: px(28) }}
                  className="absolute z-[70]"
                  aria-hidden
                  onClick={() => setShowFrame(false)}
                  onKeyDown={() => setShowFrame(false)}
                >
                  <Icon
                    type={TypesIcon.CROSS}
                    width={px(17)}
                    height={px(17)}
                    viewBox="0 0 17 17"
                    color="white"
                    fill="white"
                  />
                </div>
                <div className="">
                  <iframe
                    style={{
                      width: '100%',
                      height: px(320),
                    }}
                    ref={frameRef}
                    title="video"
                    id="player"
                    type="text/html"
                    width="320"
                    height="320"
                    allow="autoplay"
                    playing
                    allowfullscreen
                    src={`https://www.youtube.com/embed/${videoLink}?enablejsapi=1&origin=http://example.com&autoplay=1`}
                    frameborder="0"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </>
    );
};
