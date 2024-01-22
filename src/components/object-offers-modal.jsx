import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { getLocations } from '../actions/location/thunks';
import offersBackground from '../assets/images/offers-bg.png';
import {
  filterObjectBathData,
  filterObjectData,
  filterObjectLandscapeData,
  filterObjectRestData,
  filterPlaceData,
  fishingFilterData,
} from '../constants/Component/index';
import { px } from '../constants/Px';
import { galleryObjectSelector } from '../selectors/get-event';
import { locationsSelector } from '../selectors/location';
import { TypesIcon } from '../types/TypesIcon';
import { DropdownList } from './dropdown-list';
import { Icon } from './Icon';
import { ObjectOffersCharacteristics } from './object-offers-characteristics';
import { ObjectOffersIcons } from './object-offers-icons';
import { ObjectOffersSectors } from './object-offers-sectors';
import { ObjectOffersTarifCards } from './object-offers-tarif-cards';
import { Slider } from './slider';

export const ObjectOffersModal = ({
  sectors,
  activeLocation,
  setActiveLocation,
  activeTarifIndex,
  icons,
  setShowSearch,
  event,
  locations,
}) => {
  const gallery = useSelector(galleryObjectSelector);
  const characteristicsItems = useState([
    ...filterPlaceData,
    ...filterObjectData,
    ...fishingFilterData,
  ]);

  return (
    <div
      style={{
        overflowY: 'auto',
        height: '100%',
        paddingBottom: px(80),
        backgroundColor: '#000000',
      }}
    >
      <div className="relative">
        <img
          src={offersBackground}
          alt="offers-background"
          className="z-1 absolute left-0 top-0 h-full w-full"
        />
        <div className="z-2 relative w-full" style={{ paddingTop: px(11), paddingBottom: px(15) }}>
          <div
            className="flex-end relative flex w-full justify-end"
            style={{
              paddingRight: px(15),
              paddingLeft: px(15),
              paddingBottom: px(7.13),
              height: px(39),
            }}
          >
            <div className="text-[#0A84FE]" style={{ paddingTop: px(15), marginRight: px(39.53) }}>
              <Icon
                type={TypesIcon.EYEOPEN}
                width={px(26.47)}
                height={px(16.87)}
                viewBox="0 0 26.47 16.87"
              />
            </div>
            <div style={{ marginRight: px(42.5) }}>
              <Icon
                fill="#707070"
                type={TypesIcon.SEVEN}
                width={px(24.5)}
                height={px(29)}
                viewBox="0 0 24.5 29"
              />
            </div>
            <div className="text-[#707070]" style={{ marginTop: px(6) }}>
              <Icon
                type={TypesIcon.FILTER}
                width={px(25)}
                height={px(23.61)}
                viewBox="0 0 25 23.61"
              />
            </div>
          </div>
          <div style={{ paddingBottom: px(10), paddingRight: px(15), paddingLeft: px(15) }}>
            <DropdownList
              setActiveIndex={setActiveLocation}
              index={activeLocation}
              objectDropdownList={locations}
              light
            />
          </div>
          <ObjectOffersSectors sectors={sectors} />
          <div className="" style={{ paddingTop: px(10), paddingBottom: px(20) }}>
            <ObjectOffersIcons icons={icons} />
          </div>
          <ObjectOffersTarifCards activeTarifIndex={activeTarifIndex} />
        </div>
      </div>
      <div>
        <div
          className="relative flex w-full flex-col items-center justify-center"
          style={{
            paddingTop: px(5),
            paddingRight: px(15),
            paddingLeft: px(15),
          }}
        >
          <div className="text-[#0A84FE]" style={{ padding: px(17) }}>
            <Icon
              type={TypesIcon.EYEOPEN}
              width={px(26.47)}
              height={px(16.87)}
              viewBox="0 0 26.47 16.87"
            />
          </div>
          <div className="flex w-full flex-col items-center justify-center" style={{ gap: px(5) }}>
            <h4 className="font-[600] text-white">Москоу Кантри Клаб</h4>
            <p
              className="text-center font-[300] text-white"
              style={{ marginBottom: px(5), fontSize: px(10), lineHeight: px(13) }}
            >
              Россия, Московская область, городской округ Красногорск, рабочий поселок Нахабино, ул.
              Международная
            </p>
            <h4 className="uppercase text-white">Корт большой</h4>
            <p
              className="font-[400] text-[#39ca1c]"
              style={{ fontSize: px(15), lineHeight: px(20) }}
            >
              Сектор 63C, навес
            </p>
          </div>
        </div>
        <div style={{ paddingTop: px(20) }}>
          <p
            className="container text-white"
            style={{
              marginBottom: px(9),
              fontSize: px(32),
              lineHeight: px(43),
            }}
          >
            Фото. Видео
          </p>
          <Slider
            images={gallery?.map(image => ({ type: 'image', src: image.src }))}
            setShowSearch={setShowSearch}
            sliderInRegistrationCard
          />
        </div>
        <div style={{ paddingTop: px(20) }}>
          <p
            className="container text-white"
            style={{
              marginBottom: px(9),
              fontSize: px(32),
              lineHeight: px(43),
            }}
          >
            На схеме
          </p>
          <Slider
            images={gallery?.map(image => ({ type: 'image', src: image.src }))}
            setShowSearch={setShowSearch}
            sliderInRegistrationCard
          />
        </div>
        <div style={{ paddingTop: px(20) }}>
          <p
            className="container text-white"
            style={{
              marginBottom: px(9),
              fontSize: px(32),
              lineHeight: px(43),
            }}
          >
            Характеристики
          </p>
          <ObjectOffersCharacteristics characteristicsItems={characteristicsItems} />
        </div>
        <div style={{ paddingTop: px(20) }}>
          <p
            className="container text-[#ffffff]"
            style={{
              marginBottom: px(9),
              fontSize: px(32),
              lineHeight: px(43),
            }}
          >
            Описание
          </p>
          <p className="container text-[#ffffff]">
            Долго происходил заезд. Не так вкусно готовили в этот раз. При заселении были не
            достаточно любезны. Долго происходил заезд.
          </p>
        </div>
      </div>
    </div>
  );
};
export default ObjectOffersModal;
