/* eslint-disable unicorn/no-lonely-if */
/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable no-restricted-syntax */
import offersBackground from '@assets/images/offers-bg.png';
import { Icon } from '@components/Icon';
import { Slider } from '@components/slider';
import { px } from '@utils';
import React, { useEffect, useMemo, useRef, useState } from 'react';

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
import { CircleButton, Dropdown, Modal, ScrollButtonsContainer } from '../../../shared';
import { useObject } from '../../hooks';
import {
  FieldGroupView,
  ObjectOffersIcons,
  ObjectOffersSectors,
  ObjectOffersTariffCards,
  SortModal,
} from './components';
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

const countPrice = (price, eventType) => {
  const priceArray = [];
  if (price.isCaught && price.caughtValue !== '0' && price.caughtValue)
    priceArray.push(+price.caughtValue + (price.cost !== '0' && price.cost ? +price.cost : 0));
  if (price.isHelp && price.helpValue !== '0' && price.helpValue)
    priceArray.push(+price.helpValue + (price.cost !== '0' && price.cost ? +price.cost : 0));
  if (price.isWithNorm && price.withNormValue !== '0' && price.withNormValue)
    priceArray.push(+price.withNormValue + (price.cost !== '0' && price.cost ? +price.cost : 0));
  if (price.isWithoutNorm && price.withoutNormValue !== '0' && price.withoutNormValue)
    priceArray.push(+price.withoutNormValue + (price.cost !== '0' && price.cost ? +price.cost : 0));
  if (price.customRates) {
    for (const cr of price.customRates) {
      if (cr.checked && cr?.value !== '0' && cr?.value !== 0)
        priceArray.push(+cr.value + (price.cost !== '0' && price.cost ? +price.cost : 0));
    }
  }
  if (
    price.cost !== '0' &&
    price.cost &&
    !price.isCaught &&
    !price.isHelp &&
    !price.isWithNorm &&
    !price.isWithoutNorm &&
    Math?.min(...price.customRates.map(cr => Number(cr.checked && Number(cr.value)))) === 0
  )
    priceArray.push(+price.cost);
  // if (price.cost !== '0' && price.cost) priceArray.push(+price.cost);
  const fishingPrice = priceArray.length > 0 ? Math.min(...priceArray) : '0000';
  return {
    id: price?.id,
    priceType: PriceType[price?.type],
    periodStart: price?.periodStart,
    periodEnd: price?.periodEnd,
    cost: eventType === LocationTypes.FISHING ? fishingPrice : price?.cost,
    disabled: !price?.periodStart || !price?.periodEnd || !price?.cost,
  };
};

