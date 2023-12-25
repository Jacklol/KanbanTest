import React from 'react';
import { px } from '../constants/Px';
import SettingProfileBlackArrowSquare from './setting-profile-black-arrow-square';
import qrCode from '../assets/images/qr-code.png'

export const AddLoyalCard = ({status,name,validity}) => {
  return (
    <div
      className='shadow-md'
      style={{
        height: px(360),
        margin:`${px(16)} ${px(15)} ${px(6)} ${px(15)}`,
        borderRadius: px(10),
      }}
    >
      <div
        className=' flex flex-column border-[#707070] border-solid border-[1px]  '
        style={{
          padding: `${px(0)} ${px(20)} ${px(10)} ${px(20)}`,
          borderRadius: px(10),
        }}
      >
        <div
          className='flex self-end font-normal text-[#fa0202]'
          style={{
            fontSize: px(32),
            lineHeight: px(43),
            marginRight: px(-8),
            paddingBottom: px(44),
          }}
        >
          {status}
        </div>

        <div
          className='flex flex-row items-center justify-between'
          style={{
            height: px(28),
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
        >
          <div
            className=' font-[100] flex justify-center items-center text-lg rounded-[50%] border-solid border-[1px] border-black border-opacity-30'
            style={{
              height: px(31),
              width: px(31),
              fontSize: px(40),
              lineHeight: px(48),
            }}
          >
            +
          </div>
          <div>
            <SettingProfileBlackArrowSquare noSearch />
          </div>

          <div
            className=' font-[100] flex justify-center items-center text-lg rounded-[50%] border-solid border-[1px] border-black border-opacity-30'
            style={{
              height: px(31),
              width: px(31),
              fontSize: px(40),
              lineHeight: px(48),
            }}
          >
            -
          </div>
        </div>

        <div
          style={{
            paddingTop: px(19),
          }}
          className='flex flex-row justify-between items-start'
        >
          <div
            className='flex flex-column justify-start'
            style={{
              gap: px(5),
            }}
          >
            <p
              className='font-light'
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              ИМЯ ВЛАДЕЛЬЦА
            </p>
            <p
              className='font-light'
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              {validity}
            </p>
          </div>
          <p
            className='font-light flex self-end'
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
          >
            {name}
          </p>
        </div>
      </div>

      <div  className='flex  items-center flex-column '>
        <div style={{
        marginTop:px(11)
      }}><img src={qrCode} alt='qr-code'/></div>
        <p style={{fontSize:px(15),lineHeight:px(20)}} className='font-normal'>000000000000</p></div>


    </div>
  );
};

export default AddLoyalCard;