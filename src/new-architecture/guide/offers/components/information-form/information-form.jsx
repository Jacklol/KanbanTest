/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable import/no-unresolved */
/* eslint-disable react/jsx-no-useless-fragment */
/* eslint-disable no-shadow */
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { createGuideOffer, updateGuideOffer } from '../../../../../actions/guide';
import { Button, LoaderComponent } from '../../../../../components';
import { StyledInput } from '../../../../../components/styled-input';
import { AreaAndDistrictOptions } from '../../../../../constants/Component';
import { px } from '../../../../../constants/Px';
import { authActiveIdSelector } from '../../../../../selectors/auth';
import { TypesIcon } from '../../../../../types/TypesIcon';
import {
  CircleButton,
  PeriodSetter,
  PickerInput,
  ScrollButtonsContainer,
  Textarea,
} from '../../../../shared';
import { CheckboxFieldGroup } from '../../../../shared/checkbox-field-group';
import { capitalizeFirstLetter } from '../../../../utils';
import { useGuide } from '../../../hooks';

export const InformationForm = ({ information: defaultInformation, onClose }) => {
  const dispatch = useDispatch();
  const activeId = useSelector(authActiveIdSelector);
  const [geo, setGeo] = useState(defaultInformation?.geolocation || [{}]);
  const [cost, showCost] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const addGeo = () => {
    const newGeo = [...geo, {}];
    setGeo(newGeo);
  };

  const { updateFunction: updateGuide } = useGuide();

  const {
    country,
    region,
    district,
    location,
    sportsAchivments,
    prices,
    teaching,
    equipment,
    program,
    tournamentType,
    participantsType,
    periodStart,
    periodEnd,
    payment,
    standing,
    discipline,
    direction,
    fishType,
    rules,
    boat,
    accomodation,
    service,
    participantsNumber,
    pricePerHour,
    terms,
  } = defaultInformation || {};

  const [start, setStart] = useState(periodStart);
  const [end, setEnd] = useState(periodEnd);
  const [enabled, setEnabled] = useState(false);

  const [dataForRequest, setDataForRequest] = useState({
    location: '',
    organizers: '',
    participantsNumber: '',
    languageKnowledge: '',
    sportsAchivments: '',
    prices: '',
    teaching: '',
    boat: '',
    equipment: '',
    program: '',
    periodStart: '',
    periodEnd: '',
    payment: '',
    pricePerHour: 0,
    accomodation: '',
    terms: '',
    tournamentType: [],
    participantsType: [],
    standing: [],
    discipline: [],
    direction: [],
    fishType: [],
    service: [],
    isBookingOpen: false,
  });

  const setFields = field => {
    setDataForRequest(prevDataForRequest => ({
      ...prevDataForRequest,
      ...field,
    }));
  };

  const optionAreaDistrictFilter = (id, country) => {
    if (country === '') {
      return [];
    }
    return id === 2 && country === 'Россия'
      ? AreaAndDistrictOptions.russiaDistricts
      : id === 3 && country === 'Россия'
        ? AreaAndDistrictOptions.regionsAndAreas[dataForRequest.region] || []
        : id === 3 && country === 'Беларусь'
          ? AreaAndDistrictOptions.belarusAreas
          : AreaAndDistrictOptions.kazachstanAreas;
  };

  useEffect(() => {
    setFields({ periodEnd: end });
  }, [end]);

  useEffect(() => {
    setFields({ periodStart: start });
  }, [start]);

  useEffect(() => {
    if (defaultInformation) {
      setDataForRequest({ ...defaultInformation });
    }
  }, [defaultInformation]);

  useEffect(() => {
    if (
      dataForRequest.location === '' &&
      dataForRequest.organizers === '' &&
      dataForRequest.participantsNumber === '' &&
      dataForRequest.languageKnowledge === '' &&
      dataForRequest.accomodation === '' &&
      dataForRequest.prices === '' &&
      dataForRequest.sportsAchivments === '' &&
      dataForRequest.payment === '' &&
      dataForRequest.terms === '' &&
      dataForRequest.boat === '' &&
      dataForRequest.equipment === '' &&
      dataForRequest.teaching === '' &&
      dataForRequest.program === ''
    )
      setEnabled(false);
    else setEnabled(true);
  }, [dataForRequest]);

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
          <p style={{ fontSize: px(32), lineHeight: px(43) }}>Информация</p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }}>
            Работа с сервисом будет еще удобнее, если Вы заполните все формы
          </p>
        </div>
        <div style={{ marginBottom: px(10) }}>
          <StyledInput
            isBorder
            id={1}
            country={dataForRequest.country || 'Россия'}
            value={dataForRequest.country}
            onChange={e => setFields({ country: e.target.value })}
            options={['Россия', 'Беларусь', 'Казахстан']}
            title="Страна"
            textOpacity={50}
            placeholder="Выбор из списка"
            placeholderOpacity
          />
        </div>
        <div style={{ marginBottom: px(10), maxWidth:px(290) }}>
          <StyledInput
            isBorder
            id={2}
            country={dataForRequest.country || 'Россия'}
            value={dataForRequest.region}
            onChange={e => setFields({ region: e.target.value })}
            options={optionAreaDistrictFilter(2, dataForRequest.country)}
            title="Регион"
            textOpacity={50}
            placeholder="Выбор из списка"
            placeholderOpacity
            disabled={
              dataForRequest.country === 'Беларусь' ||
              dataForRequest.country === 'Казахстан' ||
              !dataForRequest.country
            }
          />
        </div>
        <div style={{ marginBottom: px(10) }}>
          <StyledInput
            isBorder
            id={3}
            country={dataForRequest.country || 'Россия'}
            value={dataForRequest.district}
            onChange={e => setFields({ district: e.target.value })}
            options={optionAreaDistrictFilter(3, dataForRequest.country)}
            title="Область"
            textOpacity={50}
            placeholder="Выбор из списка"
            placeholderOpacity
            disabled={
              !dataForRequest.country ||
              (dataForRequest.country === 'Россия' && !dataForRequest.region)
            }
          />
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
          value={dataForRequest.location}
          onChange={location => setFields({ location: capitalizeFirstLetter(location) })}
        />
        <div className="flex flex-col" style={{ gap: px(10) }}>
          {geo?.map((item, index) => (
            <StyledInput
              // eslint-disable-next-line react/no-array-index-key
              key={`geo-${index}`}
              isBorder
              id={12}
              marginBottom={px(10)}
              value={geo[index].coordinates}
              onChange={e => {
                const text = e.target.value;
                setGeo(prevGeo => [
                  ...prevGeo.slice(0, index),
                  { ...prevGeo[index], coordinates: text },
                  ...prevGeo.slice(index + 1),
                ]);
              }}
              title="Геолокация. Места игр"
              textOpacity={50}
              placeholder="Прикрепить"
              placeholderOpacity
              bluePlaceholder
            />
          ))}
        </div>
        <p
          aria-hidden
          onClick={addGeo}
          style={{
            marginTop: px(40),
            marginBottom: px(18),
            fontSize: px(20),
            lineHeight: px(26),
            fontWeight: 400,
            paddingLeft: px(18),
            color: '#0A84FE',
          }}
        >
          Добавить Геолокацию
        </p>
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
          value={dataForRequest.organizers}
          onChange={organizers => setFields({ organizers: capitalizeFirstLetter(organizers) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Количество участников"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.participantsNumber}
          onChange={participantsNumber =>
            setFields({ participantsNumber: capitalizeFirstLetter(participantsNumber) })
          }
        />
        <Textarea
          placeholder="Введите текст"
          title="Знания языков"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.languageKnowledge}
          onChange={languageKnowledge =>
            setFields({ languageKnowledge: capitalizeFirstLetter(languageKnowledge) })
          }
        />
        <Textarea
          placeholder="Введите текст"
          title="Спортивные достижения"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.sportsAchivments}
          onChange={sportsAchivments =>
            setFields({ sportsAchivments: capitalizeFirstLetter(sportsAchivments) })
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
              marginBottom: px(17),
            }}
          >
            Стоимость. Расценки
          </p>
          <div className="flex items-center justify-between" style={{ marginBottom: px(17) }}>
            <span style={{ fontSize: px(15), lineHeight: px(20), fontWeight: 400 }}>1 час</span>
            <span
              aria-hidden
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                fontWeight: 400,
                color: dataForRequest.pricePerHour === 0 ? 'black' : '#0A84FE',
              }}
              onClick={() => showCost(true)}
            >
              {dataForRequest.pricePerHour}
            </span>
            <PickerInput
              singleItem
              title="Стоимость. Цена"
              show={cost}
              onClose={() => showCost(false)}
              onChange={pricePerHour => setFields({ pricePerHour: +pricePerHour })}
              value={dataForRequest.pricePerHour}
              button
              isLine
            />
          </div>
        </div>
        <Textarea
          placeholder="Введите текст"
          title="Расценки"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.prices}
          onChange={prices => setFields({ prices: capitalizeFirstLetter(prices) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Обучение"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.teaching}
          onChange={teaching => setFields({ teaching: capitalizeFirstLetter(teaching) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Лодка"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.boat}
          onChange={boat => setFields({ boat: capitalizeFirstLetter(boat) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Оборудование"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.equipment}
          onChange={equipment => setFields({ equipment: capitalizeFirstLetter(equipment) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Размещение"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.accomodation}
          onChange={accomodation =>
            setFields({ accomodation: capitalizeFirstLetter(accomodation) })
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
          value={dataForRequest.payment}
          onChange={payment => setFields({ payment: capitalizeFirstLetter(payment) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Программа"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(10),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.program}
          onChange={program => setFields({ program: capitalizeFirstLetter(program) })}
        />
        <Textarea
          placeholder="Введите текст"
          title="Условия и правила"
          textareaHight={px(90)}
          style={{
            height: px(130),
            marginBottom: px(40),
            paddingTop: px(4),
            paddingLeft: px(18),
            paddingRight: px(18),
          }}
          value={dataForRequest.terms}
          onChange={terms => setFields({ terms: capitalizeFirstLetter(terms) })}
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
            value={standing}
            onChange={standing => setFields({ standing })}
          />
        </div>

        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Дисциплина"
            items={[
              { id: 1, label: 'Карпфишинг', value: 'Карпфишинг' },
              { id: 2, label: 'Ловля форели', value: 'Ловля форели' },
              { id: 3, label: 'Фидер. Донка ', value: 'Фидер. Донка' },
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
              { id: 4, label: 'В городе', value: 'В городе' },
              { id: 5, label: 'Дикие места', value: 'Дикие места' },
              { id: 6, label: 'На реках с берега', value: 'На реках с берега' },
              { id: 7, label: 'На реках с лодки', value: 'На реках с лодки' },
              { id: 8, label: 'На озерах с берега', value: 'На озерах с берега' },
              { id: 9, label: 'На озерах с лодки', value: 'На озерах с лодки' },
              { id: 10, label: 'Морская с пляжа', value: 'Морская с пляжа' },
              { id: 11, label: 'Морская в море', value: 'Морская в море' },
              { id: 12, label: 'На затонувших судах', value: 'На затонувших судах' },
              { id: 13, label: 'Морская на рифах', value: 'Морская на рифах' },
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

        <div style={{ marginBottom: px(40) }}>
          <CheckboxFieldGroup
            multiple
            title="Услуги"
            items={[
              { label: 'Проживание', value: 'Проживание' },
              { label: 'Обучение', value: 'Обучение' },
              { label: 'Машина', value: 'Машина' },
              { label: 'Оборудование', value: 'Оборудование' },
              { label: 'Аренда снастей', value: 'Аренда снастей' },
              { label: 'Что-то еще', value: 'Что-то еще' },
            ]}
            value={service}
            onChange={service => setFields({ service })}
          />
        </div>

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
                updateGuideOffer({
                  data: {
                    ...dataForRequest,
                    geolocation: geo,
                  },
                  id: defaultInformation.id,
                }),
              );
            } else {
              await dispatch(
                createGuideOffer({
                  // eslint-disable-next-line unicorn/no-useless-spread
                  ...{
                    ...dataForRequest,
                    geolocation: geo,
                  },
                  guideId: activeId,
                }),
              );
            }
            await updateGuide();
            onClose();
          }}
        >
          Сохранить
        </Button>
        <ScrollButtonsContainer>
          <CircleButton
            onClick={() => {
              setFields({
                location: '',
                participantsNumber: '',
                languageKnowledge: '',
                boat: '',
                equipment: '',
                program: '',
                teaching: '',
                prices: '',
                organizers: '',
                sportsAchivments: '',
                payment: '',
                terms: '',
                accomodation: '',
              });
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
