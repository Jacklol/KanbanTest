import React from 'react';
import { px } from '../constants/Px';


export const CustomAlert = ({
  title,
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

          <div className='flex flex-row'>
            {buttonLeftText && (
              <button
                className='w-full border-solid border-[#dddddd] border-[1px] font-[400] bg-[#ffff] flex items-center justify-center cursor-pointer'
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  padding: ` 0 ${px(15)}`,
                  height: px(50),
                }}
                onClick={onClickButtonClose}
              >
                {buttonLeftText}
              </button>
            )}
            {buttonRightText && (
              <button
                className={`w-full ${single && 'text-[#0A84FE]'}  border-solid border-[#dddddd] border-[1px] font-[400] bg-[#ffff] flex items-center justify-center cursor-pointer`}
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  padding: ` 0 ${px(15)}`,
                  height: px(50),
                }}
                onClick={onClickButtonSubmit}
              >
                {buttonRightText}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default CustomAlert;
