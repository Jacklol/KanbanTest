import React, { useContext } from 'react';

import { priceMenuData } from '../constants/Component';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { Dropdown } from './dropdown';
import { Icon } from './Icon';
import { ModalHeader } from './modal-header';
import { StateContext } from './state-provider';

export const ModalPrice = ({
  header,
  checkPrice,
  isCheckedPrice,
  checkCard,
  isChecked,
  dropdownTitle,
  onClick,
  buttonTitle,
}) => {
  const { dragControls } = useContext(StateContext);
  return (
    <div style={{ paddingBottom: px(80) }}>
      <div
        style={{
          paddingBottom: px(10),
        }}
      >
        {header && <ModalHeader title={header} />}
      </div>
      <div
        style={{
          overflowY: 'auto',
          height: '100vh',
          maxHeight: '-webkit-fill-available',
          paddingRight: px(15),
          paddingLeft: px(15),
          paddingBottom: px(80),
        }}
      >
        <div className="flex" style={{ gap: px(10), marginBottom: px(20) }}>
          {priceMenuData.map(item => (
            <div
              key={item?.id}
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
                    key={elem}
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
                  checked={isChecked?.[item?.id]}
                />
              </div>
            </div>
          ))}
        </div>
        <div style={{ gap: px(10), marginBottom: px(20) }} className="flex">
          {['Цена', 'Скидка', 'Акция'].map((element, index) => (
            <div
              key={element}
              onClick={() => checkPrice(index)}
              onKeyDown={() => checkPrice(index)}
              className={` ${
                isCheckedPrice?.[index] ? 'bg-[#212B35] text-[#0A84FE]' : 'text-[rgb(0,0,0,0.5)]'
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
                {isCheckedPrice?.[index] ? (
                  <Icon
                    type={TypesIcon.BLUEPRICE}
                    width={px(24)}
                    height={px(27)}
                    viewBox="0 0 24 27"
                  />
                ) : (
                  <Icon type={TypesIcon.PRICE} width={px(24)} height={px(27)} viewBox="0 0 24 27" />
                )}
              </div>

              <p className="font-normal" style={{ fontSize: px(20), lineHeight: px(26) }}>
                {element}
              </p>
            </div>
          ))}
        </div>
        {dropdownTitle && <Dropdown title={dropdownTitle} />}
        <div
          style={{
            paddingLeft: px(15),
            paddingRight: px(15),
          }}
          className="flex items-center justify-between"
        >
          <p style={{ fontSize: px(32), lineHeight: px(43) }} className="font-light">
            Тарифы
          </p>
          <p
            style={{ fontSize: px(15), lineHeight: px(20) }}
            className="font-normal text-[#0A84FE]"
          >
            показать
          </p>
        </div>

        <p>Выберите периоды. Установите цены и условия:</p>
        {buttonTitle && (
          <div
            style={{
              marginRight: px(15),
            }}
            className="w-full"
          >
            <Button
              className="w-full border-[1px] border-solid border-[#dddddd]"
              marginTop={10}
              height={60}
              borderRadius={0}
              onClick={onClick}
            >
              {buttonTitle}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModalPrice;
