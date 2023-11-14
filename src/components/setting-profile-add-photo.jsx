import React from 'react';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import {  TypesIcon } from '../types/TypesIcon';
import RoundedButton from './rounded-button';
import letter from '../assets/images/letter-i.jpg'
import  SettingProfileWhiteArrowSquare  from './setting-profile-white-arrow-square';
import SettingProfileBlackArrowSquare from './setting-profile-black-arrow-square';


export const SettingProfileAddPhoto = ({withBgImage}) => {

  const buttonData=[
    {id:1,type:TypesIcon.CHECK, viewBox:'0 0 19.59 24.806',width:px(19.59),height:px(24.81),background:'#39ca1c'},
    {id:2},
    {id:3,type:TypesIcon.GALLERY, viewBox:'0 0 26.827 23.512',width:px(26.83),height:px(23.51),fill:'#0a84fe'},
    {id:4,type:TypesIcon.NUMBERONE, viewBox:'0 0 18 43',width:px(18),height:px(43),background:'#39ca1c'},
    {id:5,type:TypesIcon.SMALLBASKET, viewBox:'0 0 20.5 25.231',width:px(20.5),height:px(25.23),fill:'#ff0a0a'},
  ]

  return (

    <div
      className={`${withBgImage?'bgImg bg-no-repeat bg-cover':''} border-solid border-[#0a84fe] border-[1px] relative `}
      style={{
        height: px(290),
        marginLeft: px(-15),
        marginRight: px(-15),
        marginBottom: px(27),
      }}
    >
      {withBgImage? <SettingProfileWhiteArrowSquare/>:<SettingProfileBlackArrowSquare/>}

      <div
        className='flex flex-row absolute'
        style={{
          bottom: px(15),
          gap: px(10),
          paddingRight: px(15),
          paddingLeft: px(15),
        }}
      >
        {buttonData.map((item)=>(
          <RoundedButton bgColor={item.background} bgShadow
            className={`flex justify-center items-center relative`}
            style={{
              width: px(50),
              height: px(50),
            }}
          >
            {item.id == 2? <div  style={{
                paddingLeft:px(17),
              paddingRight:px(21)
              }}><img src={letter}  alt='i'/></div>:
              <Icon
                type={item.type}
                viewBox={item.viewBox}
                width={item.width}
                height={item.height}
                fill={item.fill}

              />}

          </RoundedButton>
        ))}
      </div>
    </div>
  );
};

export default SettingProfileAddPhoto;