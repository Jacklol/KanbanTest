/* eslint-disable no-plusplus */
/* eslint-disable import/no-unresolved */
// eslint-disable-next-line import/no-unresolved
import { setObjectReservationsPreview } from '@actions/booking';
import { surchargeReservation } from '@api/booking';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { COLORS } from '@colors';
import { CustomAlert } from '@components';
import { Checkbox } from '@components/checkbox';
import { Search } from '@components/search';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { areIntervalsOverlapping, differenceInDays, format, isAfter, set } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import moment from 'moment';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';
// eslint-disable-next-line import/no-unresolved
import { Swiper, SwiperSlide } from 'swiper/react';

import { rotateArrayOnStepFurther } from '@/new-architecture/booking/components/sector-selection/helpers/arrayRotate';
import {
  calculateResultTariffPrice,
  getCustomTariffDiscountAndPromotion,
  getPromotionOrDiscount,
  getTotalPrice,
  getWeekendIntervals,
  parsePromotionsAndDiscounts,
  parseTariffPrices,
} from '@/new-architecture/booking/components/sector-selection/helpers/pricesAndSalesHelper';
import { BlueBackground } from '@/new-architecture/booking/shared/blue-background';
import iconModeHelper from '@/new-architecture/booking/shared/icon-mode/icon-mode-helper';
import { placeTypes } from '@/new-architecture/constants/types';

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
import { mapSectorToFields } from '../../../profile/offers/helpers/sector.helpers';
import { CircleButton, Icon, ScrollButtonsContainer } from '../../../shared';
import { CalendarSearchHint } from '../../../shared/calendar-search-hint/calendar-search-hint';
import { DraggableModal, Modal } from '../../../shared/modal';
import {
  IconsType,
  LocationTypes,
  PeriodType,
  ReservationStatus,
  ReservetionsTypes,
} from '../../constants/types';
import { useBooking } from '../../hooks';
import { Calendar } from '../../shared/calendar';
import { CalendarWrapper } from '../../shared/calendar-wrapper';
import { Header } from '../../shared/header';
import { IconInMenu } from '../../shared/icon-in-menu';
import { Sector } from '../sector';

const FORMAT_TIME = 'HH:mm';

const SORT_TYPES = {
  DEFAULT: { label: 'По умолчанию', value: 'default' },
  PRICE: { label: 'По цене', value: 'price' },
  CONSISTENTLY: { label: 'Последовательно', value: 'consistently' },
  DISCOUNTS: { label: 'Сначала акции', value: 'discounts' },
};

const INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER = {
  type: '',
  id: null,
  startDate: null,
  endDate: null,
  firstDay: false,
  lastDay: false,
  competitionId: null,
};

const isFound = (sectorConditions, arrayConditions) => {
  if (sectorConditions.length > 0) {
    const foundConditions = arrayConditions.some(condition => sectorConditions.includes(condition));

    return !!foundConditions;
  }

  return false;
};

