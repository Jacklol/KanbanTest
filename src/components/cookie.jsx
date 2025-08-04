/* eslint-disable react/jsx-no-useless-fragment */
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

import { authSelector } from '@/selectors/auth';

import { px } from '../constants/Px';

export const Cookie = () => {
  const auth = useSelector(authSelector);
  const [pushModal, setPushModal] = useState();
  const [cookieModal, setCookieModal] = useState(false);
  const [cookies, setCookie] = useCookies(['myCookie']);

  useEffect(() => {
    const hasAcceptedCookie = cookies.fishingCookies === 'accepted';
    if (hasAcceptedCookie) {
      setCookieModal(false);
    } else {
      setTimeout(() => setCookieModal(true), 5000);
    }
  }, []);

  useEffect(() => {
    const checkPushPermission = async () => {
      const browserPushAllowed = Notification.permission === 'granted';

      if (browserPushAllowed) {
        setPushModal(false);
      } else {
        setTimeout(() => setPushModal(true), 5000);
      }
    };

    if ('Notification' in window) {
      checkPushPermission();
    }
  }, []);

  const handleAcceptCookie = () => {
    setCookie('fishingCookies', 'accepted', { maxAge: 31_536_000_000, path: '/' });
    setCookieModal(false);
    setPushModal(true);
  };

  const handleAcceptPush = () => {
    if ('Notification' in window && Notification.permission !== 'granted') {
      Notification.requestPermission().then(permission => {
        if (permission === 'granted') {
          console.log('Push-уведомления разрешены пользователем.');
        } else {
          console.log('Пользователь отклонил push-уведомления.');
        }
      });
    }
    setPushModal(false);
  };

  return (
    <>
      {cookieModal && (
        <div
          className="fixed flex justify-between bg-white"
          style={{
            border: '1px solid #0B83FE',
            borderRadius: px(5),
            width: px(290),
            height: px(40),
            left: px(15),
            bottom: px(28),
            padding: `${px(6)} ${px(10)}`,
            zIndex: 50,
          }}
        >
          <p style={{ fontSize: px(10), lineHeight: px(14), fontWeight: 400, width: px(219) }}>
            Мы используем{' '}
            <Link
              to="/cookies"
              className="text-[#0B83FE]"
              target="_blank"
              style={{ fontSize: px(10), lineHeight: px(14), fontWeight: 700 }}
            >
              cookies
            </Link>
            . Оставаясь на сайте я соглашаюсь с условиями их использования.
          </p>
          <p
            aria-hidden
            className="text-[#0B83FE] hover:text-[#39ca1c]"
            style={{ fontSize: px(20), lineHeight: px(27), fontWeight: 400 }}
            onClick={() => handleAcceptCookie()}
          >
            Ok
          </p>
        </div>
      )}
      {pushModal && (
        <div
          className="fixed flex justify-between bg-white"
          style={{
            border: '1px solid #0B83FE',
            borderRadius: px(5),
            width: px(290),
            height: px(40),
            left: px(15),
            bottom: px(28),
            padding: `${px(6)} ${px(10)}`,
            zIndex: 50,
          }}
        >
          <p
            style={{
              fontSize: px(10),
              lineHeight: px(14),
              fontWeight: 400,
              width: px(219),
              display: 'flex',
              alignItems: 'center',
            }}
          >
            Разрешить отправку&nbsp;
            <Link
              to={auth ? '/login' : '/notification-devices'}
              className="text-[#0B83FE]"
              style={{ fontSize: px(10), lineHeight: px(14), fontWeight: 700 }}
            >
              Push - уведомлений.
            </Link>
          </p>
          <p
            aria-hidden
            className="text-[#0B83FE] hover:text-[#39ca1c]"
            style={{ fontSize: px(20), lineHeight: px(27), fontWeight: 400 }}
            onClick={() => handleAcceptPush()}
          >
            Ok
          </p>
        </div>
      )}
    </>
  );
};

export default Cookie;
