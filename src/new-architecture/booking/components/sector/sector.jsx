/* eslint-disable unicorn/no-lonely-if */
/* eslint-disable no-restricted-syntax */
/* eslint-disable no-param-reassign */
import COLORS from '@colors';
import { getTariffPromotion } from '@helpers/booking/promotions';
import { px } from '@utils';
import { areIntervalsOverlapping, isWithinInterval } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import moment from 'moment';
import React, { useEffect, useMemo, useState } from 'react';

import { isServiceOrRestSelected } from '@/new-architecture/booking/components/sector-selection/helpers/pricesAndSalesHelper';
import { PeriodType } from '@/new-architecture/booking/constants/types';
import { RentBoatIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-boat';
import { RentDinghyIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-dinghy';

import { INITIAL_STATE } from '../../constants';
import { ObjectLocationTypes } from '../../shared/icon-mode/object-location.type';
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
} from './icons';
import { BoatIcon } from './icons/boat';
import { IceText } from './icons/iceText';
import { SnowFlakeIcon } from './icons/snowflake';

const orderObject = unordered =>
  Object.keys(unordered)
    .sort()
    .reduce((obj, key) => {
      obj[key] = unordered[key];
      return obj;
    }, {});

const getSectorHeight = (isHourTariff, height) => (isHourTariff ? px(29) : height);

// eslint-disable-next-line sonarjs/cognitive-complexity
export const Sector = ({
  sector,
  active,
  onClick,
  id,
  locations,
  selectedLocationId,
  calendarData,
  isBookingStyle = false,
  disabled,
  filterData,
}) => {
  const [promotion, setPromotion] = useState(0);
  const isHourTariff = filterData?.seletedTariff?.type === PeriodType.HOUR;

  useEffect(() => {
    if (!filterData) return;
    if (isHourTariff) {
      const { hourPromotion } = sector;
      setPromotion(hourPromotion || 0);
    } else {
      const { startDate, endDate } = calendarData;
      const { configTariff, seletedTariff, counterHelpers } = filterData;
      const selectedRange = seletedTariff?.type;
      const isDateSelected = !!(startDate && endDate);
      const selectedLocation = locations?.find(item => item.id === selectedLocationId);
      const selectedSection = selectedLocation?.promotions?.find(item =>
        item.sections.find(i => i.id === id),
      );
      const { timeZone } = selectedLocation;
      const currentPromotion = selectedSection?.rates?.find(rate => rate.type === selectedRange);
      const { periodStart, periodEnd, objectPeriodStart, objectperiodEnd, cost } =
        currentPromotion || {};
      const compareStartDate = moment(startDate).startOf('day').toString();
      const compareEndDate = moment(endDate).startOf('day').toString();
      const comparePeriodStart = moment(toZonedTime(periodStart, timeZone))
        .startOf('day')
        .toString();
      const comparePeriodEnd = moment(toZonedTime(periodEnd, timeZone)).startOf('day').toString();
      const compareObjectPeriodStart = moment(toZonedTime(objectPeriodStart, timeZone))
        .startOf('day')
        .toString();
      const compareObjectPeriodEnd = moment(toZonedTime(objectperiodEnd, timeZone))
        .startOf('day')
        .toString();
      const promotionInterval = { start: comparePeriodStart, end: comparePeriodEnd };
      let isPromotionActiveNow = areIntervalsOverlapping(
        {
          start: compareStartDate,
          end: compareEndDate || compareStartDate,
        },
        promotionInterval,
        { inclusive: true },
      );
      const isStartOfSelectedPeriodInPromotion = isWithinInterval(
        compareStartDate,
        promotionInterval,
      );
      const isEndOfSelectedPeriodIsEndOfPromotion = comparePeriodEnd === compareEndDate;
      if (!isStartOfSelectedPeriodInPromotion && isEndOfSelectedPeriodIsEndOfPromotion) {
        isPromotionActiveNow = false;
      }
      const objectPromotionInterval = {
        start: compareObjectPeriodStart,
        end: compareObjectPeriodEnd,
      };
      let isObjectPromotionActiveNow = areIntervalsOverlapping(
        { start: compareStartDate, end: compareEndDate || compareStartDate },
        objectPromotionInterval,
        { inclusive: true },
      );
      const isStartOfSelectedPeriodInObjectPromotion = isWithinInterval(
        startDate,
        promotionInterval,
      );
      const isEndOfSelectedPeriodIsEndOfObjectPromotion = comparePeriodEnd === compareEndDate;
      if (
        !isStartOfSelectedPeriodInObjectPromotion &&
        isEndOfSelectedPeriodIsEndOfObjectPromotion
      ) {
        isObjectPromotionActiveNow = false;
      }
      let promo = 0;
      if (isDateSelected && (isPromotionActiveNow || isObjectPromotionActiveNow)) {
        const { isCaughtValue, withNorm, withoutNorm, custumTarifData } = configTariff;
        if (currentPromotion) {
          promo =
            getTariffPromotion(
              currentPromotion,
              isCaughtValue,
              withNorm,
              withoutNorm,
              custumTarifData,
              isPromotionActiveNow,
              isObjectPromotionActiveNow,
              counterHelpers,
              isServiceOrRestSelected(selectedLocation.type),
            ) || 0;
        }
      }
      setPromotion(promo);
    }
  }, [JSON.stringify(locations), selectedLocationId, calendarData, isHourTariff]);

  const isDefault = useMemo(
    () =>
      JSON.stringify(orderObject(sector), (k, v) => (v === undefined ? [] : v)).replaceAll(
        '"',
        '',
      ) ===
      JSON.stringify(orderObject(INITIAL_STATE?.sectorFields), (k, v) =>
        v === undefined ? [] : v,
      ).replaceAll('"', ''),
    [JSON.stringify(sector)],
  );

  const getTspanPromotion = () => {
    if (Number(promotion)) {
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
    }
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

  const isHourPeriodType = !!(sector?.time?.start && sector?.time?.end);

  const getStyleContainer = useMemo(
    () =>
      isBookingStyle
        ? {
            width: px(90),
            height: px(90),
            borderRadius: px(15),
            borderWidth: px(1),
            borderColor: active ? COLORS.blueVivid : COLORS.darkGrayVery,
            backgroundColor: 'none',
          }
        : {
            width: px(90),
            height: px(90),
            borderRadius: px(15),
            borderWidth: px(1),
            borderColor: active ? COLORS.blueVivid : COLORS.black,
            backgroundColor:
              active ||
              isDefault ||
              (sector?.number === '' &&
                (!sector?.place || sector?.place.length === 0) &&
                !sector?.watersideObject &&
                !sector?.services)
                ? COLORS.white
                : COLORS.veryDarkDesaturatedBlue,
          },
    [isBookingStyle, active],
  );

  // eslint-disable-next-line consistent-return
  const getIconColor = useMemo(() => {
    if (isBookingStyle) {
      return COLORS.white;
    }
    if (!isBookingStyle) {
      return active ||
        isDefault ||
        (sector?.number === '' &&
          (!sector?.place || sector?.place.length === 0) &&
          !sector?.watersideObject &&
          !sector?.services)
        ? COLORS.veryDarkDesaturatedBlue
        : COLORS.white;
    }
  }, [isBookingStyle, active]);

  const parsedPromotion = Number(promotion);
  const isPromotionExist = !Number.isNaN(promotion) && !!parsedPromotion;

  const isResultHourCard = isHourTariff && sector?.time?.start;
  const getSectorHeightInCurrentTariff = height =>
    isResultHourCard ? getSectorHeight(true) : getSectorHeight(false, height);
  const sectorPaddingTopInCurrentTariff = isResultHourCard ? px(4) : px(8);

  return (
    <button
      type="button"
      className={disabled ? 'opacity-50' : null}
      disabled={disabled}
      onClick={onClick}
      onKeyDown={onClick}
    >
      <div style={getStyleContainer} className="relative">
        <div className="absolute" id={id} style={{ top: px(-60) }} />
        {isPromotionExist && (
          <div
            style={{
              left: px(-5),
              top: px(-5),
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
                    fill={COLORS.white}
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
                    fill={COLORS.white}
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
        {sector?.place?.includes?.(ObjectLocationTypes.FREE) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <FreeZoneIcon
              style={{
                height: px(47),
                width: px(39),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.place?.includes?.(ObjectLocationTypes.WINTER_FROM_ICE) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <IceIcon
              style={{
                width: px(35),
                height: getSectorHeightInCurrentTariff(px(32)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.MY_BOAT) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <DinghyIcon
              style={{
                width: px(53),
                height: getSectorHeightInCurrentTariff(px(43)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.BOAT) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <RentBoatIcon
              style={{
                width: px(53),
                height: getSectorHeightInCurrentTariff(px(43)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.MY_DINGHY) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <BoatIcon
              style={{
                width: px(57),
                height: getSectorHeightInCurrentTariff(px(25)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.DINGHY) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <RentDinghyIcon
              style={{
                width: px(60),
                height: getSectorHeightInCurrentTariff(px(29)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.FISH_MAT) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <FishMatIcon
              style={{
                width: px(41),
                height: getSectorHeightInCurrentTariff(px(27)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.FISHING_ROD) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <FishingRodIcon
              style={{
                width: px(33),
                height: getSectorHeightInCurrentTariff(px(41)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.SPINNING) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <SpinningIcon
              style={{
                width: px(30),
                height: getSectorHeightInCurrentTariff(px(31)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.LANDING_NET) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <LandingNetIcon
              style={{
                width: px(47),
                height: getSectorHeightInCurrentTariff(px(47)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.CAGE) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <CageIcon
              style={{
                width: px(57),
                height: getSectorHeightInCurrentTariff(px(36)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.FLOAT) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <FloatIcon
              style={{
                width: px(39),
                height: getSectorHeightInCurrentTariff(px(37)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.INSTRUCTOR) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <InstructorIcon
              style={{
                width: px(54),
                height: getSectorHeightInCurrentTariff(px(37)),
                color: getIconColor,
              }}
            />
          </div>
        ) : sector?.services?.includes?.(ObjectLocationTypes.GRILL) ? (
          <div
            style={{
              paddingTop: sectorPaddingTopInCurrentTariff,
              paddingBottom: px(4),
            }}
            className="flex items-center justify-center"
          >
            <GrillIcon
              style={{
                width: px(31),
                height: getSectorHeightInCurrentTariff(px(32)),
                color: getIconColor,
              }}
            />
          </div>
        ) : (
          <>
            <div
              style={{
                height: px(35),
                paddingRight: px(sector?.number?.length === 1 ? 15 : 5),
                paddingLeft: px(5),
              }}
              className="flex justify-between "
            >
              <div className="flex items-end">
                {sector?.watersideObject?.includes?.(ObjectLocationTypes.COTTAGE) ? (
                  <CottageIcon
                    style={{
                      width: px(40),
                      height: px(27),
                      color: getIconColor,
                    }}
                  />
                ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.BATH) ? (
                  <BathIcon
                    style={{
                      height: px(33),
                      width: px(36),
                      color: getIconColor,
                    }}
                  />
                ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.SAFARI) ? (
                  <AwningIcon
                    style={{
                      width: px(33),
                      height: px(28),
                      color: getIconColor,
                    }}
                  />
                ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.HOUSE) ||
                  sector?.watersideObject?.includes?.(ObjectLocationTypes.ECO_HOUSE) ||
                  sector?.watersideObject?.includes?.(ObjectLocationTypes.TRAILER) ? (
                  <HouseIcon
                    style={{
                      height: px(31),
                      width: px(27),
                      color: getIconColor,
                    }}
                  />
                ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.ALCOVE) ? (
                  <AlcoveIcon
                    style={{
                      height: px(27),
                      width: px(35),
                      color: getIconColor,
                    }}
                  />
                ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.TENT) ? (
                  <CanopyIcon
                    style={{
                      height: px(27),
                      width: px(35),
                      color: getIconColor,
                    }}
                  />
                ) : sector?.watersideObject?.includes?.(ObjectLocationTypes.HOTEL) ? (
                  <HotelIcon
                    style={{
                      height: px(34.262),
                      width: px(29.446),
                      color: getIconColor,
                    }}
                  />
                ) : sector?.services?.find?.(i => i?.startsWith?.(ObjectLocationTypes.LURE)) ? (
                  <LureIcon
                    style={{
                      width: px(27),
                      height: px(24),
                      color: getIconColor,
                    }}
                  />
                ) : isDefault ||
                  (sector?.number === '' &&
                    (!sector?.place || sector?.place.length === 0) &&
                    !sector?.watersideObject &&
                    !sector?.services) ? (
                  <div />
                ) : (
                  <ShoreIcon
                    style={{
                      width: px(31),
                      height: px(29),
                      color: getIconColor,
                    }}
                  />
                )}
              </div>

              <p
                style={{
                  fontSize: px(
                    sector?.number?.length === 3 ? 20 : sector?.number?.length > 3 ? 15 : 32,
                  ),
                  lineHeight: px(
                    sector?.number?.length === 3 ? 26 : sector?.number?.length > 3 ? 20 : 43,
                  ),
                  paddingTop: px(sector?.number?.length >= 3 ? 10 : 0),

                  color: getIconColor,
                }}
                className="font-normal opacity-50"
              >
                {sector?.number}
              </p>
            </div>
            <div className="relative">
              {sector?.direction?.includes('winter') && (
                <div
                  style={{ color: COLORS.white }}
                  className="absolute top-1/2 w-full -translate-y-1/2"
                >
                  <div style={{ marginLeft: px(4) }}>
                    <SnowFlakeIcon
                      style={{
                        width: px(14),
                        height: px(14),
                        color: COLORS.white,
                      }}
                    />
                  </div>
                  <div className="absolute top-1/2 -translate-y-1/2" style={{ right: px(-6) }}>
                    <IceText
                      style={{
                        width: px(24),
                        height: px(14),
                        color: COLORS.white,
                      }}
                    />
                  </div>
                </div>
              )}
              {locations?.find(location => location.id === selectedLocationId)?.name !==
                'Общая территория' &&
                locations?.find(location => location.id === selectedLocationId)?.name !==
                  'Услуги' && (
                  <p
                    style={{
                      fontSize: px(15),
                      lineHeight: px(20),
                      color: getIconColor,
                    }}
                    className="text-center font-normal opacity-50"
                  >
                    сектор
                  </p>
                )}
            </div>
          </>
        )}
        {isHourPeriodType && (
          <div
            className="flex justify-between"
            style={{
              paddingTop: px(5.3),
              paddingRight: px(5),
              paddingBottom: px(7),
              paddingLeft: px(5),
            }}
          >
            <span
              className="font-normal opacity-50"
              style={{ fontSize: px(15), color: COLORS.white }}
            >
              {sector?.time?.start}
            </span>
            <span
              className="font-normal opacity-50"
              style={{ fontSize: px(15), color: COLORS.white }}
            >
              -
            </span>
            <span
              className="font-normal opacity-50"
              style={{ fontSize: px(15), color: COLORS.white }}
            >
              {sector?.time?.end}
            </span>
          </div>
        )}
        {sector?.price && (
          <p
            style={{
              bottom: px(9),
              fontSize: px(20),
              lineHeight: px(20),
              color: isPromotionExist ? COLORS.red : COLORS.blueVivid,
            }}
            className="absolute w-full text-center font-normal"
          >
            {sector?.price}
          </p>
        )}
      </div>
    </button>
  );
};

export default Sector;
