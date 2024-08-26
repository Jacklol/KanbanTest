import React, { useMemo } from 'react';

import { Slider } from '@/components';
import { FieldGroupView } from '@/new-architecture/object/components/object-offers-modal/components';
import {
  additionalConditionsForFishing,
  disciplines,
  fishingTypes,
  landscape,
  LocationTypes,
  recreationalServices,
  typesOfAquaZones,
  typesOfFish,
  typesOfFishingDestinations,
} from '@/new-architecture/object/components/object-offers-modal/types';
import { px } from '@/new-architecture/utils';

import {
  OBJECT_TYPE_FISHING_CHARACTERISTICS,
  OBJECT_TYPE_REST_CHARACTERISTICS,
} from './constants/object-type-characteristics';
import { getFacilityItemsFishing, getFacilityItemsRest } from './utils/facility-charactertics';

const BookingCharacteristics = ({
  photos = [],
  schemas = [],
  locationType = null,
  characteristics = {},
}) => {
  const landscapeItems = useMemo(
    () => landscape.filter(item => characteristics?.landscape?.includes(item?.value)),
    [characteristics?.landscape],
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
          label: 'Вместимость',
          value: 'capacity',
          number: characteristics?.objectTypeRaw.number,
        },
      ].filter(
        item =>
          characteristics?.objectTypeRaw[item.value] === 'true' ||
          (item.value === 'capacity' && characteristics?.objectTypeRaw.number),
      );
    }

    if (locationType === LocationTypes.REST) {
      return [
        ...OBJECT_TYPE_REST_CHARACTERISTICS,
        {
          label: 'Вместимость',
          value: 'capacity',
          number: characteristics?.objectTypeRaw.number,
        },
      ].filter(
        item =>
          characteristics?.objectTypeRaw[item.value] === 'true' ||
          (item.value === 'capacity' && characteristics?.objectTypeRaw.number),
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
            characteristics.facilitiesRaw?.some(facility => facility.name === item.value),
          )
        : locationType === LocationTypes.REST
          ? getFacilityItemsRest(
              characteristics?.facilitiesRaw?.find(facility => facility.name === 'bed')?.number,
            ).filter(item =>
              characteristics?.facilitiesRaw?.some(facility => facility.name === item.value),
            )
          : [],
    [locationType, characteristics?.facilitiesRaw],
  );

  const fishingTypeItem = useMemo(
    () =>
      locationType === LocationTypes.FISHING && characteristics?.fishing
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

  console.log(characteristics);

  return (
    <div style={{ paddingBottom: px(80), width: '100%' }}>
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
          {characteristics?.landscape?.length > 0 ? (
            <FieldGroupView title="Ландшафт" items={landscapeItems} scrollDisable />
          ) : null}
          {objectTypeItems.length > 0 ? (
            <FieldGroupView title="Тип объекта" items={objectTypeItems} scrollDisable />
          ) : null}
          {aquazoneItems?.length > 0 ? (
            <FieldGroupView title="Аквазона" items={aquazoneItems} scrollDisable />
          ) : null}
          {recreationalServicesItems?.length > 0 ? (
            <FieldGroupView title="Для отдыха" items={recreationalServicesItems} scrollDisable />
          ) : null}
          {facilitiesItems?.length > 0 ? (
            <FieldGroupView title="Удобства в объекте" items={facilitiesItems} scrollDisable />
          ) : null}
          {fishingTypeItem?.length ? (
            <FieldGroupView
              radio
              title="Рыбалка"
              items={fishingTypeItem}
              separatorForRadio={false}
            />
          ) : null}
          {disciplineItems?.length > 0 ? (
            <FieldGroupView title="Дисциплина" items={disciplineItems} scrollDisable />
          ) : null}
          {directionItems?.length > 0 ? (
            <FieldGroupView title="Направление" items={disciplineItems} scrollDisable />
          ) : null}
          {additionalConditionsItems?.length > 0 ? (
            <FieldGroupView title="Доп. условия" items={additionalConditionsItems} scrollDisable />
          ) : null}
          {fishTypeItems?.length > 0 ? (
            <FieldGroupView title="Виды рыб" items={fishTypeItems} scrollDisable />
          ) : null}

          {characteristics?.objectDescription?.length > 0 ? (
            <div style={{ padding: 0 }}>
              <p
                className="container text-white"
                style={{
                  marginBottom: px(1),
                  fontSize: px(32),
                  lineHeight: px(43),
                  paddingLeft: 0,
                }}
              >
                Описание
              </p>
              <p
                className="container text-white"
                style={{ padding: 0, fontSize: px(15), lineHeight: px(20), fontWeight: 'lighter' }}
              >
                {characteristics?.objectDescription}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
};
export default BookingCharacteristics;
