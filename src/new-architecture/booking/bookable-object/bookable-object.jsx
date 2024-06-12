import bgBlue from '@assets/images/bg-green-black.jpg';
import { px } from '@utils';
import React, { useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { useBooking } from '../hooks';
import { Header } from '../shared/header';

const defaultBookableObject1 = {
  name: '',
  addres: '',
  sectorName: '',
  dateStart: '',
  timeStart: '',
  dateEnd: '',
  timeEnd: '',
};

const defaultBookableObject = {
  name: 'Москоу Кантри Клаб',
  adres:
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
  userId: 'ИЛЬЯ МУРОМЕЦ',
  people: '1+0',
  paymentDate: '10.07.2022 20:54',
  paymentType: 'Электронный платеж',
  checkNumber: '1324333157',
};

export const BookableObject = () => {
  const navigate = useNavigate();
  const {
    data: { locations, object },
  } = useBooking();
  return (
    <main>
      <Header
        backHandler={() => {
          navigate(`/object/${object?.id}`);
        }}
        showLeftBackButton={false}
        showHeaderTitle
      />
      <div
        style={{
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          minHeight: px(568),
          backgroundSize: '100%',
          paddingLeft: px(15),
          paddingRight: px(15),
        }}
      >
        <div>
          <h4
            className="text-[10px] font-light"
            style={{
              height: px(10),
              marginBottom: px(5),
              color: '#FF0A0A',
            }}
          >
            ВНИМАНИЕ !
          </h4>
          <p
            className="text-[15px] font-light leading-7"
            style={{
              color: 'white',
            }}
          >
            Мобильный электронный билет можно отправить на печать и предъявить его сотруднику
            Объекта при заезде. Приложите экран мобильного устройства с QR-кодом-билета к
            считывателю (это может быть мобильное устройство сотрудника объекта с программными
            возможностями). Соблюдайте{' '}
            <Link
              className="text-[15px] font-light"
              style={{
                color: '#0A84FE',
              }}
              to={`/booking/${object.id}/terms-and-conditions`}
            >
              Правила и Условия
            </Link>{' '}
            нахождения на объекте. На некоторых объектах Билет не подлежит передачи со всеми его
            правами третьим лицам. Билет не подлежит обмену. Билет привязан к Брони, которую вы
            можете отменить, согласно{' '}
            <Link
              className="text-[15px] font-light"
              style={{
                color: '#0A84FE',
              }}
              to={`/booking/${object.id}/access-reservation`}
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
