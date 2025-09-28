import { COLORS } from '@colors';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import React from 'react';

import { BlueBackground } from '@/new-architecture/booking/shared/blue-background';

import { Icon } from '../../../shared';
import { IconsTypes, SectorTypes, Tariffs } from '../../constants/types';
import { Header } from '../../shared/header';

export const Hints = () => (
  <main style={{ background: 'none' }}>
    <div style={{ position: 'fixed', top: 0, width: px(320), zIndex: 20 }}>
      <Header topMargin={0} topPadding={10} showHeaderTitle showLeftBackButton={false} />
    </div>
    <BlueBackground />
    <div
      style={{
        paddingTop: px(79),
        paddingBottom: px(60),
      }}
    >
      <div
        className="flex items-center justify-center text-[#FFF] opacity-50"
        style={{ marginBottom: px(27), gap: px(10) }}
      >
        <div>
          <Icon
            type={TypesIcon.SEVEN}
            viewBox="0 0 24.5 31"
            width={px(24.5)}
            height={px(31)}
            fill="#FFF"
          />
        </div>
        <p style={{ fontSize: px(32), lineHeight: px(43) }}>Подсказки</p>
      </div>
      <div
        className="grid"
        style={{
          padding: `${px(0)} ${px(15)} ${px(0)} ${px(15)}`,
          gridTemplateColumns: `${px(83)} ${px(83)} ${px(82)} ${px(42)}`,
          gridTemplateRows: `${px(125)} ${px(112)} ${px(92)}`,
          marginBottom: px(32),
        }}
      >
        {SectorTypes.map(item => (
          <div key={item.id}>
            <div
              className="flex items-center justify-center"
              style={{
                border: `${item.id === 9 ? '1px solid #0A84FE' : item.id === 7 || item.id === 8 ? 'none' : '1px solid #444444'}`,
                width: item.id === 9 ? px(55) : px(42),
                height: px(43),
                borderRadius: px(10),
                marginBottom: px(9),
                marginTop: item.id > 12 ? px(22) : 0,
              }}
            >
              {item.icon}
            </div>
            {item.title.map(row => (
              <p style={{ fontSize: px(10), lineHeight: px(14), color: COLORS.white }} key={row}>
                {row}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div style={{ padding: `${px(0)} ${px(23)} ${px(0)} ${px(15)}`, marginBottom: px(19) }}>
        {/* FIRST SECTOR */}
        <div
          className="flex items-center justify-between"
          style={{ gap: px(20), marginBottom: px(9) }}
        >
          <div
            style={{
              width: px(90),
              height: px(90),
              borderRadius: px(15),
              border: `${px(1)} solid ${COLORS.darkGrayVery}`,
              flexShrink: 0,
            }}
            className="relative"
          >
            <div
              style={{
                height: px(35),
                paddingLeft: px(5),
                paddingRight: px(5),
              }}
              className="flex justify-between "
            >
              <div className="flex items-end">
                <Icon
                  style={{ opacity: 0.5 }}
                  type={TypesIcon.SHORE}
                  width={px(31)}
                  height={px(29)}
                  viewBox="0 0 31 29"
                />
              </div>
              <p
                style={{
                  fontSize: px(32),
                  lineHeight: px(43),
                  paddingTop: px(0),
                }}
                className="font-normal text-[#FFFFFF] opacity-50"
              >
                {18}
              </p>
            </div>
            <div className="relative">
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
                className={`
              text-center
             font-normal text-[#FFFFFF] opacity-50`}
              >
                сектор
              </p>
            </div>

            <p
              style={{
                bottom: px(9),
                fontSize: px(20),
                lineHeight: px(26),
              }}
              className="absolute w-full text-center font-normal text-[#0A84FE]"
            >
              12470
            </p>
          </div>

          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              color: COLORS.white,
              opacity: 0.5,
              fontWeight: 400,
            }}
          >
            Сектор №18 с мостиком и итоговой стоимостью (синим цветом)
          </p>
        </div>
        {/* SECOND SECTOR */}
        <div className="flex items-center justify-between" style={{ gap: px(20) }}>
          <div
            style={{
              width: px(90),
              height: px(90),
              borderRadius: px(15),
              border: `${px(1)} solid ${COLORS.darkGrayVery}`,
              flexShrink: 0,
            }}
            className="relative"
          >
            <div
              style={{
                left: px(-5),
                top: px(-5),
              }}
              className="absolute "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={px(21.622)}
                height={px(23.801)}
                viewBox="0 0 21.622 23.801"
              >
                <g id="Group_3198" data-name="Group 3198" transform="translate(-236.309 -665.069)">
                  <g
                    id="Group_2650"
                    data-name="Group 2650"
                    transform="translate(925.674 429.009) rotate(90)"
                  >
                    <g id="insignia" transform="translate(236.06 689.366) rotate(-90)">
                      <path
                        id="Union_24"
                        data-name="Union 24"
                        d="M10.255,17.454,0,23.8V0H21.078V23.8Z"
                        transform="translate(0 0)"
                        fill="red"
                      />
                    </g>
                  </g>
                  <g
                    id="Личная_информация"
                    data-name="Личная информация"
                    transform="translate(82.93 425.979)"
                  >
                    <text
                      id="_20"
                      data-name="20"
                      transform="translate(155 252)"
                      fill="#fff"
                      fontSize={10}
                      fontFamily="Helvetica-Bold, Helvetica"
                      fontWeight="700"
                    >
                      <tspan x="0" y="0">
                        20
                      </tspan>
                    </text>
                    <text
                      id="_"
                      data-name="%"
                      transform="translate(166 252)"
                      fill="#fff"
                      fontSize={10}
                      fontFamily="Helvetica"
                    >
                      <tspan x="0" y="0">
                        %
                      </tspan>
                    </text>
                  </g>
                </g>
              </svg>
            </div>

            <div
              style={{
                height: px(35),
                paddingLeft: px(5),
                paddingRight: px(5),
              }}
              className="flex justify-between "
            >
              <div className="flex items-end">
                <Icon type={TypesIcon.CANOPY} width={px(31)} height={px(29)} viewBox="0 0 31 29" />
              </div>

              <p
                style={{
                  fontSize: px(32),
                  lineHeight: px(43),
                  paddingTop: px(0),
                }}
                className="font-normal text-[#FFFFFF] opacity-50"
              >
                {45}
              </p>
            </div>
            <div className="relative">
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
                className={`
              text-center
             font-normal text-[#FFFFFF] opacity-50`}
              >
                сектор
              </p>
            </div>

            <p
              style={{
                bottom: px(9),
                fontSize: px(20),
                lineHeight: px(26),
                color: '#FF0000',
              }}
              className="absolute w-full text-center font-normal text-[#0A84FE]"
            >
              9976
            </p>
          </div>

          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              color: COLORS.white,
              opacity: 0.5,
              fontWeight: 400,
            }}
          >
            Сектор №45 с навесом, шатром или зонтом Стоимость с учетом скидки 20%
          </p>
        </div>
      </div>
      <div
        className="flex flex-wrap items-center"
        style={{
          rowGap: px(20),
          columnGap: px(10),
          padding: `${px(0)} ${px(15)} ${px(0)} ${px(15)}`,
          marginBottom: px(19),
        }}
      >
        {Tariffs.map(tariff => (
          <React.Fragment key={tariff.id}>{tariff.tariffCard}</React.Fragment>
        ))}
      </div>
      <div
        style={{
          padding: `${px(0)} ${px(15)} ${px(0)} ${px(15)}`,
          marginBottom: px(19),
          rowGap: px(20),
        }}
        className="flex flex-wrap"
      >
        {/* one */}
        <div style={{ width: px(83), paddingRight: px(21) }}>
          <div
            style={{ width: px(41), height: px(38), marginBottom: px(9) }}
            className="flex items-end justify-center"
          >
            <Icon
              type={TypesIcon.CALENDAR_ONE}
              viewBox="0 0 11 34"
              width={px(11)}
              height={px(34)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            3 - го числа соревнования (мест нет)
          </p>
        </div>
        {/* two */}
        <div style={{ width: px(83), paddingRight: px(5) }}>
          <div
            style={{ width: px(41), height: px(38), marginBottom: px(9) }}
            className="flex items-end justify-center"
          >
            <Icon
              type={TypesIcon.CALENDAR_TWO}
              viewBox="0 0 38.001 38"
              width={px(38.001)}
              height={px(38)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            4 - го числа соревнования Свободно, заезд с 18:00
          </p>
        </div>
        {/* three */}
        <div style={{ width: px(82), paddingRight: px(5) }}>
          <div
            style={{ width: px(41), height: px(38), marginBottom: px(9) }}
            className="flex items-center justify-center"
          >
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(27),
                color: COLORS.white,
                opacity: '50%',
                fontWeight: 400,
              }}
            >
              5
            </p>
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Мест нет
          </p>
        </div>
        {/* four */}
        <div style={{ width: px(40) }}>
          <div
            style={{ width: px(41), height: px(38), marginBottom: px(9) }}
            className="flex items-center justify-center"
          >
            <p
              style={{
                fontSize: px(20),
                lineHeight: px(27),
                color: COLORS.white,
                fontWeight: 400,
              }}
            >
              6
            </p>
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Бронь доступна
          </p>
        </div>

        {/* five */}
        <div style={{ width: px(124), paddingRight: px(51) }}>
          <div
            style={{ width: px(41), height: px(38), marginBottom: px(9) }}
            className="flex items-end justify-center"
          >
            <Icon
              type={TypesIcon.CALENDAR_FIVE}
              viewBox="0 0 38 38.001"
              width={px(38)}
              height={px(38.001)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            ДЕНЬ (тариф) Заезд: с 06:00 Выезд: до 21:00
          </p>
        </div>
        {/* six */}
        <div style={{ width: px(84), paddingRight: px(11) }}>
          <div
            style={{
              width: px(69),
              height: px(38),
              marginBottom: px(9),
              paddingLeft: px(15),
              gap: px(6),
            }}
            className="flex items-end justify-center"
          >
            <Icon
              type={TypesIcon.CALENDAR_SIX}
              viewBox="0 0 23 33"
              width={px(23)}
              height={px(33)}
            />
            <Icon
              type={TypesIcon.CALENDAR_SIX_ADD}
              viewBox="0 0 24 33"
              width={px(23)}
              height={px(33)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            СУТКИ (тариф) Заезд: с 12:00 Выезд: до 12:00
          </p>
        </div>
        {/* seven */}
        <div style={{ width: px(42), paddingRight: px(3) }}>
          <div
            style={{
              width: px(35),
              height: px(38),
              marginBottom: px(9),
              paddingBottom: px(2),
            }}
            className="flex items-end justify-start"
          >
            <Icon
              type={TypesIcon.CALENDAR_SEVEN}
              viewBox="0 0 20 21"
              width={px(20)}
              height={px(21)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Вечер. Выезд: до 21:00
          </p>
        </div>
        {/* eight */}
        <div style={{ width: px(40) }}>
          <div
            style={{
              width: px(35),
              height: px(38),
              marginBottom: px(9),
              paddingBottom: px(2),
            }}
            className="flex items-end justify-start"
          >
            <Icon
              type={TypesIcon.CALENDAR_EIGHT}
              viewBox="0 0 20 21"
              width={px(20)}
              height={px(21)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Вечер.
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            c 18:00 до 21:00
          </p>
        </div>

        {/* nine */}
        <div style={{ width: px(124), paddingRight: px(50) }}>
          <div
            style={{
              width: px(71),
              height: px(38),
              marginBottom: px(9),
              gap: px(16),
            }}
            className="flex items-end justify-start"
          >
            <Icon
              type={TypesIcon.CALENDAR_NINE}
              viewBox="0 0 24 34"
              width={px(24)}
              height={px(34)}
            />
            <Icon
              type={TypesIcon.CALENDAR_NINE_ADD}
              viewBox="0 0 26 32"
              width={px(26)}
              height={px(32)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            НОЧЬ (тариф) Заезд: с 18:00 Выезд: до 09:00
          </p>
        </div>
        {/* ten */}
        <div style={{ width: px(84), paddingRight: px(27) }}>
          <div
            style={{
              width: px(69),
              height: px(38),
              marginBottom: px(9),
              gap: px(6),
            }}
            className="flex items-start justify-start"
          >
            <Icon
              type={TypesIcon.CALENDAR_TEN}
              viewBox="0 0 21 20"
              width={px(21)}
              height={px(20)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            День. Выезд: 09:00 - 12:00
          </p>
        </div>
        {/* eleven */}
        <div style={{ width: px(42), paddingRight: px(6) }}>
          <div
            style={{
              width: px(35),
              height: px(38),
              marginBottom: px(9),
              paddingBottom: px(2),
            }}
            className="flex items-start justify-start"
          >
            <Icon
              type={TypesIcon.CALENDAR_ELEVEN}
              viewBox="0 0 20 21"
              width={px(20)}
              height={px(21)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            День. Заезд: с 09:00
          </p>
        </div>
        {/* twelve */}
        <div style={{ width: px(40) }}>
          <div
            style={{
              width: px(35),
              height: px(38),
              marginBottom: px(9),
              paddingBottom: px(2),
            }}
            className="flex items-start justify-start"
          >
            <Icon
              type={TypesIcon.CALENDAR_TWELVE}
              viewBox="0 0 18 18"
              width={px(18)}
              height={px(18)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            День.
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            c 09:00 до 12:00
          </p>
        </div>
      </div>

      <div
        className="grid"
        style={{
          padding: `${px(0)} ${px(14)} ${px(0)} ${px(15)}`,
          gridTemplateColumns: `${px(120)} ${px(88)} ${px(83)}`,
          rowGap: px(21),
          marginBottom: px(19),
        }}
      >
        {IconsTypes.map(icon => (
          <div
            key={icon.id}
            style={{
              height: px(98),
              display: 'grid',
              gridAutoFlow: 'row',
              gridAutoRows: 'max-content',
              gap: px(3),
            }}
          >
            <div
              className={`flex items-center justify-center ${icon.id === 32 ? 'bg-[#39CA1C]' : 'bg-white'}`}
              style={{ height: px(50), width: px(50), borderRadius: px(25), marginBottom: px(9) }}
            >
              {icon.icon}
            </div>
            {icon.title.map(row => (
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(10),
                  color: COLORS.white,
                }}
                key={row}
              >
                {row}
              </p>
            ))}
          </div>
        ))}
      </div>
      <div
        className="grid"
        style={{
          rowGap: px(20),
          padding: `${px(0)} ${px(15)} ${px(0)} ${px(15)}`,
          gridTemplateColumns: `${px(124)} ${px(70)}`,
        }}
      >
        <div>
          <div style={{ marginBottom: px(9) }}>
            <Icon
              type={TypesIcon.CANCELED}
              viewBox="0 0 19.744 47.127"
              width={px(19.744)}
              height={px(47.127)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            ОТМЕНЕННЫЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Бронирования
          </p>
        </div>
        <div>
          <div style={{ marginBottom: px(9), paddingLeft: px(6) }}>
            <Icon
              type={TypesIcon.CURRENT}
              viewBox="0 0 42.742 47.126"
              width={px(42.742)}
              height={px(47.126)}
              className="-rotate-[154deg]"
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            ПРОШЛЫЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Бронирования
          </p>
        </div>

        <div>
          <div style={{ marginBottom: px(9) }}>
            <Icon
              type={TypesIcon.WITH_PERSON}
              viewBox="0 0 50.589 64.964"
              width={px(50.589)}
              height={px(64.964)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            ТЕКУЩИЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Бронирования
          </p>
        </div>
        <div>
          <div style={{ marginBottom: px(9) }}>
            <Icon
              type={TypesIcon.CURRENT}
              viewBox="0 0 42.742 47.126"
              width={px(42.742)}
              height={px(47.126)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            ПРЕДСТОЯЩИЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: COLORS.white,
            }}
          >
            Бронирования
          </p>
        </div>
      </div>
    </div>
  </main>
);
export default Hints;
