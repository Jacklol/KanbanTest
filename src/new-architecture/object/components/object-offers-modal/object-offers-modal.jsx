import React, { useEffect, useMemo, useState } from 'react';

import bannerPlaceholder from '../../../../assets/images/banner-placeholder.png';
import offersBackground from '../../../../assets/images/offers-bg.png';
import { Icon } from '../../../../components/Icon';
import { Slider } from '../../../../components/slider';
import { TypesIcon } from '../../../../types/TypesIcon';
import { sortOptions } from '../../../constants/sort-options';
import {
  AlcoveIcon,
  AwningIcon,
  BathIcon,
  CageIcon,
  CanopyIcon,
  CottageIcon,
  DinghyIcon,
  FishingRodIcon,
  FishMatIcon,
  FloatIcon,
  FreeZoneIcon,
  GrillIcon,
  HotelIcon,
  HouseIcon,
  IceIcon,
  InstructorIcon,
  LandingNetIcon,
  LureIcon,
  ShoreIcon,
  SpinningIcon,
} from '../../../profile/offers/components/fishing-menu/components/sector/icons';
import { BoatIcon } from '../../../profile/offers/components/fishing-menu/components/sector/icons/boat';
import { Dropdown, Modal } from '../../../shared';
import { px } from '../../../utils';
import { useObject } from '../../hooks';
import {
  FieldGroupView,
  ObjectOffersIcons,
  ObjectOffersSectors,
  ObjectOffersTariffСards,
  SortModal,
} from './components';

