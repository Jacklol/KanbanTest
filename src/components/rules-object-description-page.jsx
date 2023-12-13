import React from 'react';
import { objectDescriptionPageTextareaSizes } from '../constants/Component';
import ObjectDescriptionTitles from './object-description-titles';
import ObjectDescriptionTextarea from './object-description-textarea';

const RulesObjectDescriptionPage = ({inputsData,setInputsData}) => {
  return (
    <>
      <ObjectDescriptionTitles
        top={40}
        text={'Необходимые нормативы\nповедения на вашем объекте'}
        title={'Условия\nи правила'}
        titleLineHeight={32}
      />

      <ObjectDescriptionTextarea
        objectStyles={objectDescriptionPageTextareaSizes[2]}
        value={inputsData.objectRules}
        setValue={(e) => setInputsData({ ...inputsData, objectRules: e.target.value })}
      />
    </>
  );
};

export default RulesObjectDescriptionPage;