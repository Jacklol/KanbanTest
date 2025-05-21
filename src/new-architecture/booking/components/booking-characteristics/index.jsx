import { COLORS } from '@colors';
import { Slider } from '@components';
import { Icon } from '@components/Icon';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React, { useMemo, useState } from 'react';

import {
  ObjectTypeFishingLocalization,
  ObjectTypeRestLocalization,
} from '@/new-architecture/constants/booking-characteristics-localization/object-type';
import { RefundsLocalization } from '@/new-architecture/constants/booking-characteristics-localization/refunds';
import { PriceRateTypes } from '@/new-architecture/constants/price-rates';
import { PenaltiesLocalization } from '@/new-architecture/constants/price-rates-localization/penalties';
import { PriceRatesLocalization } from '@/new-architecture/constants/price-rates-localization/price-rates';
import { FieldGroupView } from '@/new-architecture/object/components/object-offers-modal/components';
import {
  additionalConditionsForFishing,
  conditionsSector,
  disciplines,
  discounts,
  fishingTypes,
  landscape,
  LocationTypes,
  paymentTypes,
  recreationalServices,
  shore,
  typesOfAquaZones,
  typesOfFish,
  typesOfFishingDestinations,
} from '@/new-architecture/object/components/object-offers-modal/types';

import {
  OBJECT_TYPE_FISHING_CHARACTERISTICS,
  OBJECT_TYPE_REST_CHARACTERISTICS,
} from './constants/object-type-characteristics';
import { eyeDarkButtonStyle } from './styles';
import { getFacilityItemsFishing, getFacilityItemsRest } from './utils/facility-characteristics';

