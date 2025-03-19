/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable import/no-unresolved */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable no-shadow */
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import { addHours, addMinutes } from 'date-fns';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { createCompetitionEvent, updateCompetitionEvent } from '../../../../../actions/competition';
import { Button, LoaderComponent } from '../../../../../components';
import { px } from '../../../../../constants/Px';
import { authActiveIdSelector } from '../../../../../selectors/auth';
import { TypesIcon } from '../../../../../types/TypesIcon';
import {
  CircleButton,
  PeriodSetter,
  Picker,
  ScrollButtonsContainer,
  Textarea,
} from '../../../../shared';
import { CheckboxFieldGroup } from '../../../../shared/checkbox-field-group';
import { capitalizeFirstLetter } from '../../../../utils';
import { useCompetition } from '../../../hooks';
import { fromZonedTime, toZonedTime } from 'date-fns-tz';

export const InformationForm = ({ information: defaultInformation, onClose }) => {
  const dispatch = useDispatch();
  const activeId = useSelector(authActiveIdSelector);
  const [isLoading, setIsLoading] = useState(false);

  const { updateFunction: updateCompetition } = useCompetition();

  const {
    tournamentType,
    participantsType,
    periodStart,
    periodEnd,
    registrationStart,
    standings,
    discipline,
    direction,
    fishType,
    rules,
    registrationStartTimezone,
  } = defaultInformation || {};

  const [calendar, setCalendar] = useState(rules ? rules[0] : '');
  const [common, setCommon] = useState(rules ? rules[1] : '');
  const [registration, setRegistration] = useState(rules ? rules[2] : '');
  const [result, setResult] = useState(rules ? rules[3] : '');
  const [rank, setRank] = useState(rules ? rules[4] : '');
  const [rule, setRule] = useState(rules ? rules[5] : '');
  const [fall, setFall] = useState(rules ? rules[6] : '');
  const [start, setStart] = useState(periodStart);
  const [end, setEnd] = useState(periodEnd);
  const defaultRegistrationStart = addHours(
    addHours(registrationStart, Number(registrationStartTimezone)),
    3,
  );

  console.log('defaultRegistrationStart', defaultRegistrationStart.toISOString());

  const [startReg, setStartReg] = useState(defaultRegistrationStart.toISOString());
  const [enabled, setEnabled] = useState(false);
  const [showTimeZone, setShowTimeZone] = useState(false);

  const [dataForRequest, setDataForRequest] = useState({
    placeDescription: '',
    sponsors: '',
    perticipantsNumber: '',
    prizePool: '',
    contributionsAmount: '',
    participantsList: '',
    registrationProcedure: '',
    participationPayment: '',
    regulations: '',
    program: '',
    periodStart: '',
    periodEnd: '',
    registrationStartTimezone: '',
    registrationStart: '',
    tournamentType: [],
    participantsType: [],
    standings: [],
    discipline: [],
    direction: [],
    fishType: [],
    rules: ['', '', '', '', '', '', ''],
  });

  const setFields = field => {
    setDataForRequest(prevDataForRequest => ({
      ...prevDataForRequest,
      ...field,
    }));
  };

  useEffect(() => {
    setFields({ periodEnd: end });
  }, [end]);

  useEffect(() => {
    setFields({ periodStart: start });
  }, [start]);

  useEffect(() => {
    console.log('startReg', startReg);

    setFields({ registrationStart: startReg });
  }, [startReg]);

  useEffect(() => {
    if (defaultInformation) {
      setDataForRequest({ ...defaultInformation });
    }
  }, [defaultInformation]);

  useEffect(() => {
    if (
      dataForRequest.placeDescription === '' &&
      dataForRequest.sponsors === '' &&
      dataForRequest.perticipantsNumber === '' &&
      dataForRequest.prizePool === '' &&
      dataForRequest.contributionsAmount === '' &&
      dataForRequest.participantsList === '' &&
      dataForRequest.registrationProcedure === '' &&
      dataForRequest.participationPayment === '' &&
      dataForRequest.regulations === '' &&
      dataForRequest.program === '' &&
      JSON.stringify([calendar, common, registration, result, rank, rule, fall]) ===
        JSON.stringify(['', '', '', '', '', '', ''])
    )
      setEnabled(false);
    else setEnabled(true);
  }, [dataForRequest, calendar, common, registration, result, rank, rule, fall]);

  return (
    <>
      {isLoading && <LoaderComponent />}
      <div
        className="container w-full"
        style={{
          paddingBottom: px(80),
          paddingTop: px(80),
        }}
      >
        <div style={{ marginBottom: px(16) }}>
          <p style={{ fontSize: px(32), lineHeight: px(43), marginBottom: px(5) }}>Информация</p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }}>
            Работа с сервисом будет еще удобнее, если Вы заполните все формы
          </p>
        </div>
        <Textarea
          textareaHight={px(90)}
          placeholder="Введите текст"
          title="Место проведения"
          style={{
            height: px(130),
            marginBottom: px(14),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.placeDescription}
          onChange={placeDescription =>
            setFields({ placeDescription: capitalizeFirstLetter(placeDescription) })
          }
        />
        <div>
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
              opacity: 0.5,
              fontWeight: 400,
              paddingLeft: px(18),
            }}
          >
            Период проведения
          </p>
          <PeriodSetter start={start} end={end} onChangeStart={setStart} onChangeEnd={setEnd} />
        </div>

        <Textarea
          placeholder="Введите текст"
          title="Организаторы"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.sponsors}
          onChange={sponsors => setFields({ sponsors: capitalizeFirstLetter(sponsors) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Количество участников"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(14),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.perticipantsNumber}
          onChange={perticipantsNumber =>
            setFields({ perticipantsNumber: capitalizeFirstLetter(perticipantsNumber) })
          }
        />
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            opacity: 0.5,
            fontWeight: 400,
            paddingLeft: px(18),
          }}
        >
          Старт регистрации
        </p>
        <div className="flex justify-between">
          <PeriodSetter
            start={startReg}
            onChangeStart={value => {
              console.log('value', value);

              const timezoneStr =
                dataForRequest?.registrationStartTimezone ?? registrationStartTimezone ?? '0';
              const timezoneNumber = Number(timezoneStr);

              const start = addHours(value, -timezoneNumber - 3);

              setStartReg(start.toISOString());
            }}
          />
          <div style={{ marginBottom: px(19) }}>
            <div
              style={{
                gap: px(14),
              }}
              className="flex"
            >
              <div className="flex flex-col">
                <p
                  style={{
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                  className="font-normal opacity-50"
                >
                  Часовой пояс
                </p>
                <div
                  style={{
                    gap: px(10),
                  }}
                  className="flex flex-row"
                >
                  <div>
                    <p
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                        paddingBottom: px(13),
                      }}
                      className="font-normal  opacity-50"
                    >
                      Время
                    </p>
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                      className="font-normal text-black"
                      aria-hidden
                    >
                      МСК
                    </p>
                    <hr
                      className="text-black opacity-30"
                      style={{
                        marginTop: px(5),
                      }}
                    />
                  </div>
                  <div>
                    <p
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                        height: px(33),
                        paddingBottom: px(13),
                      }}
                      className="font-normal  opacity-50"
                    />
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                        width: px(77),
                      }}
                      className="font-normal text-black"
                      aria-hidden
                      onClick={() => setShowTimeZone(true)}
                    >
                      {dataForRequest?.registrationStartTimezone || '+ 0'}
                    </p>
                    <hr
                      className="text-black opacity-30"
                      style={{
                        marginTop: px(5),
                      }}
                    />
                  </div>
                  <Picker
                    singleItem
                    title="Часовой пояс"
                    show={showTimeZone}
                    onClose={() => setShowTimeZone(false)}
                    data={{
                      registrationStartTimezone: [
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0-1',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0-\u00A0\u00A0\u00A0',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+1',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+2',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+3',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+4',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+5',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+6',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+7',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+8',
                        'МСК\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0\u00A0+9',
                      ],
                    }}
                    onChange={({ registrationStartTimezone }) =>
                      setFields({
                        registrationStartTimezone: registrationStartTimezone
                          ?.replace('\u00A0', '')
                          .replace('МСК', '')
                          .trim(),
                      })
                    }
                    value={registrationStartTimezone || '+ 0'}
                    button
                    isLine
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        <Textarea
          placeholder="Введите текст"
          title="Призовой фонд"
          textareaHight={px(290)}
          style={{
            height: px(330),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.prizePool}
          onChange={prizePool => setFields({ prizePool: capitalizeFirstLetter(prizePool) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Сумма взносов"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.contributionsAmount}
          onChange={contributionsAmount =>
            setFields({ contributionsAmount: capitalizeFirstLetter(contributionsAmount) })
          }
        />
        <Textarea
          placeholder="Введите текст"
          title="Список участников"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.participantsList}
          onChange={participantsList =>
            setFields({ participantsList: capitalizeFirstLetter(participantsList) })
          }
        />
        <Textarea
          placeholder="Введите текст"
          title="Порядок регистрации"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.registrationProcedure}
          onChange={registrationProcedure =>
            setFields({ registrationProcedure: capitalizeFirstLetter(registrationProcedure) })
          }
        />
        <Textarea
          placeholder="Введите текст"
          title="Оплата участия"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.participationPayment}
          onChange={participationPayment =>
            setFields({ participationPayment: capitalizeFirstLetter(participationPayment) })
          }
        />
        <Textarea
          placeholder="Введите текст"
          title="Регламент"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.regulations}
          onChange={regulations => setFields({ regulations: capitalizeFirstLetter(regulations) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Программа"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(40),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.program}
          onChange={program => setFields({ program: capitalizeFirstLetter(program) })}
        />
        <div style={{ marginBottom: px(16) }}>
          <p style={{ fontSize: px(32), lineHeight: px(43) }}>Фильтры</p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }}>Характеристики</p>
        </div>

        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Вид турнира"
            items={[
              { label: 'Коммерческий', value: 'Коммерческий' },
              { label: 'Рейтинговый', value: 'Рейтинговый' },
              { label: 'Любительский', value: 'Любительский' },
              { label: 'Профессиональный', value: 'Профессиональный' },
            ]}
            value={tournamentType}
            onChange={tournamentType => setFields({ tournamentType })}
          />
        </div>
        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Тип участников"
            items={[
              { label: 'Все желающие', value: 'Все желающие' },
              { label: 'Молодежный', value: 'Молодежный' },
              { label: 'Детский', value: 'Детский' },
              { label: 'Женский', value: 'Женский' },
              { label: 'Мужской', value: 'Мужской' },
            ]}
            value={participantsType}
            onChange={participantsType => setFields({ participantsType })}
          />
        </div>

        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Зачет"
            items={[
              { label: 'Личный', value: 'Личный' },
              { label: 'Командный', value: 'Командный' },
              { label: 'Лично-командный', value: 'Лично-командный' },
            ]}
            value={standings}
            onChange={standings => setFields({ standings })}
          />
        </div>

        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Дисциплина"
            items={[
              { id: 1, label: 'Карпфишинг', value: 'Карпфишинг' },
              { id: 2, label: 'Ловля форели', value: 'Ловля форели' },
              { id: 3, label: 'Фидер. Донка', value: 'Фидер. Донка' },
              { id: 4, label: 'Матч', value: 'Матч' },
              { id: 5, label: 'Поплавок', value: 'Поплавок' },
              { id: 6, label: 'Спиннинг с берега', value: 'Спиннинг с берега' },
              { id: 7, label: 'Спиннинг с лодок', value: 'Спиннинг с лодок' },
              { id: 8, label: 'Троллинг', value: 'Троллинг' },
              { id: 9, label: 'Джиг', value: 'Джиг' },
              { id: 10, label: 'Квок', value: 'Квок' },
              { id: 11, label: 'На живца', value: 'На живца' },
              { id: 12, label: 'Нахлыст', value: 'Нахлыст' },
              { id: 13, label: 'Тенкара', value: 'Тенкара' },
              { id: 14, label: 'Херабуна', value: 'Херабуна' },
              { id: 15, label: 'Танаго', value: 'Танаго' },
              { id: 16, label: 'Подводная охота', value: 'Подводная охота' },
            ]}
            value={discipline}
            onChange={discipline => setFields({ discipline })}
          />
        </div>

        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Направление"
            items={[
              { id: 1, label: 'Платная', value: 'Платная' },
              { id: 2, label: 'Трофейная (от 20 кг)', value: 'Трофейная (от 20 кг )' },
              { id: 3, label: 'Зимняя со льда', value: 'Зимняя со льда' },
              { id: 6, label: 'В городе', value: 'В городе' },
              { id: 6, label: 'Дикие места', value: 'Дикие места' },
              { id: 6, label: 'На реках с берега', value: 'На реках с берега' },
              { id: 6, label: 'На реках с лодки', value: 'На реках с лодки' },
              { id: 6, label: 'На озерах с берега', value: 'На озерах с берега' },
              { id: 6, label: 'На озерах с лодки', value: 'На озерах с лодки' },
              { id: 6, label: 'Морская с пляжа', value: 'Морская с пляжа' },
              { id: 6, label: 'Морская в море', value: 'Морская в море' },
              { id: 6, label: 'На затонувших судах', value: 'На затонувших судах' },
              { id: 6, label: 'Морская на рифах', value: 'Морская на рифах' },
            ]}
            value={direction}
            onChange={direction => setFields({ direction })}
          />
        </div>

        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Виды рыб"
            items={[
              { id: 1, label: 'Карп', value: 'Карп' },
              { id: 2, label: 'Сазан', value: 'Сазан' },
              { id: 3, label: 'Белый амур', value: 'Белый амур' },
              { id: 4, label: 'Черный амур', value: 'Черный амур' },
              { id: 5, label: 'Сом обыковенный', value: 'Сом обыковенный' },
              { id: 6, label: 'Сом канальный', value: 'Сом канальный' },
              { id: 7, label: 'Толстолобик', value: 'Толстолобик' },
              { id: 8, label: 'Форель радужная', value: 'Форель радужная' },
              { id: 9, label: 'Форель золотая', value: 'Форель золотая' },
              { id: 10, label: 'Щука', value: 'Щука' },
              { id: 11, label: 'Осетр', value: 'Осетр' },
              { id: 12, label: 'Белуга', value: 'Белуга' },
              { id: 13, label: 'Линь', value: 'Линь' },
              { id: 14, label: 'Сиг', value: 'Сиг' },
              { id: 15, label: 'Судак', value: 'Судак' },
              { id: 16, label: 'Карась', value: 'Карась' },
              { id: 17, label: 'Окунь', value: 'Окунь' },
              { id: 18, label: 'Жерех', value: 'Жерех' },
              { id: 19, label: 'Лещ', value: 'Лещ' },
              { id: 20, label: 'Хариус европейский', value: 'Хариус европейский' },
              { id: 21, label: 'Таймень', value: 'Таймень' },
              { id: 22, label: 'Налим', value: 'Налим' },
              { id: 23, label: 'Язь', value: 'Язь' },
              { id: 24, label: 'Нельма', value: 'Нельма' },
              { id: 25, label: 'Плотва', value: 'Плотва' },
              { id: 26, label: 'Муксун', value: 'Муксун' },
              { id: 27, label: 'Пелядь', value: 'Пелядь' },
              { id: 28, label: 'Красноперка', value: 'Красноперка' },
              { id: 29, label: 'Морской карась', value: 'Морской карась' },
              { id: 30, label: 'Каранакс', value: 'Каранакс' },
              { id: 31, label: 'Марлин', value: 'Марлин' },
              { id: 32, label: 'Желтохвост', value: 'Желтохвост' },
              { id: 33, label: 'Ваху', value: 'Ваху' },
              { id: 34, label: 'Корифена (махи-махи)', value: 'Корифена (махи-махи)' },
              { id: 35, label: 'Луциан-кубера', value: 'Луциан-кубера' },
              { id: 36, label: 'Красный луциан', value: 'Красный луциан' },
              { id: 37, label: 'Снук', value: 'Снук' },
              { id: 38, label: 'Пермит', value: 'Пермит' },
              { id: 39, label: 'Тунец', value: 'Тунец' },
              { id: 40, label: 'Камбала', value: 'Камбала' },
              { id: 41, label: 'Кобия', value: 'Кобия' },
              { id: 42, label: 'Королевская макрель', value: 'Королевская макрель' },
              { id: 43, label: 'Горбыль', value: 'Горбыль' },
              { id: 44, label: 'Амберджек', value: 'Амберджек' },
              { id: 45, label: 'Рыба-петух', value: 'Рыба-петух' },
              { id: 46, label: 'Желтопёрый групер', value: 'Желтопёрый групер' },
              { id: 47, label: 'Парусник', value: 'Парусник' },
              { id: 48, label: 'Пятнистая форель', value: 'Пятнистая форель' },
              { id: 49, label: 'Барракуда', value: 'Барракуда' },
              { id: 50, label: 'Бонито', value: 'Бонито' },
              { id: 51, label: 'Спинорог', value: 'Спинорог' },
              { id: 52, label: 'Черноперая акула', value: 'Черноперая акула' },
            ]}
            value={fishType}
            onChange={fishType => setFields({ fishType })}
          />
        </div>

        <div style={{ marginBottom: px(20) }}>
          <p style={{ fontSize: px(32), lineHeight: px(32) }}>Условия</p>
          <p style={{ fontSize: px(32), lineHeight: px(32), marginBottom: px(6) }}>и правила</p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }}>
            Работа с сервисом будет еще удобнее, если Вы заполните все формы
          </p>
        </div>
        <Textarea
          placeholder="Введите текст"
          title="1. Календарь"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={calendar}
          onChange={calendar => setCalendar(capitalizeFirstLetter(calendar))}
        />
        <Textarea
          placeholder="Введите текст"
          title="2. Основные положения"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={common}
          onChange={common => setCommon(capitalizeFirstLetter(common))}
        />
        <Textarea
          placeholder="Введите текст"
          title="3. Регистрация. Взносы …"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={registration}
          onChange={registration => setRegistration(capitalizeFirstLetter(registration))}
        />
        <Textarea
          placeholder="Введите текст"
          title="4. Результаты"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={result}
          onChange={result => setResult(capitalizeFirstLetter(result))}
        />
        <Textarea
          placeholder="Введите текст"
          title="5. Рейтинг команд"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={rank}
          onChange={rank => setRank(capitalizeFirstLetter(rank))}
        />
        <Textarea
          placeholder="Введите текст"
          title="6. Основные правила"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={rule}
          onChange={rule => setRule(capitalizeFirstLetter(rule))}
        />
        <Textarea
          placeholder="Введите текст"
          title="7. Нарушения правил"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(40),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={fall}
          onChange={fall => setFall(capitalizeFirstLetter(fall))}
        />

        <Button
          style={{ width: '100%' }}
          fontSize={20}
          lineHeight={26}
          height={60}
          borderRadius={0}
          /* disabled={loading} */
          onClick={async () => {
            setIsLoading(true);
            // eslint-disable-next-line unicorn/prefer-ternary
            if (defaultInformation) {
              await dispatch(
                updateCompetitionEvent({
                  data: {
                    ...dataForRequest,
                    rules: [calendar, common, registration, result, rank, rule, fall],
                  },
                  id: defaultInformation.id,
                }),
              );
            } else {
              await dispatch(
                createCompetitionEvent({
                  // eslint-disable-next-line unicorn/no-useless-spread
                  ...{
                    ...dataForRequest,
                    rules: [calendar, common, registration, result, rank, rule, fall],
                  },
                  cabinetId: activeId,
                }),
              );
            }
            await updateCompetition();
            setIsLoading(false);
            onClose();
          }}
        >
          Сохранить
        </Button>
        <ScrollButtonsContainer>
          <CircleButton
            onClick={() => {
              setFields({ placeDescription: '' });
              setFields({ perticipantsNumber: '' });
              setFields({ prizePool: '' });
              setFields({ participationPayment: '' });
              setFields({ regulations: '' });
              setFields({ program: '' });
              setFields({ registrationProcedure: '' });
              setFields({ participantsList: '' });
              setFields({ sponsors: '' });
              setFields({ contributionsAmount: '' });
              setCalendar('');
              setCommon('');
              setRegistration('');
              setResult('');
              setRank('');
              setRule('');
              setFall('');
            }}
            icon={{
              type: TypesIcon.ROUNDEDRETURN,
              viewBox: '0 0 28.451 26.164',
              width: px(28.451),
              height: px(26.164),
            }}
          />
        </ScrollButtonsContainer>
      </div>
    </>
  );
};

export default InformationForm;
