import bgBlue from '@assets/images/bg-blue-c.jpg';
import schema from '@assets/images/schema.png';
import React from 'react';

import { px } from '../constants/Px';
import {
  AlcoveIcon,
  AwningIcon,
  BathIcon,
  CanopyIcon,
  CottageIcon,
  FreeZoneIcon,
  HotelIcon,
  HouseIcon,
  IceIcon,
  ShoreIcon,
} from '../new-architecture/profile/offers/components/fishing-menu/components/sector/icons';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';
import { TariffCard } from './tariff-card';

const SECTOR_TYPES = [
  {
    id: 1,
    icon: (
      <ShoreIcon
        style={{
          width: px(31),
          height: px(29),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['МОСТИК', 'ПАНТОН', 'БЕРЕГ', '...'],
  },
  {
    id: 2,
    icon: (
      <CanopyIcon
        style={{
          height: px(27),
          width: px(35),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['НАВЕС', 'ШАТЕР', 'ЗОНТ', '...'],
  },
  {
    id: 3,
    icon: (
      <HouseIcon
        style={{
          height: px(31),
          width: px(27),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['ДОМИК', 'ЭКО-ДОМИК', 'ВАГОНЧИК', '...'],
  },
  {
    id: 4,
    icon: (
      <AlcoveIcon
        style={{
          height: px(27),
          width: px(35),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['БЕСЕДКА'],
  },
  {
    id: 5,
    icon: (
      <AwningIcon
        style={{
          width: px(33),
          height: px(28),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['САФАРИ -', 'ТЕНТ, ЛОДЖ', 'ПАЛАТКА'],
  },
  {
    id: 6,
    icon: (
      <FreeZoneIcon
        style={{
          height: px(31),
          width: px(26),
          color: '#FFFFFF',
        }}
        viewBox="0 0 39 47"
      />
    ),
    rows: ['Лови где', 'свободно'],
  },
  {
    id: 7,
    icon: (
      <ShoreIcon
        style={{
          width: px(31),
          height: px(29),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['ВЫБОР ПО', 'ОБЪЕКТУ', 'Несколько', 'объектов'],
  },
  {
    id: 8,
    icon: (
      <Icon
        type={TypesIcon.CALENDARCHOISE}
        style={{
          width: px(25.001),
          height: px(27.55),
        }}
        viewBox="0 0 25.001 27.553"
      />
    ),
    rows: ['ВЫБОР', 'ПО ДАТЕ'],
  },
  {
    id: 9,
    icon: (
      <CottageIcon
        style={{
          width: px(40),
          height: px(27),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['КОТТЕДЖ', 'в синей рамке', '(выбор)'],
  },
  {
    id: 10,
    icon: (
      <HotelIcon
        style={{
          height: px(34.262),
          width: px(29.446),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['ОТЕЛЬ'],
  },
  {
    id: 11,
    icon: (
      <BathIcon
        style={{
          height: px(33),
          width: px(36),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['БАНЯ', 'САУНА', '...'],
  },
  {
    id: 12,
    icon: (
      <IceIcon
        style={{
          width: px(35),
          height: px(32),
          color: '#FFFFFF',
        }}
      />
    ),
    rows: ['Зимняя', 'рыбалка', 'со льда'],
  },
];

const TARIFFS = [
  {
    id: 1,
    tarifCard: (
      <TariffCard
        price="2500"
        isSunActive
        startTime="06:00"
        endTime="19:00"
        typeTime="ДЕНЬ"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#444444"
      />
    ),
  },
  {
    id: 2,
    tarifCard: (
      <TariffCard
        price="7500"
        isSunActive
        startTime="12:00"
        endTime="11:00"
        typeTime="СУТКИ"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#0A84FE"
      />
    ),
  },
  {
    id: 3,
    tarifCard: (
      <TariffCard
        price="2000"
        isSunActive
        startTime="18:00"
        endTime="09:00"
        typeTime="НОЧЬ"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#444444"
      />
    ),
  },
  {
    id: 4,
    tarifCard: (
      <TariffCard
        price="500"
        isSunActive
        startTime="06:00"
        endTime="19:00"
        typeTime="ЧАС"
        priceColor="#0A84FE"
        bgClassName="#000"
        borderColor="#444444"
      />
    ),
  },
  {
    id: 5,
    tarifCard: (
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          color: '#707070',
          fontWeight: 400,
          width: px(160),
          paddingLeft: px(10),
        }}
      >
        Периоды - тарифы. Время: заезд - выезд Стоимость от: минимальная на водоеме , согласно
        тарифам
      </p>
    ),
  },
];

const ICONS = [
  {
    id: 1,
    icon: (
      <Icon
        type={TypesIcon.INFOCURSIVE}
        style={{
          width: px(17),
          height: px(25),
        }}
        viewBox="0 0 17 25"
      />
    ),
    rows: ['ИНФОРМАЦИЯ', 'Заказ согласно', 'выбранным условиям'],
  },
  {
    id: 2,
    icon: (
      <Icon
        type={TypesIcon.EYEOPEN}
        style={{
          width: px(26.47),
          height: px(16.87),
        }}
        className="text-[#0A84FE]"
        viewBox="0 0 26.47 16.87"
      />
    ),
    rows: ['ПРОСМОТР', 'Описание и', 'условия'],
  },
  {
    id: 3,
    icon: (
      <Icon
        type={TypesIcon.RUB}
        style={{
          width: px(24),
          height: px(24),
        }}
        className="text-[#0A84FE]"
        viewBox="0 0 24 24"
      />
    ),
    rows: ['ОФОРМЛЕНИЮ', 'Переход к оплате', 'и бронированию'],
  },
  {
    id: 4,
    icon: (
      <Icon
        type={TypesIcon.GROUP}
        style={{
          width: px(30.783),
          height: px(30.783),
        }}
        viewBox="0 0 30.783 30.783"
      />
    ),
    rows: ['ВЫДЕЛИТЬ', 'Выбрать все объекты', 'сразу'],
  },
  {
    id: 5,
    icon: (
      <Icon
        type={TypesIcon.ERASER}
        style={{
          width: px(29.516),
          height: px(23.866),
        }}
        viewBox="0 0 29.516 23.866"
      />
    ),
    rows: ['ОЧИСТИТЬ', 'Удалить', 'навсегда'],
  },
  {
    id: 6,
    icon: <img src={schema} alt="schema" />,
    rows: ['СХЕМА', 'Размещение', 'объекта на карте'],
  },
  {
    id: 7,
    icon: (
      <Icon
        type={TypesIcon.HAND}
        style={{
          width: px(19.34),
          height: px(25.49),
        }}
        viewBox="0 0 19 26"
      />
    ),
    rows: ['ЗАПРОС', 'Заявка на получение', 'карты,…'],
  },
  {
    id: 8,
    icon: (
      <Icon
        type={TypesIcon.SURPRISE}
        style={{
          width: px(23.07),
          height: px(22.972),
        }}
        viewBox="0 0 23.072 22.972"
      />
    ),
    rows: ['ВРУЧИТЬ', 'Подарить,', 'присвоить,…'],
  },
  {
    id: 9,
    icon: (
      <Icon
        type={TypesIcon.ADDPLUS}
        style={{
          width: px(26.95),
          height: px(26.95),
        }}
        viewBox="0 0 26.95 26.95"
        fill="#0A84FE"
        className="text-[#0A84FE]"
      />
    ),
    rows: ['СОЗДАТЬ', 'Добавить,', 'создать новое'],
  },
  {
    id: 10,
    icon: (
      <Icon
        type={TypesIcon.LIST}
        style={{
          width: px(23.113),
          height: px(16.403),
        }}
        viewBox="0 0 23.113 16.403"
      />
    ),
    rows: ['СПИСОК', 'Отобразить', 'списком'],
  },
  {
    id: 11,
    icon: (
      <Icon
        type={TypesIcon.SEARCH}
        style={{
          width: px(22.357),
          height: px(22.357),
        }}
        viewBox="0 0 22.357 22.357"
      />
    ),
    rows: ['ПОИСК', 'Найти в', 'разделе, сайте'],
  },
  {
    id: 12,
    icon: (
      <Icon
        type={TypesIcon.STAR}
        style={{
          width: px(27.5),
          height: px(26.233),
        }}
        viewBox="0 0 27.5 26.233"
        fill="#0A84FE"
      />
    ),
    rows: ['ИЗБРАННОЕ', 'Отложить', 'на будущее'],
  },
  {
    id: 13,
    icon: (
      <Icon
        type={TypesIcon.PENSIL}
        style={{
          width: px(18.51),
          height: px(23.873),
        }}
        viewBox="0 0 18.51 23.873"
        fill="#0A84FE"
      />
    ),
    rows: ['РЕДАКТИРОВАТЬ', 'Изменить или создать', 'текст, условия,…'],
  },
  {
    id: 14,
    icon: (
      <Icon
        type={TypesIcon.ACCESS}
        style={{
          width: px(24.703),
          height: px(26.238),
        }}
        viewBox="0 0 24.703 26.238"
        fill="#0A84FE"
      />
    ),
    rows: ['ДОПУСК', 'Создать', 'права, условия'],
  },
  {
    id: 15,
    icon: (
      <Icon
        type={TypesIcon.BLUEPRICE}
        style={{
          width: px(24),
          height: px(27),
        }}
        viewBox="0 0 24 27"
      />
    ),
    rows: ['ОПЛАТА', 'Добавить,', 'создать, править'],
  },
  {
    id: 16,
    icon: (
      <Icon
        type={TypesIcon.RESEND}
        style={{
          width: px(28.061),
          height: px(24.604),
        }}
        viewBox="0 0 28.061 24.604"
      />
    ),
    rows: ['ПЕРЕСЛАТЬ', 'Отправить', 'по адресу'],
  },
  {
    id: 17,
    icon: (
      <Icon
        type={TypesIcon.SORT}
        style={{
          width: px(25),
          height: px(23.61),
        }}
        viewBox="0 0 25 24"
      />
    ),
    rows: ['СОРТИРОВАТЬ', 'Отобразить', 'по условиям'],
  },
  {
    id: 18,
    icon: (
      <Icon
        type={TypesIcon.SMALLBASKET}
        style={{
          width: px(20.5),
          height: px(25.231),
        }}
        viewBox="0 0 20.5 25.231"
      />
    ),
    rows: ['УДАЛИТЬ', 'Навсегда с', 'подтверждением'],
  },
  {
    id: 19,
    icon: (
      <Icon
        type={TypesIcon.CONFIRM}
        style={{
          width: px(19.59),
          height: px(24.806),
        }}
        viewBox="0 0 19.59 24.806"
      />
    ),
    rows: ['ПОДТВЕРДИТЬ', 'Закрепить', 'изменения'],
  },
  {
    id: 20,
    icon: (
      <Icon
        type={TypesIcon.GALLERY}
        style={{
          width: px(26.827),
          height: px(23.512),
        }}
        viewBox="0 0 26.827 23.512"
        fill="#0A84FE"
      />
    ),
    rows: ['ПРИКРЕПИТЬ', 'Добавить', 'фото, видео, …'],
  },
  {
    id: 21,
    icon: (
      <Icon
        type={TypesIcon.DOWNLOAD}
        style={{
          width: px(23),
          height: px(28.5),
        }}
        viewBox="0 0 23 28.5"
      />
    ),
    rows: ['СКАЧАТЬ', 'Сохранить или', 'отправить копию'],
  },
  {
    id: 22,
    icon: (
      <Icon
        type={TypesIcon.SEND}
        style={{
          width: px(23),
          height: px(28.5),
        }}
        viewBox="0 0 23 28.5"
      />
    ),
    rows: ['ОТПРАВИТЬ', 'Поделиться', 'в соц. сетях'],
  },
  {
    id: 23,
    icon: (
      <Icon
        type={TypesIcon.ROUNDEDRETURN}
        style={{
          width: px(28.451),
          height: px(26.164),
        }}
        viewBox="0 0 28.451 26.164"
      />
    ),
    rows: ['СБРОСИТЬ', 'Очистить', 'условия'],
  },
  {
    id: 24,
    icon: (
      <Icon
        type={TypesIcon.SETTINGSFILTER}
        style={{
          width: px(20),
          height: px(19),
        }}
        viewBox="0 0 20 19"
        fill="white"
      />
    ),
    rows: ['ФИЛЬТР', 'Выбрать', 'условия'],
  },
  {
    id: 25,
    icon: (
      <Icon
        type={TypesIcon.HORIZONTAL}
        style={{
          width: px(29.307),
          height: px(8),
        }}
        viewBox="0 0 29.307 8"
      />
    ),
    rows: ['ГОРИЗОНТАЛЬНО', 'Расположение', 'объектов'],
  },
  {
    id: 26,
    icon: (
      <Icon
        type={TypesIcon.HORIZONTAL}
        style={{
          width: px(29.307),
          height: px(8),
        }}
        viewBox="0 0 29.307 8"
        className="rotate-90"
      />
    ),
    rows: ['ВЕРТИКАЛЬНО', 'Расположение', 'объектов'],
  },
  {
    id: 27,
    icon: (
      <Icon
        type={TypesIcon.MOVETOANOTHERGROUP}
        style={{
          width: px(26.215),
          height: px(30.616),
        }}
        viewBox="0 0 26.215 30.616"
      />
    ),
    rows: ['ПЕРЕХОД', 'Перемещение из', 'группы в группу'],
  },
  {
    id: 28,
    icon: (
      <Icon
        type={TypesIcon.ALPHABET}
        style={{
          width: px(8.939),
          height: px(40.957),
        }}
        viewBox="0 0 8.939 40.957"
      />
    ),
    rows: ['ПОКАЗАТЬ', 'Активные в группах'],
  },
  {
    id: 29,
    icon: (
      <Icon
        type={TypesIcon.REMOVEALPHABET}
        style={{
          width: px(26),
          height: px(41),
        }}
        viewBox="0 0 26 41"
      />
    ),
    rows: ['СКРЫТЬ', 'Неактивные в', 'группах'],
  },
  {
    id: 30,
    icon: (
      <Icon
        type={TypesIcon.CALENDARGRID}
        style={{
          width: px(26.09),
          height: px(27.72),
        }}
        viewBox="0 0 26.09 27.72"
      />
    ),
    rows: ['КАЛЕНДАРЬ', 'Календарная', 'сетка'],
  },
  {
    id: 31,
    icon: (
      <Icon
        type={TypesIcon.CALENDAR}
        style={{
          width: px(25.777),
          height: px(27.496),
        }}
        viewBox="0 0 25.777 27.496"
      />
    ),
    rows: ['КАЛЕНДАРЬ', 'Выбор периода', 'по датам'],
  },
  {
    id: 32,
    icon: (
      <Icon
        type={TypesIcon.FIRST}
        style={{
          width: px(8.734),
          height: px(22.859),
        }}
        viewBox="0 0 8.734 22.859"
      />
    ),
    rows: ['ГЛАВНАЯ', 'Поставить', 'на 1-е место'],
  },
  {
    id: 33,
    icon: (
      <div
        className="flex items-center justify-center"
        style={{ width: px(30), height: px(30), borderRadius: px(15), backgroundColor: '#FE00FF' }}
      >
        <Icon
          type={TypesIcon.INFOCURSIVEWHITE}
          style={{
            width: px(12.672),
            height: px(19.136),
          }}
          viewBox="0 0 12.672 19.136"
        />
      </div>
    ),
    rows: ['МЕТКА', 'Обозначить', 'Соревнование'],
  },
];

export const IconHelp = () => (
  <main>
    <div className="home-add-popup-container" style={{ height: px(60) }}>
      <div className="home-add-popup-container-overflow" style={{ height: px(60) }}>
        <div className="home-add-popup-content">
          <p className="absolute w-full text-center" style={{ top: px(21), lineHeight: px(27) }}>
            Бронирование
          </p>
          <div className="search-menu-item-preferences-close" onClick={() => {}} aria-hidden>
            <Icon type={TypesIcon.CLOSE} width={px(17)} height={px(17)} viewBox="0 0 17 17" />
          </div>
        </div>
      </div>
    </div>
    <div
      style={{
        backgroundImage: `url(${bgBlue})`,
        backgroundRepeat: 'no-repeat',
        minHeight: px(568),
        backgroundSize: '100%',
        backgroundColor: '#000',
        marginTop: px(60),
        paddingTop: px(19),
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
          marginBottom: px(19),
        }}
      >
        {SECTOR_TYPES.map(item => (
          <div key={item.id}>
            <div
              className="flex items-center justify-center"
              style={{
                border: `${item.id === 9 ? '1px solid #0A84FE' : item.id === 7 || item.id === 8 ? 'none' : '1px solid #444444'}`,
                width: item.id === 9 ? px(55) : px(42),
                height: px(43),
                borderRadius: px(10),
                marginBottom: px(9),
              }}
            >
              {item.icon}
            </div>
            {item.rows.map(row => (
              // eslint-disable-next-line react/no-array-index-key
              <p style={{ fontSize: px(10), lineHeight: px(14), color: 'white' }} key={row}>
                {row}
              </p>
            ))}
          </div>
        ))}
      </div>

      <div style={{ padding: `${px(0)} ${px(26)} ${px(0)} ${px(15)}`, marginBottom: px(19) }}>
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
              border: `${px(1)} solid #444444`,
            }}
            className="relative bg-[#000]"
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
                <ShoreIcon
                  style={{
                    width: px(31),
                    height: px(29),
                    color: '#FFFFFF',
                  }}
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

          <p style={{ fontSize: px(15), lineHeight: px(20), color: '#707070', fontWeight: 400 }}>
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
              border: `${px(1)} solid #444444`,
            }}
            className="relative bg-[#000]"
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
                <ShoreIcon
                  style={{
                    width: px(31),
                    height: px(29),
                    color: '#FFFFFF',
                  }}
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

          <p style={{ fontSize: px(15), lineHeight: px(20), color: '#707070', fontWeight: 400 }}>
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
        {TARIFFS.map(tariff => (
          <React.Fragment key={tariff.id}>{tariff.tarifCard}</React.Fragment>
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
            <Icon type={TypesIcon.CALENDARONE} viewBox="0 0 11 34" width={px(11)} height={px(34)} />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              type={TypesIcon.CALENDARTWO}
              viewBox="0 0 38.001 38"
              width={px(38.001)}
              height={px(38)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
                color: 'white',
                opacity: '50%',
              }}
            >
              5
            </p>
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
                color: 'white',
              }}
            >
              6
            </p>
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              type={TypesIcon.CALENDARFIVE}
              viewBox="0 0 38 38.001"
              width={px(38)}
              height={px(38.001)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
            <Icon type={TypesIcon.CALENDARSIX} viewBox="0 0 23 33" width={px(23)} height={px(33)} />
            <Icon
              type={TypesIcon.CALENDARSIXADD}
              viewBox="0 0 24 33"
              width={px(23)}
              height={px(33)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              type={TypesIcon.CALENDARSEVEN}
              viewBox="0 0 20 21"
              width={px(20)}
              height={px(21)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              type={TypesIcon.CALENDAREIGHT}
              viewBox="0 0 20 21"
              width={px(20)}
              height={px(21)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
            }}
          >
            Вечер.
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              type={TypesIcon.CALENDARNINE}
              viewBox="0 0 24 34"
              width={px(24)}
              height={px(34)}
            />
            <Icon
              type={TypesIcon.CALENDARNINEADD}
              viewBox="0 0 26 32"
              width={px(26)}
              height={px(32)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
            <Icon type={TypesIcon.CALENDARTEN} viewBox="0 0 21 20" width={px(21)} height={px(20)} />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              type={TypesIcon.CALENDARELEVEN}
              viewBox="0 0 20 21"
              width={px(20)}
              height={px(21)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              type={TypesIcon.CALENDARTWELVE}
              viewBox="0 0 18 18"
              width={px(18)}
              height={px(18)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
            }}
          >
            День.
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
          rowGap: px(20),
          marginBottom: px(19),
        }}
      >
        {ICONS.map(icon => (
          <div key={icon.id} style={{ height: px(101) }}>
            <div
              className={`flex items-center justify-center ${icon.id === 32 ? 'bg-[#39CA1C]' : 'bg-white'}`}
              style={{ height: px(50), width: px(50), borderRadius: px(25), marginBottom: px(9) }}
            >
              {icon.icon}
            </div>
            {icon.rows.map(row => (
              <p
                style={{
                  fontSize: px(10),
                  lineHeight: px(14),
                  color: 'white',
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
              color: 'white',
            }}
          >
            ОТМЕНЕННЫЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              className="-rotate-[154deg]"
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
            }}
          >
            ПРОШЛЫЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
            }}
          >
            Бронирования
          </p>
        </div>

        <div>
          <div style={{ marginBottom: px(9) }}>
            <Icon
              type={TypesIcon.WITHPERSON}
              viewBox="0 0 50.589 64.964"
              width={px(50.589)}
              height={px(64.964)}
            />
          </div>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
            }}
          >
            ТЕКУЩИЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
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
              color: 'white',
            }}
          >
            ПРЕДСТОЯЩИЕ
          </p>
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              color: 'white',
            }}
          >
            Бронирования
          </p>
        </div>
      </div>
    </div>
  </main>
);
