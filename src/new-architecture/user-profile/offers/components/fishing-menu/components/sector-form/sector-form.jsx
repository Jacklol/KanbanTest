import React, { useEffect, useMemo, useState } from 'react';

import { deleteSection } from '../../../../../../../api/section';
import { Button } from '../../../../../../../components/button';
import {
  alphabet,
  assistantData,
  sectorData,
} from '../../../../../../../constants/Component/date-picker';
import { Picker, Popup } from '../../../../../../shared';
import { px } from '../../../../../../utils';
import { useUserProfile } from '../../../../../hooks';
import {
  mapFieldsToPayload,
  mapSectorToFields,
  numberStringToArray,
} from '../../../../helpers/sector.helpers';
import { propagateSector, sectorRequest } from '../../../../services/sector.service';
import { Sector } from '../sector';
import { CreateSimilar, FishingFields, Propagate, RestFields, ServiceFields } from './components';

export const SectorForm = ({ sector: defaultSector, onClose }) => {
  const {
    data: { sectorFields, selectedLocationId, locations },
    setData: setUserProfile,
    updateFunction: updateUserProfile,
    initialState: { sectorFields: defaultSectorFields },
  } = useUserProfile();

  const setSectorFields = fields =>
    setUserProfile({
      sectorFields: {
        ...sectorFields,
        ...fields,
      },
    });

  const [showNumberPicker, setShowNumberPicker] = useState();
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [creation, setCreation] = useState(!defaultSector);
  const [similar, setSimilar] = useState();
  const [loading, setLoading] = useState(false);

  const selectedLocation = useMemo(
    () => locations?.find(location => location.id === selectedLocationId),
    [JSON.stringify(locations), selectedLocationId],
  );

  const { number } = sectorFields || {};
  const { type: locationCategory } = selectedLocation;

  useEffect(() => {
    setSectorFields(mapSectorToFields(defaultSector));
  }, [defaultSector]);

  useEffect(() => {
    if (similar) setSectorFields(mapSectorToFields(similar));
  }, [similar]);

  useEffect(() => {
    if (defaultSector?.locationId !== selectedLocationId) {
      setCreation(true);
      setSectorFields(defaultSectorFields);
    }
  }, [defaultSector?.locationId, selectedLocationId]);

  const numberArray = useMemo(() => numberStringToArray(number), [number]);

  console.log('SECTOR FIELDS', sectorFields);

  console.log('DEFAULT SECTOR', defaultSector);

  return (
    <>
      <div
        className="flex justify-center"
        style={{
          marginTop: px(20),
          marginBottom: px(20),
        }}
      >
        <Sector sector={sectorFields} />
      </div>
      <p className="font-light" style={{ fontSize: px(32), lineHeight: px(43) }}>
        Фильтр
      </p>
      <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
        Создайте Условия и Описание
      </p>
      {locationCategory === 'FISHING' && (
        <div
          className="flex-column flex"
          style={{ marginTop: px(25), gap: px(15), marginBottom: px(37.9) }}
        >
          <div className="flex flex-row items-center justify-between">
            <p className="font-normal opacity-50" style={{ fontSize: px(20), lineHeight: px(26) }}>
              Сектор
            </p>
            {number !== defaultSectorFields?.number && (
              <p
                aria-hidden
                onClick={() => setSectorFields({ number: defaultSectorFields?.number })}
                className="cursor-pointer font-normal text-[#0A84FE]"
                style={{ fontSize: px(15), lineHeight: px(20) }}
              >
                Сбросить
              </p>
            )}
          </div>
          <div className="flex flex-row items-center">
            <p
              className="font-normal"
              style={{ fontSize: px(20), lineHeight: px(26), marginRight: px(34) }}
            >
              Номер
            </p>
            <p
              aria-hidden
              onClick={() => {
                // setDataPickerId(8);
                // setShow(true);
                setShowNumberPicker(true);
              }}
              className="cursor-pointer font-normal text-[#0A84FE]"
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              {number || 0}
            </p>
            <Picker
              singleItem
              title="Номер сектора"
              show={showNumberPicker}
              onClose={() => setShowNumberPicker(false)}
              data={{
                sectorShoreSide: sectorData?.sectorSide,
                sectorShoreNumber: assistantData?.assistant,
                sectorShoreLetter: alphabet?.letters,
              }}
              onChange={v =>
                setSectorFields({
                  number: [v.sectorShoreSide, v.sectorShoreNumber, v.sectorShoreLetter]?.filter(item => item !== '-')?.join(''),
                })
              }
              value={{
                sectorShoreSide: numberArray?.[0],
                sectorShoreNumber: numberArray?.[1],
                sectorShoreLetter: numberArray?.[2],
              }}
              button
              isLine
            />
          </div>
        </div>
      )}
      <div style={{ paddingBottom: px(20) }}>
        {locationCategory === 'FISHING' && <FishingFields />}
        {locationCategory === 'REST' && <RestFields />}
        {locationCategory === 'SERVICE' && <ServiceFields />}
      </div>

      {locationCategory === 'FISHING' && (
        <>
          <CreateSimilar onSubmit={v => setSimilar(v)} />
          <Propagate
            onSubmit={(from, to) =>
              mapFieldsToPayload(sectorFields).then(sector =>
                propagateSector(sector, selectedLocation, from, to)?.then(() =>
                  updateUserProfile()?.then(onClose),
                ),
              )
            }
          />
        </>
      )}

      <div style={{ marginTop: px(20), marginBottom: px(20) }}>
        <Button
          style={{ width: '100%' }}
          fontSize={20}
          lineHeight={26}
          height={60}
          borderRadius={0}
          disabled={loading}
          // onClick={sectorId ? updateData : sendData}
          onClick={() => {
            setLoading(true);
            sectorRequest(
              sectorFields,
              creation ? selectedLocation : undefined,
              creation ? undefined : defaultSector?.id,
            )
              ?.then(() => updateUserProfile()?.then(onClose))
              .finally(() => setLoading(false));
          }}
        >
          Сохранить
        </Button>
        <p
          aria-hidden
          className="w-full text-center font-normal text-[#FA0303]"
          style={{ fontSize: px(15), lineHeight: px(20), marginTop: px(20) }}
          onClick={() => setShowDeleteModal(true)}
        >
          Удалить
        </p>
      </div>
      {showDeleteModal && (
        <Popup
          onClose={() => setShowDeleteModal(false)}
          onSubmit={() =>
            creation
              ? onClose()
              : deleteSection(defaultSector?.id)?.then(() => updateUserProfile().then(onClose))
          }
          data={{
            title: 'Вы действительно хотите удалить',
            buttonLeftText: 'Нет',
            buttonRightText: 'Да',
          }}
        />
      )}
    </>
  );
};

export default SectorForm;
