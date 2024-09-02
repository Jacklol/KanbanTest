import offersBackground from '@assets/images/offers-bg.png';
import { Slider } from '@components/slider';
import checkBookingAvailability from '@helpers/booking/checkBookingAvailability';
import { px } from '@utils';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router';

import {
  OBJECT_TYPE_FISHING_CHARACTERISTICS,
  OBJECT_TYPE_REST_CHARACTERISTICS,
} from '@/new-architecture/booking/components/booking-characteristics/constants/object-type-characteristics';
import {
  ObjectTypeFishingLocalization,
  ObjectTypeRestLocalization,
} from '@/new-architecture/constants/booking-characteristics-localization/object-type';

import { TypesIcon } from '../../../../types/TypesIcon';
import { sortOptions } from '../../../constants/sort-options';
import { CircleButton, Dropdown, Modal, ScrollButtonsContainer } from '../../../shared';
import { Icon } from '../../../shared/icon';
import { useObject } from '../../hooks';
import {
  FieldGroupView,
  ObjectOffersIcons,
  ObjectOffersSectors,
  ObjectOffersTariffCards,
  SortModal,
} from './components';
import { ObjectOffersModalHeader } from './components/header';
import {
  accessConditions,
  additionalConditionsForFishing,
  conditionsSector,
  disciplines,
  discounts,
  fishingTypes,
  landscape,
  LocationTypes,
  paymentTypes,
  PriceType,
  recreationalServices,
  sectorsLoacationFishing,
  sectorsLoacationRest,
  services,
  typesOfAquaZones,
  typesOfFish,
  typesOfFishingDestinations,
} from './types';

const { FISHING, REST, SERVICE } = LocationTypes;

const countPrice = (price, eventType) => {
  const priceArray = [];
  const addToPriceArray = (value, cost) => {
    if (value * 1) {
      priceArray.push(+value + (cost * 1 ? +cost : 0));
    }
  };

  addToPriceArray(price.caughtValue, price.cost);
  addToPriceArray(price.helpValue, price.cost);
  addToPriceArray(price.withNormValue, price.cost);
  addToPriceArray(price.withoutNormValue, price.cost);

  if (price.customRates) {
    // eslint-disable-next-line no-restricted-syntax
    for (const cr of price.customRates) {
      if (cr.checked && cr.value * 1)
        priceArray.push(+cr.value + (price.cost * 1 ? +price.cost : 0));
    }
  }

  if (eventType !== FISHING && price.cost * 1) {
    priceArray.push(+price.cost);
  }

  const fishingPrice = priceArray.length > 0 ? Math.min(...priceArray) : 0;
  const cost = eventType === FISHING ? fishingPrice : price?.cost;
  const disabled = cost === 0 || cost === '0' || !price?.periodStart;

  return {
    id: price?.id,
    priceType: PriceType[price?.type],
    periodStart: disabled ? null : price?.periodStart,
    periodEnd: disabled ? null : price?.periodEnd,
    cost,
    disabled,
  };
};

