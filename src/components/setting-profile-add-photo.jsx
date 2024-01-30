import React, { useState } from 'react';
import { px } from '../constants/Px';
import { Icon } from './Icon';
import {  TypesIcon } from '../types/TypesIcon';
import RoundedButton from './rounded-button';
import letter from '../assets/images/letter-i.jpg'
import  SettingProfileWhiteArrowSquare  from './setting-profile-white-arrow-square';
import SettingProfileBlackArrowSquare from './setting-profile-black-arrow-square';
import StyledGalleryFilters from './styled-gallery-filters';
import { Modal, useModal } from './portals';
import StyledDocs from './styled-docs';


export const SettingProfileAddPhoto = ({ withBgImage, images, setValues, single }) => {

  const buttonData=[
    {id:1,type:TypesIcon.CHECK, viewBox:'0 0 19.59 24.806',width:px(19.59),height:px(24.81),background:'#39ca1c'},
    {id:2},
    {id:3,type:TypesIcon.GALLERY, viewBox:'0 0 26.827 23.512',width:px(26.83),height:px(23.51),fill:'#0a84fe'},
    {id:4,type:TypesIcon.NUMBERONE, viewBox:'0 0 18 43',width:px(18),height:px(43),background:'#39ca1c'},
    {id:5,type:TypesIcon.SMALLBASKET, viewBox:'0 0 20.5 25.231',width:px(20.5),height:px(25.23),fill:'#ff0a0a'},
  ]

  const [addSlide, setAddSlide] = useState(false);

  const [temp, setTemp] = useState();

  const {
    isOpen: imageGalery,
    openModal: openImageGalery,
    closeModal: closeImageGalery,
  } = useModal();

  return (
    <div
      className={`${
        withBgImage ? 'bgImg bg-cover bg-no-repeat' : ''
      } relative border-[1px] border-solid border-[#0a84fe]  `}
      style={{
        height: px(290),
        marginBottom: withBgImage ? px(22.2) : px(27),
        marginRight: px(-15),
        marginLeft: px(-15),
      }}
    >
      {images ? (
        temp ? (
          <img src={temp} 
            style={{height: px(290), width: px(320) }}
          /> 
          ) : (
            single ? 
            <img src={`${process.env.REACT_APP_STATIC_URL}${images?.url}`}  // - will be changed
            style={{ height: px(290), width: px(320) }}
          /> :
          <img src={`${process.env.REACT_APP_STATIC_URL}${images[0]?.url}`}  // - will be changed
            style={{ height: px(290), width: px(320) }}
          />
        )
      ) : (
        <div />
      )}
      <RoundedButton
        bgShadow
        className="absolute"
        style={{ top: px(120), left: px(135), zIndex: 5 }}
      >
        <Icon
          onClick={openImageGalery}
          type={TypesIcon.PENSIL}
          viewBox="0 0 18.51 23.873"
          width={px(18.51)}
          height={px(23.873)}
          fill="#0A84FE"
        />
      </RoundedButton>

      <Modal isOpen={imageGalery} onClose={closeImageGalery}>
        <StyledDocs
          index={0}
          setAddSlide={setAddSlide}
          addSlide={addSlide}
          setUrl={setValues}
          setTemp={setTemp}
          /* setSave={setSave} */
          closeModal={closeImageGalery}
        />
      </Modal>
      {/* {withBgImage? <SettingProfileWhiteArrowSquare/>:<SettingProfileBlackArrowSquare/>} */}

      {/* <div
        className='flex flex-row absolute w-full justify-center items-center'
        style={{
          bottom: px(15),
          gap: px(10),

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
      </div> */}
    </div>
  );
};

export default SettingProfileAddPhoto;