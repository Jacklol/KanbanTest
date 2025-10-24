/* eslint-disable no-console */
import { COLORS } from '@colors';
import { checkBookingAvailability } from '@helpers/booking/checkBookingAvailability';
import { authActiveType } from '@selectors/auth';
import { eventObjectSelector } from '@selectors/get-event';
import { TypesIcon } from '@types/TypesIcon';
import { px } from '@utils';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { getAPToken } from '@/api/auth';
import { getObjectBlock, getObjectPenalty, surchargeReservation } from '@/api/booking';
import { profileTypes } from '@/constants/Component';
import { CircleButton } from '@/new-architecture/shared/circle-button';
import { profileByIdSelector, profileSelector } from '@/selectors/profile';

import CustomAlert from './custom-alert';

export const Menu = ({ activeObjectId }) => {
  const [ssoToken, setSsoToken] = useState();
  const [penaltyModalOptions, setPenaltyModalOptions] = useState(false);
  const [isCantReservModal, setIsCantReservModal] = useState(false);
  const [apPressed, setApPressed] = useState(false);
  const IPAD_AIR_MIN_WIDTH = 820;
  const [isBelowIpadAir, setIsBelowIpadAir] = useState(false);

  useEffect(() => {
    const update = () => setIsBelowIpadAir(window.innerWidth < IPAD_AIR_MIN_WIDTH);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);
  const navigate = useNavigate();
  const activeType = useSelector(authActiveType);
  const object = useSelector(eventObjectSelector);

  const isBookingAvailable = checkBookingAvailability(object);
  const profile = useSelector(
    activeType === 'administeredProfile' ? profileByIdSelector : profileSelector
  );

  useEffect(() => {
    let isCancelled = false;
    let intervalId;

    const fetchToken = async () => {
      if (!profile?.id) return;
      try {
        const { data } = await getAPToken({ userId: profile.id });
        if (!isCancelled) setSsoToken(data?.ssoToken);
      } catch (err) {
        console.error('Failed to refresh AP token', err);
      }
    };

    fetchToken();

    intervalId = setInterval(fetchToken, 5 * 60 * 1000);

    const handleVisibility = () => {
      if (document.visibilityState === 'visible') {
        fetchToken();
      }
    };
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      isCancelled = true;
      if (intervalId) clearInterval(intervalId);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [profile?.id]);

  const APRedirect = async () => {
    try {
      if (ssoToken) {
        console.log(`/?token=${encodeURIComponent(ssoToken)}&externalCabinetId=${activeObjectId}`);

        const url = `${import.meta.env.VITE_REACT_APP_CONSOLE_URL}/?token=${encodeURIComponent(ssoToken)}&externalCabinetId=${activeObjectId}`;

        window.open(url, '_blank', 'noopener,noreferrer');
      } else {
        console.error('AP token not received');
      }
    } catch (err) {
      console.error('Failed to get AP token', err);
    }
  };

  const openBooking = ({ locationId }) => {
    getObjectPenalty({ id: object?.id }).then(responce => {
      const { penalty, reservationId, locationId: penaltyLocationId } = responce?.data ?? {};

      if (penalty && reservationId) {
        const options = { ...penaltyModalOptions };
        options.show = true;
        options.ticketId = reservationId;
        options.children = (
          <div className="flex items-center justify-center">
            <p
              className="text-center font-normal"
              style={{
                width: px(256),
                height: px(92),
                fontSize: px(20),
              }}
            >
              Бронирование недоступно. Имеется задолженность {penalty} рублей Бронь{' '}
              <Link
                className="font-normal"
                style={{
                  color: COLORS.blueVivid,
                }}
                to={`${import.meta.env.VITE_REACT_APP_SITE_URL}/booking/${penaltyLocationId}/reservation/${reservationId}`}
                target="_blank"
              >
                {reservationId}
              </Link>
            </p>
          </div>
        );
        setPenaltyModalOptions(options);
        return;
      }

      getObjectBlock({ id: object?.id }).then(responceBlock => {
        if (!responceBlock.data.isBlocked) {
          if (locationId) {
            navigate(`/booking/${object?.id}/filter`, { state: { locationId } });
          } else {
            navigate(`/booking/${object?.id}`);
          }
        }

        if (responceBlock.data.isBlocked) {
          setIsCantReservModal(!isCantReservModal);
        }
      });
    });
  };

  const isDisabledConsole =
    !ssoToken ||
    (activeType !== 'object' &&
      activeType !== 'guide' &&
      activeType !== 'competition' &&
      activeType !== 'administeredObject' &&
      profile?.id !== 1);

  const isActiveId = useMemo(
    () => activeObjectId === 100_000_000 || activeObjectId === undefined,
    [activeObjectId]
  );

  const handleClickHints = () => {
    navigate('/booking/hints');
  };

  return (
    <section
      style={{
        position: 'relative',
        zIndex: 5,
        minWidth: px(320),
        minHeight: px(677),
      }}
    >
      <button
        disabled={activeType === undefined ? false : !isBookingAvailable}
        onClick={() => {
          if (activeType) {
            navigate(`/booking/${activeObjectId}/menu`);
          }

          if (!activeType) {
            navigate('/booking/menu');
          }
        }}
        type="button"
        className="flex cursor-pointer items-center justify-center overflow-hidden"
        style={{
          position: 'absolute',
          top: px(106),
          left: px(95),
          width: px(130),
          height: px(130),
          borderRadius: px(100),
          opacity: activeType === undefined ? 1 : isBookingAvailable ? 1 : 0.3,
        }}
      >
        <img
          src="/booking-cover.png"
          alt="cover"
          style={{
            position: 'absolute',
            minHeight: px(130),
            objectFit: 'cover',
          }}
        />
        <svg
          className="z-10"
          xmlns="http://www.w3.org/2000/svg"
          width={px(63.72)}
          height={px(73.252)}
          viewBox="0 0 63.72 73.252"
        >
          <g id="Сгруппировать_3131" data-name="Сгруппировать 3131" transform="translate(0 -2)">
            <g id="Сгруппировать_2773" data-name="Сгруппировать 2773" transform="translate(0 0)">
              <g id="Сгруппировать_2735" data-name="Сгруппировать 2735">
                <rect
                  id="Прямоугольник_618"
                  data-name="Прямоугольник 618"
                  width="0.879"
                  height="39.991"
                  rx="0.439"
                  transform="translate(8.996 35.964) rotate(13)"
                  fill="#fff"
                />
                <rect
                  id="Прямоугольник_619"
                  data-name="Прямоугольник 619"
                  width="0.879"
                  height="46.043"
                  rx="0.439"
                  transform="translate(48.34 35.449) rotate(90)"
                  fill="#fff"
                />
                <rect
                  id="Прямоугольник_620"
                  data-name="Прямоугольник 620"
                  width="0.879"
                  height="56.151"
                  rx="0.439"
                  transform="matrix(-0.978, 0.208, -0.208, -0.978, 63.72, 75.069)"
                  fill="#fff"
                />
                <rect
                  id="Прямоугольник_621"
                  data-name="Прямоугольник 621"
                  width="0.879"
                  height="17.918"
                  rx="0.439"
                  transform="translate(51.955 21.098) rotate(-151)"
                  fill="#fff"
                />
                <text
                  id="БРО"
                  transform="translate(17 13)"
                  fill="#fff"
                  fontSize="10"
                  fontWeight="300"
                  letterSpacing="0.3em"
                >
                  <tspan x="0" y="0">
                    БРО
                  </tspan>
                </text>
                <text
                  id="НИР"
                  transform="translate(17 28.001)"
                  fill="#fff"
                  fontSize="10"
                  fontWeight="300"
                  letterSpacing="0.3em"
                >
                  <tspan x="0" y="0">
                    НИР
                  </tspan>
                </text>
              </g>
              <text
                id="ОВА"
                transform="translate(17 51)"
                fill="#fff"
                fontSize="10"
                fontWeight="300"
                letterSpacing="0.3em"
              >
                <tspan x="0" y="0">
                  ОВА
                </tspan>
              </text>
              <text
                id="НИЯ"
                transform="translate(17 66.001)"
                fill="#fff"
                fontSize="10"
                fontWeight="300"
                letterSpacing="0.3em"
              >
                <tspan x="0" y="0">
                  НИЯ
                </tspan>
              </text>
            </g>
          </g>
        </svg>
      </button>
      <CircleButton
        onClick={APRedirect}
        onPointerDown={() => setApPressed(!(isDisabledConsole || isBelowIpadAir))}
        onPointerUp={() => setApPressed(false)}
        onPointerLeave={() => setApPressed(false)}
        disabled={isDisabledConsole || isBelowIpadAir}
        className="relative !bg-transparent hover:!bg-transparent active:!bg-transparent focus:!bg-transparent"
        style={{
          backgroundColor: 'transparent',
          position: 'absolute',
          top: px(20),
          left: px(20),
          height: px(100),
          width: px(100),
          borderRadius: '50%',
          overflow: 'hidden',
        }}
      >
        <span
          aria-hidden
          className="pointer-events-none transition-opacity"
          style={{
            position: 'absolute',
            inset: 0,
            backgroundImage: 'url(/assets/images/button-bg.svg)',
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'center',
            backgroundSize: '139% 139%',
            opacity: apPressed ? 0.5 : 0.3,
            pointerEvents: 'none',
          }}
        />
        <span
          style={{
            position: 'relative',
            zIndex: 1,
            fontSize: px(16),
            fontWeight: 500,
            color: 'white',
            opacity: isDisabledConsole ? 0.5 : 1,
          }}
        >
          console
        </span>
      </CircleButton>
      <CircleButton
        disabled
        style={{
          position: 'absolute',
          top: px(15),
          left: px(140),
          width: px(70),
          height: px(70),
          borderRadius: '50%',
        }}
        icon={{
          type: TypesIcon.LAMP_BLUE,
          viewBox: '0 0 24.715 29.646',
          width: px(38.17),
          height: px(45.78),
          fill: COLORS.white,
        }}
      />
      <CircleButton
        onClick={() => {
          if (isActiveId) navigate('/favourites');
          else navigate('/scanner');
        }}
        style={{
          position: 'absolute',
          top: px(56),
          left: px(220),
          width: px(85),
          height: px(85),
          borderRadius: '50%',
          color: COLORS.white,
        }}
        icon={
          isActiveId
            ? {
                type: TypesIcon.STAR,
                viewBox: '0 0 27.5 26.233',
                width: px(47),
                height: px(44.83),
                fill: COLORS.blueVivid,
              }
            : {
                type: TypesIcon.FRAME,
                viewBox: '0 0 44.835 44.835',
                width: px(44.835),
                height: px(44.835),
                fill: COLORS.blueVivid,
              }
        }
      />
      <CircleButton
        onClick={handleClickHints}
        style={{
          position: 'absolute',
          top: px(136),
          left: px(15),
          width: px(60),
          height: px(60),
          borderRadius: '50%',
        }}
        icon={{
          type: TypesIcon.SEVEN,
          viewBox: '0 0 24.5 31',
          width: px(32.25),
          height: px(37),
          fill: COLORS.blueVivid,
        }}
      />
      <CircleButton
        onClick={() =>
          navigate(
            isActiveId
              ? '/profile'
              : activeType === profileTypes.OBJECT ||
                  activeType === profileTypes.ADMINISTERED_OBJECT
                ? '/user-object'
                : activeType === profileTypes.COMPETITION ||
                    activeType === profileTypes.ADMINISTERED_COMPETITION
                  ? '/user-competition'
                  : '/user-guide'
          )
        }
        style={{
          position: 'absolute',
          top: px(181),
          left: px(230),
          width: px(75),
          height: px(75),
          borderRadius: '50%',
        }}
        icon={{
          type: TypesIcon.SETTINGS,
          viewBox: '0 0 28.214 28.214',
          width: px(44.1),
          height: px(44.1),
          fill: COLORS.blueVivid,
        }}
      />
      <CircleButton
        disabled
        style={{
          position: 'absolute',
          top: px(216),
          left: px(25),
          height: px(85),
          width: px(85),
          borderRadius: '50%',
          background: COLORS.blueVivid,
        }}
        icon={{
          type: TypesIcon.OPEN_MAIL,
          viewBox: '0 0 40.081 40.081',
          width: px(40.081),
          height: px(40.081),
          fill: COLORS.blueVivid,
        }}
      />
      <CircleButton
        disabled={isActiveId}
        style={{
          position: 'absolute',
          top: px(256),
          left: px(122),
          height: px(95),
          width: px(95),
          borderRadius: '50%',
          background: COLORS.blueVivid,
        }}
        onClick={() => navigate('/news')}
        icon={
          isActiveId
            ? {
                type: TypesIcon.CIRCLES,
                viewBox: '0 0 37.361 41.58',
                width: px(35.86),
                height: px(40.08),
                className: '[&_*]:!fill-[#0A84FE]',
                fill: COLORS.blueVivid,
              }
            : {
                type: TypesIcon.RECORDS,
                viewBox: '0 0 39.782 39.694',
                width: px(39.782),
                height: px(39.694),
                className: '[&_*]:!fill-[#0A84FE]',
                fill: COLORS.blueVivid,
              }
        }
      />

      {isActiveId ? (
        <CircleButton
          disabled
          style={{
            position: 'absolute',
            top: px(276),
            left: px(237),
            height: px(65),
            width: px(65),
            borderRadius: '50%',
            background: COLORS.blueVivid,
          }}
          icon={{
            type: TypesIcon.TOP,
            viewBox: '0 0 31.986 41.08',
            width: px(31.986),
            height: px(41.08),
            fill: COLORS.blueVivid,
            className: '[&_*]:!fill-[#0A84FE]',
          }}
        />
      ) : (
        <div
          className="absolute flex items-center justify-center"
          style={{
            top: px(276),
            left: px(237),
            width: px(65),
            height: px(65),
            borderRadius: '50%',
            background: COLORS.veryDarkBlue,
          }}
        >
          <CircleButton
            onClick={() => {
              if (activeType === profileTypes.OBJECT) {
                openBooking(activeObjectId);
                return;
              }

              navigate(
                activeType === profileTypes.GUIDE
                  ? '/guide-offers/edit'
                  : activeType === profileTypes.COMPETITION
                    ? `/competition/registration/${activeObjectId}`
                    : `/booking/${activeObjectId}`
              );
            }}
            disabled={!isBookingAvailable && activeType !== profileTypes.GUIDE}
            style={{
              height: px(50),
              width: px(50),
              borderRadius: '50%',
              background: COLORS.blueVivid,
            }}
            icon={{
              type: TypesIcon.GAMES_WHITE,
              viewBox: '0 0 24.13 26.85',
              width: px(24.13),
              height: px(26.85),
              color: COLORS.white,
              currentColor: COLORS.white,
            }}
          />
        </div>
      )}

      {isActiveId ? (
        <CircleButton
          disabled
          style={{
            position: 'absolute',
            top: px(321),
            left: px(37),
            height: px(75),
            width: px(75),
            borderRadius: '50%',
            background: COLORS.blueVivid,
          }}
          icon={{
            type: TypesIcon.NOTE,
            viewBox: '0 0 40.375 29.125',
            width: px(40.375),
            height: px(29.125),
            fill: COLORS.blueVivid,
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            top: px(321),
            left: px(37),
            height: px(75),
            width: px(75),
            borderRadius: '50%',
            background: COLORS.blueVivid,
            opacity: 0.3,
          }}
        />
      )}
      {isActiveId ? (
        <CircleButton
          disabled
          style={{
            position: 'absolute',
            top: px(361),
            left: px(174),
            width: px(105),
            height: px(105),
            borderRadius: '50%',
            background: COLORS.blueVivid,
          }}
          icon={{
            type: TypesIcon.SOMETHING,
            viewBox: '0 0 42.776 47.765',
            width: px(42.776),
            height: px(47.765),
            fill: COLORS.blueVivid,
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            top: px(361),
            left: px(174),
            width: px(105),
            height: px(105),
            borderRadius: '50%',
            background: COLORS.blueVivid,
            opacity: 0.3,
          }}
        />
      )}
      {isActiveId ? (
        <CircleButton
          disabled
          style={{
            position: 'absolute',
            top: px(416),
            left: px(69),
            width: px(85),
            height: px(85),
            borderRadius: '50%',
            background: COLORS.blueVivid,
          }}
          icon={{
            type: TypesIcon.NOTEBOOK,
            viewBox: '0 0 42 42.688',
            width: px(42),
            height: px(42.688),
            fill: COLORS.blueVivid,
          }}
        />
      ) : (
        <div
          style={{
            position: 'absolute',
            top: px(416),
            left: px(69),
            width: px(85),
            height: px(85),
            borderRadius: '50%',
            background: COLORS.blueVivid,
            opacity: 0.3,
          }}
        />
      )}
      <CircleButton
        disabled
        style={{
          position: 'absolute',
          top: px(481),
          left: px(265),
          width: px(40),
          height: px(40),
          borderRadius: '50%',
        }}
        icon={{
          type: TypesIcon.DOTS_MORE,
          viewBox: '0 0 28 6',
          width: px(28),
          height: px(6),
          className: '[&_*]:!fill-[#0A84FE] [&_*]:!stroke-[#0A84FE]',
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: px(501),
          left: px(15),
          width: px(65),
          height: px(65),
          borderRadius: '50%',
          background: COLORS.blueVivid,
          opacity: 0.3,
        }}
      />
      <div
        style={{
          position: 'absolute',
          top: px(486),
          left: px(154),
          width: px(85),
          height: px(85),
          borderRadius: '50%',
          background: COLORS.blueVivid,
          opacity: 0.3,
        }}
      />
      {penaltyModalOptions?.show && (
        <CustomAlert
          onClickButtonSubmit={() => {
            const options = { ...penaltyModalOptions };
            options.show = !options.show;
            surchargeReservation(options.ticketId)
              .then(response => {
                if (response?.data?.data?.paymentLink)
                  window.location.href = response?.data?.data?.paymentLink;
              })
              .catch(error => console.error(error));
            setPenaltyModalOptions(options);
          }}
          onClickButtonClose={() => {
            const options = { ...penaltyModalOptions };
            options.show = !options.show;
            setPenaltyModalOptions(options);
          }}
          buttonLeftText="Нет"
          buttonRightText="Оплатить"
        >
          {penaltyModalOptions.children}
        </CustomAlert>
      )}
      {isCantReservModal && (
        <CustomAlert
          single
          onClickButtonSubmit={() => {
            setIsCantReservModal(!isCantReservModal);
          }}
          onClickButtonClose={() => {
            setIsCantReservModal(!isCantReservModal);
          }}
          title="Вы не можете бронировать объекты и услуги на этом водоеме"
          buttonRightText="Ок"
        />
      )}
    </section>
  );
};

export default Menu;
