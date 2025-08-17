/* eslint-disable react/jsx-no-useless-fragment */
import React, { useEffect, useState } from 'react';
import { useCookies } from 'react-cookie';
import { Link } from 'react-router-dom';

import { px } from '../constants/Px';

export const Cookie = () => {
  const [cookieModal, setCookieModal] = useState(false);
  const [cookies, setCookie] = useCookies(['myCookie']);

  useEffect(() => {
    const hasAcceptedCookie = cookies.fishingCookies === 'accepted';
    if (hasAcceptedCookie) {
      setCookieModal(false);
    } else {
      setTimeout(() => setCookieModal(true), 5000);
    }
  }, [cookies.fishingCookies]);

  const handleAcceptCookie = () => {
    setCookie('fishingCookies', 'accepted', { maxAge: 31_536_000_000, path: '/' });
    setCookieModal(false);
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
            zIndex: 51,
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
    </>
  );
};

export default Cookie;
