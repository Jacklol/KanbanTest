/* eslint-disable import/no-named-default */
/* eslint-disable import/no-unresolved */
import ad2Image from '@assets/images/ad-2.png';
import ad3Image from '@assets/images/ad-3.png';
import ad5Image from '@assets/images/ad-5.png';
import boomImage from '@assets/images/boom.png';
import cocktailImage from '@assets/images/cocktail.png';
import icecreamImage from '@assets/images/icecream.png';
import mapBtnImg from '@assets/images/map-btn-img.png';
import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
  default as sliderImage5,
} from '@assets/images/slider/1.png';
import { Button, Checkbox, Footer, Header, ImageBlock, Input, Slider } from '@components';
import DraggableModal from '@components/draggable-modal';
import { ScrollUpToTopArrow } from '@components/scroll-up-to-top';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';

import { getProfile } from '../../actions/profile';
import { addSubscription } from '../../actions/subscription';
import { Banner } from '../../components/banner';
import { EventsCards } from '../../components/events-cards';
import { Icon } from '../../components/Icon';
import { StateContext } from '../../components/state-provider';
import { regexEmail } from '../../constants/Component/index';
import { px } from '../../constants/Px';
import { CircleButton, Popup } from '../../new-architecture/shared';
import { cardsSelector } from '../../selectors/event';
import { profileSelector } from '../../selectors/profile';
import { subscribeSelector } from '../../selectors/subscription';
import { TypesIcon } from '../../types/TypesIcon';
import CompetitionCards from '../../components/competition-cards';