export const ObjectOffersModal = ({ setShowSearch, show, onClose, title, eventType, onBook }) => {
  const navigate = useNavigate();
  const topRef = useRef();

  const [eyeOpen, setEyeOpen] = useState(true);
  const [sortOption, setSortOption] = useState(sortOptions[0]);
  const [showSortModal, setShowSortModal] = useState(false);
  const [currentSector, setCurrentSector] = useState();
  const [promotion, setPromotion] = useState(1);
  const {
    data: { locations, object, selectedLocation },
    setData: setObject,
  } = useObject();
  const { sections: sectors } = selectedLocation || [];
  const locationsSelector = useMemo(
    () => locations?.filter(location => location?.type === eventType),
    [locations, eventType],
  );

  useEffect(() => {
    if (show) {
      document.documentElement.classList.add('lock');
    } else {
      document.documentElement.classList.remove('lock');
    }
    return () => document.documentElement.classList.remove('lock');
  }, [show]);

  useEffect(() => {
    setObject({ selectedLocation: locationsSelector[0] });
  }, [show]);

  const sortedSectors = useMemo(
    () => sectors?.sort(sortOption?.cb),
    [sortOption, locations, selectedLocation],
  );

  useEffect(() => {
    const promotionArr = locationsSelector?.[0]?.promotions?.find(
      item => item.id === currentSector?.promotionId,
    )?.rates;

    let promo = 0;
    if (promotionArr) {
      // eslint-disable-next-line no-restricted-syntax
      for (const pr of promotionArr) {
        // eslint-disable-next-line no-loop-func
        const checkAndUpdatePromo = value => {
          if (value && value !== '0 %' && +value.slice(0, -1) > promo) {
            promo = value.slice(0, -1);
          }
        };
        checkAndUpdatePromo(pr.isCaught ? pr.caughtValue : null);
        checkAndUpdatePromo(pr.isWithNorm ? pr.withNormValue : null);
        checkAndUpdatePromo(pr.isWithoutNorm ? pr.withoutNormValue : null);
        checkAndUpdatePromo(pr.isHelp ? pr.helpValue : null);
        checkAndUpdatePromo(pr.cost);
        if (pr.customRates) {
          // eslint-disable-next-line no-restricted-syntax
          for (const cr of pr.customRates) {
            if (cr.checked && cr?.value !== '0 %' && +cr.value.slice(0, -1) > promo) {
              promo = cr?.value.slice(0, -1);
            }
          }
        }
      }
    }
    setPromotion(promo);
  }, [locationsSelector, selectedLocation, currentSector, promotion]);

  const isBookingAvailable = checkBookingAvailability(object);

  const icons = useMemo(() => {
    const { place, objects, direction, services: servicesArray } = currentSector ?? {};
    const placeNamesArray = place?.map(item => item.name);

    const { ice, free, bridge, pontoon, english, wild } = place ?? {};

    const arrayOfAllConditions = [
      ...(placeNamesArray || []),
      ...(objects || []),
      ...(direction || []),
      ...(servicesArray || []),
    ];

    const isFound = arrayConditions => {
      if (arrayOfAllConditions.length > 0) {
        const foundConditions = arrayConditions.some(condition =>
          arrayOfAllConditions.includes(condition),
        );

        return !!foundConditions;
      }

      return false;
    };

    const isFreeOrIce = ice || free;

    return [
      {
        id: 0,
        element: (
          <Icon
            type={TypesIcon.SHORE}
            width={px(30.31)}
            height={px(28.63)}
            viewBox="0 0 30.31 28.63"
          />
        ),
        active:
          eventType === FISHING
            ? !isFound([
                'winterFromIce',
                'free',
                'cottage',
                'bath',
                'safari',
                'house',
                'ecoHouse',
                'trailer',
                'alcove',
                'tent',
                'winter',
              ])
            : false,
        visible: eventType === FISHING,
        label:
          bridge === 'true'
            ? 'Мостик'
            : pontoon === 'true'
              ? 'Пантон'
              : english === 'true'
                ? 'Английский'
                : wild === 'true'
                  ? 'Дикий берег'
                  : '',
      },
      {
        id: 1,
        element: (
          <Icon
            type={TypesIcon.CANOPY}
            width={px(34.01)}
            height={px(26.71)}
            viewBox="0 0 34.01 26.71"
          />
        ),
        active:
          eventType === FISHING
            ? !isFreeOrIce &&
              !isFound([
                'cottage',
                'bath',
                'safari',
                'house',
                'ecoHouse',
                'trailer',
                'alcove',
                'tent',
              ])
            : false,
        visible: eventType === FISHING,
        label: 'Навес, шатер, зонт,...',
      },
      {
        id: 2,
        element: (
          <Icon
            type={TypesIcon.HOUSEOBJECT}
            width={px(26.6)}
            height={px(29.89)}
            viewBox="0 0 26.6 29.89"
          />
        ),
        active:
          eventType === FISHING
            ? !isFreeOrIce &&
              !isFound(['cottage', 'bath', 'safari']) &&
              isFound(['house', 'ecoHouse', 'trailer'])
            : eventType === REST
              ? (!isFound(['cottage', 'bath', 'safari']) && isFound(['house'])) ||
                isFound(['ecoHouse', 'trailer'])
              : false,
        label: isFound(['house'])
          ? 'Домик'
          : isFound(['ecoHouse'])
            ? 'Эко-домик'
            : isFound(['trailer'])
              ? 'Вагончик'
              : false,
        visible: eventType === FISHING || eventType === REST,
      },
      {
        id: 3,
        element: (
          <Icon
            type={TypesIcon.ALCOVE}
            width={px(34.01)}
            height={px(26.69)}
            viewBox="0 0 34.01 26.69"
          />
        ),
        active:
          eventType === FISHING
            ? !isFreeOrIce &&
              !isFound(['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer', 'alcove'])
            : eventType === REST
              ? !isFound(['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer']) &&
                isFound(['alcove'])
              : false,
        visible: eventType === FISHING || eventType === REST,
        label: 'Беседка',
      },
      {
        id: 4,
        element: (
          <Icon type={TypesIcon.FREEZONEICON} width={px(29)} height={px(28)} viewBox="0 0 29 28" />
        ),
        active: eventType === FISHING ? isFound(['free']) : false,
        visible: eventType === FISHING,
        label: 'FREE ZONE',
      },
      {
        id: 5,
        element: (
          <Icon
            type={TypesIcon.COTTAGEICON}
            width={px(47.54)}
            height={px(26.71)}
            viewBox="0 0 47.54 26.71"
          />
        ),
        active:
          eventType === FISHING
            ? !free && isFound(['cottage'])
            : eventType === REST
              ? isFound(['cottage'])
              : false,
        visible: eventType === FISHING || eventType === REST,
        label: 'Коттедж',
      },
      {
        id: 6,
        element: (
          <Icon
            type={TypesIcon.AWNINGICON}
            width={px(31)}
            height={px(25.68)}
            viewBox="0 0 31 25.68"
          />
        ),
        active:
          eventType === FISHING
            ? !isFreeOrIce && !isFound(['cottage', 'bath']) && isFound(['safari'])
            : eventType === REST
              ? !isFreeOrIce && !isFound(['cottage', 'bath']) && isFound(['tent'])
              : false,
        visible: eventType === FISHING || eventType === REST,
        label: 'Сафари - тент,лодж,...',
      },
      {
        id: 7,
        element: (
          <Icon
            type={TypesIcon.BATHICON}
            width={px(35.94)}
            height={px(32.92)}
            viewBox="0 0 35.94 32.92"
          />
        ),
        active:
          eventType === FISHING
            ? !isFreeOrIce && !isFound(['cottage']) && isFound(['bath'])
            : eventType === REST
              ? !isFound(['cottage']) && isFound(['bath'])
              : false,
        visible: eventType === FISHING || eventType === REST,
        label: 'Баня, сауна',
      },
      {
        id: 8,
        element: (
          <Icon
            type={TypesIcon.HOTELICON}
            width={px(34.26)}
            height={px(29.45)}
            viewBox="0 0 34.26 29.45"
          />
        ),
        active: eventType === REST && isFound(['hotel']),
        visible: eventType === REST,
        label: 'Отель',
      },
      {
        id: 9,
        element: (
          <Icon
            type={TypesIcon.BOATICON}
            width={px(37.23)}
            height={px(30.19)}
            viewBox="0 0 37.23 30.19"
          />
        ),
        active: eventType === SERVICE ? isFound(['boat', 'myBoat']) : false,
        visible: eventType === SERVICE,
        label: isFound(['myBoat']) ? 'Со своей лодкой' : 'Прокат лодки',
      },
      {
        id: 10,
        element: (
          <Icon
            type={TypesIcon.SHIPICON}
            width={px(37.23)}
            height={px(30.19)}
            viewBox="0 0 37.23 30.19"
          />
        ),
        active: eventType === SERVICE ? isFound(['dinghy', 'myDinghy']) : false,
        visible: eventType === SERVICE,
        label: isFound(['dinghy'])
          ? 'Аренда кораблика'
          : isFound(['myDinghy'])
            ? 'Со своим корабликом'
            : '',
      },
      {
        id: 11,
        element: (
          <Icon
            type={TypesIcon.FISHMATICON}
            width={px(27.95)}
            height={px(18.49)}
            viewBox="0 0 27.95 18.49"
          />
        ),
        active: eventType === SERVICE ? isFound(['fishMat']) : false,
        visible: eventType === SERVICE,
        label: 'Аренда мата для рыбы',
      },
      {
        id: 12,
        element: (
          <Icon
            type={TypesIcon.FISHINGRODICON}
            width={px(33.72)}
            height={px(23.67)}
            viewBox="0 0 33.72 23.67"
          />
        ),
        active: eventType === SERVICE ? isFound(['fishingRod']) : false,
        visible: eventType === SERVICE,
        label: 'Аренда удилища',
      },
      {
        id: 13,
        element: (
          <Icon
            type={TypesIcon.SPINNINGICON}
            width={px(29.05)}
            height={px(30.99)}
            viewBox="0 0 29.05 30.99"
          />
        ),
        active: eventType === SERVICE ? isFound(['spinning']) : false,
        visible: eventType === SERVICE,
        label: 'Аренда спининга',
      },
      {
        id: 14,
        element: (
          <Icon
            type={TypesIcon.LANDINGNETICON}
            width={px(31.95)}
            height={px(24.73)}
            viewBox="5.7 2.8 31.95 24.73"
          />
        ),
        active: eventType === SERVICE ? isFound(['landingNet']) : false,
        visible: eventType === SERVICE,
        label: 'Аренда подсака',
      },
      {
        id: 15,
        element: (
          <Icon
            type={TypesIcon.CAGEICON}
            width={px(35.54)}
            height={px(22.4)}
            viewBox="0 0 35.54 22.4"
          />
        ),
        active: eventType === SERVICE ? isFound(['cage']) : false,
        visible: eventType === SERVICE,
        label: 'Садок',
      },
      {
        id: 16,
        element: (
          <Icon
            type={TypesIcon.FLOATICON}
            width={px(32.3)}
            height={px(30.98)}
            viewBox="0 0 32.3 30.98"
          />
        ),
        active: eventType === SERVICE ? isFound(['float']) : false,
        visible: eventType === SERVICE,
        label: 'Аренда маркер.поплавка',
      },
      {
        id: 17,
        element: (
          <Icon
            type={TypesIcon.INSTRUCTORICON}
            width={px(34.07)}
            height={px(23.53)}
            viewBox="0 0 34.07 23.53"
          />
        ),
        active: eventType === SERVICE ? isFound(['instructor']) : false,
        visible: eventType === SERVICE,
        label: 'Инструктор',
      },
      {
        id: 18,
        element: (
          <Icon
            type={TypesIcon.GRILLICON}
            width={px(30.31)}
            height={px(31.8)}
            viewBox="0 0 30.31 31.8"
          />
        ),
        active: eventType === SERVICE ? isFound(['grill']) : false,
        visible: eventType === SERVICE,
        label: 'Аренда мангала',
      },
      {
        id: 19,
        element: (
          <Icon type={TypesIcon.LUREICON} width={px(27)} height={px(24)} viewBox="0 0 27 24" />
        ),
        active:
          eventType === SERVICE
            ? isFound(['lure1', 'lure2', 'lure3', 'lure4', 'lure5', 'lure6', 'lure7'])
            : false,
        visible: eventType === SERVICE,
        label: isFound(['lure1'])
          ? 'Прикормка 1'
          : isFound(['lure2'])
            ? 'Прикормка 2'
            : isFound(['lure3'])
              ? 'Прикормка 3'
              : isFound(['lure4'])
                ? 'Прикормка 4'
                : isFound(['lure5'])
                  ? 'Прикормка 5'
                  : isFound(['lure6'])
                    ? 'Прикормка 6'
                    : isFound(['lure7'])
                      ? 'Прикормка 7'
                      : '',
      },
      {
        id: 20,
        element: (
          <Icon
            type={TypesIcon.ICEICON}
            width={px(29.25)}
            height={px(31.02)}
            viewBox="0 0 29.25 31.02"
          />
        ),
        active: eventType === FISHING ? isFound(['winterFromIce', 'winter']) : false,
        visible: eventType === FISHING,
        label: 'ЗИМНЯЯ СО ЛЬДА',
      },
    ];
  }, [currentSector, eventType]);

  const objectData = useMemo(
    () => ({
      name: object?.name,
      address: `${object?.EventContact?.country || ''}${
        object?.EventContact?.country && object?.EventContact?.district ? ', ' : ''
      }${object?.EventContact?.district || ''}${
        object?.EventContact?.district && object?.EventContact?.town ? ', ' : ''
      }${object?.EventContact?.town || ''}${
        object?.EventContact?.town && object?.EventContact?.region ? ', ' : ''
      }${object?.EventContact?.street || ''}`,
    }),
    [object],
  );

  const tariffCards = useMemo(() => {
    let returnedArray = [];
    const enteredArray = locationsSelector?.[0]?.prices?.find(
      item => item.id === currentSector?.priceId,
    )?.rates;

    if (enteredArray) {
      returnedArray = ['DAY', 'TWHOUR', eventType === FISHING ? 'NIGHT' : 'HOUR'].map(type =>
        enteredArray.find(item => item.type === type),
      );
    }

    return returnedArray.map(price => countPrice(price, eventType));
  }, [currentSector, eventType]);

  const tariffPrices = useMemo(() => {
    const returnedObject = [];
    const enteredArray = locationsSelector?.[0]?.prices?.find(
      item => item.id === currentSector?.priceId,
    )?.rates;

    if (enteredArray) {
      const addPriceObject = (name, prop) => {
        const filteredItems = enteredArray.filter(item => item[prop] && item[prop] !== '0');
        if (filteredItems.length > 0) {
          returnedObject.push({ name, price: Math.min(...filteredItems.map(item => +item[prop])) });
        }
      };

      addPriceObject('Поймал-отпусти', 'caughtValue');
      addPriceObject('Помощник', 'helpValue');
      addPriceObject('Без нормы вылова', 'withoutNormValue');
      addPriceObject('С нормой вылова', 'withNormValue');

      const customRates = new Set(selectedLocation.customRates.map(item => item.name));
      // eslint-disable-next-line no-restricted-syntax
      for (const item of customRates) {
        const val = enteredArray
          .flatMap(ea => ea.customRates)
          .filter(i => i.name === item)
          .filter(v => v.checked && item.withNormValue !== '0');

        if (val.length > 0)
          returnedObject.push({
            name: item,
            price: Math.min(...val.map(v => +v.value)),
          });
      }
    }

    return returnedObject;
  }, [currentSector, eventType, selectedLocation]);

  useEffect(() => {
    if (topRef?.current) {
      topRef.current.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  }, [eyeOpen]);

  useEffect(() => {
    if (show) {
      setEyeOpen(true);
    }
  }, [show]);

  const containerRef = useRef();

  useEffect(() => {
    if (show && containerRef?.current)
      setTimeout(() => {
        containerRef.current.style.opacity = 1;
      }, 300);
  }, [show]);

  const renderEyeIcon = () => {
    if (eyeOpen) {
      return (
        <div
          aria-hidden
          onClick={() => setEyeOpen(false)}
          className="text-[#0A84FE]"
          style={{ paddingTop: px(12.2) }}
        >
          <Icon
            type={TypesIcon.EYEOPEN}
            width={px(26.47)}
            height={px(16.87)}
            viewBox="0 0 26.47 16.87"
          />
        </div>
      );
    }

    return (
      <div
        aria-hidden
        onClick={() => setEyeOpen(true)}
        className="text-[#0A84FE]"
        style={{ paddingTop: px(15) }}
      >
        <Icon
          type={TypesIcon.EYECLOSE}
          width={px(26.47)}
          height={px(16.87)}
          viewBox="0 0 26.47 16.87"
        />
      </div>
    );
  };

  const renderPromotionIcon = () => {
    if (promotion) {
      return (
        <div
          style={{
            left: px(0),
            top: px(14),
          }}
          className="absolute "
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width={px(21.622)}
            height={px(23.801)}
            viewBox="0 0 21.622 23.801"
          >
            <g id="Group_3198" data-name="Group 3198" transform="translate(-236.309 -665.069)">
              <g
                id="Group_2650"
                data-name="Group 2650"
                transform="translate(925.674 429.009) rotate(90)"
              >
                <g id="insignia" transform="translate(236.06 689.366) rotate(-90)">
                  <path
                    id="Union_24"
                    data-name="Union 24"
                    d="M10.255,17.454,0,23.8V0H21.078V23.8Z"
                    transform="translate(0 0)"
                    fill="red"
                  />
                </g>
              </g>
              <g
                id="Личная_информация"
                data-name="Личная информация"
                transform="translate(82.93 425.979)"
              >
                <text
                  id="_20"
                  data-name="20"
                  transform="translate(155 252)"
                  fill="#fff"
                  fontSize={promotion > 99 ? 8 : 10}
                  fontFamily="Helvetica-Bold, Helvetica"
                  fontWeight="700"
                >
                  <tspan x={`${promotion > 9 ? (promotion <= 99 ? 0 : -1) : 3}`} y="0">
                    {promotion}
                  </tspan>
                </text>
                <text
                  id="_"
                  data-name="%"
                  transform="translate(166 252)"
                  fill="#fff"
                  fontSize={promotion > 99 ? 8 : 10}
                  fontFamily="Helvetica"
                >
                  <tspan x={`${promotion > 9 ? (promotion <= 99 ? 0 : 1) : -3}`} y="0">
                    %
                  </tspan>
                </text>
              </g>
            </g>
          </svg>
        </div>
      );
    }

    return null;
  };

  const onClickSeven = () => {
    navigate('/booking/hints');
  };

  const tariffExtraPrices = useMemo(() => {
    const returnedObject = [];
    const enteredArray = locationsSelector?.[0]?.prices?.find(
      item => item.id === currentSector?.priceId,
    )?.rates;

    if (enteredArray) {
      const addPriceObject = (name, prop) => {
        const filteredItems = enteredArray.filter(item => item[prop] && item[prop] !== '0');
        if (filteredItems.length > 0) {
          returnedObject.push({ name, price: Math.min(...filteredItems.map(item => +item[prop])) });
        }
      };

      addPriceObject('Стоимость залога', 'deposit');
      addPriceObject('Штраф за порчу', 'damagePenalty');
    }

    return returnedObject;
  }, [currentSector, eventType, selectedLocation]);

  return (
    <>
      <Modal
        show={show}
        onClose={onClose}
        title={title}
        // eslint-disable-next-line react/no-unstable-nested-components
        customHeader={() => <ObjectOffersModalHeader title={title} onPointerDown={onClose} />}
        isShowClosePopupLine={false}
      >
        <div
          style={{
            overflowY: 'auto',
            height: '100%',
            paddingBottom: px(80),
            backgroundColor: '#000000',
          }}
        >
          <div
            style={{ marginBottom: px(60), opacity: 0, transition: 'opacity 0.3s' }}
            ref={containerRef}
          >
            <div
              style={{
                width: px(1),
                height: px(1),
              }}
              ref={topRef}
            />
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
                    <div style={{ marginRight: px(39.53) }}>{renderEyeIcon()}</div>
                    <button type="button" style={{ marginRight: px(42.5) }} onClick={onClickSeven}>
                      <Icon
                        fill="#707070"
                        type={TypesIcon.SEVEN}
                        width={px(24.5)}
                        height={px(29)}
                        viewBox="0 0 24.5 29"
                      />
                    </button>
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
                  <div
                    className="relative"
                    style={{ paddingBottom: px(10), marginRight: px(15), marginLeft: px(15) }}
                  >
                    <Dropdown
                      key={selectedLocation?.id}
                      items={locationsSelector?.map(({ name: label, id: value }) => ({
                        label,
                        value,
                      }))}
                      value={selectedLocation?.id || locationsSelector[0]}
                      onChange={id =>
                        setObject({
                          selectedLocation:
                            locationsSelector?.find(i => i?.id === id) || locationsSelector[0],
                        })
                      }
                      light
                    />
                    {renderPromotionIcon()}
                  </div>
                  <ObjectOffersSectors
                    sectors={sortedSectors}
                    setCurrentSector={setCurrentSector}
                  />
                  <ObjectOffersIcons icons={icons} />
                  <ObjectOffersTariffCards tariffCards={tariffCards} />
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
                {renderEyeIcon()}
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
                    className="... truncate text-center font-[400] text-[#39ca1c] md:text-clip"
                    style={{ fontSize: px(15), lineHeight: px(20), width: px(240) }}
                  >
                    Сектор&nbsp;{`${currentSector?.number},`}&nbsp;
                    {icons
                      ?.filter(icon => icon?.active)
                      .map(icon => icon?.label && `${icon?.label}, `)}
                  </p>
                </div>
              </div>
              {currentSector?.images?.length > 0 && (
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
                  <div className="bg-white" style={{ height: px(290), width: '100%' }}>
                    <Slider
                      images={currentSector?.images
                        ?.sort((a, b) => a.priority - b.priority)
                        ?.map(image => ({
                          type: 'image',
                          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${image?.url}`,
                        }))}
                      setShowSearch={setShowSearch}
                      sliderInRegistrationCard
                    />
                  </div>
                </div>
              )}
              {eventType !== SERVICE && currentSector?.schemas?.length > 0 && (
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
                  <div className="bg-white" style={{ height: px(290), width: '100%' }}>
                    <Slider
                      images={currentSector?.schemas
                        ?.sort((a, b) => a.priority - b.priority)
                        ?.map(schema => ({
                          type: 'image',
                          src: `${import.meta.env.VITE_REACT_APP_STATIC_URL}${schema?.url}`,
                        }))}
                      setShowSearch={setShowSearch}
                      sliderInRegistrationCard
                      prevModalOpen
                    />
                  </div>
                </div>
              )}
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
                        { label: 'Номер', pickerValue: currentSector?.number, checkBox: false },
                      ]}
                    />
                  )}
                  {currentSector?.place.length > 0 && (
                    <FieldGroupView
                      title="Место"
                      items={[
                        {
                          label: 'FREE ZONE',
                          value: 'free',
                          number: currentSector?.place?.find(
                            item => item?.name === 'free' && item.value,
                          ),
                        },
                        {
                          label: 'ЗИМНЯЯ СО ЛЬДА',
                          value: 'winterFromIce',
                          number: currentSector?.place?.find(
                            item => item?.name === 'winterFromIce' && item.value,
                          ),
                        },
                        { label: 'Мостик', value: 'bridge' },
                        { label: 'Понтон', value: 'pontoon' },
                        { label: 'Английский', value: 'english' },
                        { label: 'Дикий берег', value: 'wild' },
                      ].filter(item =>
                        currentSector.place.find(place => place.name === item.value),
                      )}
                    />
                  )}
                  {currentSector?.landscape?.length > 0 && (
                    <FieldGroupView
                      title="Ландшафт"
                      items={landscape.filter(item =>
                        currentSector?.landscape?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === FISHING && currentSector?.conditions?.length > 0 && (
                    <FieldGroupView
                      title="Условия на месте"
                      items={conditionsSector.filter(item =>
                        currentSector?.conditions?.includes(item?.value),
                      )}
                    />
                  )}
                  {currentSector?.objects?.length > 0 && (
                    <FieldGroupView
                      title={`${
                        eventType === FISHING
                          ? 'Объект на берегу'
                          : eventType === REST
                            ? 'Объект'
                            : ''
                      }`}
                      items={
                        eventType === FISHING
                          ? sectorsLoacationFishing.filter(item =>
                              currentSector?.objects?.includes(item?.value),
                            )
                          : eventType === REST
                            ? sectorsLoacationRest.filter(item =>
                                currentSector?.objects?.includes(item?.value),
                              )
                            : []
                      }
                    />
                  )}
                  {currentSector?.objectType &&
                    Object?.values(currentSector?.objectType).includes('true') && (
                      <FieldGroupView
                        title="Тип объекта"
                        items={
                          eventType === FISHING
                            ? [
                                ...OBJECT_TYPE_FISHING_CHARACTERISTICS,
                                {
                                  label: ObjectTypeFishingLocalization.CAPACITY,
                                  key: 'capacity',
                                  number: currentSector?.objectType.number,
                                  checkBox: false,
                                },
                              ].filter(
                                item =>
                                  currentSector?.objectType[item.key] === 'true' ||
                                  (item.key === 'capacity' && currentSector?.objectType.number),
                              )
                            : eventType === REST
                              ? [
                                  ...OBJECT_TYPE_REST_CHARACTERISTICS,
                                  {
                                    label: ObjectTypeRestLocalization.CAPACITY,
                                    key: 'capacity',
                                    number: currentSector?.objectType.number,
                                    checkBox: false,
                                  },
                                ].filter(
                                  item =>
                                    currentSector?.objectType[item.key] === 'true' ||
                                    (item.key === 'capacity' && currentSector?.objectType.number),
                                )
                              : []
                        }
                      />
                    )}
                  {eventType === FISHING && currentSector?.conveniences?.length > 0 ? (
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
                  ) : eventType === REST && currentSector?.conveniences?.length > 0 ? (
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
                          id: 7,
                          label: 'Спальное место',
                          value: 'bed',
                          number: currentSector?.conveniences.find(
                            convenience => convenience.name === 'bed',
                          )?.number,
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
                      ].filter(item =>
                        currentSector.conveniences.some(
                          convenience => convenience.name === item.value,
                        ),
                      )}
                    />
                  ) : (
                    ''
                  )}
                  {eventType === FISHING && currentSector?.fishingType && (
                    <FieldGroupView
                      radio
                      title="Рыбалка"
                      items={fishingTypes.filter(
                        item => currentSector?.fishingType === item?.value,
                      )}
                    />
                  )}
                  {eventType === FISHING && currentSector?.discipline?.length > 0 && (
                    <FieldGroupView
                      title="Дисциплина"
                      items={disciplines.filter(item =>
                        currentSector?.discipline?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === FISHING && currentSector?.direction?.length > 0 && (
                    <FieldGroupView
                      title="Направление"
                      items={typesOfFishingDestinations.filter(item =>
                        currentSector?.direction?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === FISHING && currentSector?.additionalConditions?.length > 0 && (
                    <FieldGroupView
                      title="Доп. условия"
                      items={additionalConditionsForFishing.filter(item =>
                        currentSector?.additionalConditions?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === FISHING && currentSector?.fishType?.length > 0 && (
                    <FieldGroupView
                      title="Виды рыб"
                      items={typesOfFish.filter(item =>
                        currentSector?.fishType?.includes(item?.value),
                      )}
                    />
                  )}

                  {eventType === REST && currentSector?.aquazone?.length > 0 && (
                    <FieldGroupView
                      title="Аквазона"
                      items={typesOfAquaZones.filter(item =>
                        currentSector?.aquazone?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === REST && currentSector?.forRest?.length > 0 && (
                    <FieldGroupView
                      title="Для отдыха"
                      items={recreationalServices.filter(item =>
                        currentSector?.forRest?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === SERVICE && currentSector?.services?.length > 0 && (
                    <FieldGroupView
                      title="Услуги"
                      items={services.filter(item =>
                        currentSector?.services?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === 'SERVICE' && (
                    <FieldGroupView
                      options={{ fontLabel: 15 }}
                      title="Наценки на услуги"
                      items={tariffExtraPrices.map(item => ({
                        label: item.name,
                        checkBox: false,
                        value: item.price,
                      }))}
                    />
                  )}
                  {eventType === 'FISHING' && (
                    <FieldGroupView
                      options={{ fontLabel: 15 }}
                      title="Тариф для 1-го гостя"
                      items={tariffPrices.map(item => ({
                        label: item.name,
                        checkBox: false,
                        value: item.price,
                      }))}
                    />
                  )}
                  {currentSector?.accessGroup?.payment.length > 0 && (
                    <FieldGroupView
                      title="Оплата при заезде"
                      items={paymentTypes.filter(item =>
                        currentSector?.accessGroup?.payment.includes(item?.value),
                      )}
                    />
                  )}
                  {currentSector?.accessGroup?.prepayment && (
                    <FieldGroupView
                      options={{ fontLabel: 15 }}
                      title="Предоплата"
                      items={[
                        {
                          label: 'Размер аванса',
                          value: `${currentSector?.accessGroup?.prepayment}`,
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
                      items={discounts.filter(item =>
                        currentSector?.accessGroup?.discounts?.includes(item?.value),
                      )}
                    />
                  )}
                  {currentSector?.accessGroup?.booking.length > 0 && (
                    <FieldGroupView
                      title="Бронирование при наличии"
                      options={{ fontLabel: 20, noHide: true }}
                      items={accessConditions.filter(item =>
                        currentSector?.accessGroup?.booking?.includes(item?.value),
                      )}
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
                  <p className="container w-full break-words text-[#ffffff]">
                    {currentSector?.description}
                  </p>
                </div>
              )}
            </div>
            {isBookingAvailable ? (
              <ScrollButtonsContainer>
                <CircleButton
                  icon={{
                    type: TypesIcon.CHAIR,
                    viewBox: '0 0 24.1 26.8',
                    width: px(24.1),
                    height: px(26.8),
                  }}
                  className="!bg-[#0A84FE]"
                  onClick={() => onBook({ locationId: selectedLocation?.id })}
                />
              </ScrollButtonsContainer>
            ) : null}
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
