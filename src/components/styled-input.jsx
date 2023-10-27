import React, { useState } from 'react';
import { px } from '../constants/Px';

export const StyledInput = () => {

  const [isFocus, setIsFocus]=useState(false)

  const [value,setValue]=useState('')

  return (
    <div className={`border-solid  border-black border-opacity-30 flex flex-column ${isFocus || value?'border-0':'border-[1px]'}`} style={{
      width:`${px(290)}`,
      height:`${px(60)}`,
      padding:`${px(4)} 0 ${px(4)} ${px(18)} `,
    }}>
      <p className='text-black opacity-30' style={{
        lineHeight:`${px(26)}`,
        fontSize:`${px(20)}`,
      }}>title</p>
      <input value={value} onChange={(e)=>setValue(e.target.value)} style={{
        lineHeight:`${px(26)}`,
        fontSize:`${px(20)}`,
        width:`${px(135)}`,
        height:`${px(26)}`,
      }} className='focus:outline-0 placeholder:text-black placeholder:opacity-30'  placeholder='XX XXXXXXX' onFocus={()=>setIsFocus(true)} onBlur={()=>setIsFocus(false)}/>

    </div>
  );
};

export default StyledInput;