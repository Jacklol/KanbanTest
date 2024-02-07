import React, { useEffect, useMemo, useState } from 'react';

import avatarPlaceholder from '../assets/images/avatar-placeholder.png';
import bannerPlaceholder from '../assets/images/banner-placeholder.png';
import qrCode from '../assets/images/qr-code.png';
import { titles } from '../constants/Component/cards-types';
import { px } from '../constants/Px';
import { CircleButton } from '../new-architecture/shared';
import { TypesIcon } from '../types/TypesIcon';
import { Button } from './button';
import { CardInformation } from './card-information';
import { FooterDropdown } from './footer-dropdown';
import { HeaderColorBack } from './header-colorback';

export const CardTypeViewModal = ({
  data,
  showCardTypeView,
  setShowCardTypeView,
  onClickButtonDelete,
  handleComponentClick,
  openDropdownIds,
  activeIndex,
}) => {
  const [showInfo, setShowInfo] = useState(false);
  useEffect(() => {
    showCardTypeView
      ? document.documentElement.classList.add('lock')
      : document.documentElement.classList.remove('lock');

    return () => document.documentElement.classList.remove('lock');
  }, [showCardTypeView]);
  console.log(data);
  const originalDate = new Date(data[activeIndex]?.card?.openUntill);
  const month = `0${originalDate.getMonth() + 1}`.slice(-2);
  const year = originalDate.getFullYear().toString().slice(-2);
  const formattedDate = `${month}/${year}`;
  const cardData = useMemo(
    () => [
      {
        id: 1,
        title: { label: 'Имя карты', fontSize: 15 },
        value: data?.[activeIndex]?.card?.name,
      },
      {
        id: 2,
        title: { label: 'Статус карты', fontSize: 15 },
        value: `${data?.[activeIndex]?.card?.cardDiscount || 0}%`,
      },
      {
        id: 3,
        title: { label: 'Срок действия', fontSize: 15 },
        value: `${data?.[activeIndex]?.card?.activeDate || 'Не указано'}`,
      },
      {
        id: 4,
        title: { label: 'Условия получения', fontSize: 15 },
        value: data?.[activeIndex]?.card?.receiptConditions,
      },
    ],
    [data],
  );

  return (
    <div className="fixed top-0 z-[21] h-full w-full max-w-[768px] bg-white">
      <div className="scrollable-container h-full">
        <div className="global-container">
          <div className="scrollable-container max-h-full">
            <HeaderColorBack onClick={() => setShowCardTypeView(false)} />
            <div className="container" style={{ paddingTop: px(10) }}>
              <div
                className=" flex flex-col overflow-hidden bg-white"
                style={{
                  boxShadow: '0px 6px 7.5px 0 #00000066',
                  borderRadius: px(10),
                  marginBottom: px(15),
                }}
              >
                <div
                  style={{ height: px(204), width: px(290), borderRadius: px(10) }}
                  className="relative overflow-hidden"
                >
                  <div className="absolute z-[2] flex h-full w-full items-center justify-center overflow-hidden">
                    <div
                      style={{
                        width: px(65),
                        height: px(65),
                        boxShadow: '0 4px 6px 0 #00000029',
                        borderRadius: px(10),
                        overflow: 'hidden',
                      }}
                    >
                      <img
                        src={data[activeIndex]?.card?.event || avatarPlaceholder}
                        alt="avatarImage"
                      />
                    </div>
                  </div>
                  <div className="absolute z-[2] h-full w-full">
                    <div className="relative h-full w-full">
                      <p
                        className="absolute font-[400] text-[#FA0202]"
                        style={{ fontSize: px(32), lineHeight: px(43), top: px(0), right: px(12) }}
                      >
                        {data[activeIndex]?.card?.cardDiscount}%
                      </p>
                      <div
                        className="absolute z-[2]"
                        style={{ bottom: px(10), left: px(20), width: px(250) }}
                      >
                        <h3
                          className="font-[400] uppercase text-white"
                          style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(5) }}
                        >
                          {data[activeIndex]?.card?.profile?.name || ''}
                        </h3>
                        <div className="flex w-full items-center justify-between">
                          <p
                            className="font-[400] text-white"
                            style={{ fontSize: px(20), lineHeight: px(26), paddingBottom: px(5) }}
                          >
                            {formattedDate || ''}
                          </p>
                          <p
                            className="font-[400] text-white"
                            style={{ fontSize: px(20), lineHeight: px(26) }}
                          >
                            {data[activeIndex]?.card?.cardType || ''}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <img
                    className="absolute z-[1] h-full w-full object-cover"
                    src={data[activeIndex]?.card?.image || bannerPlaceholder}
                    alt="card-type-view"
                  />
                </div>
                <div
                  className="relative flex flex-col items-center justify-center"
                  style={{ paddingTop: px(10), paddingBottom: px(10) }}
                >
                  <img src={qrCode} alt="qr-code" />
                  <p className="font-[400]" style={{ fontSize: px(15), lineHeight: px(20) }}>
                    {data[activeIndex]?.cardId}
                  </p>
                  <div className="absolute" style={{ right: px(10), bottom: px(10) }}>
                    <CircleButton
                      onClick={() => setShowInfo(!showInfo)}
                      icon={{
                        type: TypesIcon.ARROWTOP,
                        viewBox: '0 0 14 21',
                        width: px(14),
                        height: px(21),
                        className: `${showInfo ? '' : 'rotate-[180deg]'}`,
                      }}
                      className="text-[#0A84FE]"
                    />
                  </div>
                </div>
              </div>
            </div>
            {showInfo && (
              <div
                className=" footer__dropdowns "
                style={{
                  background: 'white',
                }}
              >
                <CardInformation key={data[activeIndex]} data={cardData} cardHolder />
                {['generalInformation', 'applicationScope', 'agreement', 'useTerms'].map(item => (
                  <FooterDropdown
                    handleComponentClick={() => handleComponentClick(item)}
                    key={item}
                    paddingTop={openDropdownIds.includes(item) ? 22 : 26}
                    labelFontSize={openDropdownIds.includes(item) ? 20 : 15}
                    labelLineHeight={openDropdownIds.includes(item) ? 26 : 20}
                    footerIcon
                    label={titles?.[item]}
                    color="#000"
                    optionsColorBlack
                    fill="black"
                    isBorderOpacity
                  >
                    <div
                      className="font-normal"
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                    >
                      {data[activeIndex]?.card?.[item]}
                    </div>
                  </FooterDropdown>
                ))}
                <FooterDropdown
                  handleComponentClick={() => handleComponentClick()}
                  key="info"
                  paddingTop={openDropdownIds.includes('info') ? 24 : 22}
                  labelFontSize={openDropdownIds.includes('info') ? 20 : 15}
                  labelLineHeight={openDropdownIds.includes('info') ? 26 : 20}
                  footerIcon
                  label="Обслуживание клиентов"
                  color="#000"
                  optionsColorBlack
                  fill="black"
                  isBorderOpacity
                >
                  <div>
                    <div className="flex flex-col items-start justify-start">
                      {data.map(item => (
                        <React.Fragment key={item?.id}>
                          {item?.card?.event?.EventContact?.mainPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.mainPhone}
                            </p>
                          )}
                          {item?.card?.event?.EventContact?.secondaryPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.secondaryPhone}
                            </p>
                          )}
                        </React.Fragment>
                      ))}
                    </div>
                    <p
                      style={{
                        fontSize: px(20),
                        lineHeight: px(26),
                      }}
                      className="font-normal"
                    >
                      {data?.map(item => (
                        <React.Fragment key={item?.id}>
                          {item?.card?.event?.EventContact?.mainPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.mainPhone}
                            </p>
                          )}
                          {item?.card?.event?.EventContact?.secondaryPhone && (
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              {item?.card?.event?.EventContact?.secondaryPhone}
                            </p>
                          )}
                        </React.Fragment>
                      ))}
                    </p>
                    {data?.map(
                      item =>
                        item?.card?.event?.EventContact?.mail && (
                          <div key={item?.id} className="flex items-center">
                            <p
                              style={{
                                fontSize: px(15),
                                lineHeight: px(20),
                                paddingRight: px(10),
                              }}
                              className="font-normal"
                            >
                              Email:
                            </p>
                            <p
                              style={{
                                fontSize: px(20),
                                lineHeight: px(26),
                              }}
                              className="font-normal text-[#0A84FE]"
                            >
                              <p
                                style={{
                                  fontSize: px(20),
                                  lineHeight: px(26),
                                }}
                                className="font-normal text-[#0A84FE]"
                              >
                                {item?.card?.event?.EventContact?.mail}
                              </p>
                            </p>
                          </div>
                        ),
                    )}
                  </div>
                </FooterDropdown>
                <Button
                  onClick={() => {
                    onClickButtonDelete(data?.id);
                    setShowCardTypeView(false);
                  }}
                  className="w-full"
                  height={60}
                  borderRadius={0}
                  marginTop={20}
                  marginBottom={20}
                  bgColor="#FA0303"
                  color="#ffffff"
                >
                  Удалить карту
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardTypeViewModal;
