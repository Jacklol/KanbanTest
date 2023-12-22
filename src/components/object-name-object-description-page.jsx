import React from 'react';
import { px } from '../constants/Px';
import { objectDescriptionPageTextareaSizes } from '../constants/Component';
import ObjectDescriptionTextarea from './object-description-textarea';

export const ObjectNameObjectDescriptionPage = ({inputsData,setInputsData,update}) => {

  const handleInputChange = (key, value) => {
    setInputsData((prevInputs) => ({
      ...prevInputs,
      [key]: value,
    }));
    update();
  };
  return (
    <div style={{paddingRight:px(15),paddingLeft:px(15)}}>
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
        setValue={handleInputChange}
        objectKey={'objectName'}
      />

      <ObjectDescriptionTextarea
        objectStyles={objectDescriptionPageTextareaSizes[1]}
        value={inputsData.objectDescription}
        setValue={handleInputChange}
        objectKey={'objectDescription'}
      />
    </div>
  );
};

export default ObjectNameObjectDescriptionPage;