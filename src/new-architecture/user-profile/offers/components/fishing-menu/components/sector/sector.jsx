/* eslint-disable no-restricted-syntax */
/* eslint-disable no-param-reassign */
import React, { useEffect, useState } from 'react';

import { TypesIcon } from '../../../../../../../types/TypesIcon';
import { Icon } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { INITIAL_STATE } from '../../../../../constants';
import { useUserProfile } from '../../../../../hooks';

const orderObject = unordered =>
  Object.keys(unordered)
    .sort()
    .reduce((obj, key) => {
      obj[key] = unordered[key];
      return obj;
    }, {});

// eslint-disable-next-line sonarjs/cognitive-complexity
export const Sector = ({ sector, active, onClick, id }) => {
  const [promotion, setPromotion] = useState(0);
  const {
    data: { locations, selectedLocationId },
    setData: setUserProfile,
  } = useUserProfile();

  useEffect(() => {
    const promotionArr = locations
      ?.find(item => item.id === selectedLocationId)
      ?.sections.find(item => item.id === id)?.priceGroup?.promotions;
    let promo = 0;
    if (promotionArr) {
      for (const pr of promotionArr) {
        if (pr.caughtValue && pr.caughtValue !== '0 %') {
          if (+pr.caughtValue.slice(0, -1) > promo) {
            promo = pr.caughtValue.slice(0, -1);
          }
        }
        if (pr.withNormValue && pr.withNormValue !== '0 %') {
          if (+pr.withNormValue.slice(0, -1) > promo) {
            promo = pr.withNormValue.slice(0, -1);
          }
        }
        if (pr.withoutNormValue && pr.withoutNormValue !== '0 %') {
          if (+pr.withoutNormValue.slice(0, -1) > promo) {
            promo = pr.withoutNormValue.slice(0, -1);
          }
        }
        if (pr.helpValue && pr.helpValue !== '0 %') {
          if (+pr.helpValue.slice(0, -1) > promo) {
            promo = pr.helpValue.slice(0, -1);
          }
        }
        if (pr.cost && pr.cost !== '0 %') {
          if (+pr.cost.slice(0, -1) > promo) {
            promo = pr.cost.slice(0, -1);
          }
        }
      }
    }

    setPromotion(promo);
  }, [locations, selectedLocationId, promotion]);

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
        JSON.stringify(orderObject(sector), (k, v) => (v === undefined ? [] : v)).replaceAll(
          '"',
          '',
        ) ===
          JSON.stringify(orderObject(INITIAL_STATE?.sectorFields), (k, v) =>
            v === undefined ? [] : v,
          ).replaceAll('"', '')
          ? 'bg-[#FFFFFF]'
          : 'bg-[#212B35]'
      }`}
      onClick={onClick}
      onKeyDown={onClick}
    >
      {promotion !== 0 && (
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
                  fill="#fff"
                  fontSize="10"
                  fontFamily="Helvetica-Bold, Helvetica"
                  fontWeight="700"
                >
                  <tspan x={`${promotion > 9 ? 0 : 3}`} y="0">
                    {promotion}
                  </tspan>
                </text>
                <text
                  id="_"
                  data-name="%"
                  transform="translate(166 252)"
                  fill="#fff"
                  fontSize="10"
                  fontFamily="Helvetica"
                >
                  <tspan x={`${promotion > 9 ? 0 : -3}`} y="0">
                    %
                  </tspan>
                </text>
              </g>
            </g>
          </svg>
        </div>
      )}
      {sector?.place?.includes?.('free') ? (
        <div
          style={{
            paddingTop: px(8),
            paddingBottom: px(4),
          }}
          className="flex items-center justify-center"
        >
          <Icon
            type={TypesIcon.FREEZONEAVATAR}
            viewBox="0 0 38 47"
            width={px(36)}
            height={px(45)}
          />
        </div>
      ) : sector?.services?.includes?.('boatService') ? (
        <div
          style={{
            paddingTop: px(8),
            paddingBottom: px(4),
          }}
          className="flex items-center justify-center"
        >
          <Icon type={TypesIcon.BOATAVATAR} viewBox="0 0 53 43" width={px(52)} height={px(42)} />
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
              {sector?.watersideObject?.includes?.('house') ||
              sector?.watersideObject?.includes?.('ecoHouse') ||
              sector?.watersideObject?.includes?.('trailer') ||
              sector?.watersideObject?.includes?.('cottage') ||
              sector?.watersideObject?.includes?.('hotel') ||
              sector?.watersideObject?.includes?.('safariTent') ||
              sector?.watersideObject?.includes?.('littleHouse') ||
              sector?.watersideObject?.includes?.('safari') ? (
                <Icon
                  type={TypesIcon.HOUSEAVATAR}
                  viewBox="0 0 27 30"
                  width={px(27)}
                  height={px(30)}
                  fill={`${active ? '#000000' : '#FFFFFF'}`}
                  stroke={`${active ? '#000000' : '#FFFFFF'}`}
                />
              ) : sector?.watersideObject?.includes?.('alcove') ||
                sector?.watersideObject?.includes?.('alcovObject') ? (
                <Icon
                  type={TypesIcon.ALCOVEAVATAR}
                  viewBox="0 0 35 27"
                  width={px(35)}
                  height={px(27)}
                  fill={`${active ? '#000000' : '#FFFFFF'}`}
                  stroke={`${active ? '#000000' : '#FFFFFF'}`}
                />
              ) : sector?.watersideObject?.includes?.('tent') ? (
                <Icon
                  type={TypesIcon.CANOPYAVATAR}
                  viewBox="0 0 35 27"
                  width={px(35)}
                  height={px(27)}
                  fill={`${active ? '#000000' : '#FFFFFF'}`}
                  stroke={`${active ? '#000000' : '#FFFFFF'}`}
                />
              ) : sector?.watersideObject?.includes?.('bath') ? (
                <Icon
                  type={TypesIcon.BATHHOUSEAVATAR}
                  viewBox="0 0 36 33"
                  width={px(36)}
                  height={px(33)}
                  fill={`${active ? '#000000' : '#FFFFFF'}`}
                  stroke={`${active ? '#000000' : '#FFFFFF'}`}
                />
              ) : sector?.place?.includes?.('bridge') ||
                sector?.place?.includes?.('wild') ||
                sector?.place?.includes?.('english') ||
                sector?.place?.includes?.('pontoon') ? (
                <Icon
                  type={TypesIcon.SHORELANDSCAPEAVATAR}
                  viewBox="0 0 36 33"
                  width={px(36)}
                  height={px(33)}
                  fill={`${active ? '#000000' : '#FFFFFF'}`}
                  stroke={`${active ? '#000000' : '#FFFFFF'}`}
                />
              ) : (
                <div />
              )}
            </div>

            <p
              style={{
                fontSize: px(sector?.number?.length === 3 ? 20 : 32),
                lineHeight: px(sector?.number?.length === 3 ? 26 : 43),
                paddingTop: px(sector?.number?.length === 3 && 10),
              }}
              className={`${active ? 'text-[#000000]' : 'text-[#FFFFFF]'} font-normal opacity-50`}
            >
              {sector?.number}
            </p>
          </div>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className={`${
              active ? 'text-[#000000]' : 'text-[#FFFFFF]'
            } text-center font-normal opacity-50`}
          >
            сектор
          </p>
        </>
      )}

      {sector?.price && (
        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
          }}
          className={`text-center font-normal ${
            sector?.discount ? 'text-[#FF0000]' : 'text-[#0A84FE]'
          }`}
        >
          {sector?.price}
        </p>
      )}
    </div>
  );
};

export default Sector;
