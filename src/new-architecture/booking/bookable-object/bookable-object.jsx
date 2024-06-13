import bgBlue from '@assets/images/bg-green-black.jpg';
import { px } from '@utils';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import QRCode from 'react-qr-code';
import { useLocation, useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { TypesIcon } from '../../../types/TypesIcon';
import { Icon } from '../../shared';
import { useBooking } from '../hooks';
import { Header } from '../shared/header';

const defaultDataBookable = {
  name: 'Москоу Кантри Клаб',
  addres:
    'Россия, Московская область, городской округ Красногорск, рабочий поселок Нахабино, ул. Международная',
  locationName: 'ПРУД БОБРОВЫЙ',
  sectorName: 'Сектор 12, навес',
  dateStart: 'Пт, 09 авг',
  timeStart: '06:00',
  dateEnd: 'Пт, 09 авг',
  timeEnd: '20:00',
  type: 'РЫБАЛКА',
  coast: '2500',
  economy: '500',
  paymentForReservation: '2000',
  rateType: 'ДЕНЬ',
  saleType: 'Льготник',
  prepayment: '100 %',
  paymentAfterCheckIn: '0',
  surcharge: '0 %',
  reservationNumber: '0000768',
  userName: 'ИЛЬЯ МУРОМЕЦ',
  userId: '7579086',
  people: '1+0',
  paymentDate: '10.07.2022 20:54',
  paymentType: 'Электронный платеж',
  checkNumber: '1324333157',
};

export const BookableObject = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const {
    data: { locations, object, selectedLocationId },
  } = useBooking();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return (
    <main>
      <Header showLeftBackButton={false} showHeaderTitle />
      <div
        className="flex flex-col items-center"
        style={{
          minHeight: px(568),
          paddingTop: px(14),
          paddingRight: px(15),
          paddingLeft: px(15),
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% auto',
          backgroundPosition: 'center top',
          backgroundAttachment: 'fixed',
        }}
      >
        <button
          className="flex items-center justify-center"
          type="button"
          style={{
            width: px(50),
            height: px(50),
          }}
        >
          <Icon
            type={TypesIcon.INFOCURSIVE}
            width={px(15.84)}
            height={px(23.92)}
            viewBox="0 0 15.84 23.92"
          />
        </button>
        <h3
          className="font-light"
          style={{
            color: 'white',
            fontSize: px(20),
            marginBottom: px(7),
          }}
        >
          {defaultDataBookable?.name}
        </h3>
        <p
          className="text-center font-light"
          style={{
            color: 'white',
            maxWidth: px(282),
            fontSize: px(10),
            lineHeight: px(12),
            marginBottom: px(14),
          }}
        >
          {defaultDataBookable.addres}
        </p>
        <h3
          className="font-light"
          style={{
            color: 'white',
            fontSize: px(15),
            lineHeight: px(18),
            marginBottom: px(10),
          }}
        >
          {defaultDataBookable?.locationName}
        </h3>
        <p
          className="text-center font-normal"
          style={{
            color: '#39CA1C',
            fontSize: px(15),
            marginBottom: px(10),
          }}
        >
          {defaultDataBookable?.sectorName}
        </p>
        <div
          className="flex w-full flex-row justify-between"
          style={{
            marginBottom: px(11),
          }}
        >
          <div className="flex flex-col">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              РЕГИСТРАЦИЯ ЗАЕЗДА
            </h4>
            <div
              className="flex flex-row"
              style={{
                height: px(15),
              }}
            >
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  color: 'white',
                  lineHeight: px(18),
                }}
              >
                {defaultDataBookable?.dateStart}
              </p>
              <p
                className="font-light opacity-50"
                style={{
                  lineHeight: px(21),
                  fontSize: px(10),
                  color: 'white',
                }}
              >
                {'\u00A0c\u00A0'}
              </p>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  lineHeight: px(18),
                  color: 'white',
                }}
              >
                {defaultDataBookable?.timeStart}
              </p>
            </div>
          </div>
          <div className="flex flex-col items-end">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              РЕГИСТРАЦИЯ ОТЪЕЗДА
            </h4>
            <div
              className="flex flex-row"
              style={{
                height: px(15),
              }}
            >
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  color: 'white',
                  lineHeight: px(18),
                }}
              >
                {defaultDataBookable?.dateEnd}
              </p>
              <p
                className="font-light opacity-50"
                style={{
                  lineHeight: px(21),
                  fontSize: px(10),
                  color: 'white',
                }}
              >
                {'\u00A0до\u00A0'}
              </p>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  lineHeight: px(18),
                  color: 'white',
                }}
              >
                {defaultDataBookable?.timeEnd}
              </p>
            </div>
          </div>
        </div>
        <div
          className="flex flex-row justify-between"
          style={{
            alignSelf: 'normal',
          }}
        >
          <div className="flex flex-col">
            {[
              { title: 'КАТЕГОРИЯ', value: defaultDataBookable.type, color: 'white' },
              { title: 'СТОИМОСТЬ (₽)', value: defaultDataBookable?.coast, color: 'white' },
              { title: 'ЭКОНОМИЯ (₽)', value: defaultDataBookable?.economy, color: 'white' },
            ].map(el => (
              <div
                key={el?.title}
                style={{
                  marginBottom: px(13),
                }}
              >
                <h4
                  className="font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  {el.title}
                </h4>
                <p
                  className="font-light"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                    color: el?.color,
                  }}
                >
                  {el.value}
                </p>
              </div>
            ))}
          </div>

          <div
            className="flex items-center justify-center"
            style={{
              width: px(118),
              height: px(118),
              padding: px(5),
              backgroundColor: 'white',
            }}
          >
            <QRCode
              value={`${import.meta.env.VITE_REACT_APP_STATIC_URL}/${object?.id}/bookable-object`}
            />
          </div>

          <div
            className="flex flex-col"
            style={{
              marginTop: px(45),
            }}
          >
            {[
              { title: 'ТАРИФ', value: defaultDataBookable.rateType, color: 'white' },
              { title: 'СКИДКА', value: defaultDataBookable.saleType, color: 'white' },
            ].map(el => (
              <div
                key={el?.title}
                style={{
                  marginBottom: px(13),
                }}
              >
                <h4
                  className="text-right font-light opacity-50"
                  style={{
                    color: 'white',
                    fontSize: px(10),
                    lineHeight: px(12),
                  }}
                >
                  {el.title}
                </h4>
                <p
                  className="text-right font-light"
                  style={{
                    fontSize: px(15),
                    lineHeight: px(18),
                    color: el?.color,
                  }}
                >
                  {el.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div
          className="flex w-full flex-row justify-between"
          style={{
            marginBottom: px(13),
          }}
        >
          <div className="flex flex-col">
            <h4
              className=" opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              К ОПЛАТЕ ДЛЯ БРОНИ (₽)
            </h4>
            <p
              className="font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: '#39CA1C',
              }}
            >
              {defaultDataBookable.paymentForReservation}
            </p>
          </div>
          <div className="flex flex-col">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              ПРЕДОПЛАТА
            </h4>
            <p
              className="text-right font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: 'white',
              }}
            >
              {defaultDataBookable.prepayment}
            </p>
          </div>
        </div>
        <div
          className="flex w-full flex-row justify-between"
          style={{
            marginBottom: px(13),
          }}
        >
          <div className="flex flex-col">
            <h4
              className=" opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              К ОПЛАТЕ ПОСЛЕ ЗАЕЗДА (₽)
            </h4>
            <p
              className="font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: 'white',
              }}
            >
              {defaultDataBookable.paymentAfterCheckIn}
            </p>
          </div>
          <div className="flex flex-col">
            <h4
              className="font-light opacity-50"
              style={{
                color: 'white',
                fontSize: px(10),
                lineHeight: px(12),
              }}
            >
              ДОПЛАТА
            </h4>
            <p
              className="text-right font-light"
              style={{
                fontSize: px(15),
                lineHeight: px(18),
                color: 'white',
              }}
            >
              {defaultDataBookable.surcharge}
            </p>
          </div>
        </div>
        <div className="flex w-full flex-col">
          {[
            { title: 'НОМЕР БРОНИ / E-ticket', value: defaultDataBookable.reservationNumber },
            { title: 'ВЛАДЕЛЕЦ БИЛЕТА', value: defaultDataBookable.userName },
            { title: 'ID КАБИНЕТА ВЛАДЕЛЕЦ БИЛЕТА', value: defaultDataBookable.userId },
            { title: 'ГОСТЕЙ', value: defaultDataBookable.people },
            { title: 'ВРЕМЯ ОПЛАТЫ', value: defaultDataBookable.paymentDate },
            { title: 'СПОСОБ ОПЛАТЫ', value: defaultDataBookable.paymentType },
            { title: 'ФИСКАЛЬНЫЙ ПРИЗНАК ДОКУМЕНТА', value: defaultDataBookable.checkNumber },
          ].map(el => (
            <div
              key={el.label}
              style={{
                marginBottom: px(13),
              }}
            >
              <h4
                className="opacity-50"
                style={{
                  color: 'white',
                  fontSize: px(10),
                  lineHeight: px(12),
                }}
              >
                {el.title}
              </h4>
              <p
                className="font-light"
                style={{
                  fontSize: px(15),
                  lineHeight: px(18),
                  color: 'white',
                }}
              >
                {el.value}
              </p>
            </div>
          ))}
        </div>
        <div
          style={{
            paddingBottom: px(97),
          }}
        >
          <h4
            className="font-normal"
            style={{
              fontSize: px(10),
              marginBottom: px(5),
              color: '#FF0A0A',
            }}
          >
            ВНИМАНИЕ !
          </h4>
          <p
            className="font-light"
            style={{
              color: 'white',
              fontSize: px(15),
              lineHeight: px(18),
            }}
          >
            Мобильный электронный билет можно отправить на печать и предъявить его сотруднику
            Объекта при заезде. Приложите экран мобильного устройства с QR-кодом-билета к
            считывателю (это может быть мобильное устройство сотрудника объекта с программными
            возможностями). <br />
            Соблюдайте{' '}
            <Link
              className="font-light"
              style={{
                color: '#0A84FE',
                fontSize: px(15),
                lineHeight: px(18),
              }}
              to="/booking/terms-and-conditions"
            >
              Правила и Условия
            </Link>{' '}
            нахождения на объекте. На некоторых объектах Билет не подлежит передачи со всеми его
            правами третьим лицам. Билет не подлежит обмену. Билет привязан к Брони, которую вы
            можете отменить, согласно{' '}
            <Link
              className="font-light"
              style={{
                color: '#0A84FE',
                fontSize: px(15),
                lineHeight: px(18),
              }}
              to="/booking/access-reservation"
            >
              Условиям
            </Link>
            . Деньги после отмены бронирования поступят на тот же счет, с которого были списаны,
            автоматически в течении 7 дней.
          </p>
        </div>
      </div>
    </main>
  );
};
