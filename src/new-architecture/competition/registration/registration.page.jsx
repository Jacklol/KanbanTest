/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable import/no-unresolved */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable no-shadow */
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router';
import { Link } from 'react-router-dom';
import { Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

import { getCompetitionEvent } from '../../../actions/competition';
import ad9Image from '../../../assets/images/ads/9.png';
import competition from '../../../assets/images/competition.png';
import { Banner, CardInformation, LoaderComponent, TruncatedComponent } from '../../../components';
import { blockTheAccountPageTimeData } from '../../../constants/Component';
import { px } from '../../../constants/Px';
import { competitionEventsSelector } from '../../../selectors/competition';
import { BackButton, Button } from '../../shared';

export const CompetitionRegistrationPage = () => {
  const [hide, setHide] = useState(false); // expand data
  const [activeIndex, setActiveIndex] = useState(0); // choosen reg
  const navigate = useNavigate();
  const { id } = useParams();
  const [isLoading, setIsLoading] = useState(false);
  const dispatch = useDispatch();
  const competitions = useSelector(competitionEventsSelector);

  const days =
    competitions &&
    Math.floor(
      (new Date(competitions[activeIndex]?.periodStart) - Date.now() - 10_800_000) / 86_400_000,
    );

  const hours =
    competitions &&
    Math.floor(
      (new Date(competitions[activeIndex]?.periodStart) -
        Date.now() -
        86_400_000 * days -
        10_800_000) /
        3_600_000,
    );

  const minutes =
    competitions &&
    Math.floor(
      (new Date(competitions[activeIndex]?.periodStart) -
        Date.now() -
        86_400_000 * days -
        3_600_000 * hours -
        10_800_000) /
        60_000,
    );

  useEffect(() => {
    setIsLoading(true);
    dispatch(getCompetitionEvent({ id })).then(() => setIsLoading(false));
  }, []);

  return (
    <>
      {isLoading && <LoaderComponent />}
      {!isLoading && (
        <div className="global-container">
          <div className="fixed top-0 z-10 w-full bg-[white]">
            <BackButton onClick={async () => navigate(`/competition/${id}`)} />
          </div>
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
              <p style={{ fontSize: px(15), lineHeight: px(20), textAlign: 'center' }}>
                Мастерство. Достижения. Слава
              </p>
            </div>
            <Swiper
              className="home_page-heroadd"
              slidesPerView={1.1852}
              spaceBetween={10}
              cards
              onRealIndexChange={element => setActiveIndex(element.activeIndex)}
              centeredSlides
              modules={[Pagination]}
              pagination={{ clickable: true }}
              style={{ height: px(218) }}
            >
              {(competitions?.length === 0 ? [{}] : competitions)?.map((item, index) => (
                // eslint-disable-next-line react/no-array-index-key
                <SwiperSlide key={index}>
                  <div className="relative" style={{ width: px(270), height: px(218) }}>
                    <img
                      src={competition}
                      alt="card"
                      style={{ width: px(270), height: px(218), objectFit: 'cover' }}
                    />
                    <span
                      style={{
                        position: 'absolute',
                        top: px(105),
                        left: px(30),
                        color: 'white',
                        fontSize: px(32),
                        lineHeight: px(43),
                      }}
                    >
                      {competitions && competitions[activeIndex]?.periodStart?.slice(0, 4)}
                    </span>
                    <span
                      style={{
                        position: 'absolute',
                        top: px(167),
                        left: px(12),
                        color: 'white',
                        fontSize: px(20),
                        lineHeight: px(26),
                        minWidth: px(33),
                        textAlign: 'center',
                      }}
                    >
                      {(competitions &&
                        Math.floor(
                          (new Date(competitions[activeIndex]?.periodStart) -
                            Date.now() -
                            10_800_000) /
                            86_400_000,
                        ) > 0 &&
                        Math.floor(
                          (new Date(competitions[activeIndex]?.periodStart) -
                            Date.now() -
                            10_800_000) /
                            86_400_000,
                        )) ||
                        '000'}
                    </span>
                    <span
                      style={{
                        position: 'absolute',
                        top: px(167),
                        left: px(53),
                        color: 'white',
                        fontSize: px(20),
                        lineHeight: px(26),
                        minWidth: px(22),
                        textAlign: 'center',
                      }}
                    >
                      {(competitions &&
                        new Date(competitions[activeIndex]?.periodStart) >
                          Date.now() + 10_800_000 &&
                        hours) ||
                        '00'}
                    </span>
                    <span
                      style={{
                        position: 'absolute',
                        top: px(167),
                        left: px(90),
                        color: 'white',
                        fontSize: px(20),
                        lineHeight: px(26),
                        minWidth: px(22),
                        textAlign: 'center',
                      }}
                    >
                      {(new Date(competitions[activeIndex]?.periodStart) >
                        Date.now() + 10_800_000 &&
                        minutes) ||
                        '00'}
                    </span>
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>
          </div>

          <div className="container w-full">
            <div style={{ marginBottom: px(14) }}>
              <p style={{ fontSize: px(32), lineHeight: px(43) }}>Информация</p>
              <p style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400 }}>
                Дорогие друзья, с большой радостью приглашаем вас принять участие
              </p>
            </div>

            <div style={{ marginBottom: px(10) }}>
              <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                Место проведения
              </p>
              {competitions && (
                <TruncatedComponent text={competitions[activeIndex]?.placeDescription} />
              )}
              {/* {competitions && (
              <TruncatedText
                data={{
                  textBefore:
                    competitions[activeIndex]?.placeDescription &&
                    `${competitions[activeIndex]?.placeDescription
                      ?.replace('\n', '&#10;')
                      ?.slice(0, 75)}`,
                  textAfter: competitions[activeIndex]?.placeDescription.replace('\n', '&#10;'),
                  lines: 3,
                  textLength: 75,
                }}
                className="break-words"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  fontWeight: 400,
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'break-word',
                }}
              />
            )} */}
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
                {competitions &&
                  blockTheAccountPageTimeData.map(item => (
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
                                paddingBottom: px(20),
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
                                ? competitions[activeIndex]?.periodStart?.slice(11, 16)
                                : el?.id === 3
                                  ? competitions[activeIndex]?.periodEnd?.slice(11, 16)
                                  : el?.id === 2
                                    ? `${competitions[activeIndex]?.periodStart?.slice(
                                        8,
                                        10,
                                      )}.${competitions[activeIndex]?.periodStart?.slice(
                                        5,
                                        7,
                                      )}.${competitions[activeIndex]?.periodStart?.slice(2, 4)}`
                                    : `${competitions[activeIndex]?.periodEnd?.slice(
                                        8,
                                        10,
                                      )}.${competitions[activeIndex]?.periodEnd?.slice(
                                        5,
                                        7,
                                      )}.${competitions[activeIndex]?.periodEnd?.slice(2, 4)}`}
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

            <div style={{ marginBottom: px(10) }}>
              <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>Организаторы</p>
              {competitions && <TruncatedComponent text={competitions[activeIndex]?.sponsors} />}
              {/* {competitions && (
              <TruncatedText
                data={{
                  textBefore:
                    competitions[activeIndex]?.sponsors &&
                    `${competitions[activeIndex]?.sponsors?.replace('\n', '&#10;')?.slice(0, 75)}`,
                  textAfter: competitions[activeIndex]?.sponsors.replace('\n', '&#10;'),
                  lines: 3,
                  textLength: 75,
                }}
                className="break-words"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  fontWeight: 400,
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'break-word',
                }}
              />
            )} */}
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
                  {competitions &&
                    competitions[activeIndex]?.tournamentType.map(item => (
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
                  {competitions &&
                    competitions[activeIndex]?.participantsType.map(item => (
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
                  {competitions &&
                    competitions[activeIndex]?.standings.map(item => (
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
                  {competitions &&
                    competitions[activeIndex]?.discipline.map(item => (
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
                  {competitions &&
                    competitions[activeIndex]?.direction.map(item => (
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
                  {competitions &&
                    competitions[activeIndex]?.fishType.map(item => (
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

            <div style={{ marginBottom: px(10) }}>
              <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                Количество участников
              </p>
              {competitions && (
                <TruncatedComponent text={competitions[activeIndex]?.perticipantsNumber} />
              )}
              {/* {competitions && (
              <TruncatedText
                data={{
                  textBefore:
                    competitions[activeIndex]?.perticipantsNumber &&
                    `${competitions[activeIndex]?.perticipantsNumber
                      ?.replace('\n', '&#10;')
                      ?.slice(0, 75)}`,
                  textAfter: competitions[activeIndex]?.perticipantsNumber.replace('\n', '&#10;'),
                  lines: 3,
                  textLength: 75,
                }}
                className="break-words"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  fontWeight: 400,
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'break-word',
                }}
              />
            )} */}
            </div>

            <div style={{ marginBottom: px(10) }}>
              <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>
                Старт регистрации
              </p>
              <p
                style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400, gap: px(9) }}
                className="flex"
              >
                <span>
                  {competitions && competitions[activeIndex]?.registrationStart?.slice(11, 16)}
                </span>
                <span>
                  {`${competitions && competitions[activeIndex]?.registrationStart?.slice(8, 10)}.${
                    competitions && competitions[activeIndex]?.periodStart?.slice(5, 7)
                  }.${competitions && competitions[activeIndex]?.periodStart?.slice(2, 4)}`}
                </span>
                <span>по МСК</span>
              </p>
            </div>

            <div style={{ marginBottom: px(10) }}>
              <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>Призовой фонд</p>
              {competitions && <TruncatedComponent text={competitions[activeIndex]?.prizePool} />}
              {/* <TruncatedText
                data={{
                  textBefore:
                    competitions[activeIndex]?.prizePool &&
                    `${competitions[activeIndex]?.prizePool?.replace('\n', '&#10;')?.slice(0, 75)}`,
                  textAfter: competitions[activeIndex]?.prizePool.replace('\n', '&#10;'),
                  lines: 3,
                  textLength: 75,
                }}
                className="break-words"
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  fontWeight: 400,
                  whiteSpace: 'pre-wrap',
                  overflowWrap: 'break-word',
                }}
              /> */}
            </div>

            <div style={{ paddingBottom: px(20) }}>
              <p style={{ fontSize: px(20), lineHeight: px(26), fontWeight: 400 }}>Сумма взносов</p>
              {competitions && (
                <TruncatedComponent text={competitions[activeIndex]?.contributionsAmount} />
              )}
            </div>
          </div>

          <div style={{ paddingBottom: px(20) }}>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                fontWeight: 400,
                paddingLeft: px(15),
                marginBottom: px(10),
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
                      {competitions && (
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: competitions[activeIndex]?.participantsList.replace(
                              '\n',
                              '&#10;',
                            ),
                          }}
                        />
                      )}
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
                      {competitions && (
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: competitions[activeIndex]?.registrationProcedure.replace(
                              '\n',
                              '&#10;',
                            ),
                          }}
                        />
                      )}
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
                      {competitions && (
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: competitions[activeIndex]?.participationPayment.replace(
                              '\n',
                              '&#10;',
                            ),
                          }}
                        />
                      )}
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
                      {competitions && (
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: competitions[activeIndex]?.regulations.replace('\n', '&#10;'),
                          }}
                        />
                      )}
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
                      {competitions && (
                        <p
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                          }}
                          dangerouslySetInnerHTML={{
                            __html: competitions[activeIndex]?.program.replace('\n', '&#10;'),
                          }}
                        />
                      )}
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
                        {competitions && (
                          <TruncatedComponent text={competitions[activeIndex]?.rules[0]} />
                        )}
                        {/* {competitions && (
                        <TruncatedText
                          data={{
                            textBefore:
                              competitions[activeIndex]?.rules[0] &&
                              `${competitions[activeIndex]?.rules[0]
                                ?.replace('\n', '&#10;')
                                ?.slice(0, 75)}`,
                            textAfter: competitions[activeIndex]?.rules[0].replace('\n', '&#10;'),
                            lines: 3,
                            textLength: 75,
                          }}
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'break-word',
                          }}
                        />
                      )} */}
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
                        {competitions && (
                          <TruncatedComponent text={competitions[activeIndex]?.rules[1]} />
                        )}
                        {/* {competitions && (
                        <TruncatedText
                          data={{
                            textBefore:
                              competitions[activeIndex]?.rules[1] &&
                              `${competitions[activeIndex]?.rules[1]
                                ?.replace('\n', '&#10;')
                                ?.slice(0, 75)}`,
                            textAfter: competitions[activeIndex]?.rules[1].replace('\n', '&#10;'),
                            lines: 3,
                            textLength: 75,
                          }}
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'break-word',
                          }}
                        />
                      )} */}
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
                        {competitions && (
                          <TruncatedComponent text={competitions[activeIndex]?.rules[2]} />
                        )}
                        {/* {competitions && (
                        <TruncatedText
                          data={{
                            textBefore:
                              competitions[activeIndex]?.rules[2] &&
                              `${competitions[activeIndex]?.rules[2]
                                ?.replace('\n', '&#10;')
                                ?.slice(0, 75)}`,
                            textAfter: competitions[activeIndex]?.rules[2].replace('\n', '&#10;'),
                            lines: 3,
                            textLength: 75,
                          }}
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'break-word',
                          }}
                        />
                      )} */}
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
                        {competitions && (
                          <TruncatedComponent text={competitions[activeIndex]?.rules[3]} />
                        )}
                        {/* {competitions && (
                        <TruncatedText
                          data={{
                            textBefore:
                              competitions[activeIndex]?.rules[3] &&
                              `${competitions[activeIndex]?.rules[3]
                                ?.replace('\n', '&#10;')
                                ?.slice(0, 75)}`,
                            textAfter: competitions[activeIndex]?.rules[3].replace('\n', '&#10;'),
                            lines: 3,
                            textLength: 75,
                          }}
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'break-word',
                          }}
                        />
                      )} */}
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
                        {competitions && (
                          <TruncatedComponent text={competitions[activeIndex]?.rules[4]} />
                        )}
                        {/* {competitions && (
                        <TruncatedText
                          data={{
                            textBefore:
                              competitions[activeIndex]?.rules[4] &&
                              `${competitions[activeIndex]?.rules[4]
                                ?.replace('\n', '&#10;')
                                ?.slice(0, 75)}`,
                            textAfter: competitions[activeIndex]?.rules[4].replace('\n', '&#10;'),
                            lines: 3,
                            textLength: 75,
                          }}
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'break-word',
                          }}
                        />
                      )} */}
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
                        {competitions && (
                          <TruncatedComponent text={competitions[activeIndex]?.rules[5]} />
                        )}
                        {/* {competitions && (
                        <TruncatedText
                          data={{
                            textBefore:
                              competitions[activeIndex]?.rules[5] &&
                              `${competitions[activeIndex]?.rules[5]
                                ?.replace('\n', '&#10;')
                                ?.slice(0, 75)}`,
                            textAfter: competitions[activeIndex]?.rules[5].replace('\n', '&#10;'),
                            lines: 3,
                            textLength: 75,
                          }}
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'break-word',
                          }}
                        />
                      )} */}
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
                        {competitions && (
                          <TruncatedComponent text={competitions[activeIndex]?.rules[6]} />
                        )}
                        {/* {competitions && (
                        <TruncatedText
                          data={{
                            textBefore:
                              competitions[activeIndex]?.rules[6] &&
                              `${competitions[activeIndex]?.rules[6]
                                ?.replace('\n', '&#10;')
                                ?.slice(0, 75)}`,
                            textAfter: competitions[activeIndex]?.rules[6].replace('\n', '&#10;'),
                            lines: 3,
                            textLength: 75,
                          }}
                          className="break-words"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                            fontWeight: 400,
                            whiteSpace: 'pre-wrap',
                            overflowWrap: 'break-word',
                          }}
                        />
                      )} */}
                      </div>
                    </div>
                  ),
                },
              ]}
            />
            <div style={{ marginTop: px(20) }}>
              <Button
                style={{
                  width: '100%',
                  marginBottom: px(60),
                  background:
                    competitions && !competitions[activeIndex]?.isRegistrationOpen
                      ? '#FF0A0A'
                      : '#0A84FE',
                }}
                fontSize={20}
                lineHeight={26}
                height={60}
                borderRadius={0}
                disabled={competitions && !competitions[activeIndex]?.isRegistrationOpen}
                onClick={() =>
                  navigate('/competition/registration/team', {
                    state: { id, competitionId: competitions[activeIndex]?.id },
                  })
                }
              >
                {competitions && !competitions[activeIndex]?.isRegistrationOpen
                  ? 'Регистрация завершена'
                  : 'Зарегистрироваться'}
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
