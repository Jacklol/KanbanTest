import bgBlue from '@assets/images/bg-blue.jpg';
import { TypeSelector } from '@pbe/react-yandex-maps';
import { px } from '@utils';
import { format, parse } from 'date-fns';
import { update } from 'lodash';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';

import { Switch, TariffCard } from '../../../components';
import { TypesIcon } from '../../../types/TypesIcon';
import { Dropdown, Icon } from '../../shared';
import {
  IconsType,
  LocationTypes,
  PeriodType,
  TarifPriceType,
  TarifsTypes,
} from '../constants/types';
import { useBooking } from '../hooks';
import { Header } from '../shared/header';

export const Filter = () => {
  const {
    setData: setBooking,
    data: { locations, object, selectedLocationId },
  } = useBooking();
  const navigate = useNavigate();
  const [activeFilters, setActiveFilters] = useState([]);
  const [seletedTariff, setSeletedTarif] = useState({});
  const [counterGuests, setCounterGuests] = useState(1);
  const [counterService, setCounterService] = useState(1);
  const [counterHelpers, setCounterHelpers] = useState(0);
  const [iconsArray, setIconsArray] = useState([]);
  const [isCaughtValue, setIsCaughtValue] = useState(false);
  const [withNorm, setWithNorm] = useState(false);
  const [withoutNorm, setWithoutNorm] = useState(false);
  const [custumTarifData, setCustumTarifData] = useState(false);

  const [promotion, setPromotion] = useState(0);

  const resetAllCheckboxeds = () => {
    setIsCaughtValue(false);
    setWithNorm(false);
    setWithoutNorm(false);
    setCustumTarifData(false);
  };

  const isTarifSelected = useMemo(
    () => isCaughtValue || withNorm || withoutNorm || custumTarifData?.checked,
    [isCaughtValue, withNorm, withoutNorm, custumTarifData],
  );

  useLayoutEffect(() => {
    if (!selectedLocationId) {
      setBooking({
        selectedLocationId: Number(localStorage.getItem('selected_locations_id')) || 0,
      });
    }
  }, [selectedLocationId, locations]);

  useLayoutEffect(() => {
    if (selectedLocationId) {
      localStorage.setItem('selected_locations_id', selectedLocationId);
    }
  }, [selectedLocationId]);

  const selectedLocations = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [locations, selectedLocationId],
  );

  const allRates = useMemo(
    () => selectedLocations?.prices.flatMap(({ rates }) => rates),
    [locations, selectedLocations],
  );

  const selectedRates = useMemo(
    () => allRates?.filter(rate => rate.type === seletedTariff.type),
    [seletedTariff, allRates],
  );

  const getTspanPromotion = () => {
    if (promotion <= 9 && promotion <= 99) {
      return (
        <tspan x="3" y="0">
          {promotion}
        </tspan>
      );
    }

    if (promotion > 99) {
      return (
        <tspan x="-1" y="0">
          {promotion}
        </tspan>
      );
    }

    return (
      <tspan x="0" y="0">
        {promotion}
      </tspan>
    );
  };

  const getTspanInterest = () => {
    if (promotion <= 9 && promotion <= 99) {
      return (
        <tspan x="-3" y="0">
          %
        </tspan>
      );
    }

    if (promotion > 99) {
      return (
        <tspan x="1" y="0">
          %
        </tspan>
      );
    }

    return (
      <tspan x="0" y="0">
        %
      </tspan>
    );
  };

  const getMinCostObjectForFishing = type => {
    const filteredFromType = allRates.filter(
      rate => rate.type === type && rate.periodEnd && rate.periodStart,
    );

    const priceСalculated = filteredFromType.map(item => {
      const { cost, withNormValue, withoutNormValue, caughtValue, helpValue, customRates } =
        item ?? {};

      const customRatesValue = customRates?.flatMap(({ value }) => value);
      // TODO: first promotion sencond discount
      const priceArray = [
        withNormValue ? Number(withNormValue) : 0,
        withoutNormValue ? Number(withoutNormValue) : 0,
        caughtValue ? Number(caughtValue) : 0,
        helpValue ? Number(helpValue) : 0,
        Math.min(...customRatesValue),
      ];

      // eslint-disable-next-line no-param-reassign
      item.price = Number(cost) + Math.min(...priceArray.filter(rate => rate !== 0));
      return item;
    });

    return priceСalculated.reduce(
      (min, item) => (item.price < min.price && item.price > 0 ? item : min),
      {
        price: Number.POSITIVE_INFINITY,
      },
    );
  };

  const getMinCostObjectForPauseService = type => {
    // TODO: first promotion sencond discount
    const filteredFromType = allRates.filter(
      rate => rate.type === type && rate.periodEnd && rate.periodStart,
    );

    const formatedPeriod = filteredFromType.reduce(
      (min, item) => (item.cost < min.cost ? item : min),
      {
        cost: Number.POSITIVE_INFINITY,
      },
    );

    /**
     * Finde min max time:
     */
    if (type === PeriodType.HOUR) {
      const periodsStartArray = filteredFromType.flatMap(({ periodStart }) => periodStart);
      const periodsEndtArray = filteredFromType.flatMap(({ periodEnd }) => periodEnd);

      if (periodsStartArray[0] && periodsEndtArray[0]) {
        const minTime = Math.min(
          ...periodsStartArray.map(time => {
            const [hours, minutes] = time.split(':');
            return new Date(0, 0, 0, hours, minutes);
          }),
        );

        const maxTime = Math.max(
          ...periodsEndtArray.map(time => {
            const [hours, minutes] = time.split(':');
            return new Date(0, 0, 0, hours, minutes);
          }),
        );

        formatedPeriod.periodStart = format(minTime, 'HH:mm');
        formatedPeriod.periodEnd = format(maxTime, 'HH:mm');
      }
    }

    return formatedPeriod;
  };

  const periods = useMemo(() => {
    let minCostDayObject;
    let minCostNightObject;
    let minCostTwhourObject;

    if (allRates) {
      if (selectedLocations?.type === LocationTypes.FISHING) {
        minCostDayObject = getMinCostObjectForFishing(PeriodType.DAY);
        minCostDayObject.priceType = TarifPriceType[minCostDayObject.type];
        if (!minCostDayObject?.id) {
          minCostDayObject = {
            id: 1,
            periodEnd: null,
            periodStart: null,
            price: 0,
            priceType: TarifPriceType.DAY,
          };
        }

        minCostTwhourObject = getMinCostObjectForFishing(PeriodType.TWHOUR);
        minCostTwhourObject.priceType = TarifPriceType[minCostTwhourObject.type];
        if (!minCostTwhourObject?.id) {
          minCostTwhourObject = {
            id: 2,
            periodEnd: null,
            periodStart: null,
            price: 0,
            priceType: TarifPriceType.TWHOUR,
          };
        }

        minCostNightObject = getMinCostObjectForFishing(PeriodType.NIGHT);
        minCostNightObject.priceType = TarifPriceType[minCostNightObject.type];
        if (!minCostNightObject?.id) {
          minCostNightObject = {
            id: 2,
            periodEnd: null,
            periodStart: null,
            price: 0,
            priceType: TarifPriceType.TWHOUR,
          };
        }
      }

      if (selectedLocations?.type !== LocationTypes.FISHING) {
        minCostDayObject = getMinCostObjectForPauseService(PeriodType.DAY);
        minCostDayObject.priceType = TarifPriceType[minCostDayObject.type];
        minCostDayObject.price = minCostDayObject.cost;
        if (!minCostDayObject?.id) {
          minCostDayObject = {
            id: 2,
            periodEnd: null,
            periodStart: null,
            price: 0,
            priceType: TarifPriceType.DAY,
          };
        }

        minCostTwhourObject = getMinCostObjectForPauseService(PeriodType.TWHOUR);
        minCostTwhourObject.priceType = TarifPriceType[minCostTwhourObject.type];
        minCostTwhourObject.price = minCostTwhourObject.cost;
        if (!minCostTwhourObject?.id) {
          minCostTwhourObject = {
            id: 2,
            periodEnd: null,
            periodStart: null,
            price: 0,
            priceType: TarifPriceType.TWHOUR,
          };
        }

        minCostNightObject = getMinCostObjectForPauseService(PeriodType.HOUR);
        minCostNightObject.priceType = TarifPriceType[minCostNightObject.type];
        minCostNightObject.price = minCostNightObject.cost;
        if (!minCostNightObject?.id) {
          minCostNightObject = {
            id: 2,
            periodEnd: null,
            periodStart: null,
            price: 0,
            priceType: TarifPriceType.HOUR,
          };
        }
      }
    }

    if (allRates?.length <= 0) {
      return [];
    }

    const periodsArray = [minCostDayObject, minCostTwhourObject, minCostNightObject];
    /*
     * Calculate and set price
     */

    // FIXME: check all tarifc from type caughtValue withNormValue withoutNormValue custumTarifData
    // and select minimal

    if (selectedLocations?.type === LocationTypes.FISHING && isTarifSelected) {
      if (isCaughtValue) {
        const period = periodsArray.find(item => item.type === seletedTariff.type);
        period.price = Number(period.cost) + Number(seletedTariff.caughtValue);
      }

      if (withNorm) {
        const period = periodsArray.find(item => item.type === seletedTariff.type);
        period.price = Number(period.cost) + Number(seletedTariff.withNormValue);
      }

      if (withoutNorm) {
        const period = periodsArray.find(item => item.type === seletedTariff.type);
        period.price = Number(period.cost) + Number(seletedTariff.withoutNormValue);
      }

      if (custumTarifData.checked) {
        const period = periodsArray.find(item => item.type === seletedTariff.type);
        period.price = Number(period.cost) + Number(custumTarifData.item.value);
      }
    }

    return periodsArray;
  }, [
    allRates,
    selectedRates,
    isTarifSelected,
    seletedTariff,
    isTarifSelected,
    withNorm,
    withoutNorm,
    custumTarifData,
  ]);

  useEffect(() => {
    const promotionArr = locations
      ?.find(item => item.id === selectedLocationId)
      ?.promotions?.flatMap(({ rates }) => rates);

    let promo = 0;
    if (promotionArr) {
      /**
       * get MAX promo
       */
      // eslint-disable-next-line no-restricted-syntax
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
          // eslint-disable-next-line no-restricted-syntax
          for (const cr of pr.customRates) {
            if (cr.checked && cr?.value !== '0 %' && +cr.value.slice(0, -1) > promo) {
              promo = cr?.value.slice(0, -1);
            }
            // priceArray.push(+cr.value + (cost !== '0' && cost ? +cost : 0));
          }
        }
      }
    }

    setPromotion(promo);
  }, [JSON.stringify(locations), selectedLocationId, periods]);

  const allSections = useMemo(
    () => selectedLocations?.prices.flatMap(({ sections }) => sections),
    [selectedLocations],
  );

  useEffect(() => {
    setBooking({
      selectedSections: allSections,
    });
  }, [allSections]);

  const conditions = useMemo(() => {
    const allPlace = allSections?.flatMap(({ place }) => place);
    const allPlaceNames = allPlace?.flatMap(({ name }) => name);
    const allServices = allSections?.flatMap(({ services }) => services);
    const allObjects = allSections?.flatMap(({ objects }) => objects);
    const allDirection = allSections?.flatMap(({ direction }) => direction);

    return [
      ...(allObjects ?? []),
      ...(allPlaceNames ?? []),
      ...(allDirection ?? []),
      ...(allServices ?? []),
    ];
  }, [allSections]);

  const isFound = arrayConditions => {
    if (conditions.length > 0) {
      const foundConditions = arrayConditions.some(condition => conditions.includes(condition));

      return !!foundConditions;
    }

    return false;
  };

  const isActive = (type, conditionsArray, includesConditionArray = []) => {
    if (includesConditionArray.length <= 0) {
      return isFound(conditionsArray);
    }

    if (includesConditionArray.length > 0) {
      return isFound(conditionsArray) && !isFound(includesConditionArray);
    }

    return false;
  };

  const icons = useMemo(() => {
    const foundElementType = type => !!allSections?.some(el => type.includes(el.type));
    return Object.entries(IconsType)
      .map(([key, value]) => ({ key, ...value }))
      .map(item => ({
        key: item.key,
        iconJsx: IconsType[item.key].icon,
        active: isActive(
          IconsType[item.key].type,
          IconsType[item.key].conditions,
          IconsType[item.key].conditionsUnInclude,
        ),
        visible: foundElementType(IconsType[item.key].type),
      }))
      ?.filter(icon => icon.visible === true)
      .sort((a, b) => {
        if (a.active && (a.label === 'winter_from_ice' || a.label === 'free_zone')) {
          return -1;
        }
        if (a.active && (b.label === 'winter_from_ice' || b.label === 'free_zone')) {
          return 1;
        }
        if (a.active && !b.active) {
          return -1;
        }
        if (!a.active && b.active) {
          return 1;
        }
        return 0;
      });
  }, [selectedLocations, conditions, allSections]);

  useEffect(() => {
    setIconsArray(icons);
  }, [icons]);

  const buttonIsActive = useMemo(() => {
    if (selectedLocations?.type === LocationTypes.FISHING) {
      return seletedTariff?.id && activeFilters.length > 0 && isTarifSelected;
    }

    return activeFilters.length > 0;
  }, [seletedTariff, activeFilters, isTarifSelected]);

  const getPrice = useCallback(
    price => {
      if (selectedLocations?.type === LocationTypes.FISHING) {
        return counterGuests ? price * counterGuests : price;
      }

      if (selectedLocations?.type === LocationTypes.REST) {
        return price;
      }

      if (selectedLocations?.type === LocationTypes.SERVICE) {
        return counterService ? price * counterService : price;
      }

      return price;
    },
    [counterGuests, counterService],
  );

  const iconActive = useCallback(icon => activeFilters.includes(icon.key), [activeFilters]);

  return (
    <main style={{ background: 'none' }}>
      <div
        style={{
          position: 'fixed',
          top: 0,
          width: '100%',
          height: '100dvh',
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100%',
          zIndex: -1,
        }}
      />
      <Header
        topMargin={0}
        topPadding={10}
        showHeaderTitle
        showLeftBackButton
        backHandler={() => {
          navigate(`/booking/${object?.id}`);
        }}
      />

      <div
        style={{
          paddingRight: px(15),
          paddingBottom: px(15),
          paddingLeft: px(15),
        }}
      >
        <div
          className="flex justify-center"
          style={{
            paddingTop: px(29),
          }}
        >
          <div className="flex justify-center">
            <div style={{ width: px(30) }}>
              <Icon
                style={{
                  opacity: '50%',
                }}
                type={TypesIcon.SETTINGSBOOKING}
                width={px(20)}
                height={px(19)}
                viewBox="0 0 20 19"
              />
            </div>
            <h4 style={{ fontSize: px(32), color: 'white', opacity: '50%' }}>Фильтр</h4>
          </div>
        </div>
        <div
          className="relative"
          style={{
            marginBottom: px(20),
          }}
        >
          {promotion !== 0 && (
            <div
              style={{
                left: px(0),
                top: px(15),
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
                      {getTspanPromotion()}
                    </text>
                    <text
                      id="_"
                      data-name="%"
                      transform="translate(166 252)"
                      fill="#fff"
                      fontSize={promotion > 99 ? 8 : 10}
                      fontFamily="Helvetica"
                    >
                      {getTspanInterest()}
                    </text>
                  </g>
                </g>
              </svg>
            </div>
          )}
          {/*
           * Location config:
           */}
          <Dropdown
            light
            items={locations?.map(({ name: label, id: value }) => ({
              label,
              value,
            }))}
            value={selectedLocationId}
            onChange={value => {
              setBooking({ selectedLocationId: value });
              navigate(`/booking/${object?.id}`);
            }}
          />
        </div>
        {/*
         * Icon filter:s
         */}
        <div
          style={{
            marginBottom: px(20),
            height: px(42),
          }}
        >
          <Swiper spaceBetween={8} slidesPerView={6}>
            {iconsArray.map(icon => (
              <div key={icon?.key ?? Math.random()}>
                <SwiperSlide key={icon?.key ?? Math.random()}>
                  <button
                    className="flex items-center justify-center"
                    style={{
                      opacity: icon?.active && seletedTariff?.id ? '100%' : '50%',
                      width: px(42),
                      height: px(43),
                      borderRadius: px(10),
                      borderWidth: px(1),
                      borderColor: iconActive(icon) ? '#0A84FE' : '#444444',
                    }}
                    type="button"
                    disabled={!icon?.active && !seletedTariff?.id}
                    onClick={() => {
                      const changedActiveFilters = [...activeFilters];

                      if (icon?.active && seletedTariff?.id) {
                        /**
                         * Disable multy select
                         */
                        if (selectedLocations.type === LocationTypes.REST) {
                          if (changedActiveFilters.length > 0) {
                            changedActiveFilters.splice(activeFilters.indexOf(icon?.key), 1);
                          }

                          if (changedActiveFilters.length <= 0) {
                            changedActiveFilters.push(icon?.key);
                          }
                        }

                        /**
                         * Enable multy select
                         */
                        if (
                          selectedLocations.type === LocationTypes.FISHING ||
                          selectedLocations.type === LocationTypes.SERVICE
                        ) {
                          const indexIcon = iconsArray.findIndex(item => item.key === icon?.key);
                          iconsArray[indexIcon].checked = !iconsArray[indexIcon].checked;
                          setIconsArray([...iconsArray]);

                          const indexFilter = activeFilters.indexOf(icon?.key);

                          if (indexFilter >= 0) {
                            changedActiveFilters.splice(activeFilters.indexOf(icon?.key), 1);
                          }

                          if (indexFilter < 0) {
                            changedActiveFilters.push(icon?.key);
                          }
                        }

                        setActiveFilters(changedActiveFilters);
                      }
                    }}
                  >
                    {icon.iconJsx}
                  </button>
                </SwiperSlide>
              </div>
            ))}
          </Swiper>
        </div>
        {/*
         * Period config:
         */}
        <div style={{ marginBottom: px(36) }}>
          <div
            className="flex items-center justify-center"
            style={{ gap: px(10), height: px(150) }}
          >
            {periods.map(period => {
              const { price, periodStart, periodEnd, priceType, disabled, id } = period ?? {};

              // eslint-disable-next-line consistent-return
              const getDisabled = () => {
                if (disabled) {
                  return disabled;
                }

                if (
                  periodEnd === null ||
                  periodEnd === '00:00' ||
                  periodEnd === '00' ||
                  periodStart === null ||
                  periodStart === '00:00' ||
                  periodStart === '00'
                ) {
                  return true;
                }

                if (!price) {
                  return disabled;
                }
              };

              return (
                <div key={id ?? Math.random()}>
                  <TariffCard
                    handler={() => {
                      if (!getDisabled()) {
                        setSeletedTarif(period);
                        resetAllCheckboxeds();
                        setActiveFilters([]);
                      }
                    }}
                    borderColor={seletedTariff?.id === period?.id ? '#0A84FE' : '#444444'}
                    key={priceType}
                    price={getPrice(price)}
                    startTime={periodStart}
                    endTime={periodEnd}
                    typeTime={priceType}
                    disabled={getDisabled()}
                    bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
                    priceColor="#0A84FE"
                  />
                </div>
              );
            })}
          </div>
        </div>
        {/*
         * Tarifs data config:
         */}
        {activeFilters.length > 0 && (
          <div>
            <div
              className="flex flex-row justify-between"
              style={{
                marginBottom: px(31),
              }}
            >
              <div className="flex items-center">
                <p
                  className="font-normal opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(15),
                    lineHeight: px(18),
                  }}
                >
                  {selectedLocations?.type === LocationTypes.SERVICE ? 'Колличество' : 'Гостей'}
                </p>
              </div>

              <div className="flex flex-row">
                <button
                  className="font-light"
                  type="button"
                  style={{
                    color: 'white',
                    fontSize: px(50),
                  }}
                  onClick={() => {
                    if (selectedLocations?.type === LocationTypes.SERVICE && counterService > 1) {
                      setCounterService(counterService - 1);
                    }
                    if (selectedLocations?.type !== LocationTypes.SERVICE && counterGuests > 1) {
                      setCounterGuests(counterGuests - 1);
                    }
                  }}
                >
                  <Icon
                    type={TypesIcon.MINUSBUTTON}
                    viewBox="0 0 31 31"
                    width={px(31)}
                    height={px(31)}
                  />
                </button>
                <div
                  className="flex items-center justify-center"
                  style={{
                    width: px(31),
                    height: px(31),
                  }}
                >
                  <span
                    style={{
                      color: '#0A84FE',
                      fontSize: px(32),
                      lineHeight: px(38),
                    }}
                  >
                    {selectedLocations?.type === LocationTypes.SERVICE
                      ? counterService
                      : counterGuests}
                  </span>
                </div>
                <button
                  className="font-light"
                  type="button"
                  style={{
                    color: 'white',
                    fontSize: px(32),
                  }}
                  onClick={() => {
                    if (selectedLocations?.type === LocationTypes.SERVICE) {
                      setCounterService(counterService + 1);
                      setBooking({
                        counterService,
                      });
                    }

                    if (selectedLocations?.type !== LocationTypes.SERVICE && counterGuests) {
                      setCounterGuests(counterGuests + 1);
                    }
                  }}
                >
                  <Icon
                    type={TypesIcon.PLUSBUTTON}
                    viewBox="0 0 31 31"
                    width={px(31)}
                    height={px(31)}
                  />
                </button>
              </div>
            </div>

            {isCaughtValue && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    Помощников
                  </p>
                </div>
                <div className="flex flex-row">
                  <button
                    className="font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(50),
                    }}
                    onClick={() => {
                      if (counterHelpers > 0) {
                        setCounterHelpers(counterHelpers - 1);
                      }
                    }}
                  >
                    <Icon
                      type={TypesIcon.MINUSBUTTON}
                      viewBox="0 0 31 31"
                      width={px(31)}
                      height={px(31)}
                    />
                  </button>
                  <div
                    className="flex items-center justify-center"
                    style={{
                      width: px(31),
                      height: px(31),
                    }}
                  >
                    <span
                      style={{
                        color: '#0A84FE',
                        fontSize: px(32),
                        lineHeight: px(38),
                      }}
                    >
                      {counterHelpers}
                    </span>
                  </div>
                  <button
                    className="font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                    }}
                    onClick={() => {
                      if (counterHelpers < 2) {
                        setCounterHelpers(counterHelpers + 1);
                      }
                    }}
                  >
                    <Icon
                      type={TypesIcon.PLUSBUTTON}
                      viewBox="0 0 31 31"
                      width={px(31)}
                      height={px(31)}
                    />
                  </button>
                </div>
              </div>
            )}

            {selectedLocations.type === LocationTypes.FISHING && seletedTariff?.isCaught && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    Поймал - отпусти
                  </p>
                </div>
                <div className="flex flex-row">
                  <Link
                    to="/"
                    className="flex items-center justify-center font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                      width: px(50),
                      height: px(50),
                    }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      viewBox="0 0 26.47 16.87"
                      width={px(26.47)}
                      height={px(16.87)}
                    />
                  </Link>
                  <div className="flex items-center justify-center">
                    <Switch
                      toggle={isCaughtValue}
                      setToggle={() => {
                        resetAllCheckboxeds();
                        setIsCaughtValue(!isCaughtValue);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
            {selectedLocations.type === LocationTypes.FISHING && seletedTariff.isWithoutNorm && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    Без нормы вылова
                  </p>
                </div>
                <div className="flex flex-row">
                  <Link
                    to="/"
                    className="flex items-center justify-center font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                      width: px(50),
                      height: px(50),
                    }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      viewBox="0 0 26.47 16.87"
                      width={px(26.47)}
                      height={px(16.87)}
                    />
                  </Link>
                  <div className="flex items-center justify-center">
                    <Switch
                      toggle={withoutNorm}
                      setToggle={() => {
                        resetAllCheckboxeds();
                        setWithoutNorm(!withoutNorm);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
            {selectedLocations.type === LocationTypes.FISHING && seletedTariff?.isWithNorm && (
              <div
                className="flex flex-row justify-between"
                style={{
                  marginBottom: px(31),
                }}
              >
                <div className="flex items-center">
                  <p
                    className="font-normal opacity-50"
                    style={{
                      color: 'white',
                      fontSize: px(15),
                      lineHeight: px(18),
                    }}
                  >
                    С нормой вылова
                  </p>
                </div>
                <div className="flex flex-row">
                  <Link
                    to="/"
                    className="flex items-center justify-center font-light"
                    type="button"
                    style={{
                      color: 'white',
                      fontSize: px(32),
                      width: px(50),
                      height: px(50),
                    }}
                  >
                    <Icon
                      type={TypesIcon.EYEOPEN}
                      viewBox="0 0 26.47 16.87"
                      width={px(26.47)}
                      height={px(16.87)}
                    />
                  </Link>
                  <div className="flex items-center justify-center">
                    <Switch
                      toggle={withNorm}
                      setToggle={() => {
                        resetAllCheckboxeds();
                        setWithNorm(!withNorm);
                      }}
                    />
                  </div>
                </div>
              </div>
            )}
            {selectedLocations.type === LocationTypes.FISHING &&
              seletedTariff?.customRates.map(item => (
                <div
                  key={item.name}
                  className="flex flex-row justify-between"
                  style={{
                    marginBottom: px(31),
                  }}
                >
                  <div className="flex items-center">
                    <p
                      className="font-normal opacity-50"
                      style={{
                        color: 'white',
                        fontSize: px(15),
                        lineHeight: px(18),
                      }}
                    >
                      {item?.name}
                    </p>
                  </div>
                  <div className="flex flex-row">
                    <Link
                      to="/"
                      className="flex items-center justify-center font-light"
                      type="button"
                      style={{
                        color: 'white',
                        fontSize: px(32),
                        width: px(50),
                        height: px(50),
                      }}
                    >
                      <Icon
                        type={TypesIcon.EYEOPEN}
                        viewBox="0 0 26.47 16.87"
                        width={px(26.47)}
                        height={px(16.87)}
                      />
                    </Link>
                    <div className="flex items-center justify-center">
                      <Switch
                        toggle={custumTarifData?.checked}
                        setToggle={() => {
                          resetAllCheckboxeds();
                          setCustumTarifData({
                            item,
                            checked: !custumTarifData?.checked,
                          });
                        }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            <div style={{ backgroundColor: 'black' }}>
              <button
                disabled={!buttonIsActive}
                style={{
                  width: px(290),
                  height: px(60),
                  backgroundColor: '#0A84FE',
                  color: 'white',
                  fontSize: px(20),
                  opacity: buttonIsActive ? '100%' : '50%',
                }}
                type="button"
                onClick={() => {
                  setBooking({
                    filterData: {
                      activeFilters,
                      seletedTariff,
                      counterGuests,
                      counterHelpers,
                      counterService,
                      configTariff: {
                        custumTarifData,
                        withoutNorm,
                        withNorm,
                        isCaughtValue,
                      },
                    },
                  });
                  navigate(`/booking/${object?.id}/sector-selection`);
                }}
              >
                Применить
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
};
export default Filter;
