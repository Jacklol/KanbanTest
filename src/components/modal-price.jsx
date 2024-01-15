import React, { useEffect } from 'react';
import { useLocation } from 'react-router';

import { priceModalSectors, tarifCardValues } from '../constants/Component/price-modal';
import { px } from '../constants/Px';
import { Button } from './button';
import { Checkbox } from './checkbox';
import { Dropdown } from './dropdown';
import { ObjectPriceDiscountAction } from './object-price-discount-action';
import { ObjectTypes } from './object-types';
import { Sector } from './sector';
import { TarifCard } from './tarif-card';
import { TarifInfo } from './tarif-info';

export const ModalPrice = ({
  dropdownTitle,
  onClick,
  buttonTitle,
  openPicker,
  selectedOption,
  handleOptionChange,
  pickerDate,
  drumData,
  type,
  handleTypeChange,
  priceDiscountAction,
  handlePriceDiscountActionChange,
}) => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <div style={{ paddingBottom: px(80) }}>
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
        <div
          style={{
            marginBottom: px(20),
          }}
        >
          <ObjectTypes type={type} handleTypeChange={handleTypeChange} />
        </div>
        <div
          style={{
            marginBottom: px(20),
          }}
        >
          <ObjectPriceDiscountAction
            priceDiscountAction={priceDiscountAction}
            handlePriceDiscountActionChange={handlePriceDiscountActionChange}
          />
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
            className="font-normal text-[#0A84FE]"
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
                    openPicker(0);
                  }}
                  onKeyDown={() => {
                    openPicker(0);
                  }}
                  style={{ fontSize: px(20), lineHeight: px(26) }}
                >
                  {pickerDate?.periodStart}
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
                <p style={{ fontSize: px(20), lineHeight: px(26) }}>{pickerDate?.periodEnd}</p>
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
            paddingTop: px(40),
          }}
        >
          <TarifInfo
            header="Тариф для 1-го гостя"
            openPicker={openPicker}
            pickerDate={pickerDate}
            drumData={drumData}
          />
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
