import ad2Image from '@assets/images/ad-2.png';
import ad3Image from '@assets/images/ad-3.png';
import ad5Image from '@assets/images/ad-5.png';
import boomImage from '@assets/images/boom.png';
import cocktailImage from '@assets/images/cocktail.png';
import icecreamImage from '@assets/images/icecream.png';
import glory from '@assets/images/glory.png';
import hero from '@assets/images/hero.png';
import game from '@assets/images/game.png';
import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
  default as sliderImage5,
} from '@assets/images/slider/1.png';
import {
  Button,
  Checkbox,
  Footer,
  Header,
  ImageBlock,
  Input,
  Slider,
  SliderNews,
  Tabs,
} from '@components';
import { Map, Placemark, YMaps } from 'react-yandex-maps';
import DraggableModal from '@components/draggable-modal';
import { MapButton } from '@components/map-btn';
import { ScrollUpToTopArrow } from '@components/scroll-up-to-top';
import SettingsButton from '@components/settings-button';
import { useContext, useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Banner from '../../components/banner';
import EventsCards from '../../components/events-cards';
import { StateContext } from '../../components/state-provider';
import { px } from '../../constants/Px';
import { regexEmail } from './../../constants/Component/index';
import { Icon } from '../../components/Icon';
import { TypesIcon } from '../../types/TypesIcon';
import { useDispatch, useSelector } from 'react-redux';
import { subscribeSelector } from '../../selectors/subscription';
import { addSubscription } from '../../actions/subscription';
import { RoundedButton, YandexMap } from '../../components';

export const ObjectPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { showSearch, setShowSearch } = useContext(StateContext);
  const prevScrollTop = useRef(0);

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
  const [tab, setTab] = useState('Описание');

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

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(addSubscription({ email: subscription }));
    setIsChecked(isSubscribed);
    // fetch(`${process.env.REACT_APP_API_URL}/subscription`, requestObject)
    //   .then((response) => {
    //     if (response.status === 409) {
    //       setIsChecked(false);
    //     } else if (response.status === 421) {
    //       setIsChecked(false);
    //     } else if (response.status === 400) {
    //       setIsChecked(false);
    //     } else if (response.status === 201) {
    //       setIsChecked(false);
    //     } else {
    //       setIsChecked(false);
    //     }
    //     return response.json();
    //   })
    //   .catch((error) => {
    //     setIsChecked(false);
    //   });
  };

  const handleChangeEmail = (e) => {
    setSubscription(e);

    setIsValidEmail(regexEmail.test(e));
  };

  const handleNavigateMap = () => {
    navigate('/map');
  };

  useEffect(() => {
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
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <>
      <div className='global-container'>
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
        <main>
          <div className='relative mb-[65px]'>
            <div className=''>
              <img src={hero} alt='heroImage' className='w-full' />
            </div>
            <div
              className='absolute bottom-[-65px] h-[130px] w-[130px] bg-white z-10 rounded-[15px] border-[1px] border-[#707070]'
              style={{ left: 'calc(50% - 65px)' }}
            ></div>
          </div>
          <p className='text-center text-[20px] leading-[26px] font-normal'>Cколково гольф клуб</p>
          <p className='flex gap-[5px] justify-center mb-[10px] text-[15px] leading-[20px]'>
            <span>Россия</span>
            <span>/</span>
            <span>Московская область</span>
          </p>
          <div className='flex justify-center mb-[20px] text-[20px] leading-[26px] font-normal text-[#39CA1C]'>
            <div></div>
            <p className='mr-[10px]'>10</p>
            <p>Отзывов</p>
          </div>
          <div className='flex justify-center items-center gap-[10px] mb-[20px]'>
            <button className='flex h-[50px] bg-white text-[20px] font-normal border-[1px] border-[#0A84FE] text-[#0A84FE] rounded-[100px] items-center overflow-hidden'>
              <span className='flex items-center pr-[9px] pl-[13px] h-full bg-[#0A84FE]'>
                <Icon
                  type={TypesIcon.CHAIR}
                  width={px(24.1)}
                  height={px(26.8)}
                  viewBox={'0 0 24.1 26.8'}
                />
              </span>
              <span className='pr-[5px] pl-[10px]'>Бронировать</span>
            </button>
            <div>
              <RoundedButton
                style={{
                  position: 'relative',
                  margin: 'auto',
                }}
                bgColor='white'
                bgShadow
                /* onClick={handleNavigateLogin} */
              >
                <Icon
                  type={TypesIcon.STAR}
                  width={px(27.5)}
                  height={px(26.233)}
                  viewBox={'0 0 27.5 26.233'}
                />
              </RoundedButton>
            </div>
          </div>

          <Tabs
            tabsArray={[
              {
                title: 'Описание',
                body: (
                  <div className='container'>
                    <p className='mb-[9px] text-[32px] leading-[43px]'>Описание</p>
                    <p className=' mb-[27px] text-[20px] leading-[26px]'>
                      Долго происходил заезд. Не так вкусно готовили в этот раз. При заселении были
                      не достаточно любезны. Долго происходил заезд. Не так вкусно готовили в этот
                      раз. При заселении были не достаточно любезны…д. Долго происходил заезд. Не
                      так вкусно готовили в этот раз. При заселении были не достаточно любезны…д
                    </p>
                  </div>
                ),
              },
              {
                title: 'Предложения',
                body: (
                  <div className='container'>
                    <p className='mb-[9px] text-[32px] leading-[43px]'>Предложения</p>
                    <div className='grid grid-cols-2 gap-[8px] mb-[22px]'>
                      <div className='w-[141px] h-[192px] rounded-[15px] shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)] overflow-hidden'>
                        <div>
                          <img src={game} alt='Игра' className='w-full h-[110px]' />
                        </div>
                        <p className='pt-[20px] text-center text-[15px] leading-[20px] font-normal'>
                          Игра
                        </p>
                      </div>
                      <div className='w-[141px] h-[192px] rounded-[15px] shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)] overflow-hidden'>
                        <div>
                          <img src={game} alt='Игра' className='w-full h-[110px]' />
                        </div>
                        <p className='pt-[20px] text-center text-[15px] leading-[20px] font-normal'>
                          Отдых
                        </p>
                      </div>
                      <div className='w-[141px] h-[192px] rounded-[15px] shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)] overflow-hidden'>
                        <div>
                          <img src={game} alt='Игра' className='w-full h-[110px]' />
                        </div>
                        <p className='pt-[20px] text-center text-[15px] leading-[20px] font-normal'>
                          Услуги
                        </p>
                      </div>
                    </div>
                  </div>
                ),
              },
              {
                title: 'Галерея',
                body: (
                  <div className='mb-[20px]'>
                    <p
                      className='container text-[32px] leading-[43px]'
                      style={{ marginBottom: '9px' }}
                    >
                      Галерея
                    </p>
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
                      sliderInRegistrationCard
                    />
                  </div>
                ),
              },
              {
                title: 'Новости',
                body: (
                  <div style={{ marginBottom: '20px' }}>
                    <p
                      className='container text-[32px] leading-[43px]'
                      style={{ marginBottom: '9px' }}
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
                  <div className='container' style={{ marginBottom: '20px' }}>
                    <p
                      className='text-[20px] leading-[26px] font-normal'
                      style={{ marginBottom: '10px' }}
                    >
                      Посещение Гольф-Клуба:
                    </p>
                    <div className='pr-[2px]'>
                      <p className='text-[15px] leading-[20px]'>
                        - Часы работы Клуба устанавливаются Администрацией Стандартное время работы
                        Клуба: с Пн по Пт: 9.00-21.00, Сб-Вс: 08.00–20.00
                      </p>
                      <p className='text-[15px] leading-[20px]'>
                        - Члены Клуба и Гости обязаны соблюдать чистоту во всех помещениях. Гости
                        несут материальную ответственность.
                      </p>
                      <p className='text-[15px] leading-[20px]'>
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
                body: <div className='container' style={{ marginBottom: '20px' }}></div>,
              },
              {
                title: 'Статистика',
                body: (
                  <div className='container' style={{ marginBottom: '20px' }}>
                    <div
                      className='w-[250px] h-[250px] rounded-[50%] bg-[#A1C935]'
                      style={{ margin: '0 auto 20px auto' }}
                    ></div>
                    <p className='mb-[28px] text-center text-[15px] leading-[20px] font-normal'>
                      Аналитика. Опыт. Исследования
                    </p>
                    <p className='text-center text-[15px] text-[#0A84FE] leading-[20px] font-normal'>
                      Доступна в Текущих и Прошлых Бронях
                    </p>
                  </div>
                ),
              },
              {
                title: 'Зал славы',
                body: (
                  <div className='container' style={{ marginBottom: '20px' }}>
                    <img src={glory} alt='glory' />
                  </div>
                ),
              },
              {
                title: 'Контакты',
                body: (
                  <div style={{ marginBottom: '20px' }} className='relative w-full h-[290px]'>
                    <YMaps className='w-full h-[290px]' style={{ height: '290px' }}>
                      <div style={{ height: '290px' }}>
                        <Map
                          style={{ height: '290px' }}
                          defaultState={{
                            center: [52.444_136_902_138_254, 31.001_421_387_878_644],
                            zoom: 8,
                          }}
                        ></Map>
                      </div>
                    </YMaps>
                    <div className='absolute flex gap-[10px] top-[116px]' style={{left: 'calc(50% - 115px)'}}>
                      <div>
                        <RoundedButton
                          style={{
                            position: 'relative',
                            margin: 'auto',
                          }}
                          bgColor='white'
                          bgShadow
                          /* onClick={handleNavigateLogin} */
                        >
                          <Icon
                            type={TypesIcon.STAR}
                            width={px(27.5)}
                            height={px(26.233)}
                            viewBox={'0 0 27.5 26.233'}
                          />
                        </RoundedButton>
                      </div>
                      <div>
                        <RoundedButton
                          style={{
                            position: 'relative',
                            margin: 'auto',
                          }}
                          bgColor='white'
                          bgShadow
                          /* onClick={handleNavigateLogin} */
                        >
                          <Icon
                            type={TypesIcon.STAR}
                            width={px(27.5)}
                            height={px(26.233)}
                            viewBox={'0 0 27.5 26.233'}
                          />
                        </RoundedButton>
                      </div>
                      <div>
                        <RoundedButton
                          style={{
                            position: 'relative',
                            margin: 'auto',
                          }}
                          bgColor='white'
                          bgShadow
                          /* onClick={handleNavigateLogin} */
                        >
                          <Icon
                            type={TypesIcon.STAR}
                            width={px(27.5)}
                            height={px(26.233)}
                            viewBox={'0 0 27.5 26.233'}
                          />
                        </RoundedButton>
                      </div>
                      <div>
                        <RoundedButton
                          style={{
                            position: 'relative',
                            margin: 'auto',
                          }}
                          bgColor='white'
                          bgShadow
                          /* onClick={handleNavigateLogin} */
                        >
                          <Icon
                            type={TypesIcon.STAR}
                            width={px(27.5)}
                            height={px(26.233)}
                            viewBox={'0 0 27.5 26.233'}
                          />
                        </RoundedButton>
                      </div>
                    </div>
                  </div>
                ),
              },
            ]}
          />

          {/* <div>
            <div
              className='container scroll-tabs flex items-center justify-start gap-[10px] overflow-x-auto'
              style={{ scrollbarWidth: 'none' }}
            >
              <button
                onClick={() => setTab('Описание')}
                type='button'
                className={`${
                  tab === 'Описание' ? 'bg-black text-white' : 'border-[black-300] text-black-500'
                } text-[20px] leading-[26px] font-normal px-[15px] py-[6px] rounded-[100px]`}
                style={{
                  border: '1px solid rgba(0, 0, 0, 0.30)',
                  color: `${tab === 'Описание' ? 'white' : 'rgba(0, 0, 0, 0.5)'}`,
                }}
              >
                Описание
              </button>
              <button
                onClick={() => setTab('Предложения')}
                type='button'
                className={`${
                  tab === 'Предложения' ? 'bg-black text-white' : 'border-[black-300]'
                } text-[20px] leading-[26px] font-normal px-[15px] py-[6px] rounded-[100px]`}
                style={{
                  border: '1px solid rgba(0, 0, 0, 0.30)',
                  color: `${tab === 'Предложения' ? 'white' : 'rgba(0, 0, 0, 0.5)'}`,
                }}
              >
                Предложения
              </button>
              <button
                type='button'
                onClick={() => setTab('Галерея')}
                className={`${
                  tab === 'Галерея' ? 'bg-black text-white' : 'border-[black-300]'
                } text-[20px] leading-[26px] font-normal px-[15px] py-[6px] rounded-[100px]`}
                style={{
                  border: '1px solid rgba(0, 0, 0, 0.30)',
                  color: `${tab === 'Галерея' ? 'white' : 'rgba(0, 0, 0, 0.5)'}`,
                }}
              >
                Галерея
              </button>
              <button
                type='button'
                onClick={() => setTab('Новости')}
                className={`${
                  tab === 'Новости' ? 'bg-black text-white' : 'border-[black-300]'
                } text-[20px] leading-[26px] font-normal px-[15px] py-[6px] rounded-[100px]`}
                style={{
                  border: '1px solid rgba(0, 0, 0, 0.30)',
                  color: `${tab === 'Новости' ? 'white' : 'rgba(0, 0, 0, 0.5)'}`,
                }}
              >
                Новости
              </button>
              <button
                type='button'
                onClick={() => setTab('Условия и правила')}
                className={`${
                  tab === 'Условия и правила' ? 'bg-black text-white' : 'border-[black-300]'
                } text-[20px] leading-[26px] font-normal px-[15px] py-[6px] rounded-[100px]`}
                style={{
                  border: '1px solid rgba(0, 0, 0, 0.30)',
                  color: `${tab === 'Условия и правила' ? 'white' : 'rgba(0, 0, 0, 0.5)'}`,
                }}
              >
                Условия&nbsp;и&nbsp;правила
              </button>
            </div>
            <div>
              {tab === 'Описание' && (
                <div className='container'>
                  <p className='mb-[9px] text-[32px] leading-[43px]'>Описание</p>
                  <p className=' mb-[27px] text-[20px] leading-[26px]'>
                    Долго происходил заезд. Не так вкусно готовили в этот раз. При заселении были не
                    достаточно любезны. Долго происходил заезд. Не так вкусно готовили в этот раз.
                    При заселении были не достаточно любезны…д. Долго происходил заезд. Не так
                    вкусно готовили в этот раз. При заселении были не достаточно любезны…д
                  </p>
                </div>
              )}
              {(tab === 'Описание' || tab === 'Предложения') && (
                <div className='container'>
                  <p className='mb-[9px] text-[32px] leading-[43px]'>Предложения</p>
                  <div className='grid grid-cols-2 gap-[8px] mb-[22px]'>
                    <div className='w-[141px] h-[192px] rounded-[15px] shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)] overflow-hidden'>
                      <div>
                        <img src={game} alt='Игра' className='w-full h-[110px]' />
                      </div>
                      <p className='pt-[20px] text-center text-[15px] leading-[20px] font-normal'>
                        Игра
                      </p>
                    </div>
                    <div className='w-[141px] h-[192px] rounded-[15px] shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)] overflow-hidden'>
                      <div>
                        <img src={game} alt='Игра' className='w-full h-[110px]' />
                      </div>
                      <p className='pt-[20px] text-center text-[15px] leading-[20px] font-normal'>
                        Отдых
                      </p>
                    </div>
                    <div className='w-[141px] h-[192px] rounded-[15px] shadow-[0_4px_3px_0px_rgba(0,0,0,0.16)] overflow-hidden'>
                      <div>
                        <img src={game} alt='Игра' className='w-full h-[110px]' />
                      </div>
                      <p className='pt-[20px] text-center text-[15px] leading-[20px] font-normal'>
                        Услуги
                      </p>
                    </div>
                  </div>
                </div>
              )}
              {(tab === 'Описание' || tab === 'Галерея') && (
                <div>
                  <p
                    className='container text-[32px] leading-[43px]'
                    style={{ marginBottom: '9px' }}
                  >
                    Галерея
                  </p>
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
                    sliderInRegistrationCard
                  />
                </div>
              )}

              {(tab === 'Описание' || tab === 'Новости') && (
                <div>
                  <p
                    className='container text-[32px] leading-[43px]'
                    style={{ marginBottom: '9px' }}
                  >
                    Галерея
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
              )}
            </div>
          </div> */}

          {/* <section>
            <div className='container'>
              <h1
                style={{
                  marginTop: px(10),
                }}
                className='home_page_main-title'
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
                className='home_page_main-title'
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
            <div className='container'>
              <ImageBlock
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
                className='row '
              >
                <div className='col '>
                  <ImageBlock src={icecreamImage} />
                </div>
                <div className='col'>
                  <ImageBlock
                    video
                    videoId='4YxkN_e3MjA'
                    src={cocktailImage}
                    adLink='https://www.youtube.com/watch?v=9VBDUmS5I0k'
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
            className='bg-green '
          >
            <div className='container'>
              <h2
                style={{
                  marginBottom: px(20),
                }}
                className='h1'
              >
                Заголовок
              </h2>
              <div className={`row events-cards-container ${showAllEventsCards && 'show-all'}`}>
                <EventsCards
                  setShowAllEventsCards={setShowAllEventsCards}
                  showAllEventsCards={showAllEventsCards}
                />
              </div>
              {!showAllEventsCards && (
                <div
                  className='m-auto whitespace-nowrap'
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
          <section className='home__ad home__ad--2'>
            <div className='container'>
              <Link to='https://https://yudginstudio.by'>
                <img src={ad2Image} className='home__ad-image' alt='home-ad-2' />
              </Link>
            </div>
          </section>
          <section
            style={{
              paddingTop: px(10),
              paddingBottom: px(20),
            }}
            className='bg-green'
          >
            <div className='container '>
              <p
                style={{
                  marginBottom: px(10),
                  fontSize: px(20),
                  lineHeight: px(25),
                }}
                className='text-center font-normal'
              >
                <strong>
                  Подпишитесь на нашу
                  <br />
                  рассылку
                </strong>
              </p>
              <p
                className='text-center font-light'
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
                  placeholder='E-mail'
                  onChange={(e) => handleChangeEmail(e.target.value)}
                  value={subscription}
                />

                <Checkbox
                  onChange={(e) => setIsChecked(e.target.checked)}
                  checked={isChecked}
                  isChecked={isChecked}
                  style={{
                    marginBottom: px(20),
                  }}
                  label='Принимаю условия<br>'
                  link='политики конфиденциальности'
                  subLabel=' и даю согласие на обработку персональных данных'
                />
                <div
                  className='m-auto'
                  style={{
                    width: px(183),
                  }}
                >
                  <Button
                    marginTop={20}
                    bgColorHover={'#0a84fe'}
                    type='submit'
                    disabled={!isChecked || !isValidEmail || !subscription}
                    className='flex flex-row '
                    style={{
                      gap: px(9.6),
                    }}
                  >
                    <Icon
                      type={TypesIcon.MAILSUBSCRIBE}
                      width={px(19.393)}
                      height={px(12.929)}
                      viewBox={'0 0 19.393 12.929'}
                    />
                    Подписаться
                  </Button>
                </div>
              </form>
            </div>
          </section>
          <section className='home__ad home__ad--3 ip-0'>
            <img src={ad3Image} className='home__ad-image' alt='home-ad-3' />
          </section> */}
        </main>
        {/* <Footer /> */}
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
    </>
  );
};
