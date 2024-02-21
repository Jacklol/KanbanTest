import {
  default as sliderImage1,
  default as sliderImage2,
  default as sliderImage3,
  default as sliderImage4,
} from '@assets/images/slider/1.png';
import React from 'react';

import { px } from '../constants/Px/index';
import Banner from './banner';
import { Modal } from './portals';
import Slider from './slider';

export const RegistrationCardModal = ({ show, onClose, title, profile }) => {
  const data = [
    { id: 1, title: 'Рекомендации', info: ['ID: 12643784', 'ID: 12643784'] },
    { id: 2, title: 'Спортивная команда', info: 'Газмяс или ID: 12643784' },
    { id: 3, title: 'Спортивный клуб', info: 'Вперпед или ID: 12643784' },
    { id: 4, title: 'Книжка спортсмена', info: 'Вперпед или ID: 12643784' },
    { id: 5, title: 'Клубная карта', info: ['0000000000000000', 'Classic'] },
  ];

  return (
    <Modal show={show} onClose={onClose} title={title}>
      <div className="container">
        {/* <div
          className="search"
          style={{
            paddingLeft: px(0),
            paddingRight: px(0),
            marginRight: px(-3),
          }}
        >
          <div
            className="flex-column flex outline-white"
            style={{
              paddingBottom: px(20),
            }}
          >
            <p
              className="font-light"
              style={{
                paddingTop: px(22),
                paddingBottom: px(12),
                fontSize: px(20),
                lineHeight: px(26),
                marginLeft: px(50),
              }}
            >
              Регистрационная карта
            </p>
            <div>
              <Slider
                images={[
                  { type: 'image', src: sliderImage1 },
                  { type: 'image', src: sliderImage2 },
                  { type: 'image', src: sliderImage3 },
                  { type: 'image', src: sliderImage4 },
                ]}
                sliderInRegistrationCard
              />
            </div>
            <div
              className="flex-column flex  "
              style={{
                paddingLeft: px(15),
                paddingRight: px(15),
              }}
            >
              <p
                className="font-light"
                style={{
                  fontSize: px(32),
                  lineHeight: px(43),
                  paddingLeft: px(51),
                }}
              >
                Лариса Игра
              </p>
              <p
                className="font-normal"
                style={{
                  paddingBottom: px(20),
                  fontSize: px(20),
                  lineHeight: px(26),
                  paddingLeft: px(92),
                }}
              >
                ID: 12643784
              </p>

              <p
                className="font-light"
                style={{
                  paddingBottom: px(25),
                  fontSize: px(32),
                  lineHeight: px(43),
                }}
              >
                Гарантии
              </p>

              {data.map(item => (
                <div
                  className=" flex-column flex"
                  style={{
                    paddingBottom: item.id == [data.length] ? px(20) : px(24),
                  }}
                >
                  <p
                    className="font-normal"
                    style={{
                      fontSize: px(20),
                      lineHeight: px(26),
                    }}
                  >
                    {item.title}
                  </p>

                  {item.id == 1 ? (
                    item.info.map(element => (
                      <p
                        className="font-normal text-[#0a84fe]"
                        style={{
                          fontSize: px(15),
                          lineHeight: px(20),
                        }}
                      >
                        {element}
                      </p>
                    ))
                  ) : item.id == 5 ? (
                    <div
                      className="flex flex-row"
                      style={{
                        gap: px(40),
                      }}
                    >
                      {item.info.map(element => (
                        <p
                          className="font-normal text-[#0a84fe]"
                          style={{
                            fontSize: px(15),
                            lineHeight: px(20),
                          }}
                        >
                          {element}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <p
                      className="font-normal text-[#0a84fe]"
                      style={{
                        fontSize: px(15),
                        lineHeight: px(20),
                      }}
                    >
                      {item.info}
                    </p>
                  )}
                </div>
              ))}
            </div>
            <Banner />
          </div>
        </div> */}
      </div>
    </Modal>
  );
};
