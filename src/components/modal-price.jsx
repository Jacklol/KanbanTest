import React, { useContext } from 'react';

import { priceMenuData } from '../constants/Component';
import { priceModalSectors, tarifCardValues } from '../constants/Component/price-modal';
import { px } from '../constants/Px';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { Dropdown } from './dropdown';
import { Icon } from './Icon';
import { ModalHeader } from './modal-header';
import { Sector } from './sector';
import { StateContext } from './state-provider';
import { TarifCard } from './tarif-card';

export const ModalPrice = ({
  modalId,
  header,
  checkPrice,
  isCheckedPrice,
  checkCard,
  isChecked,
  dropdownTitle,
  onClick,
  buttonTitle,
  pickerDate,
  openPicker,
  selectedOption,
  handleOptionChange,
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

        <p
          style={{ fontSize: px(32), lineHeight: px(43), paddingTop: px(20) }}
          className="font-light"
        >
          A
        </p>
        <div
          style={{
            gap: px(10),
            paddingTop: px(10),
            paddingBottom: px(20),
          }}
          className="flex flex-wrap"
        >
          {priceModalSectors?.map(item => (
            <Sector
              key={item?.id}
              sectorNumber={item?.sectorNumber}
              discount={item?.discount}
              type={item?.type}
              price={item?.price}
            />
          ))}
        </div>
        <div
          style={{
            gap: px(10),
          }}
          className="flex flex-wrap"
        />
        <div className="flex items-center justify-between">
          <p style={{ fontSize: px(32), lineHeight: px(43) }} className="font-light">
            Тарифы
          </p>
          <p
            style={{ fontSize: px(15), lineHeight: px(20) }}
            className="cursor-pointer font-normal text-[#0A84FE]"
          >
            скрыть
          </p>
        </div>

        <p
          style={{ fontSize: px(15), lineHeight: px(20) }}
          className=" whitespace-pre-wrap font-normal"
        >
          {`Выберите периоды. Установите\nцены и условия:`}
        </p>
        <div
          style={{
            paddingBottom: px(20),
            paddingTop: px(20),
          }}
          className="flex items-center justify-between"
        >
          <div />
          <div>
            <TarifCard price="2500" time="09:00" endTime="10:00" typeTime="ДЕНЬ" />
          </div>
          <Checkbox
            margin
            checked
            onChange={e => handleOptionChange(e)}
            style={{
              margin: '0px',
            }}
          />
        </div>
        <div
          className="flex flex-col"
          style={{
            gap: px(10),
          }}
        >
          <div>
            <p style={{ fontSize: px(20), lineHeight: px(26) }} className="font-normal">
              Период
            </p>
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
              Указать время работы
            </p>
          </div>
          <div
            style={{
              gap: px(36),
            }}
            className="flex "
          >
            <div style={{ gap: px(13) }} className="flex flex-col ">
              <div>
                <p
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                  className="font-normal opacity-50"
                >
                  Начало периода
                </p>
                <p
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                  className="font-normal opacity-50"
                >
                  Время
                </p>
              </div>
              <div>
                <div
                  onClick={() => {
                    openPicker(2);
                  }}
                  onKeyDown={() => {
                    openPicker(2);
                  }}
                  style={{ fontSize: px(20), lineHeight: px(26) }}
                >
                  06:00
                </div>
                <hr
                  className="text-black opacity-30"
                  style={{
                    marginTop: px(4),
                    width: px(50),
                  }}
                />
              </div>
            </div>
            <div style={{ gap: px(13) }} className="flex flex-col ">
              <div>
                <p
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                  className="font-normal opacity-50"
                >
                  Конец периода
                </p>
                <p
                  style={{ fontSize: px(15), lineHeight: px(20) }}
                  className="font-normal opacity-50"
                >
                  Время
                </p>
              </div>
              <div
                onClick={() => {
                  openPicker(1);
                }}
                onKeyDown={() => {
                  openPicker(1);
                }}
              >
                <p style={{ fontSize: px(20), lineHeight: px(26) }}>19:00</p>
                <hr
                  className="text-black opacity-30"
                  style={{
                    marginTop: px(4),
                    width: px(50),
                  }}
                />
              </div>
            </div>
          </div>
        </div>
        <div
          style={{
            gap: px(20),
            marginTop: px(40),
          }}
          className="flex flex-col"
        >
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className="font-normal"
          >
            Тариф для 1-го гостя
          </p>
          <div className="flex items-center justify-between">
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
              Поймал - отпусти
            </p>
            <div>Чекбокс</div>
            <div
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              0
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
              Без нормы вылова
            </p>
            <div>Чекбокс</div>
            <div
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              0
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
              С нормой вылова
            </p>
            <div>Чекбокс</div>
            <div
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              0
            </div>
          </div>
          <div className="flex items-center justify-between">
            <p style={{ fontSize: px(15), lineHeight: px(20) }} className="font-normal">
              Помощник (1 чел.)
            </p>
            <div>Чекбокс</div>
            <div
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              0
            </div>
          </div>
          <div
            onClick={() => {}}
            onKeyDown={() => {}}
            className="flex flex-row items-center justify-between"
          >
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              Стоимость аренды
            </p>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              2500
            </p>
          </div>
          <div
            onClick={() => {}}
            onKeyDown={() => {}}
            className="flex flex-row items-center justify-between"
          >
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              Стоимость залога
            </p>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              20%
            </p>
          </div>
          <div
            onClick={() => {}}
            onKeyDown={() => {}}
            className="flex flex-row items-center justify-between"
          >
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              Наценка на выходные
            </p>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              20%
            </p>
          </div>
          <div
            onClick={() => {}}
            onKeyDown={() => {}}
            className="flex flex-row items-center justify-between"
          >
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
              }}
            >
              Штраф за поздний выезд (1 час)
            </p>
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(26),
              }}
            >
              700
            </p>
          </div>
        </div>
        <div
          style={{
            paddingTop: px(20),
            paddingBottom: px(13.7),
          }}
        >
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-normal opacity-50"
          >
            Предельное время позднего выезда
          </p>
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
            }}
            className="font-normal opacity-50"
          >
            Период
          </p>
        </div>

        <div
          style={{
            fontSize: px(20),
            lineHeight: px(26),
            paddingBottom: px(5),
          }}
          className="inline-block border-b-[1px] border-solid border-black border-opacity-30"
          onClick={() => {
            openPicker(6);
          }}
          onKeyDown={() => {
            openPicker(6);
          }}
        >
          2 часа
        </div>
        <div style={{ gap: px(20) }} className="flex flex-col">
          {tarifCardValues?.map(item => (
            <div key={item?.id} className="flex items-center justify-between">
              <div />
              <TarifCard
                price={item?.price}
                time={item?.time}
                endTime={item?.endTime}
                typeTime={item?.typeTime}
              />
              <Checkbox
                margin
                checked={selectedOption === item?.value}
                value={item?.value}
                onChange={e => handleOptionChange(e)}
                style={{
                  margin: '0px',
                }}
              />
            </div>
          ))}
        </div>

        {buttonTitle && (
          <div>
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
