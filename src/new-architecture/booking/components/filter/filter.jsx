import { COLORS } from '@colors';
import { Switch, TariffCard } from '@components';
import { linkIconWithSector } from '@helpers/booking/linkIconWithSector';
import {
  getPromotionWithoutSelectedTariffAndSector,
  getTariffPromotion,
} from '@helpers/booking/promotions';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { isWithinInterval } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import moment from 'moment/moment';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';

import { isSectorSingleSelected } from '@/new-architecture/booking/components/filter/helpers';
import { BlueBackground } from '@/new-architecture/booking/shared/blue-background';
import { IconModeHelper } from '@/new-architecture/booking/shared/icon-mode';
import { mapSectorToFields } from '@/new-architecture/profile/offers/helpers/sector.helpers';

import { Dropdown, Icon } from '../../../shared';
import { IconsType, LocationTypes, PeriodType, TarifPriceType } from '../../constants/types';
import { useBooking } from '../../hooks';
import { Header } from '../../shared/header';

const getPromotionElement = resultPromotion => {
  if (Number(resultPromotion)) {
    if (resultPromotion <= 9 && resultPromotion <= 99) {
      return (
        <tspan x="3" y="0">
          {resultPromotion}
        </tspan>
      );
    }

    if (resultPromotion > 99) {
      return (
        <tspan x="-1" y="0">
          {resultPromotion}
        </tspan>
      );
    }

    return (
      <tspan x="0" y="0">
        {resultPromotion}
      </tspan>
    );
  }
};

