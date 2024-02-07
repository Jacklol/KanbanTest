import React, { useState } from 'react';

import { px } from '../constants/Px';

export const AddLoyalCardPageTextarea = () => {
  const [inputValue, setInputValue] = useState('');

  const handleInputChange = event => {
    const inputText = event.target.value;
    const capitalizedText = inputText.charAt(0).toUpperCase() + inputText.slice(1);
    setInputValue(capitalizedText);
  };

  return (
    <textarea
      placeholder="Вставьте текст или напишите... "
      className="w-full resize-none border-[1px] border-b-[0px] border-solid border-black border-opacity-30 outline-none focus:outline-none"
      style={{
        height: px(140),
        marginTop: px(2),
        marginBottom: px(-22),
        paddingLeft: px(18),
        paddingTop: px(4),
        fontSize: px(20),
        lineHeight: px(26),
      }}
      value={inputValue}
      onChange={handleInputChange}
    />
  );
};

export default AddLoyalCardPageTextarea;