export const ObjectOffersModal = ({ setShowSearch, show, onClose, title, eventType }) => {
  const topRef = useRef();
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
      for (const pr of promotionArr) {
        if (
          pr.isCaught &&
          pr.caughtValue &&
          pr.caughtValue !== '0 %' &&
          +pr.caughtValue.slice(0, -1) > promo
        ) {
          promo = pr.caughtValue.slice(0, -1);
        }
        if (
          pr.isWithNorm &&
          pr.withNormValue &&
          pr.withNormValue !== '0 %' &&
          +pr.withNormValue.slice(0, -1) > promo
        ) {
          promo = pr.withNormValue.slice(0, -1);
        }
        if (
          pr.isWithoutNorm &&
          pr.withoutNormValue &&
          pr.withoutNormValue !== '0 %' &&
          +pr.withoutNormValue.slice(0, -1) > promo
        ) {
          promo = pr.withoutNormValue.slice(0, -1);
        }
        if (
          pr.isHelp &&
          pr.helpValue &&
          pr.helpValue !== '0 %' &&
          +pr.helpValue.slice(0, -1) > promo
        ) {
          promo = pr.helpValue.slice(0, -1);
        }
        if (pr.cost && pr.cost !== '0 %' && +pr.cost.slice(0, -1) > promo) {
          promo = pr.cost.slice(0, -1);
        }
        if (pr.customRates) {
          for (const cr of pr.customRates) {
            if (cr.checked && cr?.value !== '0 %')
              if (+cr.value.slice(0, -1) > promo) {
                promo = cr?.value.slice(0, -1);
              }
          }
        }
      }
      /* const promoValues = promotionArr
        .map(pr => {
          if (pr.isCaught && pr.caughtValue && pr.caughtValue !== '0 %') {
            return +pr.caughtValue.slice(0, -1);
          }
          if (pr.isWithNorm && pr.withNormValue && pr.withNormValue !== '0 %') {
            return +pr.withNormValue.slice(0, -1);
          }
          if (pr.isWithoutNorm && pr.withoutNormValue && pr.withoutNormValue !== '0 %') {
            return +pr.withoutNormValue.slice(0, -1);
          }
          if (pr.isHelp && pr.helpValue && pr.helpValue !== '0 %') {
            return +pr.helpValue.slice(0, -1);
          }
          if (pr.cost && pr.cost !== '0 %') {
            return +pr.cost.slice(0, -1);
          }
          return 0;
        })
        .filter(value => value > 0);

      promo = promoValues.length > 0 ? Math.max(...promoValues) : 0; */
    }

    setPromotion(promo);
  }, [locationsSelector, selectedLocation, currentSector, promotion]);

  const icons = useMemo(() => {
    const { place, objects, direction, services: servicesArray } = currentSector ?? {};
    const placeNamesArray = place?.map(item => item.name);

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
    };

    return [
      {
        id: 1,
        element: (
          <ShoreIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.FISHING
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
        visible: eventType === LocationTypes.FISHING,
        label:
          currentSector?.place?.bridge === 'true'
            ? 'Мостик'
            : currentSector?.place?.pontoon === 'true'
              ? 'Пантон'
              : currentSector?.place?.english === 'true'
                ? 'Английский'
                : currentSector?.place?.wild === 'true'
                  ? 'Дикий берег'
                  : '',
      },
      {
        id: 2,
        element: (
          <CanopyIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.FISHING
            ? !currentSector?.place?.free &&
              !currentSector?.place?.ice &&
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
        visible: eventType === LocationTypes.FISHING,
        label: 'Навес, шатер, зонт,...',
      },
      {
        id: 3,
        element: (
          <HouseIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.FISHING
            ? !currentSector?.place?.free &&
              !currentSector?.place?.ice &&
              !isFound(['cottage', 'bath', 'safari']) &&
              isFound(['house', 'ecoHouse', 'trailer'])
            : eventType === LocationTypes.REST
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
        visible: eventType === LocationTypes.FISHING || eventType === LocationTypes.REST,
      },
      {
        id: 4,
        element: (
          <FreeZoneIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.FISHING ? isFound(['free']) : false,
        visible: eventType === LocationTypes.FISHING,
        label: 'FREE ZONE',
      },
      {
        id: 5,
        element: (
          <IceIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.FISHING ? isFound(['winterFromIce', 'winter']) : false,
        visible: eventType === LocationTypes.FISHING,
        label: 'ЗИМНЯЯ СО ЛЬДА',
      },
      {
        id: 6,
        element: (
          <AlcoveIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.FISHING
            ? !currentSector?.place?.free &&
              !currentSector?.place?.ice &&
              !isFound(['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer', 'alcove'])
            : eventType === LocationTypes.REST
              ? !isFound(['cottage', 'bath', 'safari', 'house', 'ecoHouse', 'trailer']) &&
                isFound(['alcove'])
              : false,
        visible: eventType === LocationTypes.FISHING || eventType === LocationTypes.REST,
        label: 'Беседка',
      },
      {
        id: 7,
        element: (
          <BathIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.FISHING
            ? !currentSector?.place?.free &&
              !currentSector?.place?.ice &&
              !isFound(['cottage']) &&
              isFound(['bath'])
            : eventType === LocationTypes.REST
              ? !isFound(['cottage']) && isFound(['bath'])
              : false,
        visible: eventType === LocationTypes.FISHING || eventType === LocationTypes.REST,
        label: 'Баня, сауна',
      },
      {
        id: 8,
        element: (
          <AwningIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.FISHING
            ? !currentSector?.place?.free &&
              !currentSector?.place?.ice &&
              !isFound(['cottage', 'bath']) &&
              isFound(['safari'])
            : eventType === LocationTypes.REST
              ? !currentSector?.place?.free &&
                !currentSector?.place?.ice &&
                !isFound(['cottage', 'bath']) &&
                isFound(['tent'])
              : false,
        visible: eventType === LocationTypes.FISHING || eventType === LocationTypes.REST,
        label: 'Сафари - тент,лодж,...',
      },
      {
        id: 9,
        element: (
          <CottageIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.FISHING
            ? !currentSector?.place?.free && isFound(['cottage'])
            : eventType === LocationTypes.REST
              ? isFound(['cottage'])
              : false,
        visible: eventType === LocationTypes.FISHING || eventType === LocationTypes.REST,
        label: 'Коттедж',
      },
      {
        id: 10,
        element: (
          <HotelIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.REST && isFound(['hotel']),
        visible: eventType === LocationTypes.REST,
        label: 'Отель',
      },
      {
        id: 11,
        element: (
          <DinghyIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['boat', 'myBoat']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: isFound(['myBoat']) ? 'Со своей лодкой' : 'Прокат лодки',
      },
      {
        id: 12,
        element: (
          <BoatIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['dinghy', 'myDinghy']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: isFound(['dinghy'])
          ? 'Аренда кораблика'
          : isFound(['myDinghy'])
            ? 'Со своим корабликом'
            : '',
      },
      {
        id: 13,
        element: (
          <FishMatIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['fishMat']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Аренда мата для рыбы',
      },
      {
        id: 14,
        element: (
          <FishingRodIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['fishingRod']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Аренда удилища',
      },
      {
        id: 15,
        element: (
          <SpinningIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['spinning']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Аренда спининга',
      },
      {
        id: 16,
        element: (
          <LandingNetIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['landingNet']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Аренда подсака',
      },
      {
        id: 17,
        element: (
          <CageIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['cage']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Садок',
      },
      {
        id: 18,
        element: (
          <FloatIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['float']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Аренда маркер.поплавка',
      },
      {
        id: 19,
        element: (
          <InstructorIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['instructor']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Инструктор',
      },
      {
        id: 20,
        element: (
          <GrillIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active: eventType === LocationTypes.SERVICE ? isFound(['grill']) : false,
        visible: eventType === LocationTypes.SERVICE,
        label: 'Аренда мангала',
      },
      {
        id: 21,
        element: (
          <LureIcon
            style={{
              width: '100%',
              height: '100%',
              color: '#FFFFFF',
            }}
          />
        ),
        active:
          eventType === LocationTypes.SERVICE
            ? isFound(['lure1', 'lure2', 'lure3', 'lure4', 'lure5', 'lure6', 'lure7'])
            : false,
        visible: eventType === LocationTypes.SERVICE,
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

  /* const tariffCards = useMemo(
    () => (currentSector?.prices?.rates || []).map(price => countPrice(price, eventType)),
    [currentSector?.prices?.rates, eventType],
  ); */

  const tariffCards = useMemo(() => {
    let returnedArray = [];
    const enteredArray = locationsSelector?.[0]?.prices?.find(
      item => item.id === currentSector?.priceId,
    )?.rates;
    if (enteredArray) {
      returnedArray = ['HOUR', 'DAY', 'TWHOUR', 'NIGHT'].map(type =>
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
      const caught = enteredArray.filter(
        item => item.isCaught && item.caughtValue && item.caughtValue !== '0',
      );
      if (caught.length > 0)
        returnedObject.push({
          name: 'Поймал-отпусти',
          price: Math.min(...caught.map(item => +item.caughtValue)),
        });

      const help = enteredArray.filter(
        item => item.isHelp && item.helpValue && item.helpValue !== '0',
      );
      if (help.length > 0)
        returnedObject.push({
          name: 'Помощник',
          price: Math.min(...help.map(item => +item.helpValue)),
        });

      const withoutNorm = enteredArray.filter(
        item => item.isWithoutNorm && item.withoutNormValue && item.withoutNormValue !== '0',
      );
      if (withoutNorm.length > 0)
        returnedObject.push({
          name: 'Без нормы вылова',
          price: Math.min(...withoutNorm.map(item => +item.withoutNormValue)),
        });

      const withNorm = enteredArray.filter(
        item => item.isWithNorm && item.withNormValue && item.withNormValue !== '0',
      );
      if (withNorm.length > 0)
        returnedObject.push({
          name: 'С нормой вылова',
          price: Math.min(...withNorm.map(item => +item.withNormValue)),
        });

      const customRates = new Set(selectedLocation.customRates.map(item => item.name));
      customRates.forEach(item => {
        const val = enteredArray
          .map(ea => ea.customRates)
          .flat()
          .filter(i => i.name === item)
          .filter(v => v.checked && item.withNormValue !== '0');

        if (val.length > 0)
          returnedObject.push({
            name: item,
            price: Math.min(...val.map(v => +v.value)),
          });
      });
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
          style={{ paddingTop: px(12.2), marginRight: px(39.53) }}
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
        style={{ paddingTop: px(15), marginRight: px(39.53) }}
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
                    {renderEyeIcon()}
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
                    className="truncate text-center font-[400] text-[#39ca1c]"
                    style={{ fontSize: px(15), lineHeight: px(20), width: px(240) }}
                  >
                    Сектор&nbsp;{currentSector?.number}&nbsp;
                    {icons
                      ?.filter(icon => icon?.active)
                      .map(icon => icon?.label && `, ${icon?.label}`)}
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
                <div className="bg-white" style={{ height: px(290), width: '100%' }}>
                  {currentSector?.images?.length > 0 ? (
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
                  ) : (
                    // <img
                    //   className="h-full w-full object-cover"
                    //   src={`${bannerPlaceholder}`}
                    //   alt="bannerPlaceholder"
                    // />
                    <div />
                  )}
                </div>
              </div>
              {eventType !== LocationTypes.SERVICE && (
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
                    {currentSector?.schemas?.length > 0 ? (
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
                    ) : (
                      // <img
                      //   className="h-full w-full object-cover"
                      //   src={`${bannerPlaceholder}`}
                      //   alt="bannerPlaceholder"
                      // />
                      <div />
                    )}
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
                  {eventType === LocationTypes.FISHING && currentSector?.conditions?.length > 0 && (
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
                        eventType === LocationTypes.FISHING
                          ? 'Объект на берегу'
                          : eventType === LocationTypes.REST
                            ? 'Объект'
                            : ''
                      }`}
                      items={
                        eventType === LocationTypes.FISHING
                          ? sectorsLoacationFishing.filter(item =>
                              currentSector?.objects?.includes(item?.value),
                            )
                          : eventType === LocationTypes.REST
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
                          eventType === LocationTypes.FISHING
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
                            : eventType === LocationTypes.REST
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
                  {eventType === LocationTypes.FISHING &&
                  currentSector?.conveniences?.length > 0 ? (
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
                  ) : eventType === LocationTypes.REST &&
                    currentSector?.conveniences?.length > 0 ? (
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
                  {eventType === LocationTypes.FISHING && currentSector?.fishingType && (
                    <FieldGroupView
                      radio
                      title="Рыбалка"
                      items={fishingTypes.filter(
                        item => currentSector?.fishingType === item?.value,
                      )}
                    />
                  )}
                  {eventType === LocationTypes.FISHING && currentSector?.discipline?.length > 0 && (
                    <FieldGroupView
                      title="Дисциплина"
                      items={disciplines.filter(item =>
                        currentSector?.discipline?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === LocationTypes.FISHING && currentSector?.direction?.length > 0 && (
                    <FieldGroupView
                      title="Направление"
                      items={typesOfFishingDestinations.filter(item =>
                        currentSector?.direction?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === LocationTypes.FISHING &&
                    currentSector?.additionalConditions?.length > 0 && (
                      <FieldGroupView
                        title="Доп. условия"
                        items={additionalConditionsForFishing.filter(item =>
                          currentSector?.additionalConditions?.includes(item?.value),
                        )}
                      />
                    )}
                  {eventType === LocationTypes.FISHING && currentSector?.fishType?.length > 0 && (
                    <FieldGroupView
                      title="Виды рыб"
                      items={typesOfFish.filter(item =>
                        currentSector?.fishType?.includes(item?.value),
                      )}
                    />
                  )}

                  {eventType === LocationTypes.REST && currentSector?.aquazone?.length > 0 && (
                    <FieldGroupView
                      title="Аквазона"
                      items={typesOfAquaZones.filter(item =>
                        currentSector?.aquazone?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === LocationTypes.REST && currentSector?.forRest?.length > 0 && (
                    <FieldGroupView
                      title="Для отдыха"
                      items={recreationalServices.filter(item =>
                        currentSector?.forRest?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === LocationTypes.SERVICE && currentSector?.services?.length > 0 && (
                    <FieldGroupView
                      title="Услуги"
                      items={services.filter(item =>
                        currentSector?.services?.includes(item?.value),
                      )}
                    />
                  )}
                  {eventType === 'FISHING' && (
                    <FieldGroupView
                      options={{ fontLabel: 15 }}
                      title="Тариф для 1-го гостя"
                      // items={
                      //   [{ label: 'Без нормы вылова' }, { label: 'Штраф за поздний выезд (1 час)' }]
                      // }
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
            <ScrollButtonsContainer>
              <CircleButton
                icon={{
                  type: TypesIcon.CHAIR,
                  viewBox: '0 0 24.1 26.8',
                  width: px(24.1),
                  height: px(26.8),
                }}
                className="!bg-[#0A84FE]"
              />
            </ScrollButtonsContainer>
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
