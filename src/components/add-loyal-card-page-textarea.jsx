import React from 'react';
import { px } from '../constants/Px';

export const AddLoyalCardPageTextarea = () => {
  return (
    <textarea placeholder='Вставьте текст или напишите... ' className=' focus:outline-none outline-none resize-none border-solid border-black border-b-[0px] border-opacity-30 border-[1px] w-full' style={{
      height:px(140),
      marginTop:px(2),
      marginBottom:px(-22),
      paddingLeft:px(18),
      paddingTop:px(4),
      fontSize: px(20),
      lineHeight: px(26),

    }}/>
  );
};

export default AddLoyalCardPageTextarea;