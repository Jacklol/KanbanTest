/* eslint-disable sonarjs/no-duplicate-string */
/* eslint-disable no-shadow */
/* eslint-disable sonarjs/no-identical-functions */
import React, { useMemo, useState } from 'react';

import { ObjectDescriptionTextarea } from '../../../../../../../../../components';
import { StyledInput } from '../../../../../../../../../components/styled-input';
import {
  alphabet,
  assistantData,
  sectorData,
} from '../../../../../../../../../constants/Component/date-picker';
import { Button, DynamicImageSlider, Picker } from '../../../../../../../../shared';
import { CheckboxFieldGroup } from '../../../../../../../../shared/checkbox-field-group';
import { capitalizeFirstLetter, px } from '../../../../../../../../utils';
import { useUserProfile } from '../../../../../../../hooks';
import { numberStringToArray } from '../../../../../../helpers/sector.helpers';
import { Division } from '../division';

export const ServiceFields = () => {
  const {
    data: { sectorFields },
    setData: setUserProfile,
  } = useUserProfile();

  const [showNumberPicker, setShowNumberPicker] = useState(false);

  const setSectorFields = payload =>
    setUserProfile({
      sectorFields: {
        ...sectorFields,
        ...payload,
      },
    });

  const { type, number, photos, objectDescription, name, services } = sectorFields || {};

  const numberArray = useMemo(() => numberStringToArray(number), [number]);

  return (
    <Division type={type} open>
      <CheckboxFieldGroup
        multiple
        title="Услуги"
        items={[
          { label: 'Лодка', value: 'boatService' },
          { label: 'Снасти', value: 'snastiService' },
          { label: 'Прикормка', value: 'foodService' },
        ]}
        value={services}
        onChange={services => setSectorFields({ services })}
      />
      <div className="w-full" style={{ paddingTop: px(20) }}>
        <StyledInput
          isBorder
          onChange={({ target: { value: name } }) => setSectorFields({ name })}
          title="Название услуги"
          placeholder="XXXXXXXX"
          value={name}
        />
      </div>
      <div className="flex flex-row items-center" style={{ marginTop: px(-25) }}>
        <p
          className="font-normal"
          style={{ fontSize: px(20), lineHeight: px(26), marginRight: px(34) }}
        >
          Номер
        </p>
        <p
          aria-hidden
          onClick={() => {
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

      <div className="w-full">
        <p
          className="font-normal opacity-50"
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            paddingBottom: px(15),
          }}
        >
          Фото. Видео
        </p>
        <div>
          <DynamicImageSlider items={photos} onChange={photos => setSectorFields({ photos })} />
        </div>
      </div>

      <div className="w-full" style={{ paddingTop: px(20) }}>
        <p
          className="font-normal opacity-50"
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            paddingBottom: px(15),
          }}
        >
          Описание услуги
        </p>

        <ObjectDescriptionTextarea
          objectStyles={{
            height: 194,
            placeholder: 'Описание: с заглавной,  ….',
            paddingTop: 4,
            paddingLeft: 18,
            paddingRight: 18,
            bottom: 20,
          }}
          value={objectDescription}
          setValue={(_, objectDescription) =>
            setSectorFields({ objectDescription: capitalizeFirstLetter(objectDescription) })
          }
        />
        <div className="flex flex-row items-center justify-between">
          <Button
            fontSize={20}
            lineHeight={26}
            height={60}
            borderRadius={0}
            color="#000"
            bgColor="#fff"
            onClick={() => setSectorFields({ objectDescription: '' })}
          >
            Очистить
          </Button>
          <Button
            style={{ width: px(141) }}
            fontSize={20}
            lineHeight={26}
            height={60}
            borderRadius={0}
            color="#fff"
            onClick={
              () => {}
              // setSaveDescription({ ...saveDescription, saveFishingDescription: true })
            }
          >
            Сохранить
          </Button>
        </div>
      </div>
    </Division>
  );
};

export default ServiceFields;
