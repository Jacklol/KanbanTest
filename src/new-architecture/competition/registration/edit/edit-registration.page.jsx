/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable import/no-unresolved */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable no-shadow */
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { differenceInDays, differenceInHours, differenceInMinutes, format } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { deleteCompetitionEvent, updateCompetitionEvent } from '../../../../actions/competition';
import ad7Image from '../../../../assets/images/ads/7.png';
import ad9Image from '../../../../assets/images/ads/9.png';
import competition from '../../../../assets/images/competitionBg.webp';
import {
  Banner,
  CardInformation,
  LoaderComponent,
  TruncatedComponent,
} from '../../../../components';
import { blockTheAccountPageTimeData } from '../../../../constants/Component';
import { px } from '../../../../constants/Px';
import { TypesIcon } from '../../../../types/TypesIcon';
import { BackButton, Button, CircleButton, ScrollButtonsContainer } from '../../../shared';
import { useCompetition } from '../../hooks';
import { InformationForm } from '../components/information-form/information-form';

export const CompetitionRegistrationEditPage = () => {
  const [showInformationForm, setShowInformationForm] = useState(false);
  const [hide, setHide] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [information, setInformation] = useState();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isLoading, setIsLoading] = useState(false);
  const [load, isLoad] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);

  const {
    data: { competitions },
    updateFunction: updateCompetition,
  } = useCompetition();

  const sortedCompetitions = (competitions?.length === 0 ? [{}] : [...(competitions || [])])?.sort(
    (a, b) => a.periodStart.localeCompare(b.periodStart),
  );
  const currentCompetition = sortedCompetitions?.[activeIndex];

  const registrationStart = toZonedTime(
    currentCompetition?.registrationStart ?? new Date(),
    'Europe/Moscow',
  );

  const start = toZonedTime(currentCompetition?.periodStart ?? new Date(), 'Europe/Moscow');
  const end = toZonedTime(currentCompetition?.periodEnd ?? new Date(), 'Europe/Moscow');

  const calculatePeriod = competition => {
    const start = toZonedTime(competition?.periodStart ?? new Date(), 'Europe/Moscow');

    const nowAdjusted = toZonedTime(new Date(), 'Europe/Moscow');

    const rawDays = competitions ? differenceInDays(start, nowAdjusted) : 0;
    const rawTotalHours = competitions ? differenceInHours(start, nowAdjusted) : 0;
    const rawTotalMinutes = competitions ? differenceInMinutes(start, nowAdjusted) : 0;

    const days = Math.max(0, rawDays);
    const hours = Math.max(0, rawTotalHours - days * 24);
    const minutes = Math.max(0, rawTotalMinutes - (days * 24 * 60 + hours * 60));
    const year = competitions ? format(start, 'yyyy') : '0000';

    return { days, hours, minutes, year };
  };

  const handleCloseInformationForm = () => {
    setShowInformationForm(false);
    window.scrollTo(0, 0);
    if (information && competitions) {
      const index = competitions.findIndex(comp => comp.id === information.id);
      if (index >= 0 && swiperInstance) {
        swiperInstance.slideTo(index);
        setActiveIndex(index);
      }
    }
  };

  return (
    <>
      {isLoading && <LoaderComponent />}
      <div className="global-container">
        <div className="fixed top-0 z-10 w-full bg-[white]">
          <BackButton
            onClick={() =>
              showInformationForm ? setShowInformationForm(false) : navigate('/user-competition')
            }
          />
        </div>

        {!showInformationForm && (
          <div
            className="w-full"
            style={{
              paddingBottom: px(40),
              paddingTop: px(80),
              width: px(320),
            }}
          >
            <div style={{ marginBottom: px(17) }}>
              <p style={{ fontSize: px(32), lineHeight: px(43), textAlign: 'center' }}>
                Регистрация
              </p>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  fontWeight: 400,
                  textAlign: 'center',
                }}
              >
                {competitions?.length === 0
                  ? 'Добавьте соревнование'
                  : 'Мастерство. Достижения. Слава'}
              </p>
            </div>
            <Swiper
              onSwiper={setSwiperInstance}
              className="home_page-heroadd"
              slidesPerView={1.1852}
              spaceBetween={10}
              cards
              initialSlide={activeIndex}
              onRealIndexChange={element => setActiveIndex(element.activeIndex)}
              centeredSlides
              modules={[Pagination]}
              pagination={{ clickable: true }}
              style={{ height: px(218) }}
            >
              {sortedCompetitions?.map((item, index) => {
                const { days, hours, minutes, year } = calculatePeriod(item);
                return (
                  // eslint-disable-next-line react/no-array-index-key
                  <SwiperSlide key={index}>
                    <div className="relative" style={{ width: px(270), height: px(218) }}>
                      <img
                        src={competition}
                        alt="card"
                        style={{ width: px(270), height: px(218), objectFit: 'cover' }}
                      />
                      <div
                        style={{
                          textAlign: 'center',
                          position: 'absolute',
                          bottom: px(14),
                          left: px(10),
                          display: 'grid',
                          gridTemplateRows: 'max-content max-content max-content',
                          justifyContent: 'center',
                        }}
                      >
                        <span
                          style={{
                            color: 'white',
                            fontSize: px(32),
                            lineHeight: px(43),
                            fontWeight: 300,
                            marginBottom: px(8),
                          }}
                        >
                          {year}
                        </span>
                        <span
                          style={{
                            font: px(10),
                            color: 'white',
                            opacity: 0.5,
                            fontWeight: 300,
                          }}
                        >
                          ДО НАЧАЛА ОСТАЛОСЬ
                        </span>
                        <div
                          style={{
                            display: 'grid',
                            gridTemplateColumns: 'max-content max-content max-content',
                            gap: px(10),
                          }}
                        >
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateRows: 'max-content max-content max-content',
                            }}
                          >
                            <span
                              style={{
                                color: 'white',
                                fontSize: px(20),
                                lineHeight: px(26),
                                minWidth: px(33),
                                textAlign: 'center',
                              }}
                            >
                              {days || '000'}
                            </span>
                            <div
                              style={{
                                font: px(10),
                                color: 'white',
                                opacity: 0.5,
                                fontWeight: 300,
                              }}
                            >
                              дней
                            </div>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateRows: 'max-content max-content max-content',
                            }}
                          >
                            <span
                              style={{
                                color: 'white',
                                fontSize: px(20),
                                lineHeight: px(26),
                                minWidth: px(23),
                                textAlign: 'center',
                              }}
                            >
                              {hours || '00'}
                            </span>
                            <div
                              style={{
                                font: px(10),
                                color: 'white',
                                opacity: 0.5,
                                fontWeight: 300,
                              }}
                            >
                              часов
                            </div>
                          </div>
                          <div
                            style={{
                              display: 'grid',
                              gridTemplateRows: 'max-content max-content max-content',
                            }}
                          >
                            <span
                              style={{
                                color: 'white',
                                fontSize: px(20),
                                lineHeight: px(26),
                                minWidth: px(23),
                                textAlign: 'center',
                              }}
                            >
                              {minutes || '00'}
                            </span>
                            <div
                              style={{
                                font: px(10),
                                color: 'white',
                                opacity: 0.5,
                                fontWeight: 300,
                              }}
                            >
                              минут
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                );
              })}
            </Swiper>
          </div>
        )}

        {!showInformationForm && (
          <ScrollButtonsContainer>
            <CircleButton
              icon={{
                type: TypesIcon.ADDPLUS,
                viewBox: '0 0 26.95 26.95',
                width: px(26.95),
                height: px(26.95),
              }}
              onClick={() => {
                setInformation();
                setShowInformationForm(true);
              }}
            />

            {competitions?.length > 0 && (
              <CircleButton
                onClick={() => {
                  setInformation({
                    ...currentCompetition,
                  });
                  setShowInformationForm(true);
                }}
                icon={{
                  type: TypesIcon.PENSIL,
                  viewBox: '0 0 18.51 23.873',
                  width: px(18.51),
                  height: px(23.873),
                  fill: '#0A84FE',
                }}
              />
            )}
          </ScrollButtonsContainer>
        )}

        {showInformationForm && (
          <InformationForm information={information} onClose={handleCloseInformationForm} />
        )}

        {!showInformationForm && competitions?.length > 0 && (
          <>
            <div className="container w-full">
              <div style={{ marginBottom: px(14) }}>
                <p style={{ fontSize: px(32), lineHeight: px(43) }}>Информация</p>
                <p style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400 }}>
                  Дорогие друзья, с большой радостью приглашаем вас принять участие
                </p>
              </div>

              <div style={{ marginBottom: px(16) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Место проведения
                </p>
                <TruncatedComponent
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                  }}
                  text={currentCompetition?.placeDescription}
                />
              </div>

              <div style={{ marginBottom: px(10) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Период проведения
                </p>
                <div
                  style={{
                    gap: px(14),
                  }}
                  className="flex"
                >
                  {blockTheAccountPageTimeData.map(item => (
                    <div key={item?.id} className="flex flex-col">
                      <p
                        style={{
                          fontSize: px(15),
                          lineHeight: px(20),
                          fontWeight: 400,
                        }}
                        className="font-normal opacity-50"
                      >
                        {item?.title}
                      </p>

                      <div
                        style={{
                          gap: px(10),
                        }}
                        className="flex flex-row"
                      >
                        {item?.data?.map(el => (
                          <div key={el?.id}>
                            <p
                              style={{
                                fontSize: px(15),
                                lineHeight: px(20),
                                paddingBottom: px(14),
                                fontWeight: 400,
                              }}
                              className="font-normal  opacity-50"
                            >
                              {el?.subTitle}
                            </p>
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                                fontWeight: 400,
                              }}
                              className="font-normal text-black"
                            >
                              {el?.id === 1
                                ? format(start, 'HH:mm')
                                : el?.id === 3
                                  ? format(end, 'HH:mm')
                                  : el?.id === 2
                                    ? format(start, 'dd.MM.yy')
                                    : format(end, 'dd.MM.yy')}
                            </p>
                            <hr
                              className="text-black opacity-30"
                              style={{
                                marginTop: px(5),
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: px(13) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Организаторы
                </p>
                <TruncatedComponent
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                  }}
                  text={currentCompetition?.sponsors}
                />
              </div>

              <div className="flex items-center justify-between" style={{ marginBottom: px(10) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Характеристики
                </p>
                <div>
                  <button
                    type="button"
                    className="font-normal"
                    onClick={() => setHide(!hide)}
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                      color: '#0A84FE',
                      cursor: 'pointer',
                    }}
                  >
                    {hide ? 'скрыть' : 'показать'}
                  </button>
                </div>
              </div>

              {hide && (
                <>
                  <div style={{ marginBottom: px(40) }}>
                    <p
                      style={{
                        marginBottom: px(13),
                        fontSize: px(20),
                        lineHeight: px(26),
                        fontWeight: 400,
                        color: 'rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      Вид турнира
                    </p>
                    {currentCompetition?.tournamentType.map(item => (
                      <div
                        key={item}
                        className="flex justify-between"
                        style={{ paddingRight: px(8), marginTop: px(13) }}
                      >
                        <p
                          style={{
                            paddingTop: px(2),
                            fontSize: px(20),
                            lineHeight: px(26),
                            fontWeight: 400,
                          }}
                        >
                          {item}
                        </p>
                        <div style={{ width: px(17), height: px(17), background: '#0A84FE' }} />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: px(40) }}>
                    <p
                      style={{
                        marginBottom: px(13),
                        fontSize: px(20),
                        lineHeight: px(26),
                        fontWeight: 400,
                        color: 'rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      Тип участников
                    </p>
                    {currentCompetition?.participantsType.map(item => (
                      <div
                        key={item}
                        className="flex justify-between"
                        style={{ paddingRight: px(8), marginTop: px(13) }}
                      >
                        <p
                          style={{
                            paddingTop: px(2),
                            fontSize: px(20),
                            lineHeight: px(26),
                            fontWeight: 400,
                          }}
                        >
                          {item}
                        </p>
                        <div style={{ width: px(17), height: px(17), background: '#0A84FE' }} />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: px(40) }}>
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                        fontWeight: 400,
                        color: 'rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      Зачет
                    </p>
                    {currentCompetition?.standings.map(item => (
                      <div
                        key={item}
                        className="flex justify-between"
                        style={{ paddingRight: px(8), marginTop: px(13) }}
                      >
                        <p
                          style={{
                            paddingTop: px(2),
                            fontSize: px(20),
                            lineHeight: px(26),
                            fontWeight: 400,
                          }}
                        >
                          {item}
                        </p>
                        <div style={{ width: px(17), height: px(17), background: '#0A84FE' }} />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: px(40) }}>
                    <p
                      style={{
                        marginBottom: px(13),
                        fontSize: px(20),
                        lineHeight: px(26),
                        fontWeight: 400,
                        color: 'rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      Дисциплина
                    </p>
                    {currentCompetition?.discipline.map(item => (
                      <div
                        key={item}
                        className="flex justify-between"
                        style={{ paddingRight: px(8), marginTop: px(13) }}
                      >
                        <p
                          style={{
                            paddingTop: px(2),
                            fontSize: px(20),
                            lineHeight: px(26),
                            fontWeight: 400,
                          }}
                        >
                          {item}
                        </p>
                        <div style={{ width: px(17), height: px(17), background: '#0A84FE' }} />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: px(40) }}>
                    <p
                      style={{
                        marginBottom: px(13),
                        fontSize: px(20),
                        lineHeight: px(26),
                        fontWeight: 400,
                        color: 'rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      Направление
                    </p>
                    {currentCompetition?.direction.map(item => (
                      <div
                        key={item}
                        className="flex justify-between"
                        style={{ paddingRight: px(8), marginTop: px(13) }}
                      >
                        <p
                          style={{
                            paddingTop: px(2),
                            fontSize: px(20),
                            lineHeight: px(26),
                            fontWeight: 400,
                          }}
                        >
                          {item}
                        </p>
                        <div style={{ width: px(17), height: px(17), background: '#0A84FE' }} />
                      </div>
                    ))}
                  </div>

                  <div style={{ marginBottom: px(40) }}>
                    <p
                      style={{
                        marginBottom: px(13),
                        fontSize: px(20),
                        lineHeight: px(26),
                        fontWeight: 400,
                        color: 'rgba(0, 0, 0, 0.5)',
                      }}
                    >
                      Виды рыб
                    </p>
                    {currentCompetition?.fishType.map(item => (
                      <div
                        key={item}
                        className="flex justify-between"
                        style={{ paddingRight: px(8), marginTop: px(13) }}
                      >
                        <p
                          style={{
                            paddingTop: px(2),
                            fontSize: px(20),
                            lineHeight: px(26),
                            fontWeight: 400,
                          }}
                        >
                          {item}
                        </p>
                        <div style={{ width: px(17), height: px(17), background: '#0A84FE' }} />
                      </div>
                    ))}
                  </div>
                </>
              )}

              <div style={{ marginBottom: px(14) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Количество участников
                </p>
                <TruncatedComponent
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                  }}
                  text={currentCompetition?.perticipantsNumber}
                />
              </div>

              <div style={{ marginBottom: px(10) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Старт регистрации
                </p>
                <p
                  style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400, gap: px(9) }}
                  className="flex"
                >
                  <span> {format(registrationStart, 'HH:mm')}</span>
                  <span>{format(registrationStart, 'dd.MM.yy')}</span>
                  <span>по МСК</span>
                </p>
              </div>

              <div style={{ marginBottom: px(17) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Призовой фонд
                </p>
                <TruncatedComponent
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                  }}
                  text={currentCompetition?.prizePool}
                />
              </div>

              <div style={{ paddingBottom: px(28) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                  Сумма взносов
                </p>
                <TruncatedComponent
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                  }}
                  text={currentCompetition?.contributionsAmount}
                />
              </div>
            </div>

            <div style={{ paddingBottom: px(20) }}>
              <p
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  fontWeight: 400,
                  paddingLeft: px(15),
                  marginBottom: px(9),
                }}
              >
                Проводится при поддержке
              </p>
              <div
                className="home__ad home__ad--4"
                style={{ paddingLeft: px(15), paddingRight: px(15) }}
              >
                <Link to="/" target="_blank" className="pointer-events-none">
                  <img src={ad9Image} className="home__ad-image" alt="home-ad-4" />
                </Link>
              </div>
              <Banner noZIndex />
              <section className="home__ad home__ad--2">
                <div className="container ">
                  <Link to="/" target="_blank" className="pointer-events-none">
                    <img src={ad7Image} className="home__ad-image" alt="home-ad-2" />
                  </Link>
                </div>
              </section>
            </div>

            <div className="container w-full">
              <div className="border-b-[1px] border-solid border-black border-opacity-30" />

              <CardInformation
                dropDown
                cardHolder
                data={[
                  {
                    id: 6,
                    title: { label: 'Список участников и резерв' },
                    text: (
                      <div>
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: currentCompetition?.participantsList.replace('\n', '&#10;'),
                          }}
                        />
                      </div>
                    ),
                  },
                ]}
              />
              <CardInformation
                dropDown
                cardHolder
                data={[
                  {
                    id: 6,
                    title: { label: 'Порядок регистрации' },
                    text: (
                      <div>
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: currentCompetition?.registrationProcedure.replace(
                              '\n',
                              '&#10;',
                            ),
                          }}
                        />
                      </div>
                    ),
                  },
                ]}
              />
              <CardInformation
                dropDown
                cardHolder
                data={[
                  {
                    id: 6,
                    title: { label: 'Оплата участия' },
                    text: (
                      <div>
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: currentCompetition?.participationPayment.replace('\n', '&#10;'),
                          }}
                        />
                      </div>
                    ),
                  },
                ]}
              />
              <CardInformation
                dropDown
                cardHolder
                data={[
                  {
                    id: 6,
                    title: { label: 'Регламент' },
                    text: (
                      <div>
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: currentCompetition?.regulations.replace('\n', '&#10;'),
                          }}
                        />
                      </div>
                    ),
                  },
                ]}
              />
              <CardInformation
                dropDown
                cardHolder
                data={[
                  {
                    id: 6,
                    title: { label: 'Программа' },
                    text: (
                      <div>
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: currentCompetition?.program.replace('\n', '&#10;'),
                          }}
                        />
                      </div>
                    ),
                  },
                ]}
              />
              <CardInformation
                dropDown
                cardHolder
                data={[
                  {
                    id: 6,
                    title: { label: 'Условия и Правила' },
                    text: (
                      <div className="flex flex-col" style={{ gap: px(10) }}>
                        <div>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              fontWeight: 400,
                              color: 'rgba(0, 0, 0, 0.5)',
                            }}
                          >
                            1. Календарь
                          </p>
                          <TruncatedComponent
                            style={{
                              fontSize: px(15),
                              lineHeight: px(18),
                            }}
                            text={currentCompetition?.rules[0]}
                          />
                        </div>

                        <div>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              fontWeight: 400,
                              color: 'rgba(0, 0, 0, 0.5)',
                            }}
                          >
                            2. Основные положения
                          </p>
                          <TruncatedComponent
                            style={{
                              fontSize: px(15),
                              lineHeight: px(18),
                            }}
                            text={currentCompetition?.rules[1]}
                          />
                        </div>

                        <div>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              fontWeight: 400,
                              color: 'rgba(0, 0, 0, 0.5)',
                            }}
                          >
                            3. Регистрация. Взносы
                          </p>
                          <TruncatedComponent
                            style={{
                              fontSize: px(15),
                              lineHeight: px(18),
                            }}
                            text={currentCompetition?.rules[2]}
                          />
                        </div>

                        <div>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              fontWeight: 400,
                              color: 'rgba(0, 0, 0, 0.5)',
                            }}
                          >
                            4. Результаты
                          </p>
                          <TruncatedComponent
                            style={{
                              fontSize: px(15),
                              lineHeight: px(18),
                            }}
                            text={currentCompetition?.rules[3]}
                          />
                        </div>

                        <div>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              fontWeight: 400,
                              color: 'rgba(0, 0, 0, 0.5)',
                            }}
                          >
                            5. Рейтинг команд
                          </p>
                          <TruncatedComponent
                            style={{
                              fontSize: px(15),
                              lineHeight: px(18),
                            }}
                            text={currentCompetition?.rules[4]}
                          />
                        </div>

                        <div>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              fontWeight: 400,
                              color: 'rgba(0, 0, 0, 0.5)',
                            }}
                          >
                            6. Основные правила
                          </p>
                          <TruncatedComponent
                            style={{
                              fontSize: px(15),
                              lineHeight: px(18),
                            }}
                            text={currentCompetition?.rules[5]}
                          />
                        </div>

                        <div>
                          <p
                            style={{
                              fontSize: px(15),
                              lineHeight: px(20),
                              fontWeight: 400,
                              color: 'rgba(0, 0, 0, 0.5)',
                            }}
                          >
                            7. Нарушения правил
                          </p>
                          <TruncatedComponent
                            style={{
                              fontSize: px(15),
                              lineHeight: px(18),
                            }}
                            text={currentCompetition?.rules[6]}
                          />
                        </div>
                      </div>
                    ),
                  },
                ]}
              />
            </div>

            <div style={{ paddingBottom: px(20), marginTop: px(20) }}>
              <div
                className="home__ad home__ad--4"
                style={{ paddingLeft: px(15), paddingRight: px(15) }}
              >
                <Link to="/" target="_blank" className="pointer-events-none">
                  <img src={ad9Image} className="home__ad-image" alt="home-ad-4" />
                </Link>
              </div>
            </div>

            <div className="container w-full">
              <div style={{ marginBottom: px(20) }}>
                <Button
                  style={{ width: '100%' }}
                  fontSize={20}
                  lineHeight={26}
                  height={60}
                  borderRadius={0}
                  /* disabled={loading} */
                  onClick={async () => {
                    isLoad(true);
                    // eslint-disable-next-line unicorn/prefer-ternary
                    await dispatch(
                      updateCompetitionEvent({
                        data: {
                          isRegistrationOpen: !currentCompetition?.isRegistrationOpen,
                        },
                        id: currentCompetition?.id,
                      }),
                    );
                    await updateCompetition();
                    isLoad(false);
                  }}
                >
                  {load ? (
                    <span className="loader-btn" />
                  ) : currentCompetition?.isRegistrationOpen ? (
                    'Остановить регистрацию'
                  ) : (
                    'Запустить регистрацию'
                  )}
                </Button>
              </div>
              <p
                aria-hidden
                style={{
                  marginBottom: px(120),
                  textAlign: 'center',
                  fontSize: px(15),
                  lineHeight: px(20),
                  fontWeight: 400,
                  color: '#FA0303',
                }}
                onClick={async () => {
                  setIsLoading(true);
                  await dispatch(deleteCompetitionEvent(currentCompetition?.id));
                  await updateCompetition();
                  setIsLoading(false);
                }}
              >
                Удалить форму регистрации
              </p>
            </div>
          </>
        )}
      </div>
    </>
  );
};