export const SectorSelection = () => {
  const {
    setData: setBooking,
    data: {
      locations,
      object,
      filterData,
      selectedSections,
      selectedLocationId,
      objectReservations,
      selectedRatesId,
      user,
      pauseSportPageType,
    },
  } = useBooking();

  const pageType = filterData?.pageType || null;

  const [isObjectSearch, setIsObjectSearch] = useState(true);
  const [sortShow, setSortShow] = useState(false);
  const [saleData, setSaleData] = useState({
    objectPromotion: null,
    helperPromotion: null,
    tariffPromotion: null,
  });
  const [sortSelectedValue, setSortSelectedValue] = useState(SORT_TYPES.DEFAULT);
  const [calendarData, setCalendarData] = useState({ startDate: null, endDate: null });
  const [isHorisontalSectorView, setIsHorisontalSectorView] = useState(true);
  const [selectedSector, setSelectedSector] = useState(null);
  const [multySelectSectors, setMultySelectSectors] = useState([]);
  const [multySelectSectorsTime, setMultySelectSectorsTime] = useState([]);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showButtonSportPauseForOwner, setShowButtonSportPauseForOwner] = useState(
    INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER,
  );

  const [showButtonSportPauseForClient, setShowButtonSportPauseForClient] = useState(null);

  const [controller, setController] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [searchMenuOpen, setSearchMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [penaltyModalOptions, setPenaltyModalOptions] = useState({ show: false, title: '' });
  const [isCantReservModal, setIsCantReservModal] = useState(false);
  const containerScrolableRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  const isPagePauseOrSport = useMemo(
    () => pauseSportPageType === LocationTypes.PAUSE || pauseSportPageType === LocationTypes.SPORT,
    [pauseSportPageType],
  );

  const isActiveSector = useCallback(
    item => {
      if (!isPagePauseOrSport && filterData?.seletedTariff.type !== PeriodType.HOUR) {
        return selectedSector?.id === item?.id;
      }

      if (isPagePauseOrSport && filterData?.seletedTariff.type !== PeriodType.HOUR) {
        return !!multySelectSectors.some(el => el?.id === item?.id);
      }

      if (filterData?.seletedTariff.type === PeriodType.HOUR) {
        return !!multySelectSectorsTime.some(el => el?.time?.id === item?.time?.id);
      }

      return false;
    },
    [selectedSector, isPagePauseOrSport, multySelectSectors, multySelectSectorsTime],
  );

  useLayoutEffect(() => {
    if (filterData && selectedSections && selectedLocationId) {
      localStorage.setItem('filter_data', JSON.stringify(filterData));
      localStorage.setItem('selected_sections', JSON.stringify(selectedSections));
      localStorage.setItem('selected_location_id', Number(selectedLocationId));
      localStorage.setItem('selected_sector', Number(selectedSector));
      localStorage.setItem('is_user_owner_object', Number(isUserOwnerObject));
    }
  }, [filterData, selectedSections, selectedLocationId]);

  useLayoutEffect(() => {
    if (!filterData && !selectedSections && !selectedLocationId) {
      setBooking({
        filterData: JSON.parse(localStorage.getItem('filter_data')),
        selectedSections: JSON.parse(localStorage.getItem('selected_sections')),
        selectedLocationId: Number(localStorage.getItem('selected_location_id')),
        selectedSector: Number(localStorage.getItem('selected_sector')),
        isUserOwnerObject: Number(localStorage.getItem('is_user_owner_object')),
      });
    }
  }, [locations]);

  const isShowCalendar = useMemo(() => {
    if (!isObjectSearch) {
      return true;
    }

    return (
      isObjectSearch === true &&
      (Number.isInteger(selectedSector?.id) || multySelectSectors?.length > 0)
    );
  }, [isObjectSearch, selectedSector?.id, multySelectSectors?.length]);

  const isShowSectors = useMemo(() => {
    if (isObjectSearch) {
      return true;
    }

    return (
      isObjectSearch === false && calendarData.endDate !== null && calendarData.startDate !== null
    );
  }, [isObjectSearch, calendarData?.startDate, calendarData?.endDate]);

  const locationSelected = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId, locations],
  );

  const timeZone = useMemo(() => locationSelected?.timeZone, [locationSelected]) || 'Europe/Moscow';

  const allRates = useMemo(
    () => locationSelected?.prices?.flatMap(({ rates }) => rates),
    [locationSelected],
  );

  const allRatesHour = useMemo(
    () => allRates?.filter(item => item.type === PeriodType.HOUR),
    [allRates],
  );

  const isSectorFound = (section, element, sectorConditions) => {
    let sectorFound = false;

    if (sectorConditions.length === 1 && element === IconsType.SHORE.icon.props.type) {
      if (
        sectorConditions.length === 1 &&
        (sectorConditions[0] === placeTypes.BRIDGE ||
          sectorConditions[0] === placeTypes.PONTOON ||
          sectorConditions[0] === placeTypes.ENGLISH ||
          sectorConditions[0] === placeTypes.WILD)
      ) {
        sectorFound = true;
      }
    } else {
      const icon = iconModeHelper(mapSectorToFields(section, locations, selectedLocationId));

      sectorFound = !!filterData?.activeFilters.find(activeItem => activeItem === icon);
    }

    return sectorFound;
  };

  const sectorHasFilerDataTarif = section => {
    if (locationSelected?.type === LocationTypes.FISHING) {
      const isRateMatching = (rate, configValue, property) => rate?.[property] === configValue;

      const rate = section?.rates.find(item => item.type === filterData?.seletedTariff?.type);

      if (filterData?.configTariff?.isCaughtValue === true) {
        return isRateMatching(rate, filterData?.configTariff?.isCaughtValue, 'isCaught');
      }

      if (filterData?.configTariff?.withNorm === true) {
        return isRateMatching(rate, filterData?.configTariff?.withNorm, 'isWithNorm');
      }

      if (filterData?.configTariff?.withoutNorm === true) {
        return isRateMatching(rate, filterData?.configTariff?.withoutNorm, 'isWithoutNorm');
      }

      if (filterData?.configTariff?.custumTarifData instanceof Object) {
        return (
          section?.rates.find(item => item.type === filterData?.seletedTariff?.type)?.customRates
            .length >
            0 ===
          filterData?.configTariff?.custumTarifData.checked
        );
      }
    }

    return true;
  };

  const getCounterGuestsValue = () => {
    let counterGuestsValue = 1;

    if (
      locationSelected?.type === LocationTypes.FISHING ||
      locationSelected?.type === LocationTypes.REST
    ) {
      counterGuestsValue = Number(filterData?.counterGuests);
    }

    if (locationSelected?.type === LocationTypes.SERVICE) {
      counterGuestsValue = Number(filterData?.counterService);
    }
    return counterGuestsValue;
  };

  const filteredSectors = useMemo(() => {
    let sectors = [];

    if (filterData?.activeFilters) {
      /**
       * Found for condition's
       */
      // eslint-disable-next-line no-restricted-syntax
      for (const element of filterData.activeFilters) {
        const { conditions, conditionsUnInclude } = IconsType[element];
        // eslint-disable-next-line no-restricted-syntax
        for (const section of selectedSections) {
          section.icon = IconsType[element]?.icon;
          const allPlace = section.place;
          const allPlaceNames = allPlace?.flatMap(({ name }) => name);

          const sectorConditions = [
            ...(section.objects ?? []),
            ...(allPlaceNames ?? []),
            ...(section.direction ?? []),
            ...(section.services ?? []),
          ];

          // eslint-disable-next-line consistent-return

          if (
            isSectorFound(section, element, sectorConditions) &&
            sectorHasFilerDataTarif(section)
          ) {
            const selectedPriceData = locationSelected?.prices
              .find(item => item.id === section.priceId)
              ?.rates?.find(item => item.type === filterData?.seletedTariff?.type);
            const sectionFormated = mapSectorToFields(section, locations, selectedLocationId);

            /**
             * Weekend surcharge cost calculation
             */
            let objectWeekendCharge = 0;
            let ratesWeekendCharge = 0;

            const weekendDays = locationSelected?.allowanceSectionGroups[0].weekends;

            const countWeekendIntervals = getWeekendIntervals(
              calendarData?.startDate,
              calendarData?.endDate,
              weekendDays,
            );

            if (countWeekendIntervals > 0) {
              if (selectedPriceData?.objectWeekendExtraCharge !== null)
                objectWeekendCharge =
                  Number(selectedPriceData?.objectWeekendExtraCharge?.replace('%', '')) / 100;

              if (selectedPriceData?.weekendExtraCharge !== null)
                ratesWeekendCharge =
                  Number(selectedPriceData?.weekendExtraCharge?.replace('%', '')) / 100;
            }

            /**
             * Calculate price wht counter data
             */

            const getCounterDaysDifference = (endDate, startDate) => {
              if (!endDate || !startDate) return 1;

              const counterDaysDifference = differenceInDays(endDate, startDate);

              if (filterData?.seletedTariff?.type === PeriodType.TWHOUR) {
                const momentStartDate = moment(startDate);
                const momentEndDate = moment(endDate);
                const hoursAreEqual = momentStartDate.get('hour') === momentEndDate.get('hour');
                const minutesAreEqual =
                  momentStartDate.get('minute') === momentEndDate.get('minute');
                const secondsAreEqual =
                  momentStartDate.get('second') === momentEndDate.get('second');
                const timeIsEqual = hoursAreEqual && minutesAreEqual && secondsAreEqual;
                const daysDifference = momentEndDate.diff(moment(momentStartDate), 'days');
                if (timeIsEqual) return daysDifference;
                return daysDifference + 1;
              }

              return counterDaysDifference + 1;
            };

            // eslint-disable-next-line sonarjs/no-use-of-empty-return-value
            const counterGuestsValue = getCounterGuestsValue();

            const counterDaysValue = getCounterDaysDifference(
              calendarData.endDate,
              calendarData.startDate,
            );

            /**
             * Calculate price witch tarif promotion:
             */
            const promotionArr = locationSelected?.promotions?.find(item =>
              item?.sections?.find(i => i.id === section?.id),
            )?.rates;

            const discountArray = locationSelected?.discounts?.find(
              item => item.id === section?.discountId,
            )?.rates;

            const selecterPromotionRate = promotionArr?.find(
              item => item.type === filterData?.seletedTariff?.type,
            );

            const sectionDiscount = discountArray?.find(
              item => item.type === filterData?.seletedTariff?.type,
            );

            const selectedTariff = filterData?.configTariff;

            const isNotFishing = !(
              selectedTariff.custumTarifData ||
              selectedTariff.isCaughtValue ||
              selectedTariff.withoutNorm ||
              selectedTariff.withNorm
            );

            const {
              withNormValue: withNormPromotion,
              withoutNormValue: withoutNormPromotion,
              caughtValue: caughtPromotion,
              helpValue: helpersPromotion,
              cost: objectPromotion,
            } = parsePromotionsAndDiscounts(
              calendarData,
              selecterPromotionRate,
              filterData?.seletedTariff?.type,
              timeZone,
              weekendDays,
              isNotFishing,
            );

            const {
              withNormValue: withNormDiscount,
              withoutNormValue: withoutNormDiscount,
              caughtValue: caughtDiscount,
              helpValue: helpersDiscount,
              cost: objectDiscount,
            } = parsePromotionsAndDiscounts(
              calendarData,
              sectionDiscount,
              filterData?.seletedTariff?.type,
              timeZone,
              weekendDays,
              isNotFishing,
            );

            const { withNormValue, withoutNormValue, caughtValue, helpValue, cost } =
              parseTariffPrices(selectedPriceData);

            const { sale: objectSale, isPromotion: isObjectPromotion } = getPromotionOrDiscount(
              objectPromotion,
              objectDiscount,
            );
            setSaleData(prevState => ({ ...prevState, objectPromotion: isObjectPromotion }));
            const costWithSale = calculateResultTariffPrice(
              cost,
              counterDaysValue,
              objectWeekendCharge,
              countWeekendIntervals,
              objectSale,
            );

            let resultTariffPrice = 0;

            const customRateId = selectedTariff?.custumTarifData?.item?.customRateId;

            if (selectedTariff?.custumTarifData?.checked) {
              const tariffPrice = Number(
                selectedPriceData?.customRates?.find(item => item.customRateId === customRateId)
                  ?.value,
              );
              const customTariffConfig = getCustomTariffDiscountAndPromotion(
                customRateId,
                sectionDiscount,
                selecterPromotionRate,
                filterData,
                timeZone,
                calendarData,
                weekendDays,
              );
              setSaleData(prevState => ({
                ...prevState,
                tariffPromotion: customTariffConfig.isPromotion,
              }));
              resultTariffPrice = calculateResultTariffPrice(
                tariffPrice,
                counterDaysValue,
                ratesWeekendCharge,
                countWeekendIntervals,
                customTariffConfig,
              );
            }

            if (selectedTariff?.isCaughtValue) {
              const { sale: tariffSale, isPromotion } = getPromotionOrDiscount(
                caughtPromotion,
                caughtDiscount,
              );
              setSaleData(prevState => ({ ...prevState, tariffPromotion: isPromotion }));
              resultTariffPrice = calculateResultTariffPrice(
                caughtValue,
                counterDaysValue,
                ratesWeekendCharge,
                countWeekendIntervals,
                tariffSale,
              );
            }

            if (selectedTariff?.withoutNorm) {
              const { sale: tariffSale, isPromotion } = getPromotionOrDiscount(
                withoutNormPromotion,
                withoutNormDiscount,
              );
              setSaleData(prevState => ({ ...prevState, tariffPromotion: isPromotion }));
              resultTariffPrice = calculateResultTariffPrice(
                withoutNormValue,
                counterDaysValue,
                ratesWeekendCharge,
                countWeekendIntervals,
                tariffSale,
              );
            }

            if (selectedTariff?.withNorm) {
              const { sale: tariffSale, isPromotion } = getPromotionOrDiscount(
                withNormPromotion,
                withNormDiscount,
              );
              setSaleData(prevState => ({ ...prevState, tariffPromotion: isPromotion }));
              resultTariffPrice = calculateResultTariffPrice(
                withNormValue,
                counterDaysValue,
                ratesWeekendCharge,
                countWeekendIntervals,
                tariffSale,
              );
            }

            const { sale: helperSale, isHelperPromotion } = getPromotionOrDiscount(
              helpersPromotion,
              helpersDiscount,
            );
            setSaleData(prevState => ({ ...prevState, helperPromotion: isHelperPromotion }));
            const helperCostWithSale = calculateResultTariffPrice(
              helpValue,
              counterDaysValue,
              ratesWeekendCharge,
              countWeekendIntervals,
              helperSale,
            );

            const countHelper = filterData?.counterHelpers ?? 0;

            /**
             * UnInclude dublicate:
             */

            if (!sectors?.find(item => item.id === section.id)) {
              const totalPrice = getTotalPrice(
                resultTariffPrice,
                counterGuestsValue,
                costWithSale,
                helperCostWithSale,
                countHelper,
                locationSelected?.type,
              );

              sectionFormated.price = Math.round(totalPrice);
              sectionFormated.selectedRatesId = selectedPriceData?.id;
              sectionFormated.priceId = section.priceId;
              sectionFormated.checked = false;

              /**
               * Allowance dependency:
               */

              if (sectionFormated?.sectionAllowance?.isOpen) {
                const date = Date.now() + 10_800_000;
                const dateNowFormated = new Date(date).toISOString();

                if (
                  isObjectSearch &&
                  dateNowFormated > sectionFormated?.sectionAllowance?.openStart &&
                  dateNowFormated < sectionFormated?.sectionAllowance?.openEnd
                ) {
                  // eslint-disable-next-line unicorn/no-lonely-if

                  if (
                    sectionFormated?.sectionAllowance?.isBlocked &&
                    (dateNowFormated < sectionFormated?.sectionAllowance?.blockStart ||
                      dateNowFormated > sectionFormated?.sectionAllowance?.blockEnd)
                  ) {
                    sectors.push(sectionFormated);
                  }

                  // eslint-disable-next-line unicorn/no-lonely-if
                  if (!sectionFormated?.sectionAllowance?.isBlocked) {
                    sectors.push(sectionFormated);
                  }
                }

                if (!isObjectSearch) {
                  if (!sectionFormated?.sectionAllowance?.isBlocked) {
                    // eslint-disable-next-line unicorn/no-lonely-if
                    if (calendarData?.startDate > 0) {
                      // eslint-disable-next-line unicorn/no-lonely-if
                      if (
                        format(sectionFormated?.sectionAllowance?.openStart, 'T') <=
                          format(calendarData?.startDate, 'T') &&
                        format(calendarData?.startDate, 'T') <=
                          format(sectionFormated?.sectionAllowance?.openEnd, 'T')
                      ) {
                        sectors.push(sectionFormated);
                      }
                    }
                  }

                  // eslint-disable-next-line unicorn/no-lonely-if
                  if (sectionFormated?.sectionAllowance?.isBlocked) {
                    // eslint-disable-next-line unicorn/no-lonely-if
                    if (calendarData?.startDate) {
                      // eslint-disable-next-line unicorn/no-lonely-if
                      if (
                        format(calendarData?.startDate, 'T') <
                          format(sectionFormated?.sectionAllowance?.openEnd, 'T') &&
                        (format(calendarData?.startDate, 'T') <
                          format(sectionFormated?.sectionAllowance?.blockStart, 'T') ||
                          format(calendarData?.startDate, 'T') >
                            format(sectionFormated?.sectionAllowance?.blockEnd, 'T'))
                      ) {
                        sectors.push(sectionFormated);
                      }
                    }
                  }
                }
              }

              /**
               * Set to array of sectors
               * separated by time depending on the tariff with changing id
               */
              if (filterData?.seletedTariff.type === PeriodType.HOUR) {
                const selectedHour = allRatesHour?.find(
                  item => item.groupId === selectedSector?.priceId,
                );

                if (selectedSector) {
                  sectors = [];
                  const splitInterval = (start, end, step) => {
                    const result = [];
                    const startMoment = moment(start, FORMAT_TIME);
                    const endMoment = moment(end, FORMAT_TIME);

                    const selectedDate = calendarData.startDate
                      ? moment(calendarData.startDate).startOf('day')
                      : moment().startOf('day');
                    const isToday = selectedDate.isSame(moment().startOf('day'), 'day');
                    const currentTime = moment();

                    if (!startMoment.isValid() || !endMoment.isValid()) {
                      return result;
                    }

                    for (let m = startMoment; m.isBefore(endMoment); m.add(step, 'hours')) {
                      const nextMoment = m.clone().add(step, 'hours');

                      if (isToday) {
                        const minutesUntilInterval = m.diff(currentTime, 'minutes');

                        if (minutesUntilInterval >= 60) {
                          result.push({
                            start: m.format(FORMAT_TIME),
                            end: nextMoment.format(FORMAT_TIME),
                          });
                        }
                      } else {
                        result.push({
                          start: m.format(FORMAT_TIME),
                          end: nextMoment.format(FORMAT_TIME),
                        });
                      }
                    }
                    return result;
                  };

                  const hoursArray = splitInterval(
                    selectedHour?.periodStart,
                    selectedHour?.periodEnd,
                    1,
                  );

                  // eslint-disable-next-line no-restricted-syntax
                  for (const [id, item] of hoursArray.entries()) {
                    const { start, end } = item;
                    const hour = start.slice(0, 2);
                    const nextHour = (+hour + 1).toString();
                    const currentTimeStartWithHourInterval = moment(calendarData.startDate);
                    currentTimeStartWithHourInterval.set({
                      hour,
                      minutes: '00',
                      seconds: '00',
                    });
                    const currentTimeEndWithHourInterval = moment(calendarData.startDate);
                    currentTimeEndWithHourInterval.set({
                      hour: nextHour,
                      minutes: '00',
                      seconds: '00',
                    });
                    const hourDate = {
                      startDate: currentTimeStartWithHourInterval.toDate(),
                      endDate: currentTimeEndWithHourInterval.toDate(),
                    };
                    const { cost: objectDiscountForCurrentHour } = parsePromotionsAndDiscounts(
                      hourDate,
                      sectionDiscount,
                      PeriodType.HOUR,
                      timeZone,
                      weekendDays,
                      true,
                    );
                    const { cost: objectPromotionForCurrentHour } = parsePromotionsAndDiscounts(
                      hourDate,
                      selecterPromotionRate,
                      PeriodType.HOUR,
                      timeZone,
                      weekendDays,
                      true,
                    );
                    const { sale: hourSale, isHourPromotion } = getPromotionOrDiscount(
                      objectPromotionForCurrentHour,
                      objectDiscountForCurrentHour,
                    );
                    setSaleData(prevState => ({ ...prevState, tariffPromotion: isHourPromotion }));
                    const hourPromotion = objectPromotionForCurrentHour?.daysInPromotion
                      ? (objectPromotionForCurrentHour.promotion * 100).toString()
                      : null;
                    let rawCost = cost;
                    if (selectedSector) {
                      rawCost = Number(
                        locationSelected?.prices
                          .find(item => item.id === selectedSector.priceId)
                          ?.rates?.find(item => item.type === filterData?.seletedTariff?.type)
                          ?.cost,
                      );
                    }
                    const costWithSaleForCurrentHour = calculateResultTariffPrice(
                      rawCost,
                      1,
                      objectWeekendCharge,
                      countWeekendIntervals,
                      hourSale,
                    );
                    const resultPrice = costWithSaleForCurrentHour * counterGuestsValue;
                    const sectorWithTime = {
                      ...selectedSector,
                      price: resultPrice,
                      hourPromotion,
                    };
                    sectorWithTime.time = {
                      start,
                      end,
                      id,
                    };
                    sectors.push(sectorWithTime);
                  }
                }
              }
            }
          }
        }
      }
    }

    /**
     * SORT:
     * id
     * price
     * number where place:['free'] first
     * discount
     */

    if (sortSelectedValue === SORT_TYPES.DEFAULT.value) {
      return sectors.sort((a, b) => a.id - b.id);
    }

    if (sortSelectedValue === SORT_TYPES.PRICE.value) {
      return sectors.sort((a, b) => a.price - b.price);
    }

    if (sortSelectedValue === SORT_TYPES.CONSISTENTLY.value) {
      return sectors.sort((a, b) => {
        if (a.place.includes('free') && !b.place.includes('free')) {
          return -1;
        }
        if (!a.place.includes('free') && b.place.includes('free')) {
          return 1;
        }

        const extractParts = value => {
          const numberMatch = value.match(/(\d+)(\D*)/);
          const numberPart = numberMatch ? Number(numberMatch[1]) : 0;
          const letterPart = numberMatch ? numberMatch[2] : '';
          return { numberPart, letterPart };
        };

        const aParts = extractParts(a.number);
        const bParts = extractParts(b.number);

        if (aParts.numberPart !== bParts.numberPart) {
          return aParts.numberPart - bParts.numberPart;
        }

        return aParts.letterPart.localeCompare(bParts.letterPart);
      });
    }

    if (sortSelectedValue === SORT_TYPES.DISCOUNTS.value) {
      return sectors.sort((a, b) => {
        if (a.promotion === 0 && b.promotion !== 0) {
          return 1;
        }
        if (a.promotion !== 0 && b.promotion === 0) {
          return -1;
        }

        return a.promotion - b.promotion;
      });
    }

    const preFilteredSectors = sectors.filter(el => el.price > 0);

    if (filterData?.seletedTariff.type === PeriodType.HOUR) return preFilteredSectors;
    const { data: reservations } = objectReservations ?? {};
    const { startDate, endDate } = calendarData;
    return preFilteredSectors.filter(sector => {
      const reservationsForCurrentSector = reservations.filter(reservation =>
        reservation.sections.find(reservationSector => reservationSector.id === sector.id),
      );

      if (reservationsForCurrentSector?.length) {
        const reservationForCurrentSector = reservationsForCurrentSector.find(reservation => {
          const {
            startDate: reservedStartDate,
            endDate: reservedEndDate,
            status: reservedStatus,
          } = reservation;
          if (
            reservedStartDate &&
            reservedEndDate &&
            reservedStatus !== 'CANCELLED' &&
            reservedStatus !== 'REJECTED'
          ) {
            const reservedStartDateParsed = moment(reservedStartDate);
            const reservedEndDateParsed = moment(reservedEndDate);
            return areIntervalsOverlapping(
              {
                start: reservedStartDateParsed,
                end: reservedEndDateParsed,
              },
              {
                start: startDate,
                end: endDate,
              },
            );
          }
          return false;
        });
        return !reservationForCurrentSector;
      }
      return true;
    });
  }, [
    selectedSections,
    filterData,
    sortSelectedValue,
    locationSelected,
    isObjectSearch,
    calendarData,
    selectedSector,
    object,
    locations,
  ]);

  const haveTimeArrayOnSector = useMemo(
    () => filteredSectors?.flatMap(({ time }) => time)[0] === undefined,
    [filteredSectors],
  );

  const showHorisontalButton = useMemo(
    () => isObjectSearch && filteredSectors?.length > 3 && haveTimeArrayOnSector,
    [isObjectSearch, filteredSectors, multySelectSectorsTime],
  );

  const showEditButton = useMemo(() => {
    if (isUserOwnerObject === false) {
      return false;
    }

    let result = false;

    if (
      isPagePauseOrSport === true &&
      multySelectSectors?.length > 0 &&
      showButtonSportPauseForOwner.id &&
      (showButtonSportPauseForOwner.type === ReservetionsTypes.SPORT
        ? pauseSportPageType === LocationTypes.SPORT
        : showButtonSportPauseForOwner.type === ReservetionsTypes.PAUSE
          ? pauseSportPageType === LocationTypes.PAUSE
          : true)
    ) {
      result = true;
    }

    if (
      isPagePauseOrSport &&
      multySelectSectors?.length > 0 &&
      !showButtonSportPauseForOwner.id &&
      calendarData.startDate &&
      calendarData.endDate
    ) {
      return true;
    }

    if (isPagePauseOrSport === false && multySelectSectors?.length > 0) {
      result = true;
    }

    return result;
  }, [
    isUserOwnerObject,
    pauseSportPageType,
    isPagePauseOrSport,
    calendarData,
    multySelectSectors?.length,
    showButtonSportPauseForOwner,
  ]);

  const showCompetitionSearchButton = useMemo(
    () =>
      isUserOwnerObject &&
      pauseSportPageType === LocationTypes.SPORT &&
      showButtonSportPauseForOwner.id !== null &&
      showButtonSportPauseForOwner.type === ReservetionsTypes.SPORT &&
      showButtonSportPauseForOwner.competitionId === null,
    [isUserOwnerObject, pauseSportPageType, showButtonSportPauseForOwner],
  );

  useEffect(() => {
    setIsHorisontalSectorView(haveTimeArrayOnSector);
    containerScrolableRef?.current?.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }, [haveTimeArrayOnSector]);

  const getReservationItem = array =>
    array?.map(item => {
      const FORMAT_DATA = 'ddd MMM DD YYYY HH:mm:ss';

      return {
        id: item?.id,
        // slice (0, -1) is converting date to GMT+0
        startDate: new Date(moment(item.startDate?.slice(0, -1)).format(FORMAT_DATA)),
        endDate: new Date(moment(item.endDate?.slice(0, -1)).format(FORMAT_DATA)),
        onClick: () => {
          if (!isUserOwnerObject) {
            if (item.type === ReservetionsTypes.PAUSE) {
              return;
            }

            if (item.type === ReservetionsTypes.SPORT && item?.competition?.id) {
              setShowButtonSportPauseForClient(item?.competition?.id);
              if (!isUserOwnerObject) navigate(`/competition-preview/${item?.competition?.id}`);
            }
          }

          if (isUserOwnerObject) {
            if (item.type === ReservetionsTypes.PAUSE) {
              setShowButtonSportPauseForOwner({
                type: ReservetionsTypes.PAUSE,
                id: item?.id,
                startDate: new Date(moment(item.startDate).format(FORMAT_DATA)),
                endDate: new Date(moment(item.endDate).format(FORMAT_DATA)),
                firstDay: item.firstDay || false,
                lastDay: item.lastDay || false,
                competitionId: null,
              });
            }

            if (item.type === ReservetionsTypes.SPORT) {
              setShowButtonSportPauseForOwner({
                type: ReservetionsTypes.SPORT,
                id: item?.id,
                startDate: new Date(moment(item.startDate)).format(FORMAT_DATA),
                endDate: new Date(moment(item.endDate)).format(FORMAT_DATA),
                firstDay: item.firstDay || false,
                lastDay: item.lastDay || false,
                competitionId: item?.competition?.id || null,
              });
            }
          }
        },
        // eslint-disable-next-line react/no-unstable-nested-components
        icon: () => {
          if (item?.type === ReservetionsTypes.PAUSE) {
            return (
              <Icon
                type={TypesIcon.SERVICE_BOOKING}
                viewBox="0 0 16.79 16.79"
                width={px(16.79)}
                height={px(16.79)}
              />
            );
          }
          if (item?.type === ReservetionsTypes.SPORT && item?.competition !== null) {
            return (
              <Icon
                type={TypesIcon.ICON_CURSIVE_BOOKING_SMALL}
                viewBox="0 0 12.67 19.14"
                width={px(12.67)}
                height={px(19.14)}
              />
            );
          }

          return null;
        },
        iconOpacity: item.type === ReservetionsTypes.SPORT && item.competition === null,
        color:
          (item?.type === ReservetionsTypes.PAUSE && COLORS.yellowVivid) ||
          (item?.type === ReservetionsTypes.SPORT && COLORS.magenta) ||
          // TODO: fixed after ask max and alex
          // (item?.type === ReservetionsTypes.DEFAULT &&
          //   isUserOwnerObject &&
          //   'rgba(108, 122, 137, 0.9)') ||
          (item?.type === ReservetionsTypes.DEFAULT && ''),
        canBookFirstDay: item?.competition === null ? true : item.firstDay,
        canBookLastDay: item?.competition === null ? true : item.lastDay,
        canOwnerBook: true,
      };
    });

  const addReservationIfTodayTariffEnded = currentReservations => {
    const todayInObjectTime = toZonedTime(new Date(), timeZone);
    const selectedSection = locationSelected?.prices.find(
      item => item.id === selectedSector?.priceId,
    );
    const { periodStart, periodEnd } =
      selectedSection?.rates?.find(item => item.type === filterData?.seletedTariff?.type) || {};
    if (periodStart && periodEnd) {
      const tariffEndPeriod = set(todayInObjectTime, {
        hours: periodEnd.slice(0, 2),
        minutes: periodEnd.slice(-2),
        seconds: '00',
      });
      if (isAfter(todayInObjectTime, tariffEndPeriod)) {
        const tariffStartPeriod = set(todayInObjectTime, {
          hours: periodStart.slice(0, 2),
          minutes: periodStart.slice(-2),
          seconds: '00',
        });

        const reservationForToday = {
          id: selectedSector?.id,
          startDate: tariffStartPeriod.toISOString(),
          endDate: tariffEndPeriod.toISOString(),
          type: ReservetionsTypes.DEFAULT,
        };
        const newReservations = [...currentReservations];
        newReservations.push(reservationForToday);
        return newReservations;
      }
    }
    return currentReservations;
  };

  const reservations = useMemo(() => {
    const { data } = objectReservations ?? {};

    const filteredData = data?.filter(item => {
      if (
        item.status === ReservationStatus.CONFIRMED ||
        (item.status === ReservationStatus.PENDING &&
          moment(Date.now()).diff(item?.createdAt) / 1000 / 60 <= 15)
      ) {
        return item?.sections?.some(section => {
          const multipleSectorsSelected = multySelectSectors?.length > 0;
          if (multipleSectorsSelected) {
            return multySelectSectors.some(multySector => multySector?.number === section?.number);
          }
          return section?.number === selectedSector?.number;
        });
      }
      return false;
    });

    let reservationsWithTimezone = filteredData?.map(reservation => {
      const { startDate, endDate } = reservation;
      if (startDate && endDate) {
        const parsedStartDate = toZonedTime(startDate, timeZone).toString();
        const parsedEndDate = toZonedTime(endDate, timeZone).toString();
        return {
          ...reservation,
          startDate: parsedStartDate,
          endDate: parsedEndDate,
        };
      }
    });

    const currentPageType = selectedSections?.[0].type;

    if (currentPageType === LocationTypes.SERVICE) {
      reservationsWithTimezone = reservationsWithTimezone?.filter(
        reservation => reservation.sections[0].type === LocationTypes.SERVICE,
      );
    } else if (
      currentPageType === LocationTypes.FISHING ||
      currentPageType === LocationTypes.REST
    ) {
      reservationsWithTimezone = reservationsWithTimezone?.filter(
        reservation =>
          reservation.sections[0].type === LocationTypes.FISHING ||
          reservation.sections[0].type === LocationTypes.REST,
      );
    }

    reservationsWithTimezone = addReservationIfTodayTariffEnded(reservationsWithTimezone);

    const sectors = multySelectSectors?.length ? multySelectSectors : [selectedSector];
    // eslint-disable-next-line unicorn/no-array-for-each
    sectors.forEach(sector => {
      const { sectionAllowance } = sector || {};
      if (sectionAllowance?.isOpen) {
        reservationsWithTimezone?.push(
          {
            id: sector?.id,
            startDate: moment().subtract(1, 'day').toISOString(),
            endDate: moment(sectionAllowance?.openStart).subtract(1, 'day').toISOString(),
            type: ReservetionsTypes.DEFAULT,
          },
          {
            id: sector?.id,
            startDate: moment(sectionAllowance?.openEnd).add(1, 'day').toISOString(),
            endDate: moment().add(3, 'years').toISOString(),
            type: ReservetionsTypes.DEFAULT,
          },
        );
      }
      if (sectionAllowance?.isBlocked) {
        reservationsWithTimezone?.push({
          id: sector?.id,
          startDate: sectionAllowance?.blockStart,
          endDate: sectionAllowance?.blockEnd,
          type: ReservetionsTypes.DEFAULT,
        });
      }
    });

    const filteredDataForSportAndPause = data?.filter(
      item => item.type !== ReservetionsTypes.DEFAULT,
    );

    if (
      data &&
      !selectedSector?.id &&
      multySelectSectors?.length === 0 &&
      filteredDataForSportAndPause?.length > 0
    ) {
      return getReservationItem(filteredDataForSportAndPause);
    }

    if (
      data &&
      (selectedSector?.id || multySelectSectors?.length > 0) &&
      reservationsWithTimezone.length > 0
    ) {
      return getReservationItem(reservationsWithTimezone);
    }

    return [];
  }, [
    objectReservations,
    selectedSector,
    multySelectSectors,
    isUserOwnerObject,
    navigate,
    selectedSections,
    filterData?.seletedTariff?.type,
    locationSelected,
  ]);

  const reservationsOnSelectedDate = useMemo(() => {
    const calendarDataStartMinimumTime = moment(calendarData.startDate).set({
      hours: 0,
      minutes: 0,
      seconds: 0,
      milliseconds: 0,
    });

    const calendarDataEndMaximumTime = moment(calendarData.endDate).set({
      hours: 23,
      minutes: 59,
      seconds: 59,
      millisecond: 999,
    });
    return reservations.filter(
      reservation =>
        moment(reservation.startDate).isBetween(
          calendarDataStartMinimumTime,
          calendarDataEndMaximumTime,
          undefined,
          '[]',
        ) ||
        moment(reservation.endDate).isBetween(
          calendarDataStartMinimumTime,
          calendarDataEndMaximumTime,
          undefined,
          '[]',
        ),
    );
  }, [reservations, calendarData]);

  const renderSector = item => {
    const isTimePeriodTypeSelectedWithoutDate =
      filterData?.seletedTariff.type === PeriodType.HOUR &&
      calendarData.startDate === null &&
      calendarData.endDate === null &&
      item?.time?.id !== undefined &&
      item?.time?.id !== null;

    const sectorTimeStart = Number(item?.time?.start.slice(0, 2)) || 0;
    const sectorTimeEnd = Number(item?.time?.end.slice(0, 2)) || 0;

    const { startDate, endDate } = calendarData;
    const selectedCalendarPeriod = {
      start: moment(startDate).set('hours', sectorTimeStart).toDate(),
      end: moment(endDate).set('hours', sectorTimeEnd).set('minutes', '00').toDate(),
    };

    const isTimeAlreadyReserved =
      filterData?.seletedTariff.type === PeriodType.HOUR &&
      startDate !== null &&
      endDate !== null &&
      (item?.time?.id || item?.time?.id === 0) &&
      reservationsOnSelectedDate.some(reservation => {
        const reservationStartTime = toZonedTime(reservation.startDate, timeZone);
        const reservationEndTime = toZonedTime(reservation.endDate, timeZone);
        return areIntervalsOverlapping(
          { start: reservationStartTime, end: reservationEndTime },
          selectedCalendarPeriod,
        );
      });

    return (
      <Sector
        isBookingStyle
        id={item?.id}
        sector={item}
        active={isActiveSector(item)}
        disabled={isTimePeriodTypeSelectedWithoutDate || isTimeAlreadyReserved}
        locations={locations}
        selectedLocationId={selectedLocationId}
        calendarData={calendarData}
        filterData={filterData}
        onClick={() => {
          setSelectedSector(item);

          setBooking({
            selectedSectorId: item?.id,
            selectedRatesId: item?.selectedRatesId,
            selectedPriceId: item?.priceId,
            selectedPrice: item?.price,
          });

          /**
           * Pause Sprot Multy Select
           */
          if (isPagePauseOrSport) {
            const newMultySelectSectors = [...multySelectSectors];
            const index = newMultySelectSectors.findIndex(el => el.id === item?.id);

            if (index >= 0) {
              newMultySelectSectors.splice(index, 1);
            } else {
              newMultySelectSectors.push(item);
            }
            if (newMultySelectSectors.length === 0) {
              setSelectedSector(null);
            }
            setMultySelectSectors(newMultySelectSectors);
          }

          /**
           * Hour Multy Select
           */
          if (filterData?.seletedTariff.type === PeriodType.HOUR) {
            let newMultySelectSectorsTime = [...multySelectSectorsTime];
            const index = newMultySelectSectorsTime.findIndex(
              el => el?.time?.id === item?.time?.id,
            );

            if (index >= 0) {
              if (
                newMultySelectSectorsTime[0].time.id === item.time.id ||
                newMultySelectSectorsTime.at(-1).time.id === item.time.id
              ) {
                newMultySelectSectorsTime.splice(index, 1);
              }
            } else {
              // eslint-disable-next-line unicorn/no-abusive-eslint-disable,no-lonely-if
              if (item?.time?.id >= 0) {
                const sorted = newMultySelectSectorsTime.sort((a, b) => {
                  if (a.time.id > b.time.id) {
                    return 1;
                  }
                  if (a.time.id < b.time.id) {
                    return -1;
                  }
                  return 0;
                });

                if (newMultySelectSectorsTime.length <= 0) {
                  newMultySelectSectorsTime.push(item);
                }

                if (newMultySelectSectorsTime.length > 0) {
                  // eslint-disable-next-line unicorn/no-lonely-if
                  if (
                    sorted[0].time.end === item.time.start ||
                    item.time.end === sorted[0].time.start
                  ) {
                    newMultySelectSectorsTime.unshift(item);
                  }
                  if (
                    sorted.at(-1).time.end === item.time.start ||
                    item.time.end === sorted.at(-1).time.start
                  ) {
                    newMultySelectSectorsTime.push(item);
                  }
                }
              }
            }
            newMultySelectSectorsTime = newMultySelectSectorsTime.filter(
              (value, index, self) => index === self.findIndex(t => t.time.id === value.time.id),
            );
            setMultySelectSectorsTime(newMultySelectSectorsTime);
          }
        }}
      />
    );
  };

  const calendarOnchangeHandler = value => {
    /**
     * Resset buttons pause and sport
     */
    setShowButtonSportPauseForOwner(INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER);
    setShowButtonSportPauseForClient(null);
    setCalendarData(value);

    setBooking({
      calendarData: value,
    });
  };

  const currentTariff = useMemo(
    () =>
      locationSelected?.prices
        ?.find(price => price?.id === selectedSector?.priceId)
        ?.rates.find(rate => rate?.type === filterData?.seletedTariff?.type),
    [selectedSector, locationSelected, filterData],
  );

  const [startTime, endTime] = useMemo(() => {
    let start = null;
    let end = null;

    if (
      currentTariff?.periodStart &&
      currentTariff?.periodEnd &&
      currentTariff?.type !== PeriodType.HOUR
    ) {
      start = currentTariff?.periodStart;
      end = currentTariff?.periodEnd;
    }

    const sortedMultySelectSectorsTime = multySelectSectorsTime
      .filter(
        (value, index, self) =>
          index === self.findIndex(sector => sector.time.id === value.time.id),
      )
      .sort((sector1, sector2) =>
        +sector1.time.start.slice(0, 2) < +sector2.time.start.slice(0, 2) ? -1 : 1,
      );

    if (sortedMultySelectSectorsTime.length > 0) {
      if (sortedMultySelectSectorsTime.length === 1) {
        start = sortedMultySelectSectorsTime[0].time.start;
        end = sortedMultySelectSectorsTime[0].time.end;
      }

      // eslint-disable-next-line unicorn/explicit-length-check
      if (sortedMultySelectSectorsTime.length >= 1) {
        start = sortedMultySelectSectorsTime[0]?.time?.start;
        end = sortedMultySelectSectorsTime.at(-1)?.time?.end;
      }
    }

    return [start, end];
  }, [currentTariff?.periodEnd, currentTariff?.periodStart, multySelectSectorsTime]);

  const resetSelectedData = () => {
    setSelectedSector(null);
    setMultySelectSectors([]);
    setMultySelectSectorsTime([]);
    setCalendarData({ startDate: null, endDate: null });
    controller?.clear();
  };

  const iconMode = useCallback(
    colorIcon => {
      let sector = null;

      if ([null, undefined].includes(selectedSector?.id) === false) {
        sector = filteredSectors.find(item => item?.id === selectedSector?.id);
      }

      if ([null, undefined].includes(multySelectSectors?.[0]?.id) === false) {
        sector = filteredSectors.find(item => item?.id === multySelectSectors?.[0]?.id);
      }

      return sector?.place?.includes?.('free') ? (
        <FreeZoneIcon
          style={{
            height: px(47),
            width: px(39),
            color: colorIcon,
          }}
        />
      ) : sector?.place?.includes?.('winterFromIce') ? (
        <IceIcon
          style={{
            width: px(35),
            height: px(32),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('boat') || sector?.services?.includes?.('myBoat') ? (
        <DinghyIcon
          style={{
            width: px(53),
            height: px(43),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('dinghy') || sector?.services?.includes?.('myDinghy') ? (
        <BoatIcon
          style={{
            width: px(57),
            height: px(25),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('fishMat') ? (
        <FishMatIcon
          style={{
            width: px(41),
            height: px(27),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('fishingRod') ? (
        <FishingRodIcon
          style={{
            width: px(33),
            height: px(41),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('spinning') ? (
        <SpinningIcon
          style={{
            width: px(30),
            height: px(31),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('landingNet') ? (
        <LandingNetIcon
          style={{
            width: px(47),
            height: px(47),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('cage') ? (
        <CageIcon
          style={{
            width: px(57),
            height: px(36),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('float') ? (
        <FloatIcon
          style={{
            width: px(39),
            height: px(37),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('instructor') ? (
        <InstructorIcon
          style={{
            width: px(54),
            height: px(37),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.includes?.('grill') ? (
        <GrillIcon
          style={{
            width: px(31),
            height: px(32),
            color: colorIcon,
          }}
        />
      ) : sector?.watersideObject?.includes?.('cottage') ? (
        <CottageIcon
          style={{
            width: px(40),
            height: px(27),
            color: colorIcon,
          }}
        />
      ) : sector?.watersideObject?.includes?.('bath') ? (
        <BathIcon
          style={{
            height: px(33),
            width: px(36),
            color: colorIcon,
          }}
        />
      ) : sector?.watersideObject?.includes?.('safari') ? (
        <AwningIcon
          style={{
            width: px(33),
            height: px(28),
            color: colorIcon,
          }}
        />
      ) : sector?.watersideObject?.includes?.('house') ||
        sector?.watersideObject?.includes?.('ecoHouse') ||
        sector?.watersideObject?.includes?.('trailer') ? (
        <HouseIcon
          style={{
            height: px(31),
            width: px(27),
            color: colorIcon,
          }}
        />
      ) : sector?.watersideObject?.includes?.('alcove') ? (
        <AlcoveIcon
          style={{
            height: px(27),
            width: px(35),
            color: colorIcon,
          }}
        />
      ) : sector?.watersideObject?.includes?.('tent') ? (
        <CanopyIcon
          style={{
            height: px(27),
            width: px(35),
            color: colorIcon,
          }}
        />
      ) : sector?.watersideObject?.includes?.('hotel') ? (
        <HotelIcon
          style={{
            height: px(34.262),
            width: px(29.446),
            color: colorIcon,
          }}
        />
      ) : sector?.services?.find?.(i => i?.startsWith?.('lure')) ? (
        <LureIcon
          style={{
            width: px(27),
            height: px(24),
            color: colorIcon,
          }}
        />
      ) : (
        <ShoreIcon
          style={{
            width: px(31),
            height: px(29),
            color: colorIcon,
          }}
        />
      );
    },
    [selectedSector, multySelectSectors],
  );

  const onClickHandlerRightElement = () => {
    if (multySelectSectors.length > 0) {
      window.location.href = `#${multySelectSectors[0]?.id}`;
      return;
    }

    if (multySelectSectorsTime.length > 0) {
      window.location.href = `#${multySelectSectorsTime[0]?.id}`;
      return;
    }

    if (selectedSector?.id) {
      window.location.href = `#${selectedSector?.id}`;
    }
  };

  // eslint-disable-next-line consistent-return
  const renderHeaderRightIcon = useMemo(() => {
    const isMoreThen1AndLessThen9Sectors =
      (multySelectSectors?.length !== 0 && multySelectSectors?.length < 9) ||
      (multySelectSectorsTime?.length !== 0 && multySelectSectorsTime?.length < 9);

    const renderCounter = () => (
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: isMoreThen1AndLessThen9Sectors ? px(-19) : px(-27),
          top: px(2),
          width: isMoreThen1AndLessThen9Sectors ? px(23) : px(31),
          height: px(23),
          borderWidth: px(2),
          borderColor: COLORS.white,
          borderRadius: px(11.5),
          opacity: 0.5,
          backgroundColor: COLORS.blueVivid,
        }}
      >
        <p
          style={{
            fontSize: px(17),
            color: COLORS.white,
          }}
        >
          {multySelectSectors?.length > 0
            ? multySelectSectors?.length
            : multySelectSectorsTime?.length}
        </p>
      </div>
    );

    // WORKAROUND to show free zone icon with correct size in header with multiple select
    if (
      multySelectSectors?.length > 0
        ? multySelectSectors[0]?.place?.includes('free')
        : multySelectSectorsTime?.length > 0
          ? multySelectSectors[0]?.place?.includes('free')
          : selectedSector?.place?.find(item => item === 'free') !== undefined
    ) {
      return (
        <button
          type="button"
          onClick={onClickHandlerRightElement}
          className="relative"
          style={{
            width: px(45),
            height: px(45),
            borderWidth: px(1),
            borderColor: COLORS.blueVivid,
            borderRadius: px(5),
            padding: px(4),
          }}
        >
          {(multySelectSectors?.length > 1 || multySelectSectorsTime?.length > 1) &&
            renderCounter()}
          <div
            style={{
              position: 'absolute',
              top: 2,
              left: 4,
              width: px(3),
              height: px(3),
              transform: 'scale(0.8)',
            }}
          >
            {iconMode(COLORS.black)}
          </div>
        </button>
      );
    }

    if (selectedSector?.id) {
      return (
        <div
          aria-hidden
          onClick={onClickHandlerRightElement}
          className="relative"
          style={{
            width: px(45),
            height: px(45),
            borderWidth: px(1),
            borderColor: COLORS.blueVivid,
            borderRadius: px(5),
            padding: px(4),
          }}
        >
          {(multySelectSectors?.length > 1 || multySelectSectorsTime?.length > 1) &&
            renderCounter()}
          <div
            className="relative flex justify-between"
            style={{ height: px(13), marginBottom: px(3) }}
          >
            <div
              style={{
                width: px(3),
                height: px(3),
                transform: 'scale(0.5) translate(-210%, 40%)',
              }}
            >
              {iconMode(COLORS.black)}
            </div>
            <p
              className="font-normal opacity-50"
              style={{
                color: 'black',
                fontSize:
                  (multySelectSectors?.[0]?.number.length ||
                    multySelectSectorsTime?.[0]?.number.length ||
                    selectedSector?.number.length) > 2
                    ? px(11)
                    : px(16),
                marginRight: px(-2.5),
                lineHeight: px(19),
              }}
            >
              {multySelectSectors?.[0]?.number ||
                multySelectSectorsTime?.[0]?.number ||
                selectedSector?.number}
            </p>
          </div>
          <div className="flex justify-center">
            <span
              className="text-center"
              style={{ fontSize: px(7), height: px(7), marginBottom: px(3) }}
            >
              cектор
            </span>
          </div>
          <div className="flex justify-center">
            <span className="text-center font-normal" style={{ fontSize: px(10), height: px(10) }}>
              {multySelectSectors?.[0]?.price ||
                multySelectSectorsTime?.[0]?.price ||
                selectedSector?.price}
            </span>
          </div>
        </div>
      );
    }
  }, [
    selectedSector,
    iconMode,
    JSON.stringify(multySelectSectors),
    JSON.stringify(multySelectSectorsTime),
  ]);

  const setDataPreview = () => {
    const {
      counterService,
      counterGuests,
      counterHelpers,
      configTariff: { isCaughtValue, withNorm, withoutNorm, custumTarifData },
    } = filterData ?? {};
    const data = {
      sectionId: selectedSector?.id,
      rateId: selectedRatesId,
      startDate: format(calendarData?.startDate, 'yyyy-MM-dd HH:mm:ss'),
      endDate: format(calendarData?.endDate, 'yyyy-MM-dd HH:mm:ss'),
      /**
       * guestsCount = counterService
       */
      guestsCount: counterService > 1 ? counterService : counterGuests ?? 1,
      helpersCount: counterHelpers ?? 0,
      isCaught: isCaughtValue ?? false,
      isWithoutNorm: withoutNorm ?? false,
      isWithNorm: withNorm ?? false,
      saleData,
      optionIds: custumTarifData?.checkeCustomRateId ? [custumTarifData?.checkeCustomRateId] : [],
    };

    setBooking({
      dataForReservation: data,
    });

    if (isPagePauseOrSport === false) {
      dispatch(setObjectReservationsPreview(data))
        .then(response => {
          if (response?.payload?.statusCode === 402) {
            const { penalty, reservationId } = JSON.parse(response?.payload?.data?.message);

            const options = { ...penaltyModalOptions };

            surchargeReservation(reservationId)
              .then(res => {
                const {
                  data: {
                    data: { paymentLink },
                  },
                } = res;

                options.paymentLink = paymentLink;
              })
              .catch(error => console.error(error));

            options.show = true;
            options.reservationId = reservationId;
            options.penalty = penalty;

            setPenaltyModalOptions(options);
            return;
          }

          if (response?.payload?.statusCode === 403) {
            setIsCantReservModal(!isCantReservModal);
            return;
          }

          const {
            payload: {
              data: { data: responseData },
            },
          } = response;

          const accessReservationLocationState = { previewObjectData: responseData };

          navigate(`/booking/${object.id}/access-reservation`, {
            state: accessReservationLocationState,
          });

          setBooking({
            previewObjectData: responseData,
          });
        })
        .catch(error => console.error(error));
    }

    if (isUserOwnerObject && pauseSportPageType) {
      setBooking({ multySelectSectors, previewObjectData: data });
      navigate(`/booking/${object?.id}/pause-sport`);
    }
  };

  const handleSelectAll = () => {
    if (multySelectSectors.length > 0 && multySelectSectors.length === filteredSectors.length) {
      setMultySelectSectors([]);
      setSelectedSector(null);
    } else {
      setMultySelectSectors(filteredSectors);
      setSelectedSector(filteredSectors[0]);
    }
  };

  const onSubmitCompetitionSearch = reservation => {
    setBooking(prev => ({
      ...prev,
      objectReservations: {
        ...prev.objectReservations,
        data: prev.objectReservations.data.map(el => (el.id === reservation.id ? reservation : el)),
      },
    }));

    setShowButtonSportPauseForOwner(INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER);
    setShowSearch(false);
  };

  // eslint-disable-next-line consistent-return
  const showIconPlus = useMemo(() => {
    if (pageType === LocationTypes.SERVICE) {
      return true;
    }

    if (
      multySelectSectors?.length <= 0 &&
      filterData?.activeFilters?.length > 1 &&
      !selectedSector
    ) {
      return true;
    }

    if (multySelectSectors?.length > 1) {
      return true;
    }

    if (multySelectSectorsTime?.length > 1) {
      return false;
    }

    if (multySelectSectors?.length <= 0 && selectedSector) {
      return false;
    }
  }, [filterData, multySelectSectors?.length, pageType, selectedSector]);

  useEffect(() => {
    resetSelectedData();
  }, [isObjectSearch]);

  const moveToDateFromCalendarHandler = () => {
    if (calendarData?.startDate !== null && calendarData?.endDate !== null) {
      controller?.jumpToDate(new Date(calendarData?.startDate));
    } else {
      controller.jumpToDate(new Date());
    }
  };

  const isTimeSelectedIfHourTariff =
    filterData?.seletedTariff.type === PeriodType.HOUR ? multySelectSectorsTime.length : true;

  const disabledDays = useMemo(() => {
    const allowanceSectionGroups = selectedSector?.sectionAllowance;
    if (allowanceSectionGroups) {
      const disabledDays = [];
      const { weekends, workdays } = allowanceSectionGroups;
      if (weekends && workdays) {
        const formattedWeekends = rotateArrayOnStepFurther(weekends);
        const formattedWorkdays = rotateArrayOnStepFurther(workdays);
        for (const [index, weekend] of formattedWeekends.entries()) {
          if (!weekend && !formattedWorkdays?.[index]) {
            disabledDays.push(index);
          }
        }
        return disabledDays.length > 0 ? disabledDays : null;
      }
    }
    return null;
  }, [selectedSector]);

  return (
    <main>
      {showCalendarModal ? null : (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => {
            navigate(`/booking/${object?.id}/filter`);
          }}
        >
          <div className="flex h-full flex-col">
            <BlueBackground />
            <header style={{ backgroundColor: COLORS.white }}>
              <ClosePopupLine
                style={{
                  paddingTop: px(10),
                  paddingBottom: px(0),
                  height: px(0),
                }}
              />
              <div style={{ top: px(10), width: px(320), zIndex: 20 }}>
                <Header
                  topMargin={0}
                  showHeaderTitle
                  showLeftBackButton={false}
                  showCrossButton={false}
                  rightChildElement={renderHeaderRightIcon}
                  backHandler={() => {
                    navigate(`/booking/${object?.id}/filter`);
                  }}
                />
              </div>
            </header>
            <div
              className="flex-1"
              style={{
                paddingRight: px(15),
                paddingLeft: px(15),
                paddingTop: px(10),
                maxHeight: `calc(100% - ${px(60)})`,
              }}
            >
              <div style={{ marginBottom: px(28) }} className="flex justify-between">
                <button
                  className="flex items-center justify-center"
                  type="button"
                  onClick={() => {
                    setIsObjectSearch(false);
                    // TODO: ask obout it form client
                    if (!isObjectSearch) {
                      moveToDateFromCalendarHandler();
                    }
                  }}
                  style={{
                    transform: 'translate(-10px, -3px)',
                    width: px(45),
                    height: px(45),
                    opacity: isObjectSearch ? '50%' : '100%',
                  }}
                >
                  <Icon
                    type={TypesIcon.CALENDARSELECTED}
                    viewBox="0 0 25 27.5"
                    width={px(25)}
                    height={px(27.5)}
                  />
                </button>
                <button
                  className="relative flex items-center justify-center"
                  type="button"
                  onClick={() => {
                    setIsObjectSearch(true);
                    // TODO: ask obout it form client
                    if (isObjectSearch) {
                      moveToDateFromCalendarHandler();
                    }
                  }}
                  style={{
                    width: px(45),
                    height: px(45),
                    transform: 'translate(-7px, -2px)',
                    opacity: isObjectSearch ? '100%' : '50%',
                  }}
                >
                  <IconInMenu
                    multySelectSectors={multySelectSectors}
                    activeFilters={filterData?.activeFilters}
                    iconMode={iconMode}
                    selectedSector={selectedSector}
                    locationSelected={locationSelected}
                  />
                  {showIconPlus && (
                    <div
                      className="absolute"
                      style={{
                        right: px(-6),
                        top: 0,
                      }}
                    >
                      <Icon
                        type={TypesIcon.CIRCLEPLUS}
                        viewBox="0 0 23 23"
                        width={px(23)}
                        height={px(23)}
                      />
                    </div>
                  )}
                </button>
                <Link
                  className="flex items-center justify-center"
                  type="button"
                  to={`/booking/${object?.id}/filter`}
                  style={{
                    width: px(45),
                    height: px(45),
                    transform: 'translate(-2px, -2px)',
                  }}
                >
                  <Icon
                    style={{ opacity: 0.5 }}
                    type={TypesIcon.SETTINGSBOOKING}
                    width={px(20)}
                    height={px(19)}
                    viewBox="0 0 20 19"
                  />
                </Link>
                <Link
                  className="flex items-center justify-center"
                  onClick={() => {}}
                  to="/booking/hints"
                  style={{
                    width: px(45),
                    height: px(45),
                    transform: 'translate(-2px, -2px)',
                  }}
                >
                  <Icon
                    type={TypesIcon.SEVENLITE}
                    width={px(43)}
                    height={px(36)}
                    viewBox="0 0 43 36"
                  />
                </Link>
                <button
                  className="flex items-center justify-center"
                  type="button"
                  onClick={() => {
                    setSortShow(true);
                  }}
                  style={{
                    width: px(45),
                    height: px(45),
                    transform: 'translate(10px, -3px)',
                  }}
                >
                  <Icon
                    type={TypesIcon.BIGSORTWHITE}
                    width={px(24)}
                    height={px(23.61)}
                    viewBox="0 0 24 23.61"
                  />
                </button>
              </div>
              {isObjectSearch ? (
                <CalendarWrapper
                  monthsBackward={0}
                  monthsUpForward={24}
                  startTime={startTime}
                  endTime={endTime}
                  multiple={
                    filterData?.seletedTariff?.type === PeriodType.TWHOUR ||
                    filterData?.seletedTariff?.type === PeriodType.NIGHT
                  }
                  value={calendarData}
                  ownerView={
                    filterData?.seletedTariff?.type === PeriodType.TWHOUR
                      ? false
                      : isUserOwnerObject
                  }
                  onController={setController}
                  onChange={value => calendarOnchangeHandler(value)}
                  events={reservations}
                  showCalendar={isShowCalendar && !showCalendarModal}
                  disabledDays={disabledDays}
                  timeZone={timeZone}
                >
                  {isShowSectors && (
                    <div>
                      {isHorisontalSectorView ? (
                        <div
                          style={{
                            order: isObjectSearch ? 0 : 1,
                          }}
                        >
                          <Swiper spaceBetween={3} slidesPerView={3}>
                            {filteredSectors?.map(item => (
                              <SwiperSlide
                                style={{ paddingLeft: px(0) }}
                                key={
                                  selectedSector &&
                                  filterData?.seletedTariff.type === PeriodType.HOUR
                                    ? item?.time?.id
                                    : item?.id
                                }
                              >
                                <div
                                  style={{
                                    height: px(90),
                                  }}
                                >
                                  {renderSector(item)}
                                </div>
                              </SwiperSlide>
                            ))}
                          </Swiper>
                        </div>
                      ) : (
                        <div
                          className="grid grid-cols-3"
                          style={{
                            order: isObjectSearch ? 0 : 1,
                            paddingTop:
                              filterData?.seletedTariff?.type === PeriodType.HOUR ? px(25) : px(5),
                            columnGap: px(3),
                            rowGap:
                              filterData?.seletedTariff?.type === PeriodType.HOUR ? px(20) : 0,
                          }}
                        >
                          {filteredSectors.map(item => (
                            <div
                              key={
                                selectedSector && filterData?.seletedTariff.type === PeriodType.HOUR
                                  ? item?.time?.id
                                  : item?.id
                              }
                              style={{
                                height: px(90),
                              }}
                            >
                              {renderSector(item)}
                            </div>
                          ))}
                        </div>
                      )}
                      <CalendarSearchHint
                        show={
                          Number.isInteger(selectedSector?.id) === false &&
                          multySelectSectors?.length === 0 &&
                          isHorisontalSectorView
                        }
                        title="Поиск по объекту"
                        description="Чтобы загрузить свободные даты, выберите нажатием нужный объект"
                      />
                    </div>
                  )}
                </CalendarWrapper>
              ) : (
                <>
                  {isShowCalendar && !showCalendarModal && (
                    <Calendar
                      autoScrollToToday
                      monthsBackward={0}
                      monthsUpForward={24}
                      startTime={startTime}
                      endTime={endTime}
                      multiple={
                        filterData?.seletedTariff?.type === PeriodType.TWHOUR ||
                        filterData?.seletedTariff?.type === PeriodType.NIGHT
                      }
                      value={calendarData}
                      horizontal
                      ownerView={
                        filterData?.seletedTariff?.type === PeriodType.TWHOUR
                          ? false
                          : isUserOwnerObject
                      }
                      onController={setController}
                      onChange={value => calendarOnchangeHandler(value)}
                      events={reservations}
                    />
                  )}

                  {isShowSectors && (
                    <div
                      className="overflow-y-auto"
                      style={{
                        height: `calc(100% - ${px(164)})`,
                      }}
                    >
                      <div
                        className="grid grid-cols-3"
                        style={{
                          marginTop: px(26),
                          order: isObjectSearch ? 0 : 1,
                          paddingBottom: px(15),
                        }}
                      >
                        {filteredSectors.map(item => (
                          <div
                            key={
                              selectedSector && filterData?.seletedTariff.type === PeriodType.HOUR
                                ? item?.time?.id
                                : item?.id
                            }
                            style={{
                              height: px(90),
                            }}
                          >
                            {renderSector(item)}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                  <CalendarSearchHint
                    show={!calendarData?.startDate}
                    title="Поиск по дате"
                    description="Чтобы загрузить объекты, выберите нажатием нужные даты, прокручивая влево -
                        вправо, календарную сетку. Параметры заезда и выезда отобразятся на
                        календаре если выделить объект нажатием. Синим цветом отображается итоговая
                        сумма"
                  />
                </>
              )}
            </div>
          </div>
          {/* <img alt="bg" src={bgBlue} className="fixed -z-10 h-[101%] w-full" /> */}
          <ScrollButtonsContainer>
            {!isObjectSearch && (
              <CircleButton
                icon={{
                  type: TypesIcon.CALENDAR,
                  viewBox: '0 0 26.09 27.72',
                  width: px(26.09),
                  height: px(27.72),
                }}
                onClick={() => {
                  setShowCalendarModal(true);
                }}
              />
            )}
            {showHorisontalButton && (
              <CircleButton
                className={isHorisontalSectorView ? 'rotate-90' : ''}
                icon={{
                  type: TypesIcon.HORIZONTAL,
                  viewBox: '0 0 28 8',
                  width: px(28),
                  height: px(8),
                }}
                onClick={() => {
                  setIsHorisontalSectorView(!isHorisontalSectorView);
                }}
              />
            )}
            {selectedSector?.id &&
              calendarData?.startDate &&
              !isPagePauseOrSport &&
              isTimeSelectedIfHourTariff && (
                <CircleButton
                  icon={{
                    type: TypesIcon.INFOCURSIVE,
                    viewBox: '0 0 17 25',
                    width: px(17),
                    height: px(25),
                  }}
                  onClick={() => {
                    setBooking({ competitionData: false });
                    setDataPreview();
                  }}
                />
              )}
            {isPagePauseOrSport && filteredSectors.length > 3 && (
              <CircleButton
                onClick={handleSelectAll}
                icon={{
                  type: TypesIcon.GROUP,
                  viewBox: '0 0 30.783 30.783',
                  width: px(30.783),
                  height: px(30.783),
                }}
                noFill
              />
            )}
            {showCompetitionSearchButton === true ? (
              <div
                className="flex items-center justify-center bg-white"
                style={{ height: px(50), width: px(50), borderRadius: px(25) }}
              >
                <div
                  aria-hidden
                  className="flex items-center justify-center"
                  style={{
                    width: px(30),
                    height: px(30),
                    borderRadius: px(15),
                    backgroundColor: '#FE00FF',
                  }}
                  onClick={() => {
                    setSearchMenuOpen(true);
                    setShowSearch(true);
                  }}
                >
                  <Icon
                    type={TypesIcon.INFOCURSIVEWHITE}
                    width={px(12.672)}
                    height={px(19.136)}
                    viewBox="0 0 12.672 19.136"
                  />
                </div>
              </div>
            ) : null}
            {showEditButton === true && (
              <CircleButton
                icon={{
                  type: TypesIcon.PENSIL,
                  viewBox: '0 0 18.51 23.87',
                  width: px(18.51),
                  height: px(23.87),
                  fill: '#0D84FB',
                }}
                onClick={() => {
                  if (isUserOwnerObject && pauseSportPageType) {
                    if (showButtonSportPauseForOwner.id === null) {
                      setDataPreview();
                      return;
                    }

                    if (showButtonSportPauseForOwner.id !== null) {
                      setBooking({
                        competitionData: {
                          pauseSportPageType:
                            showButtonSportPauseForOwner.type === ReservetionsTypes.SPORT
                              ? LocationTypes.SPORT
                              : LocationTypes.PAUSE,
                          id: showButtonSportPauseForOwner.id,
                          competitionId: showButtonSportPauseForOwner?.competitionId || null,
                          startDate: showButtonSportPauseForOwner.startDate,
                          endDate: showButtonSportPauseForOwner.endDate,
                          firstDay: showButtonSportPauseForOwner?.firstDay || false,
                          lastDay: showButtonSportPauseForOwner?.lastDay || false,
                        },
                      });

                      navigate(`/booking/${object?.id}/pause-sport`);
                    }
                  }

                  if (!isUserOwnerObject) {
                    // eslint-disable-next-line unicorn/no-lonely-if
                    if (
                      showButtonSportPauseForOwner.type === ReservetionsTypes.SPORT &&
                      showButtonSportPauseForOwner.id !== null
                    ) {
                      navigate(`competition/${showButtonSportPauseForOwner.id}`);
                    }
                  }
                }}
              />
            )}
            {showButtonSportPauseForClient !== null && (
              <CircleButton
                icon={{
                  type: TypesIcon.CIRCLE_ICON_CURSIVE_BUTTON,
                  viewBox: '9 6 30 30',
                  width: px(30),
                  height: px(30),
                }}
                onClick={() => {
                  navigate(`/competition/${showButtonSportPauseForClient}`);
                }}
              />
            )}
          </ScrollButtonsContainer>
        </DraggableModal>
      )}
      {penaltyModalOptions?.show && (
        <CustomAlert
          onClickButtonSubmit={() => {
            const options = { ...penaltyModalOptions };
            options.show = !options.show;
            setPenaltyModalOptions(options);
            window.location.href = options.paymentLink;
          }}
          onClickButtonClose={() => {
            const options = { ...penaltyModalOptions };
            options.show = !options.show;
            setPenaltyModalOptions(options);
          }}
          /* eslint-disable-next-line react/no-children-prop */
          children={
            <div className="flex items-center justify-center" style={{}}>
              <p
                className="text-center font-normal"
                style={{
                  width: px(256),
                  height: px(92),
                  fontSize: px(20),
                }}
              >
                Бронирование недоступно. Имеется задолженность {penaltyModalOptions?.penalty} рублей
                Бронь{' '}
                <Link
                  className="font-normal"
                  style={{
                    color: COLORS.blueVivid,
                  }}
                  to={`${import.meta.env.VITE_REACT_APP_SITE_URL}/booking/${object?.id}/reservation/${penaltyModalOptions?.reservationId}`}
                  target="_blank"
                >
                  {penaltyModalOptions.reservationId}
                </Link>
              </p>
            </div>
          }
          buttonLeftText="Нет"
          buttonRightText={
            <span
              style={{
                color: COLORS.blueVivid,
              }}
            >
              Оплатить
            </span>
          }
        />
      )}
      {isCantReservModal && (
        <CustomAlert
          single
          onClickButtonSubmit={() => {
            setIsCantReservModal(!isCantReservModal);
          }}
          onClickButtonClose={() => {
            setIsCantReservModal(!isCantReservModal);
          }}
          title="Вы не можете бронировать объекты и услуги на этом водоеме"
          buttonRightText="Ок"
        />
      )}
      {showCalendarModal && (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => {
            setShowCalendarModal(false);
          }}
          isLine={false}
        >
          <ClosePopupLine
            style={{
              paddingTop: px(10),
              paddingBottom: px(0),
              height: px(0),
            }}
          />
          <Header
            backHandler={() => {
              setShowCalendarModal(false);
            }}
            headerTitleText="Календарь"
            topMargin={0}
            showHeaderTitle
            showLeftBackButton
            showCrossButton={false}
            rightChildElement={
              <button
                type="button"
                onClick={() => {
                  if (calendarData?.startDate) {
                    controller?.jumpToDate(new Date(calendarData.startDate));
                    return;
                  }

                  controller?.jumpToDate(new Date());
                }}
                style={{
                  marginRight: px(-9),
                }}
              >
                <Icon
                  style={{
                    opacity: '50%',
                  }}
                  type={TypesIcon.CALENDAR_202_NEXT}
                  width={px(45)}
                  height={px(45)}
                  viewBox="0 0 45 45"
                />
              </button>
            }
          />
          <BlueBackground />
          <div
            style={{
              paddingBottom: px(15),
              paddingTop: px(22),
            }}
          >
            <Calendar
              monthsBackward={0}
              monthsUpForward={24}
              startTime={startTime}
              endTime={endTime}
              multiple={
                filterData?.seletedTariff?.type === PeriodType.TWHOUR ||
                filterData?.seletedTariff?.type === PeriodType.NIGHT
              }
              value={calendarData}
              ownerView={
                filterData?.seletedTariff?.type === PeriodType.TWHOUR ? false : isUserOwnerObject
              }
              onController={setController}
              onChange={value => {
                calendarOnchangeHandler(value);
              }}
              events={reservations}
            />
          </div>
          <ScrollButtonsContainer>
            <CircleButton
              icon={{
                type: TypesIcon.CONFITM_SREEN_SMALL_FOR_BUTTON,
                viewBox: '0 0 19.59 24.18',
                width: px(19.59),
                height: px(24.18),
              }}
              onClick={() => {
                setShowCalendarModal(!showCalendarModal);
              }}
            />
            {calendarData?.startDate !== null && calendarData?.endDate !== null ? (
              <CircleButton
                icon={{
                  type: TypesIcon.ROUNDEDRETURN,
                  viewBox: '1 0 27.45 25.16',
                  width: px(27.45),
                  height: px(25.16),
                }}
                onClick={() => {
                  controller?.clear();
                }}
              />
            ) : null}
          </ScrollButtonsContainer>
        </DraggableModal>
      )}
      {sortShow === true ? (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => {
            setSortShow(false);
          }}
          isLine={false}
        >
          <Header
            topMargin={0}
            showCrossButton
            showHeaderTitle
            showLeftIconElement={false}
            showLeftBackButton={false}
            backHandler={() => {
              setSortShow(false);
            }}
          />
          <div>
            <BlueBackground />
            <div
              className="flex items-center justify-center"
              style={{
                gap: px(10),
                paddingTop: px(29),
                paddingBottom: px(34),
              }}
            >
              <div className="flex items-center justify-center">
                <Icon
                  type={TypesIcon.BIGSORTWHITE}
                  width={px(24)}
                  height={px(23.61)}
                  viewBox="0 0 24 24"
                />
              </div>
              <h4 style={{ fontSize: px(32), lineHeight: px(32), color: 'white', opacity: '50%' }}>
                Сортировка
              </h4>
            </div>

            <div
              style={{
                paddingRight: px(6),
                paddingLeft: px(15),
              }}
            >
              {Object.values(SORT_TYPES).map(item => (
                <div
                  key={item?.value}
                  className="flex flex-row items-center justify-between"
                  style={{
                    marginBottom: px(39),
                  }}
                >
                  <span
                    style={{
                      color: 'white',
                      fontSize: px(20),
                      lineHeight: px(26),
                      fontWeight: 400,
                      opacity: sortSelectedValue === item?.value ? '100%' : '50%',
                    }}
                  >
                    {item?.label}
                  </span>
                  <Checkbox
                    scrollDisable
                    checked={sortSelectedValue === item?.value}
                    value={item?.value}
                    onChange={() => {
                      setSortSelectedValue(item?.value);
                      setSortShow(false);
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </DraggableModal>
      ) : null}
      <Modal
        show={showSearch}
        onClose={() => {
          setShowSearch(false);
        }}
        additionalModal
      >
        <Search
          sport
          reservation={showButtonSportPauseForOwner}
          searchMenuOpen={searchMenuOpen}
          setSearchMenuOpen={setSearchMenuOpen}
          setShowSearch={setShowSearch}
          handler={onSubmitCompetitionSearch}
        />
      </Modal>
    </main>
  );
};
export default SectorSelection;
