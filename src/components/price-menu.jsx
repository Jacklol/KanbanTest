import React, { useState } from 'react';
import { priceMenuData } from '../constants/Component';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import Checkbox from './checkbox';
import { Icon } from './Icon';

export const fishingData = ['МОСТИК', 'НАВЕС', 'ДОМИК', 'FREE ZONE', '...'];
export const restData = ['ОТЕЛЬ', 'КОТТЕДЖ', 'БЕСЕДКА', 'БАНЯ,САУНА', '...'];
export const serviceData = ['ЛОДКА', 'СНАСТИ', 'ПРИКОРМКА', 'ОБОРУДОВАНИЕ', '...'];

export const PriceMenu = () => {
  const [isChecked, setIsChecked] = useState({ 1: false, 2: false, 3: false });
  const [isCheckedPrice, setIsCheckedPrice] = useState({ 0: false, 1: false, 2: false });

  const checkPrice = index => {
    const updatedState = {};

    for (const key in isCheckedPrice) {
      updatedState[key] = key == index;
    }
    setIsCheckedPrice(updatedState);
  };

  const checkCard = id => {
    const updatedState = {};
    for (const key in isChecked) {
      updatedState[key] = key == id;
    }
    setIsChecked(updatedState);
  };

  return (
    <div className=" relative flex h-[100%] flex-row justify-center overflow-y-auto">
      <div
        style={{ paddingBottom: px(40) }}
        className="flex-column absolute  top-0 flex items-center justify-center"
      >
        <p
          className="font-light "
          style={{ fontSize: px(20), lineHeight: px(26), paddingTop: px(2), paddingBottom: px(22) }}
        >
          Цена. Скидка. Акции
        </p>
        <div style={{ paddingRight: px(15), paddingLeft: px(15) }}>
          <div className="flex flex-row " style={{ gap: px(10), marginBottom: px(20) }}>
            {priceMenuData.map(item => (
              <div
                className="relative bg-[#082341]"
                style={{ height: px(222), width: px(90), borderRadius: px(15) }}
              >
                <div
                  className="absolute flex w-full items-center justify-center"
                  style={{
                    top: px(20),
                  }}
                >
                  <Icon
                    type={item.iconType}
                    width={item.iconWidth}
                    height={item.iconHeight}
                    viewBox={item.viewBox}
                  />
                </div>

                <div
                  className="flex-column absolute flex w-full items-center justify-center "
                  style={{
                    top: px(76),
                  }}
                >
                  {item.subTitle.map(elem => (
                    <p
                      className="font-light text-white"
                      style={{ fontSize: px(10), lineHeight: px(13) }}
                    >
                      {elem}
                    </p>
                  ))}
                </div>

                <p
                  className="absolute w-full text-center font-normal text-white"
                  style={{
                    top: px(151),
                    fontSize: px(15),
                    lineHeight: px(20),
                  }}
                >
                  {item.title}
                </p>

                <div
                  className="absolute flex w-full flex-row items-center justify-center "
                  style={{
                    top: px(181),
                  }}
                >
                  <Checkbox
                    margin
                    onChange={() => checkCard(item?.id)}
                    checked={isChecked[item?.id]}
                  />
                </div>
              </div>
            ))}
          </div>
          <div style={{ gap: px(10), marginBottom: px(20) }} className="flex flex-row">
            {['Цена', 'Скидка', 'Акция'].map((element, index) => (
              <div
                onClick={() => checkPrice(index)}
                className={` ${
                  isCheckedPrice[index] ? 'bg-[#212B35] text-[#0A84FE]' : 'text-[rgb(0,0,0,0.5)]'
                } flex-column m-auto flex items-center justify-center border-[1px] border-solid border-[black]`}
                style={{
                  width: px(90),
                  height: px(90),
                  borderRadius: px(17),
                  paddingTop: px(15),
                  paddingBottom: px(15),
                  gap: px(9.16),
                }}
              >
                <div className="flex w-full items-center justify-center">
                  {isCheckedPrice[index] ? (
                    <Icon
                      type={TypesIcon.BLUEPRICE}
                      width={px(24)}
                      height={px(27)}
                      viewBox="0 0 24 27"
                    />
                  ) : (
                    <Icon
                      type={TypesIcon.PRICE}
                      width={px(24)}
                      height={px(27)}
                      viewBox="0 0 24 27"
                    />
                  )}
                </div>

                <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
                  {element}
                </p>
              </div>
            ))}
          </div>
          <p className="font-light" style={{ fontSize: px(32), lineHeight: px(43) }}>
            Фильтр
          </p>
          <p className="font-normal" style={{ fontSize: px(15), lineHeight: px(20) }}>
            Выбирайте категорию . Выделяйте один или несколько объектов нажатием. Создавайте условия
          </p>
        </div>
      </div>
    </div>
  );
};

export default PriceMenu;