export const Filter = () => {
  const { state: locationState } = useLocation();
  const {
    setData: setBooking,
    data: { filterData, locations, object, selectedLocationId, user, pauseSportPageType },
  } = useBooking();

  const navigate = useNavigate();
  const [activeFilters, setActiveFilters] = useState([]);
  const [selectedTariff, setSelectedTariff] = useState({});
  const [counterGuests, setCounterGuests] = useState(1);
  const [counterService, setCounterService] = useState(1);
  const [counterHelpers, setCounterHelpers] = useState(0);
  const [iconsArray, setIconsArray] = useState([]);
  const [isCaughtValue, setIsCaughtValue] = useState(false);
  const [withNorm, setWithNorm] = useState(false);
  const [withoutNorm, setWithoutNorm] = useState(false);
  const [custumTarifData, setCustumTarifData] = useState(false);
  const [promotion, setPromotion] = useState(0);

  const [linkedIcons, setLinkedIcons] = useState([]);
  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  const resetAllCheckboxeds = () => {
    setIsCaughtValue(false);
    setWithNorm(false);
    setWithoutNorm(false);
    setCustumTarifData(false);
  };

  const isTarifSelected = useMemo(
    () => isCaughtValue || withNorm || withoutNorm || custumTarifData?.checkeCustomRateId,
    [isCaughtValue, withNorm, withoutNorm, custumTarifData],
  );

  useLayoutEffect(() => {
    if (!selectedLocationId) {
      setBooking({
        selectedLocationId:
          locationState?.locationId === undefined
            ? Number(localStorage.getItem('selected_locations_id')) || 0
            : locationState?.locationId,
      });
    }
  }, [selectedLocationId, setBooking, locations, locationState?.locationId]);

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
    () =>
      selectedLocations?.prices.flatMap(location => {
        const sectionsId = location.sections.map(section => section.id);
        return location.rates.map(rate => ({ ...rate, sectionsId }));
      }),
    [locations, selectedLocations],
  );

  const getPromotion = () => {
    const promotionWithoutSelectedTariffAndSector = getPromotionWithoutSelectedTariffAndSector(
      locations,
      selectedTariff,
    );
    if (promotionWithoutSelectedTariffAndSector) return promotionWithoutSelectedTariffAndSector;
    const promotions = selectedLocations?.promotions.at(0)?.rates;
    const promotionsForCurrentPeriodType = promotions?.find(
      rate => rate.type === selectedTariff.type,
    );
    if (promotionsForCurrentPeriodType) {
      const { timeZone } = selectedLocations || {};
      const { periodStart, periodEnd, objectPeriodStart, objectperiodEnd } =
        promotionsForCurrentPeriodType;
      let today = new Date();
      let comparePeriodStart = toZonedTime(periodStart, timeZone);
      let comparePeriodEnd = toZonedTime(periodEnd, timeZone);
      let compareObjectPeriodStart = toZonedTime(objectPeriodStart, timeZone);
      let compareObjectPeriodEnd = toZonedTime(objectperiodEnd, timeZone);
      if (filterData?.seletedTariff?.type !== PeriodType.HOUR) {
        today = moment(today).startOf('day').toString();
        comparePeriodStart = moment(comparePeriodStart).startOf('day').toString();
        comparePeriodEnd = moment(comparePeriodEnd).startOf('day').toString();
        compareObjectPeriodStart = moment(compareObjectPeriodStart).startOf('day').toString();
        compareObjectPeriodEnd = moment(compareObjectPeriodEnd).startOf('day').toString();
      }
      const isPromotionActiveNow = isWithinInterval(
        today,
        { start: comparePeriodStart, end: comparePeriodEnd },
        { inclusive: true },
      );
      const isObjectPromotionActiveNow = isWithinInterval(
        today,
        {
          start: compareObjectPeriodStart,
          end: compareObjectPeriodEnd,
        },
        { inclusive: true },
      );
      return getTariffPromotion(
        promotionsForCurrentPeriodType,
        isCaughtValue,
        withNorm,
        withoutNorm,
        custumTarifData,
        isPromotionActiveNow,
        isObjectPromotionActiveNow,
        counterHelpers,
        locations,
      );
    }
    return null;
  };

  const promotionElement = useMemo(() => getPromotionElement(promotion), [promotion]);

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

  const periods = useMemo(() => {
    let minCostDayObject;
    let minCostNightObject;
    let minCostTwhourObject;

    const getPeriod = (periodType, id) => {
      if (allRates === undefined) return;
      const filteredRates = allRates.filter(item => item.type === periodType);
      let customRatesFound = filteredRates
        .flatMap(({ customRates }) => customRates)
        .filter(el => el.value !== 0 && el.checked === true);

      function unique(arr) {
        const result = [];
        for (const str of arr) {
          if (!result.some(item => item.customRateId === str.customRateId)) {
            result.push(str);
          }
        }
        return result;
      }

      customRatesFound = unique(customRatesFound);

      return {
        isCaught: filteredRates.flatMap(({ isCaught }) => isCaught).find(el => el === true),
        isHelp: filteredRates.flatMap(({ isHelp }) => isHelp).find(el => el === true),
        isWithNorm: filteredRates.flatMap(({ isWithNorm }) => isWithNorm).find(el => el === true),
        isWithoutNorm: filteredRates.flatMap(({ isWithoutNorm }) => isWithoutNorm).find(Boolean),
        customRates: customRatesFound,
        type: periodType,
        priceType: TarifPriceType[periodType],
        checked: false,
        id,
        isActiveFormCoast: !filteredRates
          .flatMap(({ cost }) => Number(cost))
          .some(item => item > 0),
      };
    };

    if (selectedLocations?.type === LocationTypes.FISHING) {
      minCostDayObject = getPeriod(PeriodType.DAY, 1);
      minCostTwhourObject = getPeriod(PeriodType.TWHOUR, 2);
      minCostNightObject = getPeriod(PeriodType.NIGHT, 3);
    } else {
      minCostDayObject = getPeriod(PeriodType.DAY, 1);
      minCostTwhourObject = getPeriod(PeriodType.TWHOUR, 2);
      minCostNightObject = getPeriod(PeriodType.HOUR, 3);
    }

    return [minCostDayObject, minCostTwhourObject, minCostNightObject];
  }, [allRates]);

  useEffect(() => {
    const currentPromotion = getPromotion();
    setPromotion(currentPromotion);
  }, [
    JSON.stringify(locations),
    selectedLocationId,
    periods,
    isCaughtValue,
    counterHelpers,
    withNorm,
    withoutNorm,
    selectedTariff,
    custumTarifData,
  ]);

  const allSections = useMemo(
    () => selectedLocations?.prices.flatMap(({ sections }) => sections),
    [selectedLocations],
  );

  useEffect(() => {
    setBooking({
      selectedSections: allSections,
    });
  }, [allSections]);

  const conditionIconsShow = sections => {
    const allPlace = sections?.flatMap(({ place }) => place);
    const allPlaceNames = allPlace?.flatMap(({ name }) => name);
    const allServices = sections?.flatMap(({ services }) => services);
    const allObjects = sections?.flatMap(({ objects }) => objects);
    const allDirection = sections?.flatMap(({ direction }) => direction);

    return [
      ...(allObjects ?? []),
      ...(allPlaceNames ?? []),
      ...(allDirection ?? []),
      ...(allServices ?? []),
    ];
  };

  const conditions = useMemo(() => conditionIconsShow(allSections), [allSections]);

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

  const checkAllowanceIsOpen = icon => {
    const zonedToday = toZonedTime(new Date(), selectedLocations.timeZone);

    const checkIsBlocked = sectionGroup => {
      const zonedStart = toZonedTime(sectionGroup.blockStart, selectedLocations.timeZone);
      const zonedEnd = toZonedTime(sectionGroup.blockEnd, selectedLocations.timeZone);

      return (
        sectionGroup.isBlocked && isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd })
      );
    };

    const checkIsOpen = sectionGroup => {
      const zonedStart = toZonedTime(sectionGroup.openStart, selectedLocations.timeZone);
      const zonedEnd = toZonedTime(sectionGroup.openEnd, selectedLocations.timeZone);

      return (
        sectionGroup.isOpen && isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd })
      );
    };

    const sectionGroupsIsOpenFiltered = selectedLocations?.allowanceSectionGroups.filter(
      sectionGroup => !checkIsBlocked(sectionGroup) && checkIsOpen(sectionGroup),
    );

    const sectionsFromGroupsIsOpenFiltered = sectionGroupsIsOpenFiltered?.flatMap(
      ({ sections }) => sections,
    );

    return (
      !!icon?.conditions?.filter(condition =>
        conditionIconsShow(sectionsFromGroupsIsOpenFiltered)?.includes(condition),
      ).length > 0
    );
  };

  const icons = useMemo(() => {
    const isFoundElementType = type => !!allSections?.some(el => type.includes(el.type));
    allSections?.map(section => {
      // eslint-disable-next-line no-param-reassign
      section.rates = selectedLocations?.prices?.find(
        price => price?.id === section?.priceId,
      ).rates;
      return section;
    });

    // eslint-disable-next-line array-callback-return,consistent-return
    const filteredSections = allSections?.filter(section => {
      if (selectedTariff?.type) {
        if (selectedLocations.type === LocationTypes.FISHING) {
          return section.rates.some(
            rate =>
              (rate.isCaught ||
                rate.isWithNorm ||
                rate.isWithoutNorm ||
                rate.isHelp ||
                rate.customRates.find(customRate => customRate.checked)) &&
              rate.type === selectedTariff?.type,
          );
        }

        if (selectedLocations.type !== LocationTypes.FISHING) {
          return section.rates.some(rate => rate.type === selectedTariff?.type && rate.cost > 0);
        }
      }
    });

    const iconFromPeriodArray = [];
    if (filteredSections?.length > 0) {
      for (const sector of filteredSections) {
        const sectorFormated = mapSectorToFields(sector, locations, selectedLocationId);
        const debugIcon = IconModeHelper(sectorFormated);
        const newLinkedIcons = linkIconWithSector(sectorFormated);
        if (!linkedIcons.find(icon => icon.icon === newLinkedIcons.icon)) {
          setLinkedIcons(prevLinkedIcons => [...prevLinkedIcons, newLinkedIcons]);
        }
        iconFromPeriodArray.push(debugIcon);
      }
    }
    const isActiveElementType = icon =>
      iconFromPeriodArray.find(item => item === icon.icon.props.type);

    return Object.entries(IconsType)
      .map(([key, value]) => ({ key, ...value }))
      .map(item => ({
        key: item.key,
        iconJsx: IconsType[item.key].icon,
        singleSelection: isSectorSingleSelected(item.key),
        active:
          isActiveElementType(IconsType[item.key]) &&
          isActive(
            IconsType[item.key].type,
            IconsType[item.key].conditions,
            IconsType[item.key].conditionsUnInclude,
          ) &&
          checkAllowanceIsOpen(IconsType[item.key]),
        visible: isFoundElementType(IconsType[item.key].type),
      }))
      .filter(icon => icon.visible === true)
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
  }, [selectedLocations, conditions, allSections, selectedTariff]);

  useEffect(() => {
    setIconsArray(icons);
  }, [icons]);

  const buttonIsActive = useMemo(() => {
    if (selectedLocations?.type === LocationTypes.FISHING) {
      return selectedTariff?.id && activeFilters.length > 0 && isTarifSelected;
    }
    return activeFilters.length > 0;
  }, [selectedTariff, activeFilters, isTarifSelected]);

  const iconActive = useCallback(icon => activeFilters.includes(icon.key), [activeFilters]);

  useEffect(() => {
    setIsCaughtValue(false);
    setWithNorm(false);
    setWithoutNorm(false);
    setCustumTarifData(false);
    if (activeFilters.length > 0) {
      const filteredRates = allRates.filter(item => item.type === selectedTariff?.type);
      const newTariff = {
        isCaught: false,
        isHelp: false,
        isWithNorm: false,
        isWithoutNorm: false,
        customRates: [],
      };
      const tariffKeys = ['isCaught', 'isHelp', 'isWithNorm', 'isWithoutNorm'];
      const tariffCostKeys = ['caughtValue', 'helpValue', 'withNormValue', 'withoutNormValue'];
      if (linkedIcons.length > 0 && activeFilters?.length) {
        for (const filter of activeFilters) {
          const sectorId = linkedIcons.find(icon => icon.icon === filter)?.id;
          if (sectorId) {
            const tariff = filteredRates.find(rate => rate.sectionsId.includes(sectorId));
            for (const [index, key] of tariffKeys.entries()) {
              if (tariff[key] && tariffCostKeys[index]) newTariff[key] = true;
            }
            newTariff.customRates = [...newTariff.customRates, ...tariff.customRates];
          }
        }
        newTariff.customRates = newTariff.customRates.filter(
          (value, index, self) =>
            index ===
            self.findIndex(
              t => t.place === value.place && t.customRateId === value.customRateId && value.value,
            ),
        );
        setSelectedTariff(prevTariff => ({ ...prevTariff, ...newTariff }));
      }
    }
  }, [activeFilters]);

  return (
    <main style={{ position: 'relative', background: 'none' }}>
      <BlueBackground />
      <div style={{ position: 'fixed', top: 0, width: px(320), zIndex: 20 }}>
        <Header
          topMargin={0}
          topPadding={10}
          showHeaderTitle
          showLeftBackButton
          backHandler={() => {
            navigate(`/booking/${object?.id}`);
          }}
        />
      </div>

      <div
        style={{
          paddingTop: px(61),
          paddingRight: px(15),
          paddingBottom: px(60),
          paddingLeft: px(15),
        }}
      >
        <div
          className="flex justify-center"
          style={{
            paddingTop: px(29),
            paddingBottom: px(8),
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
          {promotionElement && (
            <div
              style={{
                left: px(0),
                top: px(15),
                zIndex: 1,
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
                      {promotionElement}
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
          <Dropdown
            light
            items={locations?.map(({ name: label, id: value }) => ({
              label,
              value,
            }))}
            opacity={50}
            value={selectedLocationId}
            onChange={value => {
              setBooking({ selectedLocationId: value });
              navigate(`/booking/${object?.id}`);
            }}
          />
        </div>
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
                    className={`flex items-center justify-center   ${iconActive(icon) ? 'border-[#0A84FE]' : 'border-[#444444] '} ${!icon?.active && 'border-opacity-30'}  `}
                    style={{
                      width: px(42),
                      height: px(43),
                      borderRadius: px(10),
                      borderWidth: px(1),
                    }}
                    type="button"
                    disabled={!icon?.active && !selectedTariff?.id}
                    onClick={() => {
                      const changedActiveFilters = [...activeFilters];

                      if (activeFilters.find(sector => isSectorSingleSelected(sector))) {
                        changedActiveFilters.pop();
                      }
                      if (icon.singleSelection) {
                        return setActiveFilters([icon?.key]);
                      }

                      if (icon?.active && selectedTariff?.id) {
                        if (selectedLocations?.type === LocationTypes.REST) {
                          if (changedActiveFilters.length > 0) {
                            changedActiveFilters.splice(activeFilters.indexOf(icon?.key), 1);
                          }
                          if (changedActiveFilters.length <= 0) {
                            changedActiveFilters.push(icon?.key);
                          }
                        }

                        if (
                          selectedLocations?.type === LocationTypes.FISHING ||
                          selectedLocations?.type === LocationTypes.SERVICE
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
                    <div
                      style={{
                        opacity: icon?.active && selectedTariff?.id ? '100%' : '50%',
                      }}
                    >
                      {icon.iconJsx}
                    </div>
                  </button>
                </SwiperSlide>
              </div>
            ))}
          </Swiper>
        </div>
        <div style={{ marginBottom: px(23) }}>
          <div
            className="flex items-center justify-center"
            style={{ gap: px(10), height: px(150) }}
          >
            {periods.map(period => {
              const {
                isCaught,
                isHelp,
                isWithNorm,
                isWithoutNorm,
                customRates,
                id,
                priceType,
                type,
                isActiveFormCoast,
              } = period ?? {};

              const getDisabled = () => {
                if (selectedLocations?.type === LocationTypes.FISHING)
                  return !(
                    isCaught ||
                    isHelp ||
                    isWithNorm ||
                    isWithoutNorm ||
                    customRates?.some(cr => cr?.checked)
                  );

                if (
                  selectedLocations?.type === LocationTypes.REST ||
                  selectedLocations?.type === LocationTypes.SERVICE
                ) {
                  return isActiveFormCoast;
                }
                return false;
              };

              return (
                <div key={id ?? Math.random()}>
                  <TariffCard
                    showTime={false}
                    handler={() => {
                      const clickDisabled =
                        isUserOwnerObject &&
                        selectedLocations?.type === LocationTypes.REST &&
                        pauseSportPageType === LocationTypes.PAUSE &&
                        type === PeriodType.HOUR;
                      if (!clickDisabled && !getDisabled()) {
                        setSelectedTariff(period);
                        resetAllCheckboxeds();
                        setActiveFilters([]);
                      }
                    }}
                    borderColor={
                      selectedTariff?.id === period?.id ? COLORS.blueVivid : COLORS.darkGrayVery
                    }
                    key={priceType}
                    price={0}
                    showPrice={false}
                    startTime=" "
                    endTime=" "
                    typeTime={priceType}
                    disabled={
                      isUserOwnerObject &&
                      selectedLocations?.type === LocationTypes.REST &&
                      pauseSportPageType === LocationTypes.PAUSE &&
                      type === PeriodType.HOUR
                        ? true
                        : getDisabled()
                    }
                    bgClassName="transparent rounded-[15%] border-[1px] border-solid border-[#444444]"
                    priceColor={COLORS.blueVivid}
                    showCostCaption={false}
                  />
                </div>
              );
            })}
          </div>
        </div>
        {activeFilters.length > 0 && (
          <div>
            <div
              className="flex flex-row justify-between"
              style={{
                marginBottom: px(22),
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
                  className="font-normal"
                  type="button"
                  style={{
                    color: 'white',
                    fontSize: px(50),
                    marginRight: px(10),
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
                <div className="flex items-center justify-center">
                  <span
                    style={{
                      color: '#0A84FE',
                      fontSize: px(32),
                      lineHeight: px(38),
                      minWidth: px(36),
                      textAlign: 'center',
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
                    marginLeft: px(10),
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
                  marginTop: px(11),
                  marginBottom: px(22),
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
                      marginRight: px(10),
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
                      height: px(31),
                    }}
                  >
                    <span
                      style={{
                        color: '#0A84FE',
                        fontSize: px(32),
                        lineHeight: px(38),
                        minWidth: px(36),
                        textAlign: 'center',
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
                      marginLeft: px(10),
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
            <div
              style={{
                paddingTop: px(10),
              }}
            >
              {selectedLocations.type === LocationTypes.FISHING && selectedTariff?.isCaught && (
                <div
                  className="flex flex-row justify-between"
                  style={{
                    marginBottom: px(11),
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
                      to={`/booking/${object?.id}/terms-and-conditions`}
                      className="flex items-center justify-center font-light"
                      type="button"
                      style={{
                        color: 'white',
                        fontSize: px(32),
                        width: px(50),
                        height: px(50),
                        marginRight: px(27),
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
              {selectedLocations.type === LocationTypes.FISHING && selectedTariff.isWithoutNorm && (
                <div
                  className="flex flex-row justify-between"
                  style={{
                    marginBottom: px(11),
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
                      to={`/booking/${object?.id}/terms-and-conditions`}
                      className="flex items-center justify-center font-light"
                      type="button"
                      style={{
                        color: 'white',
                        fontSize: px(32),
                        width: px(50),
                        height: px(50),
                        marginRight: px(27),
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
              {selectedLocations.type === LocationTypes.FISHING && selectedTariff?.isWithNorm && (
                <div
                  className="flex flex-row justify-between"
                  style={{
                    marginBottom: px(11),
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
                      to={`/booking/${object?.id}/terms-and-conditions`}
                      className="flex items-center justify-center font-light"
                      type="button"
                      style={{
                        color: 'white',
                        fontSize: px(32),
                        width: px(50),
                        height: px(50),
                        marginRight: px(27),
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
                selectedTariff?.customRates.map(item => (
                  <div
                    key={item.name}
                    className="flex flex-row justify-between"
                    style={{
                      marginBottom: px(11),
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
                        to={`/booking/${object?.id}/terms-and-conditions`}
                        className="flex items-center justify-center font-light"
                        type="button"
                        style={{
                          color: 'white',
                          fontSize: px(32),
                          width: px(50),
                          height: px(50),
                          marginRight: px(27),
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
                          toggle={item.customRateId === custumTarifData.checkeCustomRateId}
                          setToggle={() => {
                            setCustumTarifData(prevState =>
                              prevState.checked
                                ? false
                                : {
                                    item,
                                    checked: true,
                                    checkeCustomRateId: item.customRateId,
                                  },
                            );
                            setIsCaughtValue(false);
                            setWithNorm(false);
                            setWithoutNorm(false);
                          }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
            </div>
            <div style={{ backgroundColor: 'black', marginTop: px(21) }}>
              <button
                disabled={!buttonIsActive}
                style={{
                  width: px(290),
                  height: px(60),
                  backgroundColor: '#0A84FE',
                  color: 'white',
                  fontSize: px(20),
                  fontWeight: 400,
                  opacity: buttonIsActive ? '100%' : '50%',
                }}
                type="button"
                onClick={() => {
                  setBooking({
                    filterData: {
                      ...filterData,
                      activeFilters,
                      seletedTariff: selectedTariff,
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
