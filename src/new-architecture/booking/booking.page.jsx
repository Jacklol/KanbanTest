/* eslint-disable unicorn/prefer-ternary */
import './booking.page.scss';

import { LoaderComponent } from '@components';
import { isWithinInterval } from 'date-fns';
import { toZonedTime } from 'date-fns-tz';
import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
import { BlueBackground } from './shared/blue-background/blue-background';
import { Header } from './shared/header';

export const BookingPage = () => {
  const navigate = useNavigate();
  const {
    setData: setBooking,
    data: { locations, object, selectedLocationId, user, loading, filterData },
  } = useBooking();

  const [typePage, setTypePage] = useState(LocationTypes.FISHING);
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const isUserOwnerObject = useMemo(() => object?.createdById === user?.id, [user, object]);

  const changePageTypeInLocalStorage = useCallback(
    pageType => {
      const dataToSet = filterData ? { ...filterData, pageType } : { pageType };
      localStorage.setItem('filter_data', JSON.stringify(dataToSet));
      setBooking({ filterData: dataToSet });
    },
    [filterData, setBooking],
  );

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
      locations?.find(item => item.type === 'FISHING' && item?.isVisible)?.id ||
      locations?.find(item => item.type === 'REST')?.id,
    [locations],
  );

  useEffect(() => {
    if (!selectedLocationId) {
      setBooking({ selectedLocationId: defaultDropdownElement });
    }
  }, [object]);

  const buttonIsDisabled = useCallback(
    (el, locationsFound) => {
      if (el.type === LocationTypes.PAUSE || el.type === LocationTypes.SPORT) {
        return false;
      }

      if (locationsFound?.sections?.length <= 0 || !locationsFound?.isVisible) {
        return true;
      }

      if (locationsFound?.allowanceSectionGroups.length > 0) {
        const isAllowance = locationsFound.sections.some(section => {
          const allowance = locationsFound.allowanceSectionGroups.find(
            allowanceGroup => section.sectionAllowanceGroupId === allowanceGroup.id,
          );

          const zonedToday = toZonedTime(new Date(), locationsFound.timeZone);

          const checkIsBlocked = sectionGroup => {
            const zonedStart = toZonedTime(sectionGroup.blockStart, locationsFound.timeZone);
            const zonedEnd = toZonedTime(sectionGroup.blockEnd, locationsFound.timeZone);

            return (
              sectionGroup.isBlocked &&
              isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd })
            );
          };

          const checkIsOpen = sectionGroup => {
            const zonedStart = toZonedTime(sectionGroup.openStart, locationsFound.timeZone);
            const zonedEnd = toZonedTime(sectionGroup.openEnd, locationsFound.timeZone);

            return (
              sectionGroup.isOpen &&
              isWithinInterval(zonedToday, { start: zonedStart, end: zonedEnd })
            );
          };

          return allowance === undefined
            ? false
            : !checkIsBlocked(allowance) && checkIsOpen(allowance);
        });
        if (!isAllowance) {
          return true;
        }
        // eslint-disable-next-line no-else-return
      } else {
        return true;
      }

      if (locationsFound?.prices?.length > 0) {
        const isPrice = locationsFound.prices.some(price =>
          price.rates.some(rate =>
            locationsFound.type === LocationTypes.FISHING
              ? [rate.isCaught, rate.isHelp, rate.isWithNorm, rate.isWithoutNorm].includes(true) ||
                rate.customRates.some(customRate => customRate.checked === true)
              : !!rate.cost,
          ),
        );
        if (!isPrice) {
          return true;
        }
      } else {
        // eslint-disable-next-line no-else-return
        return true;
      }

      if (
        el.type === LocationTypes.PAUSE ||
        el.type === LocationTypes.SPORT ||
        el.type === LocationTypes.SERVICE
      ) {
        return false;
      }

      return !locationsFound;
    },
    [isUserOwnerObject],
  );

  const getButtonsOffers = () =>
    arrayOfOffers.map(el => {
      let locationsFound = null;

      // eslint-disable-next-line no-restricted-syntax
      for (const location of locations || []) {
        if (!locationsFound && location.type === el.type) {
          locationsFound = location;
        }
        if (
          location.id === selectedLocationId &&
          location.type === el.type &&
          location.type === LocationTypes.FISHING
        ) {
          locationsFound = location;
          break;
        }
      }

      const changeLocation = () => {
        if (!el.selected) {
          // eslint-disable-next-line no-param-reassign
          el.selected = true;
          setBooking({ selectedLocationId: locationsFound?.id, pauseSportPageType: false });
        }
      };

      const moveToFilter = () => {
        if (el.selected) {
          setBooking({
            pauseSportPageType: false,
          });
          navigate(`/booking/${object?.id}/filter`);
        }
      };

      const fishingHandlerOwner = () => {
        if (typePage === LocationTypes.FISHING) {
          if (el.type === LocationTypes.FISHING) {
            setTypePage(PageTypes.OWNERFISHING);
          }
          changeLocation();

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
        moveToFilter();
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
        changePageTypeInLocalStorage(LocationTypes.REST);
        changeLocation();
        moveToFilter();
      };

      const serviceHandler = () => {
        changePageTypeInLocalStorage(LocationTypes.SERVICE);
        changeLocation();
        moveToFilter();
      };

      const pauseFishingHandler = () => {
        setBooking({
          pauseSportPageType: LocationTypes.PAUSE,
        });
        navigate(`/booking/${object?.id}/sector-selection`);
      };

      const sportHandler = () => {
        setBooking({
          pauseSportPageType: LocationTypes.SPORT,
        });
        navigate(`/booking/${object?.id}/sector-selection`);
      };

      // eslint-disable-next-line sonarjs/no-identical-functions
      const pauseRestHandler = () => {
        setBooking({
          pauseSportPageType: LocationTypes.PAUSE,
        });
        navigate(`/booking/${object?.id}/sector-selection`);
      };

      const isButtonDisabled = buttonIsDisabled(el, locationsFound);

      return (
        <button
          // eslint-disable-next-line jsx-a11y/mouse-events-have-key-events
          onMouseOver={() => {
            // eslint-disable-next-line no-param-reassign
            el.selected = false;
          }}
          key={el.name}
          disabled={isButtonDisabled}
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
          className={`offerButton ${isButtonDisabled ? 'isButtonDisabled' : ''} ${el.type === LocationTypes.PAUSE ? 'pause' : ''} ${el.type === LocationTypes.SPORT ? 'sport' : ''}`}
          type="button"
          style={{
            width: px(90),
            height: px(207),
            borderWidth: 1,
            borderRadius: px(15),
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            opacity: isButtonDisabled ? '30%' : '100%',
          }}
        >
          <div
            style={{
              marginTop: px(20),
              marginBottom: px(13),
              height: px(43),
              opacity:
                isButtonDisabled ||
                LocationTypes.PAUSE === el.type ||
                LocationTypes.SPORT === el.type
                  ? 1
                  : 0.5,
            }}
          >
            {el.icon}
          </div>
          <div
            style={{
              height: px(71),
              display: 'grid',
              gridAutoFlow: 'row',
              gridAutoRows: px(10),
              gap: px(3),
              marginBottom: px(2),
            }}
          >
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
          <h4 style={{ color: 'white', fontSize: px(15), fontWeight: 400 }}>{el.name}</h4>
        </button>
      );
    });

  return loading === true ? (
    <LoaderComponent />
  ) : (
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
              setTypePage(LocationTypes.FISHING);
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
      <BlueBackground />
      <div>
        <div
          className="flex"
          style={{
            paddingTop: px(87),
            paddingRight: px(46),
            paddingLeft: px(42),
          }}
        >
          <div style={{ width: px(30), display: 'flex', alignItems: 'center' }}>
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
          <h4
            style={{
              fontSize: px(32),
              lineHeight: px(32),
              color: 'white',
              opacity: '50%',
              paddingBottom: px(3),
            }}
          >
            Предложения
          </h4>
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
              opacity={50}
              items={locations?.map(({ name: label, id: value, isVisible }) => ({
                label,
                value,
                isVisible,
              }))}
              value={selectedLocationId}
              onChange={val => {
                setBooking({ selectedLocationId: val });
                setTypePage(LocationTypes.FISHING);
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
