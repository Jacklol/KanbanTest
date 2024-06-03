/* eslint-disable no-unsafe-optional-chaining */
/* eslint-disable no-restricted-syntax */
/* eslint-disable unicorn/no-lonely-if */
/* eslint-disable no-unused-expressions */
/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updateDiscount } from '../../../../../../../actions/section-discount/thunks/update-group';
import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { CustomDiscountRate } from '../custom-discount-rate';
import { PromotionPeriod } from '../promotion-period';

export const DiscountInfo = ({ locationType, setPromotion, priceInfo }) => {
  const [showHelp, setShowHelp] = useState(false);
  const [showWithNorm, setShowWithNorm] = useState(false);
  const [showCost, setShowcost] = useState(false);
  const [showCaughtValue, setShowCaughtValue] = useState(false);
  const [showWithoutNorm, setShowWithoutNorm] = useState(false);
  const dispatch = useDispatch();

  const {
    data: { locations, selectedLocationId, currentDiscountGroup },
    setData: setProfile,
  } = useProfile();

  const LocationCustomRates = useMemo(
    () =>
      locations?.find(location => location.id === selectedLocationId)?.customRates ||
      locations[0]?.customRates,
    [locations, selectedLocationId],
  );

  const setCurrentPromotionGroup = fields =>
    setProfile({
      currentDiscountGroup: {
        ...currentDiscountGroup,
        ...fields,
      },
    });

  const {
    id,
    type,
    periodStart,
    periodEnd,
    isCaught,
    caughtValue,
    isWithoutNorm,
    withoutNormValue,
    isWithNorm,
    withNormValue,
    isHelp,
    helpValue,
    cost,
    objectPeriodStart,
    objectperiodEnd,
    sectionGroupId,
    customRates,
  } = currentDiscountGroup || {};

  const currentCustomRates = useMemo(
    () => LocationCustomRates.filter(cr => cr.type === type),
    [LocationCustomRates, type],
  );

  const tariffForFirstGuest = [
    {
      id: 1,
      title: 'Поймал - отпусти',
      isCheckbox: true,
      checkedValue: 'isCaught',
      checkValue: 'caughtValue',
      value: 'caughtValue',
      show: showCaughtValue,
      setShow: setShowCaughtValue,
    },
    {
      id: 2,
      title: 'Помощник (1 чел.)',
      isCheckbox: true,
      checkedValue: 'isHelp',
      checkValue: 'helpValue',
      value: 'helpValue',
      show: showHelp,
      setShow: setShowHelp,
    },
    {
      id: 3,
      title: 'Без нормы вылова',
      isCheckbox: true,
      checkedValue: 'isWithoutNorm',
      checkValue: 'withoutNormValue',
      value: 'withoutNormValue',
      show: showWithoutNorm,
      setShow: setShowWithoutNorm,
    },
    {
      id: 4,
      title: 'С нормой вылова',
      isCheckbox: true,
      checkedValue: 'isWithNorm',
      checkValue: 'withNormValue',
      value: 'withNormValue',
      show: showWithNorm,
      setShow: setShowWithNorm,
    },
  ];

  useEffect(() => {
    if (currentDiscountGroup)
      dispatch(
        updateDiscount({
          data: {
            id,
            type,
            cost,
            periodStart,
            periodEnd,
            isCaught,
            caughtValue,
            isWithoutNorm,
            withoutNormValue,
            isWithNorm,
            withNormValue,
            isHelp,
            helpValue,
            objectPeriodStart,
            objectperiodEnd,
            sectionGroupId,
            customRates,
          },
          id: currentDiscountGroup.id,
        }),
      );
  }, [currentDiscountGroup]);

  useEffect(() => {
    setProfile({
      currentDiscountGroup: {
        ...currentDiscountGroup,
      },
    });
  }, []);

  useEffect(() => {
    // eslint-disable-next-line no-restricted-syntax
    for (const currentCustomRate of currentCustomRates) {
      if (
        customRates.filter(customRate => customRate.name === currentCustomRate.name).length === 0
      ) {
        setCurrentPromotionGroup({
          customRates: [
            ...customRates,
            {
              customRateId: currentCustomRate.id,
              name: currentCustomRate.name,
              value: '0 %',
              checked: false,
            },
          ],
        });
      }
    }
    if (Array.isArray(customRates)) {
      // eslint-disable-next-line no-restricted-syntax
      for (const customRate of customRates) {
        if (
          currentCustomRates.filter(currentCustomRate => currentCustomRate.name === customRate.name)
            .length === 0
        ) {
          const index = customRates.indexOf(customRate);
          setCurrentPromotionGroup({
            customRates: [...customRates.slice(0, index), ...customRates.slice(index + 1)],
          });
        }
      }
    }
  }, [currentCustomRates, customRates]);

  useEffect(() => {
    if (setPromotion) {
      const promo = [];
      // поймал-отпусти
      if (priceInfo?.isCaught && priceInfo?.caughtValue !== '0' && priceInfo?.caughtValue) {
        if (isCaught && caughtValue && caughtValue !== '0 %') {
          promo.push(
            +priceInfo.caughtValue * ((100 - +caughtValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.caughtValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        }
      }
      // помощник
      if (priceInfo?.isHelp && priceInfo?.helpValue !== '0' && priceInfo?.helpValue) {
        if (isHelp && helpValue && helpValue !== '0 %') {
          promo.push(
            +priceInfo.helpValue * ((100 - +helpValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.helpValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        }
      }
      // без нормы
      if (
        priceInfo?.isWithoutNorm &&
        priceInfo?.withoutNormValue !== '0' &&
        priceInfo?.withoutNormValue
      ) {
        if (isWithoutNorm && withoutNormValue && withoutNormValue !== '0 %') {
          promo.push(
            +priceInfo.withoutNormValue * ((100 - +withoutNormValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.withoutNormValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        }
      }
      // с нормой
      if (priceInfo?.isWithNorm && priceInfo?.withNormValue !== '0' && priceInfo?.withNormValue) {
        if (isWithNorm && withNormValue && withNormValue !== '0 %') {
          promo.push(
            +priceInfo.withNormValue * ((100 - +withNormValue.slice(0, -1)) / 100) +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        } else {
          promo.push(
            +priceInfo.withNormValue +
              (priceInfo?.cost !== '0' && priceInfo?.cost
                ? +priceInfo?.cost * (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                : 0),
          );
        }
      }
      // custom
      if (customRates) {
        for (const cr of customRates) {
          if (
            priceInfo?.customRates?.find(item => item.name === cr.name)?.checked &&
            priceInfo?.customRates?.find(item => item.name === cr.name)?.value !== '0' &&
            priceInfo?.customRates?.find(item => item.name === cr.name)?.value
          ) {
            if (cr.checked && cr.value && cr.value !== '0 %') {
              promo.push(
                +priceInfo?.customRates?.find(item => item.name === cr.name)?.value *
                  ((100 - +cr.value.slice(0, -1)) / 100) +
                  (priceInfo?.cost !== '0' && priceInfo?.cost
                    ? +priceInfo?.cost *
                      (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                    : 0),
              );
            } else {
              promo.push(
                +priceInfo?.customRates?.find(item => item.name === cr.name)?.value +
                  (priceInfo?.cost !== '0' && priceInfo?.cost
                    ? +priceInfo?.cost *
                      (cost && cost !== '0 %' ? (100 - +cost.slice(0, -1)) / 100 : 1)
                    : 0),
              );
            }
          }
        }
      }
      if (
        priceInfo?.cost !== '0' &&
        priceInfo?.cost &&
        !priceInfo?.isCaught &&
        !priceInfo?.isHelp &&
        !priceInfo?.isWithNorm &&
        !priceInfo?.isWithoutNorm &&
        // проверить
        Math?.min(...priceInfo?.customRates.map(cr => Number(cr.checked && Number(cr.value)))) === 0
      ) {
        if (cost && cost !== '0 %') {
          promo.push(+priceInfo.cost * ((100 - +cost.slice(0, -1)) / 100));
        } else {
          promo.push(+priceInfo.cost);
        }
      }
      if (promo?.length > 0) setPromotion(Math.min(...promo));
      else setPromotion(0);
    }
  }, [
    cost,
    helpValue,
    withoutNormValue,
    withNormValue,
    caughtValue,
    isCaught,
    isHelp,
    isWithNorm,
    isWithoutNorm,
    JSON.stringify(customRates),
    JSON.stringify(priceInfo),
  ]);

  return (
    <>
      <div style={{ marginBottom: px(20) }}>
        <div style={{ marginBottom: px(10) }}>
          <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
            Период
          </p>
          <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
            Указать время работы
          </p>
        </div>
        <PromotionPeriod start={periodStart} end={periodEnd} discount />
      </div>
      <div>
        {locationType === 'FISHING' && (
          <>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                paddingBottom: px(18),
              }}
              className="font-normal"
            >
              Скидка на Тарифы
            </p>
            <div
              style={{
                gap: px(14),
              }}
              className="flex  flex-col justify-center"
            >
              {tariffForFirstGuest?.map(item => (
                <div key={item.id} className="flex">
                  <div
                    className="flex w-full  items-center justify-between "
                    style={{ marginBottom: item.id === 2 ? px(40) : 0 }}
                  >
                    <div
                      style={{
                        width: px(item?.isCheckbox && 169),
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                      className="font-normal"
                    >
                      {item.title}
                    </div>
                    <div
                      style={{
                        width: px(item?.isCheckbox && 121),
                      }}
                      className={`flex items-center ${item?.isCheckbox && 'justify-between'} `}
                    >
                      {item?.isCheckbox && (
                        <div
                          aria-hidden
                          onClick={() => {
                            item.id === 1 &&
                              caughtValue !== '0%' &&
                              caughtValue &&
                              setCurrentPromotionGroup({ isCaught: !isCaught });
                            item.id === 2 &&
                              helpValue !== '0%' &&
                              helpValue &&
                              setCurrentPromotionGroup({ isHelp: !isHelp });
                            item.id === 3 &&
                              withoutNormValue !== '0%' &&
                              withoutNormValue &&
                              setCurrentPromotionGroup({ isWithoutNorm: !isWithoutNorm });
                            item.id === 4 &&
                              withNormValue !== '0%' &&
                              withNormValue &&
                              setCurrentPromotionGroup({ isWithNorm: !isWithNorm });
                          }}
                          className={` cursor-pointer ${
                            currentDiscountGroup?.[item.checkedValue]
                              ? 'bg-[#0a84fe]'
                              : 'border-[1px] border-solid border-[#000] bg-white'
                          }`}
                          style={{
                            width: px(17),
                            height: px(17),
                          }}
                        />
                      )}
                      <div
                        onClick={() => {
                          item.setShow(true);
                        }}
                        onKeyDown={() => {
                          item.setShow(true);
                        }}
                        style={{
                          fontSize: px(20),
                          lineHeight: px(26),
                          color:
                            currentDiscountGroup?.[item.checkedValue] ||
                            (currentDiscountGroup[item.value] &&
                              currentDiscountGroup[item.value] !== '0' &&
                              currentDiscountGroup[item.value] !== '0%')
                              ? '#0a84fe'
                              : 'black',
                        }}
                        className="font-normal"
                      >
                        {currentDiscountGroup[item.value] || '0%'}
                      </div>
                    </div>
                  </div>
                  {item.id === 1 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showCaughtValue}
                      onClose={() => setShowCaughtValue(false)}
                      data={{
                        caughtValue: interestData.interest,
                      }}
                      onChange={({ caughtValue }) => setCurrentPromotionGroup({ caughtValue })}
                      value={caughtValue || '0 %'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 2 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showWithoutNorm}
                      onClose={() => setShowWithoutNorm(false)}
                      data={{
                        withoutNormValue: interestData.interest,
                      }}
                      onChange={({ withoutNormValue }) =>
                        setCurrentPromotionGroup({ withoutNormValue })
                      }
                      value={withoutNormValue || '0 %'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 3 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showWithNorm}
                      onClose={() => setShowWithNorm(false)}
                      data={{
                        withNormValue: interestData.interest,
                      }}
                      onChange={({ withNormValue }) => setCurrentPromotionGroup({ withNormValue })}
                      value={withNormValue || '0 %'}
                      button
                      isLine
                    />
                  )}
                  {item.id === 4 && (
                    <Picker
                      singleItem
                      title="Скидка"
                      show={showHelp}
                      onClose={() => setShowHelp(false)}
                      data={{
                        helpValue: interestData.interest,
                      }}
                      onChange={({ helpValue }) => setCurrentPromotionGroup({ helpValue })}
                      value={helpValue || '0 %'}
                      button
                      isLine
                    />
                  )}
                </div>
              ))}
              {currentCustomRates?.map((item, index) => (
                <CustomDiscountRate key={item.id} customRate={item} index={index} />
              ))}
              <div style={{ paddingTop: px(26) }}>
                <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
                  Период
                </p>
                <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                  Указать время работы
                </p>
              </div>
              <PromotionPeriod start={objectPeriodStart} end={objectperiodEnd} discount object />
            </div>
          </>
        )}

        <p
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            marginTop: px(40),
            paddingBottom: px(17),
          }}
          className="font-normal"
        >
          {locationType === 'FISHING'
            ? 'Скидка на Объект на берегу'
            : locationType === 'REST'
              ? 'Скидка на Объект'
              : 'Скидка на Услуги'}
        </p>
        <div
          style={{
            gap: px(14),
          }}
          className="flex  flex-col justify-center"
        >
          <div className="flex">
            <div className="flex w-full  items-center justify-between ">
              <div style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
                Стоимость аренды
              </div>
              <div className="flex items-center">
                <div
                  aria-hidden
                  onClick={() => {
                    setShowcost(true);
                    /* setShowCaughtValue(false);
                    setShowWithoutNorm(false);
                    setShowWithNorm(false);
                    setShowHelp(false); */
                  }}
                  onKeyDown={() => {
                    setShowcost(true);
                  }}
                  style={{
                    fontSize: px(20),
                    lineHeight: px(26),
                    color: cost && cost !== '0' && cost !== '0%' ? '#0a84fe' : 'black',
                  }}
                  className="font-normal"
                >
                  {cost || '0%'}
                </div>
              </div>
            </div>
            <Picker
              singleItem
              title="Скидка"
              show={showCost}
              onClose={() => setShowcost(false)}
              data={{
                cost: interestData.interest,
              }}
              onChange={({ cost }) => setCurrentPromotionGroup({ cost })}
              value={cost || '0 %'}
              button
              isLine
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default DiscountInfo;