export const ObjectOffersModal = ({ setShowSearch, show, onClose, title, eventType }) => {
  useEffect(() => {
    if (show) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }
    return () => document.documentElement.classList.remove('lock');
  }, [show]);

  const [eyeOpen, setEyeOpen] = useState(true);
  const [sortOption, setSortOption] = useState(sortOptions[0]);
  const [showSortModal, setShowSortModal] = useState(false);
  const [currentSector, setCurrentSector] = useState();

  console.log('CURRENT SECTOR', currentSector);
  const {
    data: { locations, object, selectedLocation },
    setData: setObject,
  } = useObject();

  const locationsSelector = useMemo(
    () => locations?.filter(location => location?.type === eventType),
    [locations, eventType],
  );
  console.log(eventType);
  const { sections: sectors } = selectedLocation || '';
  const sortedSectors = useMemo(
    () => sectors?.sort(sortOption?.cb),
    [sortOption, selectedLocation],
  );
  const icons = useMemo(
    () => [
      eventType === 'FISHING' && {
        element: (
          <ShoreIcon
            style={{
              width: px(31),
              height: px(29),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <CottageIcon
            style={{
              width: px(40),
              height: px(27),
              color: '#FFFFFF',
            }}
          />
        ),
        active: currentSector?.objects?.includes('cottage'),
      },
      {
        element: (
          <BathIcon
            style={{
              width: px(36),
              height: px(33),
              color: '#FFFFFF',
            }}
          />
        ),
        active: currentSector?.objects?.includes('bath'),
      },
      {
        element: (
          <AwningIcon
            style={{
              width: px(33),
              height: px(28),
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          currentSector?.objects?.includes('safari') ||
          currentSector?.objects?.includes('safariTent'),
      },
      {
        element: (
          <HouseIcon
            style={{
              width: px(27),
              height: px(31),
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          currentSector?.objects?.includes('house') ||
          currentSector?.objects?.includes('littleHouse'),
      },
      {
        element: (
          <AlcoveIcon
            style={{
              width: px(35),
              height: px(27),
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          currentSector?.objects?.includes('alcove') ||
          currentSector?.objects?.includes('alcovObject'),
      },
      {
        element: (
          <CanopyIcon
            style={{
              width: px(35),
              height: px(27),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <HotelIcon
            style={{
              width: px(32),
              height: px(32),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <LureIcon
            style={{
              height: px(24),
              width: px(27),
              color: '#FFFFFF',
            }}
          />
        ),
      },

      {
        element: (
          <BoatIcon
            style={{
              width: px(57),
              height: px(25),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <CageIcon
            style={{
              width: px(57),
              height: px(36),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <DinghyIcon
            style={{
              width: px(50),
              height: px(62),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <FishMatIcon
            style={{
              width: px(41),
              height: px(27),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <FishingRodIcon
            style={{
              width: px(33),
              height: px(41),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <FloatIcon
            style={{
              width: px(39),
              height: px(37),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <FreeZoneIcon
            style={{
              width: px(39),
              height: px(37),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <GrillIcon
            style={{
              width: px(31),
              height: px(32),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <IceIcon
            style={{
              width: px(35),
              height: px(32),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <InstructorIcon
            style={{
              width: px(54),
              height: px(37),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <LandingNetIcon
            style={{
              width: px(47),
              height: px(47),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <LureIcon
            style={{
              width: px(27),
              height: px(24),
              color: '#FFFFFF',
            }}
          />
        ),
      },
      {
        element: (
          <SpinningIcon
            style={{
              width: px(30),
              height: px(31),
              color: '#FFFFFF',
            }}
          />
        ),
      },
    ],
    [currentSector],
  );
  const objectData = useMemo(
    () => ({
      name: object?.name,
      address: `${object?.EventContact?.country || ''}${
        object?.EventContact?.country && object?.EventContact?.district ? ', ' : ''
      }${object?.EventContact?.district || ''}${
        object?.EventContact?.district && object?.EventContact?.town ? ', ' : ''
      }${object?.EventContact?.town || ''}${
        object?.EventContact?.town && object?.EventContact?.region ? ', ' : ''
      }${object?.EventContact?.region || ''}${
        object?.EventContact?.region && object?.EventContact?.street ? ', ' : ''
      }${object?.EventContact?.street || ''}`,
    }),
    [object],
  );
  const tariffCards = useMemo(
    () =>
      (currentSector?.priceGroup?.prices || [])
        .filter(price => price?.type !== 'HOUR')
        .map(price => ({
          id: price?.id,
          priceType: price?.type === 'TWHOUR' ? 'СУТКИ' : price?.type === 'DAY' ? 'ДЕНЬ' : 'НОЧЬ',
          periodStart: price?.periodStart,
          periodEnd: price?.periodEnd,
          cost: price?.cost,
        })),
    [currentSector?.priceGroup?.prices],
  );

  return (
    <>
      <Modal show={show} onClose={onClose} title={title}>
        <div
          style={{
            overflowY: 'auto',
            height: '100%',
            paddingBottom: px(80),
            backgroundColor: '#000000',
          }}
        >
          {eyeOpen && (
            <div className="relative">
              <img
                src={offersBackground}
                alt="offers-background"
                className="z-1 absolute left-0 top-0 w-full max-w-[768px]"
                style={{
                  maxHeight: eyeOpen ? px(422) : px(65),
                  maxWidth: px(768),
                }}
              />
              <div
                className="z-2 relative w-full"
                style={{ paddingTop: px(10), paddingBottom: px(15) }}
              >
                <div
                  className="flex-end relative flex w-full justify-end"
                  style={{
                    paddingRight: px(15),
                    paddingLeft: px(15),
                    paddingBottom: px(7.13),
                    height: px(39),
                  }}
                >
                  {eyeOpen && (
                    <div
                      aria-hidden
                      onClick={() => setEyeOpen(false)}
                      className="text-[#0A84FE]"
                      style={{ paddingTop: px(12.2), marginRight: px(39.53) }}
                    >
                      <Icon
                        type={TypesIcon.EYEOPEN}
                        width={px(26.47)}
                        height={px(16.87)}
                        viewBox="0 0 26.47 16.87"
                      />
                    </div>
                  )}
                  {!eyeOpen && (
                    <div
                      aria-hidden
                      onClick={() => setEyeOpen(true)}
                      className="text-[#0A84FE]"
                      style={{ paddingTop: px(15), marginRight: px(39.53) }}
                    >
                      <Icon
                        type={TypesIcon.EYECLOSE}
                        width={px(26.47)}
                        height={px(16.87)}
                        viewBox="0 0 26.47 16.87"
                      />
                    </div>
                  )}
                  <div style={{ marginRight: px(42.5) }}>
                    <Icon
                      fill="#707070"
                      type={TypesIcon.SEVEN}
                      width={px(24.5)}
                      height={px(29)}
                      viewBox="0 0 24.5 29"
                    />
                  </div>
                  <div
                    aria-hidden
                    className="text-[#707070]"
                    style={{ marginTop: px(6) }}
                    onClick={() => {
                      setShowSortModal(true);
                    }}
                  >
                    <Icon
                      type={TypesIcon.FILTER}
                      width={px(25)}
                      height={px(23.61)}
                      viewBox="0 0 25 23.61"
                    />
                  </div>
                </div>
                <div style={{ paddingBottom: px(10), paddingRight: px(15), paddingLeft: px(15) }}>
                  <Dropdown
                    key={selectedLocation?.id}
                    items={locationsSelector?.map(({ name: label, id: value }) => ({
                      label,
                      value,
                    }))}
                    value={selectedLocation?.id}
                    onChange={id =>
                      setObject({ selectedLocation: locations?.find(i => i?.id === id) })
                    }
                    light
                  />
                </div>
                <ObjectOffersSectors sectors={sortedSectors} setCurrentSector={setCurrentSector} />
                <ObjectOffersIcons icons={icons} />
                <ObjectOffersTariffСards tariffCards={tariffCards} />
              </div>
            </div>
          )}
          <div className="relative">
            {!eyeOpen && (
              <img
                src={offersBackground}
                alt="offers-background"
                className="z-1 absolute left-0 top-0 w-full max-w-[768px]"
                style={{
                  maxHeight: px(422),
                  maxWidth: px(768),
                }}
              />
            )}
            <div
              className="z-2 relative flex w-full items-center justify-center"
              style={{ paddingTop: px(5), paddingBottom: px(10) }}
            >
              {!eyeOpen && (
                <div
                  aria-hidden
                  onClick={() => setEyeOpen(true)}
                  className="flex items-center justify-center text-[#0A84FE]"
                  style={{ height: px(50), width: px(50) }}
                >
                  <Icon
                    type={TypesIcon.EYECLOSE}
                    width={px(26.47)}
                    height={px(17)}
                    viewBox="0 0 26.47 16.87"
                  />
                </div>
              )}
              {eyeOpen && (
                <div
                  aria-hidden
                  onClick={() => setEyeOpen(false)}
                  className="flex items-center justify-center text-[#0A84FE]"
                  style={{ height: px(50), width: px(50) }}
                >
                  <Icon
                    type={TypesIcon.EYEOPEN}
                    width={px(26.47)}
                    height={px(16.87)}
                    viewBox="0 0 26.47 16.87"
                  />
                </div>
              )}
            </div>
            <div
              className="z-2 relative flex w-full flex-col items-center justify-center"
              style={{
                paddingRight: px(15),
                paddingLeft: px(15),
              }}
            >
              <div
                className="flex w-full flex-col items-center justify-center"
                style={{ gap: px(5) }}
              >
                {objectData?.name && (
                  <h4
                    className="... w-full truncate text-center font-[300] text-white"
                    style={{ minHeight: px(26), fontSize: px(20), lineHeight: px(26) }}
                  >
                    {objectData?.name}
                  </h4>
                )}
                {objectData?.address && (
                  <p
                    className="w-full break-words text-center font-[300] text-white"
                    style={{
                      marginBottom: px(5),
                      fontSize: px(10),
                      lineHeight: px(13),
                    }}
                  >
                    {objectData?.address}
                  </p>
                )}
                {selectedLocation?.name && (
                  <h4
                    className="... w-full items-center justify-center truncate text-center font-[300] uppercase text-white"
                    style={{ fontSize: px(15), lineHeight: px(20) }}
                  >
                    {selectedLocation?.name}
                  </h4>
                )}
                <p
                  className="truncate text-center font-[400] text-[#39ca1c]"
                  style={{ fontSize: px(15), lineHeight: px(20), width: px(240) }}
                >
                  Сектор&nbsp;{currentSector?.number}
                  {/* {currentIcon?.label && `, ${currentIcon?.label}`} */}
                </p>
              </div>
            </div>
            <div className="z-2 relative" style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Фото. Видео
              </p>
              <div style={{ height: px(290), width: '100%' }}>
                {currentSector?.images?.length > 0 ? (
                  <Slider
                    images={currentSector?.images?.map(image => ({
                      type: 'image',
                      src: `${process.env.REACT_APP_STATIC_URL}${image?.url}`,
                    }))}
                    setShowSearch={setShowSearch}
                    sliderInRegistrationCard
                  />
                ) : (
                  <img
                    className="h-full w-full object-cover"
                    src={`${bannerPlaceholder}`}
                    alt="bannerPlaceholder"
                  />
                )}
              </div>
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                На схеме
              </p>
              <div style={{ height: px(290), width: '100%' }}>
                {currentSector?.schemas?.length > 0 ? (
                  <Slider
                    images={currentSector?.schemas?.map(schema => ({
                      type: 'image',
                      src: `${process.env.REACT_APP_STATIC_URL}${schema?.url}`,
                    }))}
                    setShowSearch={setShowSearch}
                    sliderInRegistrationCard
                  />
                ) : (
                  <img
                    className="h-full w-full object-cover"
                    src={`${bannerPlaceholder}`}
                    alt="bannerPlaceholder"
                  />
                )}
              </div>
            </div>
            <div style={{ paddingTop: px(20) }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(25),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Характеристики
              </p>
              <div className="container flex flex-col" style={{ gap: px(40) }}>
                {currentSector?.number && (
                  <FieldGroupView
                    title="Сектор"
                    items={[
                      { label: 'Номер', pickerValue: currentSector?.number, noCheckbox: true },
                    ]}
                  />
                )}
                {currentSector?.place && Object?.values(currentSector?.place).includes('true') && (
                  <FieldGroupView
                    title="Место"
                    items={[
                      { label: 'FREE ZONE', value: 'free', number: currentSector?.place?.number },
                      { label: 'Мостик', value: 'bridge' },
                      { label: 'Понтон', value: 'pontoon' },
                      { label: 'Английский', value: 'english' },
                      { label: 'Дикий берег', value: 'wild' },
                    ].filter(item => currentSector?.place[item.value] === 'true')}
                  />
                )}
                {currentSector?.landscape?.length > 0 && (
                  <FieldGroupView
                    title="Ландшафт"
                    items={[
                      { label: 'Поле, равнина', value: 'field' },
                      { label: 'Редкие деревья', value: 'tree' },
                      { label: 'Лесопосадка', value: 'trees' },
                      { label: 'Лес', value: 'forest' },
                      { label: 'Газон', value: 'lawn' },
                      { label: 'Возвышенность', value: 'hill' },
                      { label: 'Низменность', value: 'lowland' },
                    ].filter(item => currentSector?.landscape?.includes(item?.value))}
                  />
                )}
                {currentSector?.objects?.length > 0 && (
                  <FieldGroupView
                    title={`${
                      eventType === 'FISHING'
                        ? 'Объект на берегу'
                        : eventType === 'REST'
                          ? 'Объект'
                          : ''
                    }`}
                    items={
                      eventType === 'FISHING'
                        ? [
                            { label: 'Навес, шатер, зонт,...', value: 'tent' },
                            { label: 'Беседка', value: 'alcove' },
                            { label: 'Домик', value: 'house' },
                            { label: 'Эко-Домик', value: 'ecoHouse' },
                            { label: 'Вагончик', value: 'trailer' },
                            { label: 'Сафари - тент,лодж,...', value: 'safari' },
                          ].filter(item => currentSector?.objects?.includes(item?.value))
                        : eventType === 'REST'
                          ? [
                              { label: 'Отель', value: 'hotel' },
                              { label: 'Коттедж', value: 'cottage' },
                              { label: 'Домик', value: 'littleHouse' },
                              { label: 'Беседка', value: 'alcovObject' },
                              { label: 'Сафари - тент,лодж,...', value: 'safariTent' },
                              { label: 'Баня,сауна,...', value: 'bath' },
                            ].filter(item => currentSector?.objects?.includes(item?.value))
                          : []
                    }
                  />
                )}
                {currentSector?.objectType &&
                  Object?.values(currentSector?.objectType).includes('true') && (
                    <FieldGroupView
                      title="Тип объекта"
                      items={
                        eventType === 'FISHING'
                          ? [
                              { label: 'Открытый', value: 'opened' },
                              { label: 'Закрытый', value: 'closed' },
                              {
                                label: 'Вместимость',
                                value: 'capacity',
                                number: currentSector?.objectType.number,
                              },
                            ].filter(
                              item =>
                                currentSector?.objectType[item.value] === 'true' ||
                                (item.value === 'capacity' && currentSector?.objectType.number),
                            )
                          : eventType === 'REST'
                            ? [
                                { label: 'Открытый', value: 'opened' },
                                { label: 'Закрытый', value: 'closed' },
                                { label: 'Русская', value: 'russian' },
                                { label: 'Финская', value: 'fin' },
                                { label: 'Турецкая ', value: 'turkey' },
                                { label: 'Японская', value: 'japen' },
                                { label: 'Фитосауна', value: 'fito' },
                                { label: 'Римская', value: 'rome' },
                                {
                                  label: 'Вместимость',
                                  value: 'capacity',
                                  number: currentSector?.objectType.number,
                                },
                              ].filter(
                                item =>
                                  currentSector?.objectType[item.value] === 'true' ||
                                  (item.value === 'capacity' && currentSector?.objectType.number),
                              )
                            : []
                      }
                    />
                  )}
                {eventType === 'FISHING' && currentSector?.conveniences?.length > 0 ? (
                  <FieldGroupView
                    title="Удобства в объекте"
                    items={[
                      { label: 'С проживанием', value: 'accommodation' },
                      { label: 'Отдых с детьми', value: 'children' },
                      { label: 'С домашними животными', value: 'pets' },
                      { label: 'Электричество', value: 'electricityInObject' },
                      { label: 'Кондиционер', value: 'conditioner' },
                      { label: 'Отопление', value: 'heating' },
                      {
                        label: 'Спальное место',
                        value: 'bed',
                        number: currentSector?.conveniences.find(
                          convenience => convenience.name === 'bed',
                        )?.number,
                      },
                      { label: 'Мебель (минимум)', value: 'furniture' },
                      { label: 'Постельное белье', value: 'bedSheets' },
                      { label: 'Телевизор', value: 'tv' },
                      { label: 'Электрическая плита', value: 'plate' },
                      { label: 'Чайник', value: 'kettle' },
                      { label: 'Туалет', value: 'toiletInObject' },
                      { label: 'Водопровод', value: 'water' },
                      { label: 'Душ', value: 'shower' },
                      { label: 'Wi-Fi', value: 'wifiInObject' },
                      { label: 'Видеонаблюдение', value: 'videoInObject' },
                      { label: 'Охрана', value: 'guard' },
                      { label: 'Уборка мусора', value: 'cleaning' },
                    ].filter(item =>
                      currentSector.conveniences.some(
                        convenience => convenience.name === item.value,
                      ),
                    )}
                  />
                ) : eventType === 'REST' && currentSector?.facilities?.length > 0 ? (
                  <FieldGroupView
                    title="Удобства в объекте"
                    items={[
                      { id: 1, label: 'С проживанием', value: 'accommodation' },
                      { id: 2, label: 'Отдых с детьми', value: 'children' },
                      { id: 3, label: 'С домашними животными', value: 'pets' },
                      { id: 4, label: 'Электричество', value: 'electricityInObject' },
                      { id: 5, label: 'Кондиционер', value: 'conditioner' },
                      { id: 6, label: 'Отопление', value: 'heating' },
                      {
                        label: 'Спальное место',
                        value: 'bed',
                        pickerValue: '1',
                      },
                      { id: 8, label: 'Мебель (минимум)', value: 'furniture' },
                      { id: 9, label: 'Постельное белье', value: 'bedSheets' },
                      { id: 10, label: 'Телевизор', value: 'tv' },
                      { id: 11, label: 'Электрическая плита', value: 'plate' },
                      { id: 12, label: 'Чайник', value: 'kettle' },
                      { id: 13, label: 'Туалет', value: 'toiletInObject' },
                      { id: 14, label: 'Водопровод', value: 'water' },
                      { id: 15, label: 'Душ', value: 'shower' },
                      { id: 16, label: 'Wi-Fi', value: 'wifiInObject' },
                      { id: 17, label: 'Видеонаблюдение', value: 'videoInObject' },
                      { id: 18, label: 'Охрана', value: 'guard' },
                      { id: 19, label: 'Уборка мусора', value: 'cleaning' },
                    ].filter(item => currentSector?.conditions?.includes(item?.value))}
                  />
                ) : (
                  ''
                )}
                {eventType === 'FISHING' && currentSector?.fishingType && (
                  <FieldGroupView
                    radio
                    title="Рыбалка"
                    items={[
                      { label: 'Спортивная', value: 'sport' },
                      { label: 'Любительская', value: 'love' },
                    ].filter(item => currentSector?.fishingType === item?.value)}
                  />
                )}
                {eventType === 'FISHING' && currentSector?.conditions?.length > 0 && (
                  <FieldGroupView
                    title="Условия на месте"
                    items={[
                      { id: 1, label: 'Стоянка у места ловли', value: 'parking' },
                      { id: 2, label: 'Электричество', value: 'electricity' },
                      { id: 3, label: 'Wi-Fi', value: 'wifi' },
                      { id: 4, label: 'Видеонаблюдение', value: 'video' },
                      { id: 5, label: 'Туалет', value: 'toilet' },
                      { id: 6, label: 'Уборка мусора', value: 'cleaning' },
                    ].filter(item => currentSector?.conditions?.includes(item?.value))}
                  />
                )}
                {eventType === 'FISHING' && currentSector?.discipline?.length > 0 && (
                  <FieldGroupView
                    title="Дисциплина"
                    items={[
                      { label: 'Карпфишинг', value: 'carpfishing' },
                      { label: 'Ловля форели', value: 'troutFishing' },
                      { label: 'Фидер. Донка ', value: 'fider' },
                      { label: 'Матч', value: 'match' },
                      { label: 'Поплавок', value: 'float' },
                      { label: 'Спиннинг с берега', value: 'spinningShore' },
                      { label: 'Спиннинг с лодок', value: 'spinningBoat' },
                      { label: 'Троллинг', value: 'trolling' },
                      { label: 'Джиг', value: 'jig' },
                      { label: 'Квок', value: 'kvock' },
                      { label: 'На живца', value: 'forLiveBait' },
                      { label: 'Нахлыст', value: 'flyFishing' },
                      { label: 'Тенкара', value: 'tenkara' },
                      { label: 'Херабуна', value: 'herabuna' },
                      { label: 'Танаго', value: 'tanago' },
                      { label: 'Подводная охота', value: 'spearfishing' },
                    ].filter(item => currentSector?.discipline?.includes(item?.value))}
                  />
                )}
                {eventType === 'FISHING' && currentSector?.direction?.length > 0 && (
                  <FieldGroupView
                    title="Направление"
                    items={[
                      { label: 'Платная', value: 'pay' },
                      { label: 'Трофейная (от 20 кг)', value: 'trofei' },
                      { label: 'Зимняя со льда', value: 'winter' },
                      { label: 'В городе', value: 'city' },
                      { label: 'Дикие места', value: 'wildPlace' },
                      { label: 'На реках с берега', value: 'river' },
                      { label: 'На реках с лодки', value: 'riverBoat' },
                      { label: 'На озерах с берега', value: 'lake' },
                      { label: 'На озерах с лодки', value: 'lakeBoat' },
                      { label: 'Морская с пляжа', value: 'sea' },
                      { label: 'Морская в море', value: 'seaSea' },
                      { label: 'На затонувших судах', value: 'suda' },
                      { label: 'Морская на рифах', value: 'rifs' },
                    ].filter(item => currentSector?.direction?.includes(item?.value))}
                  />
                )}
                {eventType === 'FISHING' && currentSector?.additionalConditions?.length > 0 && (
                  <FieldGroupView
                    title="Доп. условия"
                    items={[
                      { label: 'Использовать кораблик', value: 'boat' },
                      { label: 'Со своей лодкой', value: 'yourBoat' },
                      { label: 'Со своей палаткой', value: 'yourTent' },
                    ].filter(item => currentSector?.additionalConditions?.includes(item?.value))}
                  />
                )}
                {eventType === 'FISHING' && currentSector?.fishType?.length > 0 && (
                  <FieldGroupView
                    title="Виды рыб"
                    items={[
                      { label: 'Карп', value: 'carp' },
                      { label: 'Сазан', value: 'sazan' },
                      { label: 'Белый амур', value: 'whiteAmur' },
                      { label: 'Черный амур', value: 'blackAmur' },
                      { label: 'Сом обыковенный', value: 'commonCatfish' },
                      { label: 'Сом канальный', value: 'channelCatfish' },
                      { label: 'Толстолобик', value: 'silverCarp' },
                      { label: 'Форель радужная', value: 'rainbowTrout' },
                      { label: 'Форель золотая', value: 'goldenTrout' },
                      { label: 'Щука', value: 'pike' },
                      { label: 'Осетр', value: 'sturgeon' },
                      { label: 'Белуга', value: 'belugaSturgeon' },
                      { label: 'Линь', value: 'tench' },
                      { label: 'Сиг', value: 'grayling' },
                      { label: 'Судак', value: 'zander' },
                      { label: 'Карась', value: 'crucianCarp' },
                      { label: 'Окунь', value: 'perch' },
                      { label: 'Жерех', value: 'roach' },
                      { label: 'Лещ', value: 'bream' },
                      { label: 'Хариус европейский', value: 'EuropeanChub' },
                      { label: 'Таймень', value: 'taimen' },
                      { label: 'Налим', value: 'salmon' },
                      { label: 'Язь', value: 'grayling' },
                      { label: 'Нельма', value: 'nelma' },
                      { label: 'Плотва', value: 'roach' },
                      { label: 'Муксун', value: 'muksun' },
                      { label: 'Пелядь', value: 'vendace' },
                      { label: 'Красноперка', value: 'ruffe' },
                      { label: 'Морской карась', value: 'seaBream' },
                      { label: 'Каранакс', value: 'crappie' },
                      { label: 'Марлин', value: 'marlin' },
                      { label: 'Желтохвост', value: 'yellowtail' },
                      { label: 'Ваху', value: 'wahoo' },
                      { label: 'Корифена (махи-махи)', value: 'dorado' },
                      { label: 'Луциан-кубера', value: 'cuberaSnapper' },
                      { label: 'Красный луциан', value: 'redSnapper' },
                      { label: 'Снук', value: 'snook' },
                      { label: 'Пермит', value: 'permit' },
                      { label: 'Тунец', value: 'tuna' },
                      { label: 'Камбала', value: 'flounder' },
                      { label: 'Кобия', value: 'cobia' },
                      { label: 'Королевская макрель', value: 'kingMackerel' },
                      { label: 'Горбыль', value: 'mullet' },
                      { label: 'Амберджек', value: 'amberjack' },
                      { label: 'Рыба-петух', value: 'triggerfish' },
                      { label: 'Желтопёрый групер', value: 'yellowfinGrouper' },
                      { label: 'Парусник', value: 'sailfish' },
                      { label: 'Пятнистая форель', value: 'speckledTrout' },
                      { label: 'Барракуда', value: 'barracuda' },
                      { label: 'Бонито', value: 'bonito' },
                      { label: 'Спинорог', value: 'spinnerShark' },
                      { label: 'Черноперая акула', value: 'blacktipShark' },
                    ].filter(item => currentSector?.fishType?.includes(item?.value))}
                  />
                )}

                {eventType === 'REST' && currentSector?.aquazone?.length > 0 && (
                  <FieldGroupView
                    title="Аквазона"
                    items={[
                      { label: 'Бассейн', value: 'pool' },
                      { label: 'Водопад', value: 'waterFall' },
                      { label: 'Выход к реке,озеру,...', value: 'toRiver' },
                      { label: 'Гейзер', value: 'geizer' },
                      { label: 'Гидромассаж', value: 'hydroMassage' },
                      { label: 'Горка', value: 'gorka' },
                      { label: 'Джакузи', value: 'jacusi' },
                      { label: 'Душ', value: 'showerAqua' },
                      { label: 'Купель', value: 'cupel' },
                      { label: 'Ледяной бассейн', value: 'icePool' },
                      { label: 'Сауна с морской водой', value: 'seaSpa' },
                      { label: 'Теплый бассейн', value: 'wormPool' },
                      { label: 'Ушат', value: 'ushat' },
                      { label: 'Чан', value: 'chan' },
                    ].filter(item => currentSector?.aquazone?.includes(item?.value))}
                  />
                )}
                {eventType === 'REST' && currentSector?.forRest?.length > 0 && (
                  <FieldGroupView
                    title="Для отдыха"
                    items={[
                      { label: 'Ароматы для парной', value: 'aroma' },
                      { label: 'Аудио-видео аппаратура', value: 'audioVideo' },
                      { label: 'Банные принадлежности', value: 'bathAccessories' },
                      { label: 'Бар', value: 'bar' },
                      { label: 'Бесплатный Wi-Fi', value: 'freeWiFi' },
                      { label: 'Веники', value: 'dust' },
                      { label: 'Камин', value: 'hearth' },
                      { label: 'Кондиционер', value: 'conditionerForRest' },
                      { label: 'Летняя веранда', value: 'summerHouse' },
                      { label: 'Мангал', value: 'grill' },
                      { label: 'Парковка', value: 'parkingForRest' },
                      { label: 'Со своей едой', value: 'yourFood' },
                      { label: 'Солярий', value: 'sunroom' },
                      { label: 'Бильярд', value: 'billiards' },
                      { label: 'Теннис', value: 'tennis' },
                      { label: 'Услуги банщика', value: 'rubber' },
                      { label: 'Настольные игры', value: 'boardgame' },
                    ].filter(item => currentSector?.forRest?.includes(item?.value))}
                  />
                )}
                {eventType === 'SERVICE' && currentSector?.services?.length > 0 && (
                  <FieldGroupView
                    title="Услуги"
                    items={[
                      { label: 'Лодка', value: 'boatService' },
                      { label: 'Снасти', value: 'snastiService' },
                      { label: 'Прикормка', value: 'foodService' },
                    ].filter(item => currentSector?.services?.includes(item?.value))}
                  />
                )}
                <FieldGroupView
                  options={{ fontLabel: 15 }}
                  title="Тариф для 1-го гостя"
                  items={
                    [{ label: 'Без нормы вылова' }, { label: 'Штраф за поздний выезд (1 час)' }]
                    // .filter(item => currentSector?.fishType?.includes(item?.value),)
                  }
                />
                {currentSector?.accessGroup?.payment.length > 0 && (
                  <FieldGroupView
                    title="Оплата при заезде"
                    items={[
                      { label: 'Банковские карты', value: 'card' },
                      { label: 'Денежные переводы', value: 'money' },
                      { label: 'Наличная оплата', value: 'cash' },
                    ].filter(item => currentSector?.accessGroup?.payment.includes(item?.value))}
                  />
                )}
                {currentSector?.accessGroup?.prepayment && (
                  <FieldGroupView
                    options={{ fontLabel: 15 }}
                    title="Предоплата"
                    items={[
                      {
                        label: 'Размер аванса',
                        value: `${currentSector?.accessGroup?.prepayment} %`,
                        checkBox: false,
                      },
                    ]}
                  />
                )}
                {currentSector?.accessGroup?.refund50 && currentSector?.accessGroup?.refund0 && (
                  <FieldGroupView
                    title="Возврат денег"
                    options={{ fontLabel: 15, subtitle: 'При бронировании.', noHide: true }}
                    items={[
                      { label: '100 % возврат за (часов)', value: '120', checkBox: false },
                      // eslint-disable-next-line sonarjs/no-duplicate-string
                      {
                        label: `75% возврат в период (часов)`,
                        value: '72',
                        checkBox: false,
                      },
                      currentSector?.accessGroup?.refund50 && {
                        label: `50 % возврат за (часов)`,
                        value: `${currentSector?.accessGroup?.refund50}` || '48',
                        checkBox: false,
                      },
                      currentSector?.accessGroup?.refund0 && {
                        label: '0 % возврат за менее (часов)',
                        value: `${currentSector?.accessGroup?.refund0}` || '24',
                        checkBox: false,
                      },
                      { label: '100 % при отказе в заезде', checkBox: 'green' },
                    ]}
                  />
                )}
                {currentSector?.accessGroup?.discounts.length > 0 && (
                  <FieldGroupView
                    title="Скидки при бронировании"
                    options={{ fontLabel: 20, noHide: true }}
                    items={[
                      { label: 'Клубные Карты', value: 'card' },
                      { label: 'Подарочные сертификаты', value: 'cert' },
                      { label: 'Клубные Карты', value: 'club' },
                      { label: 'Промокоды', value: 'promo' },
                      { label: 'Купоны', value: 'ticket' },
                    ].filter(item => currentSector?.accessGroup?.discounts?.includes(item?.value))}
                  />
                )}
              </div>
            </div>
            {currentSector?.description && (
              <div style={{ paddingTop: px(20) }}>
                <p
                  className="container text-[#ffffff]"
                  style={{
                    marginBottom: px(9),
                    fontSize: px(32),
                    lineHeight: px(43),
                  }}
                >
                  Описание
                </p>
                <p className="container text-[#ffffff]">{currentSector?.description}</p>
              </div>
            )}
          </div>
        </div>
      </Modal>
      <SortModal
        show={showSortModal}
        onClose={() => setShowSortModal(false)}
        options={sortOptions}
        onChange={option => {
          setSortOption(option);
          setShowSortModal(false);
        }}
      />
    </>
  );
};
export default ObjectOffersModal;
