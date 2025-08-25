import COLORS from '@colors';
import { useEffect, useMemo, useState } from 'react';

import { RENT_BOAT_ICON } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-boat';
import { RentDinghyIcon } from '@/new-architecture/profile/offers/components/fishing-menu/components/sector/icons/rent-dinghy';

import { px } from '../../../../../../utils';
import { INITIAL_STATE } from '../../../../../constants';
import { useProfile } from '../../../../../hooks';
import {
  AlcoveIcon,
  AWNING_ICON,
  BATH_ICON,
  CAGE_ICON,
  CanopyIcon,
  COTTAGE_ICON,
  DinghyIcon,
  FISH_MAT_ICON,
  FISHING_ROD_ICON,
  FLOAT_ICON,
  FREE_ZONE_ICON,
  GRILL_ICON,
  HOTEL_ICON,
  HouseIcon,
  ICE_ICON,
  INSTRUCTOR_ICON,
  LANDING_NET_ICON,
  LURE_ICON,
  ShoreIcon,
  SPINNING_ICON,
} from './icons';
import { BOAT_ICON } from './icons/boat';
import { IceText } from './icons/iceText';
import { SnowFlakeIcon } from './icons/snowflake';

const orderObject = unordered =>
  Object.keys(unordered)
    .sort()
    .reduce((obj, key) => {
      obj[key] = unordered[key];
      return obj;
    }, {});

