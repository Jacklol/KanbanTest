import React from 'react';
import { px } from '../constants/Px';
import Button from './button';


export const CustomAlert = ({
  title,
  children,
  onClickButtonSubmit,
  onClickButtonClose,
  buttonLeftText,
  buttonRightText,
  single,
  hidden
}) => {
  return (
    <>
      <div
        className={`fixed top-0 left-0 right-0 bottom-0 flex justify-center items-center z-[100] `}
        onClick={onClickButtonClose}
        style={{
          background: 'rgba(0, 0, 0, 0.5)',
        }}
      >
        <div
          className='bg-[white] grid grid-rows-[3fr_1fr] '
          style={{
            width: px(290),
            height:px(184)
          }}
          onClick={(e) => e.stopPropagation()}
        >

            {title && (
              <p
                className='text-center font-[400] self-center'
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  padding: `${px(17)} ${px(30)} ${px(17)} ${px(30)}`,
                }}
              >
                {title}
              </p>
            )}
            {children}
          <div className='flex flex-row'>
            {buttonLeftText && (

              <Button bgColor="#FFFFFF"  color={'#000'} onClick={onClickButtonClose}  style={{padding: ` 0 ${px(15)}`,}} borderRadius={0} className='w-full border-solid border-[#dddddd] border-[1px] flex items-center justify-center cursor-pointer' >
                {buttonLeftText}
              </Button>
            )}
            {buttonRightText && (
              <Button bgColor="#FFFFFF" borderRadius={0} onClick={onClickButtonSubmit}  style={{padding: ` 0 ${px(15)}`,}}  color={single? '#0A84FE':'#000'} className='w-full border-solid border-[#dddddd] border-[1px] flex items-center justify-center cursor-pointer' >
                {buttonRightText}
              </Button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomAlert;
