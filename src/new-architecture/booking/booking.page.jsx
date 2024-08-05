import bgBlue from '@assets/images/bg-blue.jpg';
import React, { useCallback, useEffect, useLayoutEffect, useMemo, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router';

import { TypesIcon } from '../../types/TypesIcon';
import { Dropdown, Icon } from '../shared';
import { px } from '../utils';
import {
  ArrayOfOffersClient,
  ArrayOfOffersOwnerFishing,
  ArrayOfOffersOwnerRest,
  LocationTypes,
  PageTypes,
} from './constants/types';
import { useBooking } from './hooks';
import { Header } from './shared/header';

export const BookingPage = () => {
  const navigate = useNavigate();
  const {
    setData: setBooking,
    data: { locations, object, selectedLocationId, user },
  } = useBooking();

  const [typePage, setTypePage] = useState('FISHING');
  const { pathname } = useLocation();
  const dispatch = useDispatch();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  const arrayOfOffers = useMemo(() => {
    if (typePage === PageTypes.OWNERREST) {
      return ArrayOfOffersOwnerRest;
    }

    if (typePage === PageTypes.OWNERFISHING) {
      return ArrayOfOffersOwnerFishing;
    }

    return ArrayOfOffersClient;
  }, [typePage]);

  const defaultDropdownElement = useMemo(
    () =>
      locations?.find(item => item.type === 'FISHING')?.id ||
      locations?.find(item => item.type === 'REST')?.id,
    [locations],
  );

  useEffect(() => {
    if (!selectedLocationId) {
      setBooking({ selectedLocationId: defaultDropdownElement });
    }
  }, [object]);

  const buttonIsActive = useCallback(
    (el, locationsFound) => {
      if (isUserOwnerObject && el.type === LocationTypes.SERVICE) {
        return true;
      }

      if (el.type === LocationTypes.PAUSE || el.type === LocationTypes.SPORT) {
        return false;
      }

      if (el.type === LocationTypes.SERVICE) {
        return false;
      }

      if (
        (el.type === LocationTypes.REST || el.type === LocationTypes.SERVICE) &&
        locationsFound?.sections?.lenght <= 0
      ) {
        return false;
      }

      return !locationsFound;
    },
    [locations],
  );

  const getButtonsOffers = () =>
    arrayOfOffers.map(el => {
      const locationsFound = locations?.find(item => item.type === el.type);

      const changeLocation = () => {
        if (!el.selected) {
          // eslint-disable-next-line no-param-reassign
          el.selected = true;
          setBooking({ selectedLocationId: locationsFound?.id });
        }
      };

      const moveToFilter = () => {
        if (el.selected) {
          navigate(`/booking/${object?.id}/filter`);
        }
      };

      const fishingHandlerOwner = () => {
        if (typePage === LocationTypes.FISHING) {
          if (el.type === LocationTypes.FISHING) {
            setTypePage(PageTypes.OWNERFISHING);
          } else {
            changeLocation();
          }

          return;
        }

        if (typePage === PageTypes.OWNERREST) {
          changeLocation();
          setTypePage(PageTypes.OWNERFISHING);
          return;
        }

        if (
          el.type === LocationTypes.FISHING &&
          locations.find(item => item.id === selectedLocationId).type === LocationTypes.FISHING
        ) {
          // eslint-disable-next-line no-param-reassign
          el.selected = true;
          moveToFilter();

          return;
        }

        changeLocation();
      };

      const fishingHandlerClient = () => {
        if (
          el.type === LocationTypes.FISHING &&
          locations.find(item => item.id === selectedLocationId).type === LocationTypes.FISHING
        ) {
          // eslint-disable-next-line no-param-reassign
          el.selected = true;
          moveToFilter();

          return;
        }

        changeLocation();
      };

      const restHandlerOwner = () => {
        if (typePage === LocationTypes.FISHING) {
          setTypePage(PageTypes.OWNERREST);
          changeLocation();
          return;
        }

        if (typePage === PageTypes.OWNERREST) {
          changeLocation();
          moveToFilter();
        }
      };

      const restHandlerClient = () => {
        moveToFilter();
        changeLocation();
      };

      const serviceHandler = () => {
        moveToFilter();
        changeLocation();
      };

      const pauseFishingHandler = () => {
        setBooking({
          pauseSportPageType: LocationTypes.PAUSE,
        });
        navigate(`/booking/${object?.id}/filter`);
      };

      const sportHandler = () => {
        setBooking({
          pauseSportPageType: LocationTypes.SPORT,
        });
        navigate(`/booking/${object?.id}/filter`);
      };

      // eslint-disable-next-line sonarjs/no-identical-functions
      const pauseRestHandler = () => {
        setBooking({
          pauseSportPageType: LocationTypes.PAUSE,
        });
        navigate(`/booking/${object?.id}/filter`);
      };

      return (
        <button
          // eslint-disable-next-line jsx-a11y/mouse-events-have-key-events
          onMouseOver={() => {
            // eslint-disable-next-line no-param-reassign
            el.selected = false;
          }}
          key={el.name}
          disabled={buttonIsActive(el, locationsFound)}
          onClick={() => {
            // allHandle();
            if (el.type === LocationTypes.FISHING && isUserOwnerObject) {
              fishingHandlerOwner();
            }
            if (el.type === LocationTypes.FISHING && !isUserOwnerObject) {
              fishingHandlerClient();
            }
            if (el.type === LocationTypes.REST && isUserOwnerObject) {
              restHandlerOwner();
            }
            if (el.type === LocationTypes.REST && !isUserOwnerObject) {
              restHandlerClient();
            }

            if (el.type === LocationTypes.PAUSE && typePage === PageTypes.OWNERFISHING) {
              pauseFishingHandler();
            }

            if (el.type === LocationTypes.PAUSE && typePage === PageTypes.OWNERREST) {
              pauseRestHandler();
            }

            if (el.type === LocationTypes.SERVICE) {
              serviceHandler();
            }

            if (el.type === LocationTypes.SPORT) {
              sportHandler();
            }
          }}
          className={
            buttonIsActive(el, locationsFound)
              ? 'border-[#444444]'
              : `border-[#444444] 
              ${el.type === LocationTypes.PAUSE ? 'hover:border-[#FAFA06]' : 'hover:border-[#0A84FE]'} 
              ${el.type === LocationTypes.SPORT ? 'hover:border-[#FE00FF]' : 'hover:border-[#0A84FE]'}`
          }
          type="button"
          style={{
            width: px(90),
            height: px(207),
            borderWidth: 1,
            borderRadius: px(15),
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: buttonIsActive(el, locationsFound) ? '50%' : '100%',
          }}
        >
          <div
            style={{
              marginTop: px(20),
              marginBottom: px(15),
              height: px(43),
            }}
          >
            {el.icon}
          </div>
          <div style={{ marginBottom: px(15) }}>
            {el.offers.map(item => (
              <p
                key={item}
                style={{
                  color: 'white',
                  fontSize: px(10),
                  textAlign: 'center',
                  lineHeight: 'normal',
                }}
              >
                {item}
              </p>
            ))}
          </div>
          <h4 style={{ color: 'white', fontSize: px(15) }}>{el.name}</h4>
        </button>
      );
    });

  return (
    <main
      style={{
        background: 'none',
        position: 'relative',
      }}
    >
      <div
        style={{
          position: 'fixed',
          top: 0,
          width: px(320),
          zIndex: 20,
          backgroundColor: '#FFFFFF',
        }}
      >
        <Header
          backHandler={() => {
            if (typePage === PageTypes.OWNERFISHING || typePage === PageTypes.OWNERREST) {
              setTypePage('FISHING');
              return;
            }

            navigate(`/object/${object?.id}`);
          }}
          showLeftBackButton={
            typePage === PageTypes.OWNERFISHING || typePage === PageTypes.OWNERREST
          }
          showHeaderTitle
        />
      </div>

      <div
        style={{
          position: 'fixed',
          width: px(320),
          height: '100dvh',
          backgroundImage: `url(${bgBlue})`,
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100dvw 100dvh',
          zIndex: -1,
        }}
      />
      <div>
        <div
          className="flex"
          style={{
            paddingTop: px(90),
            paddingRight: px(46),
            paddingLeft: px(42),
          }}
        >
          <div style={{ width: px(30) }}>
            <Icon
              style={{
                opacity: '50%',
              }}
              type={TypesIcon.SETTINGSBOOKING}
              width={px(20)}
              height={px(19)}
              viewBox="0 0 20 19"
            />
          </div>
          <h4 style={{ fontSize: px(32), color: 'white', opacity: '50%' }}>Предложения</h4>
        </div>
        <div
          style={{
            paddingRight: px(15),
            paddingLeft: px(15),
          }}
        >
          <div
            style={{
              marginBottom: px(20),
            }}
          >
            <Dropdown
              light
              items={locations?.map(({ name: label, id: value }) => ({
                label,
                value,
              }))}
              value={selectedLocationId}
              onChange={val => {
                setBooking({ selectedLocationId: val });
              }}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            {getButtonsOffers()}
          </div>
        </div>
      </div>
    </main>
  );
};
export default BookingPage;
