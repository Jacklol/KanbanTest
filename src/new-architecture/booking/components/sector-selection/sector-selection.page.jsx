import { setObjectReservationsPreview } from '@actions/booking';
import { surchargeReservation } from '@api/booking';
import { ClosePopupLine } from '@assets/svgs/close-popup-line';
import { COLORS } from '@colors';
import { CustomAlert } from '@components';
import { Checkbox } from '@components/checkbox';
import { Search } from '@components/search';
import { authActiveType } from '@selectors/auth';
import { TypesIcon } from '@types/TypesIcon';
import { numberPx, px } from '@utils';
import {
  addHours,
  areIntervalsOverlapping,
  differenceInDays,
  differenceInMinutes,
  format,
  formatISO,
  getHours,
  getMinutes,
  getSeconds,
  isAfter,
  isBefore,
  isSameDay,
  isValid,
  parseISO,
  setHours,
  setMilliseconds,
  setMinutes,
  setSeconds,
  startOfDay,
} from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useMatch, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import {
  fetchFreezoneReservedDates,
  fetchFreezoneReservedIntersectedDates,
} from '@/new-architecture/booking/components/sector-selection/api/fetchFreezoneAvailableDates';
import CalendarModal from '@/new-architecture/booking/components/sector-selection/components/calendars/calendarModal/CalendarModal';
import DateSearchCalendar from '@/new-architecture/booking/components/sector-selection/components/calendars/dateSearch/DateSearchCalendar';
import ObjectSearchCalendar from '@/new-architecture/booking/components/sector-selection/components/calendars/objectSearch/ObjectSearchCalendar';
import {
  FORMAT_TIME,
  INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER,
  SORT_TYPES,
} from '@/new-architecture/booking/components/sector-selection/constants';
import {
  getReservationsForAllSelectedSectors,
  getReservationsForSector,
} from '@/new-architecture/booking/components/sector-selection/helpers/getReservationsForSector';
import { getIsFreeZoneOrIsIce } from '@/new-architecture/booking/components/sector-selection/helpers/isFreezoneOrIsIce';
import {
  calculateResultTariffPrice,
  getCustomTariffDiscountAndPromotion,
  getPromotionOrDiscount,
  getTotalPrice,
  getWeekendIntervals,
  parsePromotionsAndDiscounts,
  parseTariffPrices,
} from '@/new-architecture/booking/components/sector-selection/helpers/pricesAndSalesHelper';
import {
  addReservationForSectorOpeningAndClosingAndBlock,
  addReservationIfTodayTariffEnded,
} from '@/new-architecture/booking/components/sector-selection/helpers/reservations';
import {
  getSectorSelectedInFilter,
  isSectorFound,
  sectorHasFilterDataTariff,
} from '@/new-architecture/booking/components/sector-selection/helpers/sectorHelper';
import { getBooking } from '@/new-architecture/booking/services/booking.service';
import { BlueBackground } from '@/new-architecture/booking/shared/blue-background';
import {
  getHoursOrMinutesFromTime,
  isDayDisabledBecauseReservation,
} from '@/new-architecture/booking/shared/calendar/utils';
import { RentBoatIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-boat';
import { RentDinghyIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-dinghy';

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
import { DraggableModal, Modal } from '../../../shared/modal';
import { IconsType, LocationTypes, PeriodType, ReservetionsTypes } from '../../constants/types';
import { useBooking } from '../../hooks';
import { Header } from '../../shared/header';
import { IconInMenu } from '../../shared/icon-in-menu';
import { Sector } from '../sector';

const availableSortTypes = Object.values(SORT_TYPES).filter(
  type => type.value !== SORT_TYPES.DEFAULT.value
);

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
      competitionData,
    },
    setUpdateFunction: setUpdateBookingFunction,
  } = useBooking();

  const selectedTariffType = filterData?.seletedTariff?.type;
  const currentPageType = selectedSections?.[0].type;

  const { data: allSectorsReservations } = objectReservations ?? {};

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
  const [presettedDate, setPresettedDate] = useState(null);
  const [isHorisontalSectorView, setIsHorisontalSectorView] = useState(true);
  const [selectedSector, setSelectedSector] = useState(null);
  const [multySelectSectors, setMultySelectSectors] = useState([]);
  const [multySelectSectorsTime, setMultySelectSectorsTime] = useState([]);
  const [isBookingDisabledBecauseReservation, setIsBookingDisabledBecauseReservation] =
    useState(false);
  const [showCalendarModal, setShowCalendarModal] = useState(false);
  const [showButtonSportPauseForOwner, setShowButtonSportPauseForOwner] = useState(
    INITIAL_SHOW_BUTTON_SPORT_PAUSE_FOR_OWNER
  );

  const isPauseSportPageType =
    pauseSportPageType === LocationTypes.PAUSE || pauseSportPageType === LocationTypes.SPORT;

  const [showButtonSportPauseForClient, setShowButtonSportPauseForClient] = useState(null);

  const [controller, setController] = useState(null);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { pathname } = useLocation();
  const [searchMenuOpen, setSearchMenuOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [penaltyModalOptions, setPenaltyModalOptions] = useState({ show: false, title: '' });
  const [isCantReserveModal, setIsCantReserveModal] = useState({ isOpen: false, text: '' });

  const containerScrolableRef = useRef(null);

  const [sectorsSwiper, setSectorsSwiper] = useState(null);
  const objectSearchCalendarWrapperRef = useRef(null);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const toggleIsCantReserveModal = (
    isOpen = !isCantReserveModal.isOpen,
    text = 'Вы не можете бронировать объекты и услуги на этом водоеме'
  ) => setIsCantReserveModal({ isOpen, text });

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  const isPagePauseOrSport = useMemo(
    () => pauseSportPageType === LocationTypes.PAUSE || pauseSportPageType === LocationTypes.SPORT,
    [pauseSportPageType]
  );

  const isActiveSector = useCallback(
    item => {
      if (!isPagePauseOrSport && filterData?.seletedTariff?.type !== PeriodType.HOUR) {
        return selectedSector?.id === item?.id;
      }

      if (isPagePauseOrSport && filterData?.seletedTariff?.type !== PeriodType.HOUR) {
        return !!multySelectSectors.some(el => el?.id === item?.id);
      }

      if (filterData?.seletedTariff?.type === PeriodType.HOUR) {
        return !!multySelectSectorsTime.some(el => el?.time?.id === item?.time?.id);
      }

      return false;
    },
    [selectedSector, isPagePauseOrSport, multySelectSectors, multySelectSectorsTime]
  );

  useLayoutEffect(() => {
    if (selectedLocationId) {
      localStorage.setItem('selected_location_id', Number(selectedLocationId));
    }
    if (filterData && selectedSections && selectedLocationId) {
      // window.alert(`set filter data ${JSON.stringify(filterData)}`);
      localStorage.setItem('filter_data', JSON.stringify(filterData));
      localStorage.setItem('selected_sections', JSON.stringify(selectedSections));
      localStorage.setItem('selected_sector', Number(selectedSector));
      localStorage.setItem('is_user_owner_object', Number(isUserOwnerObject));
    }
    if (pauseSportPageType === false || isPagePauseOrSport) {
      localStorage.setItem('pauseSportPageType', JSON.stringify(pauseSportPageType));
    }
  }, [filterData, selectedSections, selectedLocationId]);

  useLayoutEffect(() => {
    if (!filterData || !selectedSections) {
      const newFilterData = localStorage.getItem('filter_data');
      const newSelectedSections = localStorage.getItem('selected_sections');
      const newSelectedLocationId = localStorage.getItem('selected_location_id');
      if (newFilterData && newSelectedSections) {
        setBooking({
          filterData: JSON.parse(newFilterData),
          selectedSections: JSON.parse(newSelectedSections),
          selectedLocationId: Number(newSelectedLocationId),
          selectedSector: Number(localStorage.getItem('selected_sector')),
          isUserOwnerObject: Number(localStorage.getItem('is_user_owner_object')),
          pauseSportPageType: JSON.parse(localStorage.getItem('pauseSportPageType')),
        });
      } else if (newSelectedLocationId) {
        setBooking({
          selectedLocationId: Number(newSelectedLocationId),
        });
      }
      setBooking({
        pauseSportPageType: JSON.parse(localStorage.getItem('pauseSportPageType')),
      });
    } else {
      setBooking({
        pauseSportPageType: JSON.parse(localStorage.getItem('pauseSportPageType')),
      });
    }
  }, [locations, filterData, selectedSections]);

  const locationSelected = useMemo(
    () => locations?.find(item => item.id === selectedLocationId),
    [selectedLocationId, locations]
  );

  const timeZone = useMemo(() => locationSelected?.timeZone, [locationSelected]) || 'Europe/Moscow';

  const allRates = useMemo(
    () => locationSelected?.prices?.flatMap(({ rates }) => rates),
    [locationSelected]
  );

  const allRatesHour = useMemo(
    () => allRates?.filter(item => item.type === PeriodType.HOUR),
    [allRates]
  );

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

    if (!selectedSections) return [];

    if (filterData?.activeFilters && !isPagePauseOrSport) {
      /**
       * Found for condition's
       */

      for (const element of filterData.activeFilters) {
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

          if (
            isSectorFound(
              section,
              element,
              sectorConditions,
              locations,
              selectedLocationId,
              filterData
            ) &&
            sectorHasFilterDataTariff(section, filterData, locationSelected)
          ) {
            const selectedPriceData = locationSelected?.prices
              .find(item => item.id === section.priceId)
              ?.rates?.find(item => item.type === filterData?.seletedTariff?.type);
            const sectionFormatted = mapSectorToFields(section, locations, selectedLocationId);

            /**
             * Weekend surcharge cost calculation
             */
            let objectWeekendCharge = 0;
            let ratesWeekendCharge = 0;

            const weekendDays = locationSelected?.allowanceSectionGroups[0].weekends;

            const countWeekendIntervals = getWeekendIntervals(
              calendarData?.startDate,
              calendarData?.endDate,
              weekendDays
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
                const dateStart = typeof startDate === 'string' ? parseISO(startDate) : startDate;
                const dateEnd = typeof endDate === 'string' ? parseISO(endDate) : endDate;
                const hoursAreEqual = getHours(dateStart) === getHours(dateEnd);
                const minutesAreEqual = getMinutes(dateStart) === getMinutes(dateEnd);
                const secondsAreEqual = getSeconds(dateStart) === getSeconds(dateEnd);
                const timeIsEqual = hoursAreEqual && minutesAreEqual && secondsAreEqual;
                const daysDifference = differenceInDays(dateEnd, dateStart);
                if (timeIsEqual) return daysDifference;
                return daysDifference + 1;
              }

              return counterDaysDifference + 1;
            };

            const counterGuestsValue = getCounterGuestsValue();

            const counterDaysValue = getCounterDaysDifference(
              calendarData.endDate,
              calendarData.startDate
            );

            /**
             * Calculate price witch tarif promotion:
             */
            const promotionArr = locationSelected?.promotions?.find(item =>
              item?.sections?.find(i => i.id === section?.id)
            )?.rates;

            const discountArray = locationSelected?.discounts?.find(
              item => item.id === section?.discountId
            )?.rates;

            const selecterPromotionRate = promotionArr?.find(
              item => item.type === filterData?.seletedTariff?.type
            );

            const sectionDiscount = discountArray?.find(
              item => item.type === filterData?.seletedTariff?.type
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
              isNotFishing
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
              isNotFishing
            );

            const { withNormValue, withoutNormValue, caughtValue, helpValue, cost } =
              parseTariffPrices(selectedPriceData);

            const { sale: objectSale, isPromotion: isObjectPromotion } = getPromotionOrDiscount(
              objectPromotion,
              objectDiscount
            );
            setSaleData(prevState => ({ ...prevState, objectPromotion: isObjectPromotion }));
            const costWithSale = calculateResultTariffPrice(
              cost,
              counterDaysValue,
              objectWeekendCharge,
              countWeekendIntervals,
              objectSale
            );

            let resultTariffPrice = 0;

            const customRateId = selectedTariff?.custumTarifData?.item?.customRateId;

            if (selectedTariff?.custumTarifData?.checked) {
              const tariffPrice = Number(
                selectedPriceData?.customRates?.find(item => item.customRateId === customRateId)
                  ?.value
              );
              const customTariffConfig = getCustomTariffDiscountAndPromotion(
                customRateId,
                sectionDiscount,
                selecterPromotionRate,
                filterData,
                timeZone,
                calendarData,
                weekendDays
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
                customTariffConfig
              );
            }

            if (selectedTariff?.isCaughtValue) {
              const { sale: tariffSale, isPromotion } = getPromotionOrDiscount(
                caughtPromotion,
                caughtDiscount
              );
              setSaleData(prevState => ({ ...prevState, tariffPromotion: isPromotion }));
              resultTariffPrice = calculateResultTariffPrice(
                caughtValue,
                counterDaysValue,
                ratesWeekendCharge,
                countWeekendIntervals,
                tariffSale
              );
            }

            if (selectedTariff?.withoutNorm) {
              const { sale: tariffSale, isPromotion } = getPromotionOrDiscount(
                withoutNormPromotion,
                withoutNormDiscount
              );
              setSaleData(prevState => ({ ...prevState, tariffPromotion: isPromotion }));
              resultTariffPrice = calculateResultTariffPrice(
                withoutNormValue,
                counterDaysValue,
                ratesWeekendCharge,
                countWeekendIntervals,
                tariffSale
              );
            }

            if (selectedTariff?.withNorm) {
              const { sale: tariffSale, isPromotion } = getPromotionOrDiscount(
                withNormPromotion,
                withNormDiscount
              );
              setSaleData(prevState => ({ ...prevState, tariffPromotion: isPromotion }));
              resultTariffPrice = calculateResultTariffPrice(
                withNormValue,
                counterDaysValue,
                ratesWeekendCharge,
                countWeekendIntervals,
                tariffSale
              );
            }

            const { sale: helperSale, isHelperPromotion } = getPromotionOrDiscount(
              helpersPromotion,
              helpersDiscount
            );
            setSaleData(prevState => ({ ...prevState, helperPromotion: isHelperPromotion }));
            const helperCostWithSale = calculateResultTariffPrice(
              helpValue,
              counterDaysValue,
              ratesWeekendCharge,
              countWeekendIntervals,
              helperSale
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
                locationSelected?.type
              );

              sectionFormatted.price = Math.round(totalPrice);
              sectionFormatted.selectedRatesId = selectedPriceData?.id;
              sectionFormatted.priceId = section.priceId;
              sectionFormatted.checked = false;

              /**
               * Allowance dependency:
               */

              if (sectionFormatted?.sectionAllowance?.isOpen) {
                const dateNowFormated = formatISO(toZonedTime(new Date(), timeZone));
                if (
                  dateNowFormated > sectionFormatted?.sectionAllowance?.openStart &&
                  dateNowFormated < sectionFormatted?.sectionAllowance?.openEnd
                ) {
                  if (
                    sectionFormatted?.sectionAllowance?.isBlocked &&
                    (dateNowFormated < sectionFormatted?.sectionAllowance?.blockStart ||
                      dateNowFormated > sectionFormatted?.sectionAllowance?.blockEnd)
                  ) {
                    sectors.push(sectionFormatted);
                  }

                  if (!sectionFormatted?.sectionAllowance?.isBlocked) {
                    sectors.push(sectionFormatted);
                  }
                }
              }

              /**
               * Set to array of sectors
               * separated by time depending on the tariff with changing id
               */
              if (filterData?.seletedTariff.type === PeriodType.HOUR) {
                const selectedHour = allRatesHour?.find(
                  item => item.groupId === selectedSector?.priceId
                );
                if (selectedSector) {
                  sectors = [];
                  const splitInterval = (start, end, step) => {
                    const result = [];
                    // Parse time in format 'HH:mm' or 'HH:mm:ss'
                    const parseTime = t => {
                      const [h, m = '0', s = '0'] = t.split(':');
                      const d = new Date();
                      d.setHours(Number(h), Number(m), Number(s), 0);
                      return d;
                    };
                    let startTime = parseTime(start);
                    let endTime = parseTime(end);
                    // If start > end, swap
                    if (isAfter(startTime, endTime)) {
                      [startTime, endTime] = [endTime, startTime];
                    }
                    if (start === end) {
                      const startHours = startTime.getHours();
                      const previousHour = startHours === 0 ? 23 : startHours - 1;
                      endTime.setHours(previousHour, 59, 0, 0);
                    }
                    // Determine if today
                    const selectedDate = calendarData.startDate
                      ? startOfDay(
                          typeof calendarData.startDate === 'string'
                            ? parseISO(calendarData.startDate)
                            : calendarData.startDate
                        )
                      : startOfDay(new Date());
                    const isToday = isSameDay(selectedDate, startOfDay(new Date()));
                    const currentTime = new Date();
                    if (!isValid(startTime) || !isValid(endTime)) {
                      return result;
                    }
                    let m = new Date(startTime);
                    while (isBefore(m, endTime)) {
                      const nextM = addHours(m, step);
                      if (isToday) {
                        const minutesUntilInterval = differenceInMinutes(m, currentTime);
                        if (minutesUntilInterval >= 60) {
                          result.push({
                            start: format(m, FORMAT_TIME),
                            end: format(nextM, FORMAT_TIME),
                          });
                        }
                      } else {
                        result.push({
                          start: format(m, FORMAT_TIME),
                          end: format(nextM, FORMAT_TIME),
                        });
                      }
                      m = nextM;
                    }
                    return result;
                  };

                  const hoursArray = splitInterval(
                    selectedHour?.periodStart,
                    selectedHour?.periodEnd,
                    1
                  );

                  for (const [id, item] of hoursArray.entries()) {
                    const { start, end } = item;
                    const hour = start.slice(0, 2);
                    const nextHour = (+hour + 1).toString();
                    // Set hour intervals for the selected date
                    const baseDate =
                      typeof calendarData.startDate === 'string'
                        ? parseISO(calendarData.startDate)
                        : calendarData.startDate;
                    // Set start time
                    let currentTimeStartWithHourInterval = setMilliseconds(
                      setSeconds(setMinutes(setHours(new Date(baseDate), Number(hour)), 0), 0),
                      0
                    );
                    // Set end time
                    let currentTimeEndWithHourInterval = setMilliseconds(
                      setSeconds(setMinutes(setHours(new Date(baseDate), Number(nextHour)), 0), 0),
                      0
                    );
                    const hourDate = {
                      startDate: currentTimeStartWithHourInterval,
                      endDate: currentTimeEndWithHourInterval,
                    };
                    const { cost: objectDiscountForCurrentHour } = parsePromotionsAndDiscounts(
                      hourDate,
                      sectionDiscount,
                      PeriodType.HOUR,
                      timeZone,
                      weekendDays,
                      true
                    );
                    const { cost: objectPromotionForCurrentHour } = parsePromotionsAndDiscounts(
                      hourDate,
                      selecterPromotionRate,
                      PeriodType.HOUR,
                      timeZone,
                      weekendDays,
                      true
                    );
                    const { sale: hourSale, isHourPromotion } = getPromotionOrDiscount(
                      objectPromotionForCurrentHour,
                      objectDiscountForCurrentHour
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
                          ?.rates?.find(item => item.type === filterData?.seletedTariff?.type)?.cost
                      );
                    }
                    const costWithSaleForCurrentHour = calculateResultTariffPrice(
                      rawCost,
                      1,
                      objectWeekendCharge,
                      countWeekendIntervals,
                      hourSale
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
    } else {
      locations
        ?.find(item => item.id === selectedLocationId)
        ?.prices.flatMap(({ sections }) => sections)
        .forEach(section => {
          sectors.push(mapSectorToFields(section, locations, selectedLocationId));
        });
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

    if (filterData?.seletedTariff?.type === PeriodType.HOUR) return preFilteredSectors;
    const { data: reservations } = objectReservations ?? {};
    const { startDate, endDate } = calendarData;
    return preFilteredSectors.filter(sector => {
      const reservationsForCurrentSector = reservations.filter(reservation =>
        reservation.sections.find(reservationSector => reservationSector.id === sector.id)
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
            const reservedStartDateParsed =
              typeof reservedStartDate === 'string'
                ? parseISO(reservedStartDate)
                : reservedStartDate;
            const reservedEndDateParsed =
              typeof reservedEndDate === 'string' ? parseISO(reservedEndDate) : reservedEndDate;
            return areIntervalsOverlapping(
              {
                start: reservedStartDateParsed,
                end: reservedEndDateParsed,
              },
              {
                start: startDate,
                end: endDate,
              }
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
    isPagePauseOrSport,
  ]);

  const isFreeZoneOrIsIce = getIsFreeZoneOrIsIce(filteredSectors[0]) && !isPagePauseOrSport;

  const haveTimeArrayOnSector = useMemo(
    () => filteredSectors?.flatMap(({ time }) => time)[0] === undefined,
    [filteredSectors]
  );

  const showHorisontalButton = useMemo(
    () => isObjectSearch && filteredSectors?.length > 3 && haveTimeArrayOnSector,
    [isObjectSearch, filteredSectors, multySelectSectorsTime]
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
      calendarData?.startDate &&
      calendarData?.endDate &&
      pauseSportPageType === LocationTypes.SPORT &&
      competitionData?.id &&
      !competitionData?.competitionId &&
      competitionData?.type === ReservetionsTypes.SPORT,
    [isUserOwnerObject, pauseSportPageType, competitionData, calendarData]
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
      // FORMAT_DATA for date-fns: 'eee MMM dd yyyy HH:mm:ss'
      const FORMAT_DATA = 'eee MMM dd yyyy HH:mm:ss';
      const parseDate = d => {
        // If string and ends with Z, remove Z (to be compatible with local time)
        if (typeof d === 'string') {
          let str = d.endsWith('Z') ? d.slice(0, -1) : d;
          // Try to parse as ISO, fallback to Date
          return parseISO(str);
        }
        return d;
      };
      return {
        id: item?.id,
        ...(item?.subType && {
          subType: item?.subType,
        }),
        ...(item?.sections?.length && {
          sector: item?.sections?.[0].number,
        }),
        ...(item?.sector && {
          sector: item?.sector,
        }),
        ...(item?.intersected && {
          intersected: item?.intersected,
        }),
        ...(item?.isFreeZoneOrIsIce && {
          isFreeZoneOrIsIce: item?.isFreeZoneOrIsIce,
        }),
        // slice (0, -1) is converting date to GMT+0
        startDate: parseDate(item.startDate?.slice(0, -1)),
        endDate: parseDate(item.endDate?.slice(0, -1)),
        isSportOrPausePage:
          pauseSportPageType === LocationTypes.SPORT || pauseSportPageType === LocationTypes.PAUSE,
        isSportOrPause:
          item.type === ReservetionsTypes.PAUSE || item.type === ReservetionsTypes.SPORT,
        ...(item?.competition?.id && {
          competitionId: item?.competition?.id,
        }),
        ...(item?.lastDay && {
          lastDay: item.lastDay,
        }),
        ...(item?.firstDay && {
          firstDay: item.firstDay,
        }),
        ...(item?.type && {
          type: item.type,
        }),
        onClick: () => {
          if (!(isUserOwnerObject && isPagePauseOrSport)) {
            if (item.type === ReservetionsTypes.PAUSE) {
              return;
            }

            if (item.type === ReservetionsTypes.SPORT && item?.competition?.id) {
              setShowButtonSportPauseForClient(item?.competition?.id);
              navigate(`/competition-preview/${item?.competition?.id}`);
            }
          }

          if (isUserOwnerObject) {
            if (item.type === ReservetionsTypes.PAUSE) {
              setShowButtonSportPauseForOwner({
                type: ReservetionsTypes.PAUSE,
                id: item?.id,
                startDate: parseDate(item.startDate),
                endDate: parseDate(item.endDate),
                firstDay: item.firstDay || false,
                lastDay: item.lastDay || false,
                competitionId: null,
              });
            }

            if (item.type === ReservetionsTypes.SPORT) {
              setShowButtonSportPauseForOwner({
                type: ReservetionsTypes.SPORT,
                id: item?.id,
                startDate: parseDate(item.startDate),
                endDate: parseDate(item.endDate),
                firstDay: item.firstDay || false,
                lastDay: item.lastDay || false,
                competitionId: item?.competition?.id || null,
              });

              // navigate(`/competition-preview/${item?.competition?.id}`);
            }
          }
        },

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

  const reservations = useMemo(() => {
    const allReservations = isPagePauseOrSport
      ? getReservationsForAllSelectedSectors(
          allSectorsReservations,
          multySelectSectors,
          locationSelected,
          currentPageType,
          selectedTariffType,
          timeZone
        )
      : getReservationsForSector(
          allSectorsReservations,
          selectedSector,
          locationSelected,
          currentPageType,
          selectedTariffType,
          timeZone,
          isFreeZoneOrIsIce
        );

    if ((selectedSector?.id || multySelectSectors?.length > 0) && allReservations.length > 0) {
      return getReservationItem(allReservations);
    }
    return [];
  }, [
    allSectorsReservations,
    selectedSector,
    multySelectSectors,
    isUserOwnerObject,
    navigate,
    selectedSections,
    locationSelected,
    selectedTariffType,
    timeZone,
    isFreeZoneOrIsIce,
    isPagePauseOrSport,
  ]);

  const reservationsOnSelectedDate = useMemo(() => {
    // Set start of day and end of day for the selected dates
    const startDate =
      calendarData.startDate &&
      setMilliseconds(
        setSeconds(
          setMinutes(
            setHours(
              typeof calendarData.startDate === 'string'
                ? parseISO(calendarData.startDate)
                : calendarData.startDate,
              0
            ),
            0
          ),
          0
        ),
        0
      );
    const endDate =
      calendarData.endDate &&
      setMilliseconds(
        setSeconds(
          setMinutes(
            setHours(
              typeof calendarData.endDate === 'string'
                ? parseISO(calendarData.endDate)
                : calendarData.endDate,
              23
            ),
            59
          ),
          59
        ),
        999
      );
    return reservations.filter(reservation =>
      areIntervalsOverlapping(
        { start: startDate, end: endDate },
        { start: reservation.startDate, end: reservation.endDate }
      )
    );
  }, [reservations, calendarData]);

  const renderSector = item => {
    const isTimePeriodTypeSelectedWithoutDate =
      filterData?.seletedTariff?.type === PeriodType.HOUR &&
      calendarData.startDate === null &&
      calendarData.endDate === null &&
      item?.time?.id !== undefined &&
      item?.time?.id !== null;

    const sectorTimeStart = Number(item?.time?.start.slice(0, 2)) || 0;
    const sectorTimeEnd = Number(item?.time?.end.slice(0, 2)) || 0;

    const { startDate, endDate } = calendarData;
    const selectedCalendarPeriod = {
      start: setHours(
        setMinutes(typeof startDate === 'string' ? parseISO(startDate) : startDate, 0),
        sectorTimeStart
      ),
      end: setHours(
        setMinutes(typeof endDate === 'string' ? parseISO(endDate) : endDate, 0),
        sectorTimeEnd
      ),
    };

    const isTimeAlreadyReserved =
      filterData?.seletedTariff?.type === PeriodType.HOUR &&
      startDate !== null &&
      endDate !== null &&
      (item?.time?.id || item?.time?.id === 0) &&
      reservationsOnSelectedDate.some(reservation =>
        areIntervalsOverlapping(
          { start: reservation.startDate, end: reservation.endDate },
          selectedCalendarPeriod
        )
      );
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
          if (filterData?.seletedTariff?.type === PeriodType.HOUR) {
            let newMultySelectSectorsTime = [...multySelectSectorsTime];
            const index = newMultySelectSectorsTime.findIndex(
              el => el?.time?.id === item?.time?.id
            );

            if (index >= 0) {
              if (
                newMultySelectSectorsTime[0].time.id === item.time.id ||
                newMultySelectSectorsTime.at(-1).time.id === item.time.id
              ) {
                newMultySelectSectorsTime.splice(index, 1);
              }
            } else {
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
              (value, index, self) => index === self.findIndex(t => t.time.id === value.time.id)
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
    [selectedSector, locationSelected, filterData]
  );

  const [startTime, endTime] = useMemo(() => {
    let start = null;
    let end = null;

    if (isPagePauseOrSport) {
      return ['00:00', '00:00'];
    }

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
        (value, index, self) => index === self.findIndex(sector => sector.time.id === value.time.id)
      )
      .sort((sector1, sector2) =>
        +sector1.time.start.slice(0, 2) < +sector2.time.start.slice(0, 2) ? -1 : 1
      );

    if (sortedMultySelectSectorsTime.length > 0) {
      if (sortedMultySelectSectorsTime.length === 1) {
        start = sortedMultySelectSectorsTime[0].time.start;
        end = sortedMultySelectSectorsTime[0].time.end;
      }

      if (sortedMultySelectSectorsTime.length >= 1) {
        start = sortedMultySelectSectorsTime[0]?.time?.start;
        end = sortedMultySelectSectorsTime.at(-1)?.time?.end;
      }
    }

    return [start, end];
  }, [
    currentTariff?.periodEnd,
    currentTariff?.periodStart,
    multySelectSectorsTime,
    isPagePauseOrSport,
  ]);

  const resetSelectedData = () => {
    setSelectedSector(null);
    setMultySelectSectors([]);
    setMultySelectSectorsTime([]);
    setCalendarData({ startDate: null, endDate: null });
    controller?.clear();
  };

  const iconMode = useCallback(
    (colorIcon, opacity, icon, size) => {
      let sector = null;

      if ([null, undefined].includes(selectedSector?.id) === false) {
        sector = filteredSectors.find(item => item?.id === selectedSector?.id);
      }

      if ([null, undefined].includes(multySelectSectors?.[0]?.id) === false) {
        sector = filteredSectors.find(item => item?.id === multySelectSectors?.[0]?.id);
      }

      if (!sector && filterData?.activeFilters && selectedTariffType === PeriodType.HOUR) {
        sector = getSectorSelectedInFilter(
          filterData,
          selectedSections,
          locations,
          selectedLocationId,
          locationSelected
        );
      }

      return sector?.place?.includes?.('free') || icon === 'FREEZONEICON' ? (
        <FreeZoneIcon
          style={{
            height: px(icon ? 28 : 47),
            width: px(icon ? 25 : 39),
            color: colorIcon,
          }}
          color={colorIcon}
          opacity={opacity}
        />
      ) : sector?.place?.includes?.('winterFromIce') || TypesIcon.ICEICON === icon ? (
        <IceIcon
          style={{
            width: px(icon ? 31 : size || 35),
            height: px(icon ? 28 : size || 32),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('myBoat') || TypesIcon.BOATICON === icon ? (
        <DinghyIcon
          style={{
            color: colorIcon,
            width: px(icon ? 40 : size || 53),
            height: px(icon ? 30 : size ? size - 2 : 43),
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('boat') || TypesIcon.RENTBOATICON === icon ? (
        <RentBoatIcon
          style={{
            width: px(icon ? 43 : size || 53),
            height: px(icon ? 33 : size ? size - 1 : 43),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('myDinghy') || TypesIcon.SHIPICON === icon ? (
        <BoatIcon
          style={{
            width: px(size || 53),
            height: px(size ? size - 4 : 43),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('dinghy') || TypesIcon.RENTSHIPICON === icon ? (
        <RentDinghyIcon
          style={{
            width: px(size || 57),
            height: px(size ? size - 4 : 25),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('fishMat') || icon === 'FISHMATICON' ? (
        <FishMatIcon
          style={{
            width: px(icon ? 37 : size || 41),
            height: px(icon ? 23 : size ? size - 2 : 27),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('fishingRod') || icon === 'FISHINGRODICON' ? (
        <FishingRodIcon
          style={{
            width: px(icon ? 23 : size || 33),
            height: px(size || 41),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('spinning') || icon === 'SPINNINGICON' ? (
        <SpinningIcon
          style={{
            width: px(size || 30),
            height: px(size || 31),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('landingNet') || icon === 'LANDINGNETICON' ? (
        <LandingNetIcon
          viewBox={size ? '0 0 47 30' : '0 0 47 47'}
          style={{
            width: px(size || 47),
            height: px(icon ? 37 : size || 47),
            color: colorIcon,
            marginBottom: icon ? px(-2) : 0,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('cage') || icon === 'CAGEICON' ? (
        <CageIcon
          style={{
            width: px(size || 57),
            height: px(size ? size - 4 : 36),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('float') || icon === 'FLOATICON' ? (
        <FloatIcon
          style={{
            width: px(icon ? 29 : size || 39),
            height: px(icon ? 27 : size || 37),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('instructor') || icon === 'INSTRUCTORICON' ? (
        <InstructorIcon
          style={{
            width: px(size || 54),
            height: px(size ? size - 3 : 37),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.includes?.('grill') || icon === 'GRILLICON' ? (
        <GrillIcon
          style={{
            width: px(size || 31),
            height: px(size || 32),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.watersideObject?.includes?.('cottage') || icon === 'COTTAGEICON' ? (
        <CottageIcon
          style={{
            width: px(size || 40),
            height: px(size ? size - 3 : 27),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.watersideObject?.includes?.('bath') || icon === 'BATHICON' ? (
        <BathIcon
          style={{
            height: px(icon ? 27 : size || 33),
            width: px(size || 36),
            color: colorIcon,
            marginTop: px(icon ? -4 : 0),
          }}
          opacity={opacity}
        />
      ) : sector?.watersideObject?.includes?.('safari') || icon === 'AWNINGICON' ? (
        <AwningIcon
          style={{
            width: px(icon ? 32 : size || 33),
            height: px(size || 28),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.watersideObject?.includes?.('house') ||
        sector?.watersideObject?.includes?.('ecoHouse') ||
        sector?.watersideObject?.includes?.('trailer') ||
        icon === 'HOUSEOBJECT' ? (
        <HouseIcon
          style={{
            height: px(icon ? 29 : size ? size - 2 : 31),
            width: px(icon ? 24 : size || 27),
            color: colorIcon,
            marginTop: px(icon ? -2 : 0),
          }}
          opacity={opacity}
        />
      ) : sector?.watersideObject?.includes?.('alcove') || icon === 'ALCOVE' ? (
        <AlcoveIcon
          style={{
            height: px(size || 27),
            width: px(size || 35),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.watersideObject?.includes?.('tent') || icon === 'CANOPY' ? (
        <CanopyIcon
          style={{
            height: px(size || 27),
            width: px(size || 35),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.watersideObject?.includes?.('hotel') || icon === 'HOTELICON' ? (
        <HotelIcon
          style={{
            height: px(size || 34.262),
            width: px(size || 29.446),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : sector?.services?.find?.(i => i?.startsWith?.('lure')) || icon === 'LUREICON' ? (
        <LureIcon
          style={{
            width: px(size || 27),
            height: px(size || 24),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      ) : (
        <ShoreIcon
          style={{
            width: px(size || 31),
            height: px(size || 29),
            color: colorIcon,
          }}
          opacity={opacity}
        />
      );
    },
    [
      selectedSector?.id,
      multySelectSectors,
      filterData,
      selectedTariffType,
      filteredSectors,
      selectedSections,
      locations,
      selectedLocationId,
      locationSelected,
    ]
  );

  const scrollCalendarToTop = calendarRef => {
    if (isObjectSearch) {
      calendarRef.current.scrollTo(0, 0);
      const calendarWrapper =
        objectSearchCalendarWrapperRef.current.querySelector('.calendar-wrapper');
      objectSearchCalendarWrapperRef.current.scrollTo(0, 0);
      calendarWrapper?.scrollTo(0, 0);
    }
  };

  const jumpToSelectedSector = () => {
    if (sectorsSwiper?.slideTo) {
      const selectedSectorIndex =
        sectorsSwiper.clickedIndex ||
        filteredSectors?.findIndex(sector => sector?.number === selectedSector?.number) ||
        0;
      sectorsSwiper.slideTo(selectedSectorIndex, 0);
      scrollCalendarToTop(objectSearchCalendarWrapperRef);
    }
  };

  const onClickHandlerRightElement = isCurrentHorisontalSectorView => {
    if (isCurrentHorisontalSectorView ?? isHorisontalSectorView) {
      jumpToSelectedSector();
    } else {
      scrollCalendarToTop(objectSearchCalendarWrapperRef);
      let sectorId = null;
      if (multySelectSectors.length > 0) {
        sectorId = multySelectSectors[0]?.id;
      }
      if (multySelectSectorsTime.length > 0) {
        sectorId = multySelectSectorsTime[0]?.id;
      }
      if (selectedSector?.id) {
        sectorId = selectedSector?.id;
      }
      if (sectorId !== null) {
        const selectedSectorElement = document.getElementById(sectorId);
        if (selectedSectorElement && objectSearchCalendarWrapperRef?.current) {
          const { top } = selectedSectorElement.getBoundingClientRect();
          objectSearchCalendarWrapperRef.current.scrollTo({
            top: top - numberPx(70),
          });
        }
      }
    }
  };

  useEffect(() => {
    onClickHandlerRightElement();
  }, [isHorisontalSectorView, sectorsSwiper]);

  const changeSectorView = () => {
    setIsHorisontalSectorView(prevIsHorisontalSectorView => !prevIsHorisontalSectorView);
    setSortSelectedValue(SORT_TYPES.CONSISTENTLY.value);
  };

  const renderHeaderRightIcon = useMemo(() => {
    const isMoreThen1AndLessThen10Sectors =
      (multySelectSectors?.length !== 0 && multySelectSectors?.length < 10) ||
      (multySelectSectorsTime?.length !== 0 && multySelectSectorsTime?.length < 10);

    const renderCounter = () => (
      <div
        className="absolute flex items-center justify-center"
        style={{
          left: isMoreThen1AndLessThen10Sectors ? px(-19) : px(-27),
          top: px(2),
          width: isMoreThen1AndLessThen10Sectors ? px(23) : px(31),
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
            borderRadius: px(8),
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
            borderRadius: px(8),
            padding: px(4),
          }}
        >
          {(multySelectSectors?.length > 1 || multySelectSectorsTime?.length > 1) &&
            renderCounter()}
          <div style={{ height: px(15), display: 'grid', alignItems: 'center' }}>
            <div
              style={{
                paddingRight: px(3),
                display: 'grid',
                gridTemplateColumns: '1fr max-content',
              }}
            >
              {iconMode(COLORS.black, 0.5, false, 13)}
              <p
                className="font-normal opacity-50"
                style={{
                  alignSelf: 'flex-end',
                  color: 'black',
                  fontSize:
                    (multySelectSectors?.[0]?.number.length ||
                      multySelectSectorsTime?.[0]?.number.length ||
                      selectedSector?.number.length) > 2
                      ? px(11)
                      : px(16),
                  lineHeight:
                    (multySelectSectors?.[0]?.number.length ||
                      multySelectSectorsTime?.[0]?.number.length ||
                      selectedSector?.number.length) > 2
                      ? px(9)
                      : px(11),
                }}
              >
                {multySelectSectors?.[0]?.number ||
                  multySelectSectorsTime?.[0]?.number ||
                  selectedSector?.number}
              </p>
            </div>
          </div>
          <div
            className="text-center"
            style={{
              fontSize: px(7),
              lineHeight: px(7),
              marginTop: px(2),
              opacity: 0.5,
              fontWeight: 400,
            }}
          >
            cектор
          </div>
          <div
            className="text-center font-normal"
            style={{
              fontSize: px(10),
              lineHeight: px(10),
              marginTop: px(3),
              color: COLORS.blueVivid,
            }}
          >
            {multySelectSectors?.[0]?.price ||
              multySelectSectorsTime?.[0]?.price ||
              selectedSector?.price}
          </div>
        </div>
      );
    }
  }, [
    multySelectSectors,
    multySelectSectorsTime,
    selectedSector?.place,
    selectedSector?.id,
    selectedSector?.number,
    selectedSector?.price,
    onClickHandlerRightElement,
    iconMode,
  ]);

  const setDataPreview = () => {
    const { counterService, counterGuests, counterHelpers, configTariff } = filterData ?? {};
    const { isCaughtValue, withNorm, withoutNorm, custumTarifData } = configTariff || {};
    const data = {
      sectionId: selectedSector?.id,
      rateId: selectedRatesId,
      startDate: format(calendarData?.startDate, 'yyyy-MM-dd HH:mm:ss'),
      endDate: format(calendarData?.endDate, 'yyyy-MM-dd HH:mm:ss'),
      /**
       * guestsCount = counterService
       */
      guestsCount: counterService > 1 ? counterService : (counterGuests ?? 1),
      helpersCount: counterHelpers ?? 0,
      isCaught: isCaughtValue ?? false,
      isWithoutNorm: withoutNorm ?? false,
      isWithNorm: withNorm ?? false,
      saleData,
      optionIds: custumTarifData?.checkeCustomRateId ? [custumTarifData?.checkeCustomRateId] : [],
      ...competitionData,
    };
    setBooking({
      dataForReservation: data,
    });
    localStorage.setItem('dataForReservation', JSON.stringify(data));
    localStorage.setItem('ownerPaymentLink', '');
    localStorage.setItem('paymentLink', '');

    if (!isPagePauseOrSport) {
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

          if (response?.payload?.statusCode === 400) {
            toggleIsCantReserveModal(
              undefined,
              'Уже забронировано или зарезервировано. Попробуйте через 15 минут.'
            );
            return;
          }

          if (response?.payload?.statusCode === 403) {
            toggleIsCantReserveModal();
            return;
          }

          if (response?.payload?.status !== 201) {
            toggleIsCantReserveModal(undefined, 'Произошла ошибка бронирования');
            return;
          }

          const {
            payload: {
              data: { data: responseData },
            },
          } = response;

          const accessReservationLocationState = { previewObjectData: responseData };
          localStorage.setItem('previewObjectDataId', responseData?.id);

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

  const showIconPlus = useMemo(() => {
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

    if (isPagePauseOrSport && multySelectSectors.length === 0) {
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
    filterData?.seletedTariff?.type === PeriodType.HOUR ? multySelectSectorsTime.length : true;

  const isSelectedDayDisabled = useMemo(() => {
    const [startHours, startMinutes, endHours, endMinutes] = [
      ...getHoursOrMinutesFromTime(startTime),
      ...getHoursOrMinutesFromTime(endTime),
    ];

    const isNextDay = startHours * 60 + startMinutes >= endHours * 60 + endMinutes;

    return isDayDisabledBecauseReservation(
      calendarData.startDate,
      reservations,
      isNextDay,
      startTime,
      endTime,
      selectedTariffType === PeriodType.HOUR,
      selectedTariffType === PeriodType.NIGHT
    );
  }, [startTime, endTime, calendarData.startDate, reservations, selectedTariffType]);

  const isDayBookable =
    selectedSector?.id &&
    !isPagePauseOrSport &&
    isTimeSelectedIfHourTariff &&
    !isSelectedDayDisabled &&
    !isBookingDisabledBecauseReservation;

  useEffect(() => {
    setPresettedDate(null);
  }, [isObjectSearch]);

  useEffect(() => {
    if (sectorsSwiper?.slideTo) {
      sectorsSwiper.slideTo(0, 0);
      scrollCalendarToTop(objectSearchCalendarWrapperRef);
    }
  }, [sortSelectedValue]);

  const [freezoneAndIceReservations, setFreezoneAndIceReservations] = useState([]);

  useEffect(() => {
    const fetchReservedDates = async () => {
      const response = await fetchFreezoneReservedDates(selectedSector.id, selectedTariffType);
      const newFreezoneAndIceReservations = response.dates;
      let parsedFreezoneAndIceReservations = getReservationItem(
        newFreezoneAndIceReservations.map(item => ({
          ...item,
          lastDay: true,
          firstDay: true,
          isFreeZoneOrIsIce: true,
        }))
      );
      let otherReservations = addReservationForSectorOpeningAndClosingAndBlock(
        [],
        selectedSector,
        locationSelected,
        timeZone
      );
      otherReservations = addReservationIfTodayTariffEnded(
        otherReservations,
        selectedTariffType,
        locationSelected,
        selectedSector,
        timeZone
      );
      parsedFreezoneAndIceReservations = [
        ...parsedFreezoneAndIceReservations,
        ...getReservationItem(otherReservations),
      ];
      setFreezoneAndIceReservations(parsedFreezoneAndIceReservations);
    };
    if (isFreeZoneOrIsIce && selectedSector?.id && isObjectSearch) {
      fetchReservedDates();
    }
  }, [
    selectedSector,
    selectedTariffType,
    isFreeZoneOrIsIce,
    isObjectSearch,
    allSectorsReservations,
    locationSelected,
    currentPageType,
    timeZone,
  ]);

  useEffect(() => {
    const sectorType = filteredSectors?.[0]?.place?.[0];
    const fetchIntersectedReservedDates = async () => {
      const response = await fetchFreezoneReservedIntersectedDates(
        selectedLocationId,
        selectedTariffType,
        sectorType
      );
      setFreezoneAndIceReservations(response);
    };
    if (isFreeZoneOrIsIce && !isObjectSearch && sectorType) {
      fetchIntersectedReservedDates();
    }
  }, [
    selectedLocationId,
    selectedTariffType,
    isFreeZoneOrIsIce,
    isObjectSearch,
    filteredSectors.length,
  ]);

  const match = useMatch(location.pathname.replace(/\/booking\/\d+/, '/booking/:id'));
  const objectId = match?.params?.id;
  const activeType = useSelector(authActiveType);

  useEffect(() => {
    const getData = () => {
      setBooking({ loading: true });
      getBooking({ objectId, activeType })
        .then(setBooking)
        .finally(() => setBooking({ loading: false }));
    };
    setUpdateBookingFunction(() => getData);
    getData();
  }, [showSearch]);

  return (
    <main>
      {showCalendarModal ? null : (
        <DraggableModal
          isShowClosePopupLine={false}
          onClose={() => {
            navigate(
              isPauseSportPageType ? `/booking/${object?.id}` : `/booking/${object?.id}/filter`
            );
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
              <div style={{ paddingBottom: px(5) }} className="flex justify-between">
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
                  className="flex items-center justify-center"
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
                    opacity: 1,
                  }}
                >
                  <IconInMenu
                    opacity={isObjectSearch ? 1 : 0.5}
                    multySelectSectors={multySelectSectors}
                    activeFilters={filterData?.activeFilters}
                    iconMode={iconMode}
                    selectedSector={selectedSector}
                    locationSelected={locationSelected}
                    isPagePauseOrSport={isPagePauseOrSport}
                  />
                  {showIconPlus && (
                    <div
                      className="absolute"
                      style={{
                        opacity: isObjectSearch ? 1 : 0.5,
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
                  onClick={() => {
                    setBooking({
                      pauseSportPageType: false,
                    });
                  }}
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
              <div style={{ height: 'calc(100vh - 120px)', overflow: 'scroll', paddingTop: px(9) }}>
                {isObjectSearch ? (
                  <ObjectSearchCalendar
                    selectedTariffType={selectedTariffType}
                    startTime={startTime}
                    endTime={endTime}
                    startTimeForHourTariff={currentTariff?.periodStart}
                    endTimeForHourTariff={currentTariff?.periodEnd}
                    calendarData={calendarData}
                    setController={setController}
                    calendarOnchangeHandler={calendarOnchangeHandler}
                    reservations={reservations}
                    allSectorsReservations={allSectorsReservations}
                    showCalendarModal={showCalendarModal}
                    timeZone={timeZone}
                    isHorisontalSectorView={isHorisontalSectorView}
                    sectors={filteredSectors}
                    multySelectSectors={multySelectSectors}
                    selectedSector={selectedSector}
                    renderSector={renderSector}
                    setSectorsSwiper={setSectorsSwiper}
                    calendarWrapperRef={objectSearchCalendarWrapperRef}
                    freezoneAndIceReservations={freezoneAndIceReservations}
                    locationSelected={locationSelected}
                    currentPageType={currentPageType}
                    isFreeZoneOrIsIce={isFreeZoneOrIsIce}
                    setIsBookingDisabledBecauseReservation={setIsBookingDisabledBecauseReservation}
                    isPagePauseOrSport={isPagePauseOrSport}
                    pauseSportPageType={pauseSportPageType}
                  />
                ) : (
                  <DateSearchCalendar
                    selectedTariffType={selectedTariffType}
                    startTime={startTime}
                    endTime={endTime}
                    calendarData={calendarData}
                    setController={setController}
                    calendarOnchangeHandler={calendarOnchangeHandler}
                    reservations={allSectorsReservations}
                    showCalendarModal={showCalendarModal}
                    timeZone={timeZone}
                    sectors={filteredSectors}
                    selectedSector={selectedSector}
                    setSelectedSector={setSelectedSector}
                    renderSector={renderSector}
                    locationSelected={locationSelected}
                    currentPageType={currentPageType}
                    getReservationItem={getReservationItem}
                    presettedDate={presettedDate}
                    setSectorsSwiper={setSectorsSwiper}
                    freezoneAndIceReservations={freezoneAndIceReservations}
                    setIsBookingDisabledBecauseReservation={setIsBookingDisabledBecauseReservation}
                    isPagePauseOrSport={isPagePauseOrSport}
                    pauseSportPageType={pauseSportPageType}
                  />
                )}
              </div>
            </div>
          </div>
          {/* <img alt="bg" src={bgBlue} className="fixed -z-10 h-[101%] w-full" /> */}
          <ScrollButtonsContainer>
            {!isObjectSearch && (
              <CircleButton
                icon={{
                  type: TypesIcon.CALENDARGRID,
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
                onClick={changeSectorView}
              />
            )}
            {isDayBookable && (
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
                  if (isUserOwnerObject && isPagePauseOrSport) {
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
      {isCantReserveModal.isOpen && (
        <CustomAlert
          single
          onClickButtonSubmit={() => toggleIsCantReserveModal()}
          onClickButtonClose={() => toggleIsCantReserveModal()}
          title={isCantReserveModal.text}
          buttonRightText="Ок"
        />
      )}
      {showCalendarModal && (
        <CalendarModal
          showCalendarModal={showCalendarModal}
          setShowCalendarModal={setShowCalendarModal}
          calendarData={calendarData}
          controller={controller}
          startTime={startTime}
          endTime={endTime}
          setController={setController}
          calendarOnchangeHandler={calendarOnchangeHandler}
          selectedTariffType={selectedTariffType}
          sectors={filteredSectors}
          reservations={allSectorsReservations}
          locationSelected={locationSelected}
          currentPageType={currentPageType}
          timeZone={timeZone}
          getReservationItem={getReservationItem}
          presettedDate={presettedDate}
          setPresettedDate={setPresettedDate}
          freezoneAndIceReservations={freezoneAndIceReservations}
          isPagePauseOrSport={isPagePauseOrSport}
        />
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
            topPadding={10}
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
              {availableSortTypes.map(item => (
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
          reservation={competitionData}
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
