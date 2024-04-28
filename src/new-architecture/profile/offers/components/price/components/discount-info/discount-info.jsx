/* eslint-disable no-unused-expressions */
/* eslint-disable no-shadow */
/* eslint-disable unicorn/no-useless-spread */
/* eslint-disable sonarjs/no-duplicate-string */
import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';

import { updateDiscount } from '../../../../../../../actions/section-discount/thunks/update-group';
import { interestData } from '../../../../../../../constants/Component/date-picker';
import { Picker } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useProfile } from '../../../../../hooks';
import { PromotionPeriod } from '../promotion-period';

export const DiscountInfo = ({ locationType, setPromotion }) => {
  const [showHelp, setShowHelp] = useState(false);
  const [showWithNorm, setShowWithNorm] = useState(false);
  const [showCost, setShowcost] = useState(false);
  const [showCaughtValue, setShowCaughtValue] = useState(false);
  const [showWithoutNorm, setShowWithoutNorm] = useState(false);
  const dispatch = useDispatch();

  const {
    data: { discountGroup, currentDiscountGroup },
    setData: setProfile,
  } = useProfile();

  const setCurrentPromotionGroup = fields =>
    setProfile({
      currentDiscountGroup: {
        ...currentDiscountGroup,
        ...fields,
      },
    });

  /* const setDiscountGroup = () =>
    setProfile({
      discountGroup: discountGroup.map(item =>
        item.id === currentDiscountGroup.id ? currentDiscountGroup : item,
      ),
    }); */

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
  } = currentDiscountGroup || {};

  /* useEffect(() => {
    if (!cost) setCurrentPromotionGroup({ cost: '0%' });
    if (!caughtValue) setCurrentPromotionGroup({ caughtValue: '0%' });
    if (!withNormValue) setCurrentPromotionGroup({ withNormValue: '0%' });
    if (!withoutNormValue) setCurrentPromotionGroup({ withoutNormValue: '0%' });
    if (!helpValue) setCurrentPromotionGroup({ helpValue: '0%' });
  }, []); */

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
      title: 'Без нормы вылова',
      isCheckbox: true,
      checkedValue: 'isWithoutNorm',
      checkValue: 'withoutNormValue',
      value: 'withoutNormValue',
      show: showWithoutNorm,
      setShow: setShowWithoutNorm,
    },
    {
      id: 3,
      title: 'С нормой вылова',
      isCheckbox: true,
      checkedValue: 'isWithNorm',
      checkValue: 'withNormValue',
      value: 'withNormValue',
      show: showWithNorm,
      setShow: setShowWithNorm,
    },
    {
      id: 4,
      title: 'Помощник (1 чел.)',
      isCheckbox: true,
      checkedValue: 'isHelp',
      checkValue: 'helpValue',
      value: 'helpValue',
      show: showHelp,
      setShow: setShowHelp,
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
    if (setPromotion) {
      let promo = 0;
      if (isCaught && caughtValue && caughtValue !== '0 %') {
        if (+caughtValue.slice(0, -1) > promo) {
          promo = caughtValue.slice(0, -1);
        }
      }
      if (isHelp && helpValue && helpValue !== '0 %') {
        if (+helpValue.slice(0, -1) > promo) {
          promo = helpValue.slice(0, -1);
        }
      }
      if (isWithoutNorm && withoutNormValue && withoutNormValue !== '0 %') {
        if (+withoutNormValue.slice(0, -1) > promo) {
          promo = withoutNormValue.slice(0, -1);
        }
      }
      if (isWithNorm && withNormValue && withNormValue !== '0 %') {
        if (+withNormValue.slice(0, -1) > promo) {
          promo = withNormValue.slice(0, -1);
        }
      }
      if (cost && cost !== '0 %') {
        if (+cost.slice(0, -1) > promo) {
          promo = cost.slice(0, -1);
        }
      }

      setPromotion(promo);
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
                  <div className="flex w-full  items-center justify-between ">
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
                              withoutNormValue !== '0%' &&
                              withoutNormValue &&
                              setCurrentPromotionGroup({ isWithoutNorm: !isWithoutNorm });
                            item.id === 3 &&
                              withNormValue !== '0%' &&
                              withNormValue &&
                              setCurrentPromotionGroup({ isWithNorm: !isWithNorm });
                            item.id === 4 &&
                              helpValue !== '0%' &&
                              helpValue &&
                              setCurrentPromotionGroup({ isHelp: !isHelp });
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
              {/* <Picker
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
              /> */}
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