export const Sector = ({ sector, active, onClick, id }) => {
  const [promotion, setPromotion] = useState(0);
  const {
    data: { locations, selectedLocationId },
  } = useProfile();

  useEffect(() => {
    const currentLocation = locations?.find(item => item.id === selectedLocationId);
    const promotionRates = currentLocation?.promotions?.find(promo =>
      promo.sections.some(section => section.id === id)
    )?.rates;

    const parseRate = value => Number.parseFloat(value.slice(0, -1)) || 0;

    const promoValue = promotionRates
      ? promotionRates.reduce((max, pr) => {
          const candidates = [];
          if (pr.isCaught && pr.caughtValue && pr.caughtValue !== '0 %') {
            candidates.push(parseRate(pr.caughtValue));
          }
          if (pr.isWithNorm && pr.withNormValue && pr.withNormValue !== '0 %') {
            candidates.push(parseRate(pr.withNormValue));
          }
          if (pr.isWithoutNorm && pr.withoutNormValue && pr.withoutNormValue !== '0 %') {
            candidates.push(parseRate(pr.withoutNormValue));
          }
          if (pr.isHelp && pr.helpValue && pr.helpValue !== '0 %') {
            candidates.push(parseRate(pr.helpValue));
          }
          if (pr.cost && pr.cost !== '0 %') {
            candidates.push(parseRate(pr.cost));
          }
          if (pr.customRates) {
            for (const cr of pr.customRates) {
              if (cr.checked && cr.value && cr.value !== '0 %') {
                candidates.push(parseRate(cr.value));
              }
            }
          }

          return Math.max(max, ...candidates, max);
        }, 0)
      : 0;

    setPromotion(promoValue);
  }, [locations, selectedLocationId, id]);

  const isDefault = useMemo(
    () =>
      JSON.stringify(orderObject(sector), (k, v) => (v === undefined ? [] : v)).replaceAll(
        '"',
        ''
      ) ===
      JSON.stringify(orderObject(INITIAL_STATE?.sectorFields), (k, v) =>
        v === undefined ? [] : v
      ).replaceAll('"', ''),
    [JSON.stringify(sector)]
  );

  const getTspanPromotion = () => {
    if (promotion > 99)
      return (
        <tspan x="-1" y="0">
          {promotion}
        </tspan>
      );
    if (promotion <= 9)
      return (
        <tspan x="3" y="0">
          {promotion}
        </tspan>
      );
    return (
      <tspan x="0" y="0">
        {promotion}
      </tspan>
    );
  };

  const getTspanInterest = () => {
    if (promotion > 99)
      return (
        <tspan x="1" y="0">
          %
        </tspan>
      );
    if (promotion <= 9)
      return (
        <tspan x="-3" y="0">
          %
        </tspan>
      );
    return (
      <tspan x="0" y="0">
        %
      </tspan>
    );
  };

  return (
    <div
      style={{
        width: px(90),
        height: px(90),
        borderRadius: px(15),
        border: active ? `${px(1)} solid #0A84FE` : `${px(1)} solid black`,
      }}
      className={`relative ${
        active ||
        isDefault ||
        (sector?.number === '' &&
          (!sector?.place || sector?.place.length === 0) &&
          !sector?.watersideObject &&
          !sector?.services)
          ? 'bg-[#FFFFFF]'
          : 'bg-[#212B35]'
      }`}
      onClick={onClick}
      onKeyDown={onClick}
    >
      {sector.promotion !== 0 && (
        <div style={{ left: px(-5), top: px(-5) }} className="absolute">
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
      {sector?.place?.includes?.('free') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <FREE_ZONE_ICON
            style={{ height: px(47), width: px(39), color: active ? '#000000' : '#FFFFFF' }}
            color={active ? '#000000' : '#FFFFFF'}
          />
        </div>
      ) : sector?.place?.includes?.('winterFromIce') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <ICE_ICON
            style={{ width: px(35), height: px(32), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('myBoat') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <DinghyIcon
            style={{ width: px(53), height: px(43), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('boat') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <RENT_BOAT_ICON
            style={{ width: px(77), height: px(45), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('myDinghy') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <BOAT_ICON
            style={{ width: px(57), height: px(25), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('dinghy') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <RentDinghyIcon
            style={{ width: px(53), height: px(43), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('fishMat') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <FISH_MAT_ICON
            style={{ width: px(41), height: px(27), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('fishingRod') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <FISHING_ROD_ICON
            style={{ width: px(33), height: px(41), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('spinning') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <SPINNING_ICON
            style={{ width: px(30), height: px(31), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('landingNet') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <LANDING_NET_ICON
            style={{ width: px(47), height: px(47), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('cage') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <CAGE_ICON
            style={{ width: px(57), height: px(36), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('float') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <FLOAT_ICON
            style={{ width: px(39), height: px(37), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('instructor') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <INSTRUCTOR_ICON
            style={{ width: px(54), height: px(37), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : sector?.services?.includes?.('grill') ? (
        <div
          style={{ paddingTop: px(8), paddingBottom: px(4) }}
          className="flex items-center justify-center"
        >
          <GRILL_ICON
            style={{ width: px(31), height: px(32), color: active ? '#000000' : '#FFFFFF' }}
          />
        </div>
      ) : (
        <>
          <div
            style={{
              height: px(35),
              paddingLeft: px(5),
              paddingRight: px(sector?.number?.length === 1 ? 15 : 5),
            }}
            className="flex justify-between "
          >
            <div className="flex items-end">
              {sector?.watersideObject?.includes?.('cottage') ? (
                <COTTAGE_ICON
                  style={{ width: px(40), height: px(27), color: active ? '#000000' : '#FFFFFF' }}
                />
              ) : sector?.watersideObject?.includes?.('bath') ? (
                <BATH_ICON
                  style={{ height: px(33), width: px(36), color: active ? '#000000' : '#FFFFFF' }}
                />
              ) : sector?.watersideObject?.includes?.('safari') ? (
                <AWNING_ICON
                  style={{ width: px(33), height: px(28), color: active ? '#000000' : '#FFFFFF' }}
                />
              ) : sector?.watersideObject?.includes?.('house') ||
                sector?.watersideObject?.includes?.('ecoHouse') ||
                sector?.watersideObject?.includes?.('trailer') ? (
                <HouseIcon
                  style={{ height: px(31), width: px(27), color: active ? '#000000' : '#FFFFFF' }}
                />
              ) : sector?.watersideObject?.includes?.('alcove') ? (
                <AlcoveIcon
                  style={{ height: px(27), width: px(35), color: active ? '#000000' : '#FFFFFF' }}
                />
              ) : sector?.watersideObject?.includes?.('tent') ? (
                <CanopyIcon
                  style={{ height: px(27), width: px(35), color: active ? '#000000' : '#FFFFFF' }}
                />
              ) : sector?.watersideObject?.includes?.('hotel') ? (
                <HOTEL_ICON
                  style={{
                    height: px(34.262),
                    width: px(29.446),
                    color: active ? '#000000' : '#FFFFFF',
                  }}
                />
              ) : sector?.services?.find?.(i => i?.startsWith?.('lure')) ? (
                <LURE_ICON
                  style={{ width: px(27), height: px(24), color: active ? '#000000' : '#FFFFFF' }}
                />
              ) : isDefault ||
                (sector?.number === '' &&
                  (!sector?.place || sector?.place.length === 0) &&
                  !sector?.watersideObject &&
                  !sector?.services) ? (
                <div />
              ) : (
                <ShoreIcon
                  style={{ width: px(31), height: px(29), color: active ? '#000000' : '#FFFFFF' }}
                />
              )}
            </div>
            <p
              style={{
                fontSize: px(
                  sector?.number?.length === 3 ? 20 : sector?.number?.length > 3 ? 15 : 32
                ),
                lineHeight: px(
                  sector?.number?.length === 3 ? 26 : sector?.number?.length > 3 ? 20 : 43
                ),
                paddingTop: px(sector?.number?.length >= 3 ? 10 : 0),
              }}
              className={`${active ? 'text-[#000000]' : 'text-[#FFFFFF]'} font-normal opacity-50`}
            >
              {sector?.number}
            </p>
          </div>
          <div className="relative">
            {sector?.direction?.includes('winter') && (
              <div className="absolute top-1/2 w-full -translate-y-1/2 text-[#FFFFFF]">
                <div style={{ marginLeft: px(4) }}>
                  <SnowFlakeIcon style={{ width: px(14), height: px(14), color: '#FFFFFF' }} />
                </div>
                <div className="absolute top-1/2 -translate-y-1/2" style={{ right: px(-6) }}>
                  <IceText style={{ width: px(24), height: px(14), color: '#FFFFFF' }} />
                </div>
              </div>
            )}
            {locations?.find(location => location.id === selectedLocationId)?.name !==
              'Общая территория' &&
              locations?.find(location => location.id === selectedLocationId)?.name !==
                'Услуги' && (
                <p
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                  className={`${active ? 'text-[#000000]' : 'text-[#FFFFFF]'} text-center font-normal opacity-50`}
                >
                  сектор
                </p>
              )}
          </div>
        </>
      )}
      {sector?.price && (
        <p
          style={{
            bottom: px(9),
            fontSize: px(20),
            lineHeight: px(26),
            color: sector?.discount || sector.promotion ? COLORS.red : COLORS.blueVivid,
          }}
          className="absolute w-full text-center font-normal"
        >
          {sector?.price === Number.POSITIVE_INFINITY ? null : sector?.price}
        </p>
      )}
    </div>
  );
};

export default Sector;