export const HomePage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const [showSubscriptionPopup, setShowSubscriptionPopup] = useState(false);

  const { showSearch, setShowSearch } = useContext(StateContext);
  const prevScrollTop = useRef(0);

  const profile = useSelector(profileSelector);
  const cards = useSelector(cardsSelector);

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
  const [showAllEventsCards, setShowAllEventsCards] = useState(false);
  const [showAllCompetitionsCards, setShowAllCompetitionsCards] = useState(false);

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
      const { scrollTop } = document.documentElement;
      if (scrollTop > prevScrollTop.current + 3) {
        setScrollActive(false);
      } else if (scrollTop < prevScrollTop.current - 1) {
        setScrollActive(true);
      }
      prevScrollTop.current = scrollTop;

      const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    if (showSearch) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }
  }, [showSearch]);
  return (
    <div className="global-container">
      {!menuToggleOpen && <Banner />}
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
      <main>
        <div className="cursor-pointer">
          <Slider
            images={[
              { type: 'image', src: sliderImage1 },
              { type: 'image', src: sliderImage2 },
              { type: 'image', src: sliderImage3 },
              { type: 'image', src: sliderImage4 },
              { type: 'youtube', src: '/video-example.mp4' },
              { type: 'image', src: sliderImage5 },
            ]}
            setShowSearch={setShowSearch}
          />
        </div>

        <section>
          <div className="container">
            <h1
              style={{
                marginTop: px(10),
              }}
              className="home_page_main-title"
            >
              Стань членом
              <br />
              клуба
              <br />
              БРОНИРУЙ и
              <br />
              ИГРАЙ
            </h1>
            <h2
              style={{
                marginTop: px(5),
              }}
              className="home_page_main-title"
            >
              Создай профиль члена клуба и
              <br />
              получи доступ к лучшим
              <br />
              услугам, источникам
            </h2>
          </div>
        </section>

        <section>
          <div className="container">
            <ImageBlock
              className="cursor-pointer"
              style={{
                marginTop: px(25),
                marginBottom: px(10),
              }}
              src={boomImage}
            />
            <div
              style={{
                marginBottom: px(10),
                marginRight: px(0),
                marginLeft: px(-5),
              }}
              className="row "
            >
              <div className="col cursor-pointer  ">
                <ImageBlock src={icecreamImage} />
              </div>
              <div className="col">
                <ImageBlock
                  video
                  src={cocktailImage}
                  adLink="https://www.youtube.com/watch?v=9VBDUmS5I0k"
                />
              </div>
            </div>
          </div>
        </section>
        <section
          style={{
            paddingTop: px(10),
            paddingBottom: px(20),
          }}
          className="bg-green "
        >
          <div className="container">
            <h2
              style={{
                marginBottom: px(20),
              }}
              className="h1"
            >
              Заголовок
            </h2>
            <div
              className={`row ${cards?.length >= 7 && 'events-cards-container'} ${
                showAllEventsCards && 'show-all'
              }`}
            >
              <EventsCards
                cards={cards}
                setShowAllEventsCards={setShowAllEventsCards}
                showAllEventsCards={showAllEventsCards}
              />
            </div>
            {!showAllEventsCards && cards?.length > 7 && (
              <div
                className="m-auto cursor-pointer whitespace-nowrap"
                style={{
                  marginTop: px(2),
                  width: px(156),
                }}
              >
                <Button onClick={() => setShowAllEventsCards(true)}>Показать все</Button>
              </div>
            )}
          </div>
        </section>
        <section className="home__ad home__ad--2">
          <div className="container ">
            <Link to="https://https://yudginstudio.by" target="_blank">
              <img src={ad2Image} className="home__ad-image" alt="home-ad-2" />
            </Link>
          </div>
        </section>

        <section
          style={{
            paddingTop: px(10),
            paddingBottom: px(20),
            marginBottom: px(10),
          }}
          className="bg-green "
        >
          <div className="container">
            <h2
              style={{
                marginBottom: px(20),
              }}
              className="h1"
            >
              Соревнования
            </h2>
            <div className={`row events-cards-container ${showAllCompetitionsCards && 'show-all'}`}>
              <CompetitionCards
                setShowAllEventsCards={setShowAllCompetitionsCards}
                showAllEventsCards={showAllCompetitionsCards}
                competitions
              />
            </div>
            {!showAllCompetitionsCards && (
              <div
                className="m-auto cursor-pointer whitespace-nowrap"
                style={{
                  marginTop: px(2),
                  width: px(156),
                }}
              >
                <Button onClick={() => setShowAllCompetitionsCards(true)}>Показать все</Button>
              </div>
            )}
          </div>
        </section>

        <section
          style={{
            paddingTop: px(10),
            paddingBottom: px(20),
          }}
          className="bg-green"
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
              <strong>
                Подпишитесь на нашу
                <br />
                рассылку
              </strong>
            </p>
            <p
              className="text-center font-light"
              style={{
                fontSize: px(20),
                lineHeight: px(25),
              }}
            >
              Следите за последними новостями о компаниях и продуктах из мира гольфа
              <br />и получите скидку 15%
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

              <Checkbox
                onChange={e => setIsChecked(e.target.checked)}
                checked={isChecked}
                isChecked={isChecked}
                style={{
                  marginBottom: px(20),
                }}
                label="Принимаю условия<br>политики конфиденциальности<br>и даю согласие на обработку персональных данных"
                labelDisabled
              />
              <div
                className="m-auto"
                style={{
                  width: px(183),
                }}
              >
                <Button
                  aria-hidden
                  marginTop={20}
                  bgColorHover="#0a84fe"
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
          <img src={ad3Image} className="home__ad-image" alt="home-ad-3" />
        </section>
      </main>
      <Footer />
      <ScrollUpToTopArrow scrollActive={scrollActiveBottom} handleScrollToTop={handleScrollToTop} />
      <div
        className={`bottom_overlay-buttons ${scrollActive ? 'scroll-active' : 'scroll-no-active'}`}
      >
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
      </div>

      {showAdPopup && (
        <DraggableModal setShowAdPopup={setShowAdPopup} toggleLockClass={toggleLockClass}>
          <div className="home__ad-container-overflow">
            <div className="home__ad home__ad--5">
              <div className="container">
                <Link to="https://yudginstudio.by" target="_blank">
                  <img src={ad5Image} className="home__ad-image" alt="home-ad-1" />
                </Link>
              </div>
            </div>
          </div>
        </DraggableModal>
      )}
    </div>
  );
};
