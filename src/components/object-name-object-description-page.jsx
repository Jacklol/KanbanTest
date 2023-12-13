import React from 'react';
import { px } from '../constants/Px';
import { objectDescriptionPageTextareaSizes } from '../constants/Component';
import ObjectDescriptionTextarea from './object-description-textarea';

export const ObjectNameObjectDescriptionPage = ({inputsData,setInputsData}) => {
  return (
    <>
      <p
        style={{
          fontSize: px(32),
          lineHeight: px(32),
        }}
        className={`font-light `}
      >
        Название. Фото. Описание объекта
      </p>
      <p className='font-normal' style={{ fontSize: px(15), lineHeight: px(20) }}>
        Работа с сервисом будет возможна, если Вы заполните все формы
      </p>

      <ObjectDescriptionTextarea
        objectStyles={objectDescriptionPageTextareaSizes[0]}
        value={inputsData.objectName}
        setValue={(e) => setInputsData({ ...inputsData, objectName: e.target.value })}
      />

      <ObjectDescriptionTextarea
        objectStyles={objectDescriptionPageTextareaSizes[1]}
        value={inputsData.objectDescription}
        setValue={(e) => setInputsData({ ...inputsData, objectDescription: e.target.value })}
      />
    </>
  );
};

export default ObjectNameObjectDescriptionPage;