const BookingCharacteristics = ({
  photos = [],
  schemas = [],
  locationType = null,
  characteristics = {},
  reservation,
}) => {
  const [showCharacteristics, setShowCharacteristics] = useState(true);

  const toggleShowCharacteristics = () => {
    setShowCharacteristics(prev => !prev);
  };

  const landscapeItems = useMemo(
    () => landscape.filter(item => characteristics?.landscape?.includes(item?.value)),
    [characteristics?.landscape],
  );

  const shoreItems = useMemo(
    () => shore.filter(item => characteristics?.place?.includes(item?.value)),
    [characteristics?.place],
  );

  const conditionsItems = useMemo(
    () =>
      locationType === LocationTypes.FISHING && characteristics?.conditions?.length > 0
        ? conditionsSector.filter(item => characteristics?.conditions.includes(item?.value))
        : [],
    [locationType, characteristics?.conditions],
  );

  const objectTypeItems = useMemo(() => {
    if (
      !characteristics?.objectTypeRaw ||
      !Object?.values(characteristics?.objectTypeRaw).includes('true')
    ) {
      return [];
    }
    if (locationType === LocationTypes.FISHING) {
      return [
        ...OBJECT_TYPE_FISHING_CHARACTERISTICS,
        {
          label: ObjectTypeFishingLocalization.CAPACITY,
          key: 'capacity',
          number: characteristics?.objectTypeRaw.number,
          checkBox: false,
        },
      ].filter(
        item =>
          characteristics?.objectTypeRaw[item.key] === 'true' ||
          (item.key === 'capacity' && characteristics?.objectTypeRaw.number),
      );
    }

    if (locationType === LocationTypes.REST) {
      return [
        ...OBJECT_TYPE_REST_CHARACTERISTICS,
        {
          label: ObjectTypeRestLocalization.CAPACITY,
          key: 'capacity',
          number: characteristics?.objectTypeRaw.number,
          checkBox: false,
        },
      ].filter(
        item =>
          characteristics?.objectTypeRaw[item.key] === 'true' ||
          (item.key === 'capacity' && characteristics?.objectTypeRaw.number),
      );
    }
    return [];
  }, [characteristics?.objectTypeRaw, locationType]);

  const aquazoneItems = useMemo(
    () =>
      locationType === LocationTypes.REST && characteristics?.aquazone?.length > 0
        ? typesOfAquaZones.filter(item => characteristics?.aquazone?.includes(item?.value))
        : [],
    [locationType, characteristics?.aquazone],
  );

  const recreationalServicesItems = useMemo(
    () =>
      locationType === LocationTypes.REST && characteristics?.forRest?.length > 0
        ? recreationalServices.filter(item => characteristics?.forRest?.includes(item?.value))
        : [],
    [locationType, characteristics?.forRest],
  );

  const facilitiesItems = useMemo(
    () =>
      locationType === LocationTypes.FISHING
        ? getFacilityItemsFishing(
            characteristics?.facilitiesRaw?.find(convenience => convenience.name === 'bed')?.number,
          ).filter(item =>
            characteristics.facilitiesRaw?.some(facility => facility.name === item.key),
          )
        : locationType === LocationTypes.REST
          ? getFacilityItemsRest(
              characteristics?.facilitiesRaw?.find(facility => facility.name === 'bed')?.number,
            ).filter(item =>
              characteristics?.facilitiesRaw?.some(facility => facility.name === item.key),
            )
          : [],
    [locationType, characteristics?.facilitiesRaw],
  );

  const fishingTypeItem = useMemo(
    () =>
      locationType === LocationTypes.FISHING && characteristics?.fishing?.length > 0
        ? fishingTypes.filter(item => characteristics?.fishing === item?.value)
        : [],
    [locationType, characteristics?.fishing],
  );

  const directionItems = useMemo(
    () =>
      locationType === LocationTypes.FISHING && characteristics?.direction?.length > 0
        ? typesOfFishingDestinations.filter(item =>
            characteristics?.direction?.includes(item?.value),
          )
        : [],
    [locationType, characteristics?.direction],
  );

  const disciplineItems = useMemo(
    () =>
      locationType === LocationTypes.FISHING && characteristics?.discipline?.length > 0
        ? disciplines.filter(item => characteristics?.discipline?.includes(item?.value))
        : [],
    [locationType, characteristics?.discipline],
  );

  const additionalConditionsItems = useMemo(
    () =>
      locationType === LocationTypes.FISHING && characteristics?.addConditions?.length > 0
        ? additionalConditionsForFishing.filter(item =>
            characteristics?.addConditions?.includes(item?.value),
          )
        : [],
    [locationType, characteristics?.addConditions],
  );

  const fishTypeItems = useMemo(
    () =>
      locationType === LocationTypes.FISHING && characteristics?.fish?.length > 0
        ? typesOfFish.filter(item => characteristics?.fish?.includes(item?.value))
        : [],
    [locationType, characteristics?.fish],
  );

  const tariffItems = useMemo(() => {
    if (!reservation) return [];

    const { priceRate, isCaught, isHelp, isWithoutNorm, isWithNorm, customRates } = reservation;
    const rates = [];

    if (isCaught)
      rates.push({
        value: priceRate.caughtValue,
        label: PriceRatesLocalization.IS_CAUGHT,
        checkBox: false,
      });

    if (isHelp)
      rates.push({
        value: priceRate.helpValue,
        label: PriceRatesLocalization.IS_HELP,
        checkBox: false,
      });

    if (isWithoutNorm)
      rates.push({
        value: priceRate.withoutNormValue,
        label: PriceRatesLocalization.IS_WITHOUT_NORM,
        checkBox: false,
      });

    if (isWithNorm)
      rates.push({
        value: priceRate.withNormValue,
        label: PriceRatesLocalization.IS_WITH_NORM,
        checkBox: false,
      });

    // eslint-disable-next-line unicorn/no-array-for-each
    customRates?.forEach(rate => {
      if (rate.checked) {
        rates.push({ value: rate?.value, label: rate?.name, checkBox: false });
      }
    });

    if (priceRate.cost && priceRate.cost !== '0')
      rates.push({
        label: PriceRatesLocalization.COST,
        value: priceRate.cost,
        checkBox: false,
      });

    if (priceRate.deposit && priceRate.deposit !== '0') {
      rates.push({
        label: PriceRatesLocalization.DEPOSIT,
        value: priceRate.deposit,
        checkBox: false,
      });
    }

    if (priceRate?.damagePenalty && priceRate?.damagePenalty !== '0') {
      rates.push({
        label: PenaltiesLocalization.DAMAGE_PENALTY,
        value: priceRate?.damagePenalty,
        checkBox: false,
        fontSize: px(15),
      });
    }

    if (priceRate?.checkoutPenalty && priceRate?.checkoutPenalty !== '0') {
      rates.push({
        label: PenaltiesLocalization.CHECKOUT_PENALTY,
        value: priceRate.checkoutPenalty,
        fontSize: px(15),
        checkBox: false,
      });
    }

    if (priceRate?.objectCheckoutPenalty && priceRate?.objectCheckoutPenalty !== '0') {
      rates.push({
        label: PenaltiesLocalization.OBJECT_CHECKOUT_PENALTY,
        value: priceRate?.objectCheckoutPenalty,
        fontSize: px(15),
        checkBox: false,
      });
    }

    return rates;
  }, [characteristics?.priceRate]);

  const paymentItems = useMemo(
    () =>
      characteristics?.sectionAllowance?.payment.length > 0
        ? paymentTypes.filter(item =>
            characteristics?.sectionAllowance?.payment.includes(item?.value),
          )
        : [],
    [characteristics?.sectionAllowance?.payment],
  );

  const refundItems = useMemo(() => {
    const result = [];
    const { refund100, refund75, refund50, refund0 } = characteristics?.sectionAllowance || {};
    const fontSize = px(15);
    if (refund100?.length > 0) {
      result.push({
        label: RefundsLocalization[100],
        value: refund100,
        checkBox: false,
        fontSize,
        valueColor: COLORS.strongLimeGreen,
      });
    }
    if (refund75?.length > 0) {
      result.push({
        label: RefundsLocalization[75],
        value: refund75,
        checkBox: false,
        fontSize,
        valueColor: COLORS.strongLimeGreen,
      });
    }
    if (refund50?.length > 0) {
      result.push({
        label: RefundsLocalization[50],
        value: refund50,
        checkBox: false,
        fontSize,
      });
    }
    if (refund0?.length > 0) {
      result.push({
        label: RefundsLocalization[0],
        value: refund0,
        checkBox: false,
        fontSize,
      });
    }
    result.push({ label: RefundsLocalization['100_REFUSAL'], checkBox: 'green', fontSize });
    return result;
  }, [characteristics?.sectionAllowance]);

  const discountItems = useMemo(
    () =>
      characteristics?.sectionAllowance?.discounts?.length > 0
        ? discounts.filter(item =>
            characteristics?.sectionAllowance?.discounts?.includes(item?.value),
          )
        : [],

    [characteristics?.sectionAllowance?.discounts],
  );

  console.log('characteristics', characteristics);

  console.log('refundItems', refundItems);

  return (
    <div style={{ paddingBottom: px(80), width: '100%' }}>
      <div style={{ paddingTop: px(40), width: '100%' }}>
        <button onClick={toggleShowCharacteristics} type="button" style={eyeDarkButtonStyle}>
          {showCharacteristics ? (
            <Icon
              type={TypesIcon.EYEOPEN}
              width={px(26.47)}
              height={px(16.87)}
              viewBox="0 0 26.47 16.87"
            />
          ) : (
            <Icon
              type={TypesIcon.EYECLOSE}
              width={px(26.47)}
              height={px(16.87)}
              viewBox="0 0 26.47 16.87"
            />
          )}
        </button>
      </div>
      {showCharacteristics ? (
        <>
          {photos?.length > 0 ? (
            <div
              className="z-2 relative"
              style={{
                paddingTop: px(20),
                paddingLeft: 0,
                paddingRight: 0,
              }}
            >
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                  padding: 0,
                }}
              >
                Фото. Видео
              </p>
              <div
                style={{
                  height: px(290),
                  width: `calc(100% + ${px(30)})`,
                  marginLeft: px(-15),
                  marginRight: px(-15),
                }}
              >
                <Slider
                  mode="modal"
                  images={photos?.map(photo => ({
                    type: 'image',
                    src: photo?.src,
                  }))}
                />
              </div>
            </div>
          ) : null}
          {locationType !== undefined &&
          locationType !== LocationTypes.SERVICE &&
          schemas?.length > 0 ? (
            <div style={{ paddingTop: px(20), paddingLeft: 0, paddingRight: 0, width: '100%' }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(9),
                  fontSize: px(32),
                  lineHeight: px(43),
                  padding: 0,
                }}
              >
                На схеме
              </p>
              <div
                style={{
                  height: px(290),
                  width: `calc(100% + ${px(30)})`,
                  marginLeft: px(-15),
                  marginRight: px(-15),
                }}
              >
                <Slider
                  mode="modal"
                  imageClickDisabled
                  images={schemas?.map(schema => ({
                    type: 'image',
                    src: schema.src,
                  }))}
                />
              </div>
            </div>
          ) : null}
          <div style={{ paddingTop: px(20), width: '100%' }}>
            <p
              className="container text-white"
              style={{
                marginBottom: px(25),
                fontSize: px(32),
                lineHeight: px(43),
                paddingLeft: 0,
              }}
            >
              Характеристики
            </p>
            <div className="container flex flex-col" style={{ gap: px(40), padding: 0 }}>
              {shoreItems?.length > 0 ? (
                <FieldGroupView title="Берег" items={shoreItems} scrollDisable />
              ) : null}
              {landscapeItems?.length > 0 ? (
                <FieldGroupView title="Ландшафт" items={landscapeItems} scrollDisable />
              ) : null}
              {conditionsItems?.length > 0 ? (
                <FieldGroupView title="Условия на месте" items={conditionsItems} scrollDisable />
              ) : null}
              {objectTypeItems.length > 0 ? (
                <FieldGroupView title="Тип объекта" items={objectTypeItems} scrollDisable />
              ) : null}
              {aquazoneItems?.length > 0 ? (
                <FieldGroupView title="Аквазона" items={aquazoneItems} scrollDisable />
              ) : null}
              {recreationalServicesItems?.length > 0 ? (
                <FieldGroupView
                  title="Для отдыха"
                  items={recreationalServicesItems}
                  scrollDisable
                />
              ) : null}
              {facilitiesItems?.length > 0 ? (
                <FieldGroupView title="Удобства в объекте" items={facilitiesItems} scrollDisable />
              ) : null}
              {fishingTypeItem?.length > 0 ? (
                <FieldGroupView
                  radio
                  title="Рыбалка"
                  items={fishingTypeItem}
                  separatorForRadio={false}
                  scrollDisable
                />
              ) : null}
              {disciplineItems?.length > 0 ? (
                <FieldGroupView title="Дисциплина" items={disciplineItems} scrollDisable />
              ) : null}
              {directionItems?.length > 0 ? (
                <FieldGroupView title="Направление" items={disciplineItems} scrollDisable />
              ) : null}
              {additionalConditionsItems?.length > 0 ? (
                <FieldGroupView
                  title="Доп. условия"
                  items={additionalConditionsItems}
                  scrollDisable
                />
              ) : null}
              {fishTypeItems?.length > 0 ? (
                <FieldGroupView title="Виды рыб" items={fishTypeItems} scrollDisable />
              ) : null}
              {tariffItems?.length > 0 ? (
                <FieldGroupView
                  title={locationType === LocationTypes.FISHING ? 'Тариф для 1-го гостя' : 'Тариф'}
                  items={tariffItems}
                  scrollDisable
                />
              ) : null}
              {paymentItems?.length > 0 ? (
                <FieldGroupView title="Оплата при заезде" items={paymentItems} scrollDisable />
              ) : null}
              {refundItems?.length > 0 ? (
                <FieldGroupView
                  title="Возврат денег"
                  options={{
                    subtitle: 'при бронировании. Период',
                    noHide: true,
                    paddingTop: px(21),
                    gap: 15,
                    checkBoxMarginTop: px(4),
                  }}
                  items={refundItems}
                  scrollDisable
                />
              ) : null}
              {discountItems?.length > 0 ? (
                <FieldGroupView
                  title="Скидки при бронировании"
                  options={{ fontLabel: 20, noHide: true, paddingTop: px(20) }}
                  items={discountItems}
                  scrollDisable
                />
              ) : null}
              {characteristics?.objectDescription?.length > 0 ? (
                <div style={{ padding: 0 }}>
                  <p
                    className="container text-white"
                    style={{
                      marginTop: px(10),
                      fontSize: px(32),
                      lineHeight: px(32),
                      paddingLeft: 0,
                    }}
                  >
                    Описание
                  </p>
                  <p
                    className="container text-white"
                    style={{
                      padding: 0,
                      fontSize: px(15),
                      lineHeight: px(18),
                      fontWeight: 400,
                    }}
                  >
                    {characteristics?.objectDescription}
                  </p>
                </div>
              ) : null}
            </div>
          </div>
        </>
      ) : null}
    </div>
  );
};
export default BookingCharacteristics;
