import React from 'react';
import { px } from '../constants/Px';

export const AddLoyalCardPageClientsService = () => {
  return (
    <div className='flex flex-column text-[#0a84fe] ' style={{marginTop:px(-10)}}>
      <p className='font-normal' style={{fontSize:px(20),lineHeight:px(26)}}>+7 800 5009000</p>
      <div className='flex flex-row items-center' style={{gap:px(10)}}>
        <p className='font-normal text-black' style={{fontSize:px(15),lineHeight:px(20)}}>Email</p>
        <p className='font-normal' style={{fontSize:px(20),lineHeight:px(26)}}>help@skolkovo.com</p>
      </div></div>
  );
};

export default AddLoyalCardPageClientsService;