import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link } from 'react-router-dom';

import { getProfile } from '../actions/profile';
import { px } from '../constants/Px';
import { getPlasholderName } from '../new-architecture/utils';
import {
  authActiveIdSelector,
  authActiveType,
  authSelector,
  isBiometricSelector,
} from '../selectors/auth';
import { competitionLogoSelector, competitionSelector } from '../selectors/competition';
import { eventSelector } from '../selectors/event';
import { logoObjectSelector } from '../selectors/get-event';
import { guideLogoSelector, guideSelector } from '../selectors/guide';
import { profileByIdSelector, profileSelector } from '../selectors/profile';
import { TypesIcon } from '../types/TypesIcon';
import { Icon } from './Icon';

const getImageUrl = (activeType, event, guide, competition, profile) => {
  if (activeType === 'object' || activeType === 'administeredObject') {
    const logo = event?.EventAttachment?.find(item => item.type === 'LOGO');
    if (logo) {
      return `${process.env.REACT_APP_STATIC_URL}${logo.imageUrl}`;
    }
  }
  if (activeType === 'competition' || activeType === 'administeredCompetition') {
    const competitionLogo = competition?.attachments?.find(item => item.type === 'LOGO');
    if (competitionLogo) {
      return `${process.env.REACT_APP_STATIC_URL}${competitionLogo.url}`;
    }
  }
  if (activeType === 'guide' || activeType === 'administeredGuide') {
    const guideLogo = guide?.attachments?.find(item => item.type === 'LOGO');
    if (guideLogo) {
      return `${process.env.REACT_APP_STATIC_URL}${guideLogo.url}`;
    }
  }
  if (!activeType) {
    const avatar = profile?.avatar?.url;
    if (avatar) {
      return `${process.env.REACT_APP_STATIC_URL}${avatar}`;
    }
  }

  return null;
};

export const HeaderWithSearch = ({ setSearchReq }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const activeType = useSelector(authActiveType);
  const profile = useSelector(
    activeType === 'administeredProfile' ? profileByIdSelector : profileSelector,
  );
  const [search, setSearch] = useState(false);
  const [searchValue, setSearchValue] = useState('');
  const [unreadNotificationsCount, setUnreadNotificationsCount] = useState();
  const auth = useSelector(authSelector);
  const eventSelectorData = useSelector(eventSelector);
  const isBiometric = useSelector(isBiometricSelector);
  const activeId = useSelector(authActiveIdSelector);
  const competition = useSelector(competitionSelector);
  const guide = useSelector(guideSelector);

  const logo = useSelector(
    activeType === 'object' || activeType === 'administeredObject'
      ? logoObjectSelector
      : activeType === 'competition' || activeType === 'administeredCompetition'
        ? competitionLogoSelector
        : guideLogoSelector,
  );

  const closeSearch = () => {
    setSearchValue('');
    setSearchReq('');
    setSearch(false);
  };

  const handleClose = () => {
    navigate(-1);
  };

  const handleKeyPress = event => {
    if (event.key === 'Escape') {
      setSearchValue('');
    }
    if (event.key === 'Enter') {
      setSearchReq(searchValue);
    }
    if (event.key === 'Backspace') {
      if (searchValue.length > 0) setSearchReq(searchValue.slice(0, -1));
    }
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  useEffect(() => {
    if (searchValue?.length >= 3) setSearchReq(searchValue);
  }, [searchValue]);

  useEffect(() => {
    const eventSource = new EventSource(`${process.env.REACT_APP_API_URL}/notification/count`, {
      withCredentials: true,
    });

    const onMessage = event => {
      const data = JSON.parse(event.data);
      setUnreadNotificationsCount(unreadNotificationCount => {
        const nextCount = (unreadNotificationCount ?? 0) + data.unreadCount;
        return nextCount || null;
      });
    };
    eventSource.addEventListener('message', onMessage);

    return () => {
      eventSource.close();
      eventSource.removeEventListener('message', onMessage);
    };
  }, []);

  const handleChangeSearch = () => {
    setSearch(true);
  };

  return (
    <header className="header">
      <nav className="header__navbar navbar">
        <div className="flex items-center">
          <div onClick={handleClose} onKeyDown={handleClose} className="cursor-pointer">
            <Icon
              type={TypesIcon.COLORBACK}
              viewBox="0 0 11.61 19.762"
              width={px(11.61)}
              height={px(19.762)}
            />
          </div>
          <div
            style={{
              marginLeft: search ? px(46.39) : px(58.39),
              marginRight: !search && px(105.85),
              width: search && px(175),
              height: search && px(40),
              paddingLeft: search && px(12),
              paddingRight: search && px(11),
              borderRadius: search && px(50),
              gap: px(4.8),
            }}
            className={`${
              search &&
              'flex items-center border-[1px] border-solid  border-black border-opacity-30'
            } cursor-pointer`}
            onClick={handleChangeSearch}
            onKeyDown={handleChangeSearch}
          >
            <Icon
              type={TypesIcon.BLACKSEARCH}
              width={px(21.357)}
              height={px(21.358)}
              viewBox="0 0 21.357 21.358"
            />
            {search && (
              <input
                placeholder="Искать..."
                className="header__input w-full outline-none"
                style={{ height: px(36), fontSize: px(20), lineHeight: px(26) }}
                value={searchValue}
                onKeyDown={handleKeyPress}
                onChange={e => {
                  setSearchValue(e.target.value);
                }}
              />
            )}
          </div>
          {!search && (
            <div
              style={{
                width: px(38),
                height: px(40),
                marginRight: px(30),
              }}
              className="navbar__item navbar-item"
            >
              <a href="/notifications" className="navbar-item__link notifications">
                <Icon
                  type={TypesIcon.HEADERBELL}
                  width={px(19.901)}
                  height={px(22.643)}
                  viewBox="0 0 19.901 22.643"
                />
              </a>
            </div>
          )}

          {search ? (
            <div
              style={{ height: px(38), width: px(40) }}
              className="flex cursor-pointer items-center justify-center"
              onClick={closeSearch}
              onKeyDown={closeSearch}
            >
              <Icon type={TypesIcon.CLOSE} viewBox="0 0 17 17" width={px(17)} height={px(17)} />
            </div>
          ) : (
            <Link
              className="navbar-item__link"
              to={`${auth ? '/profile' : isCode || isBiometric ? '/face-id' : '/login'}`}
            >
              {auth &&
              (activeId && activeId !== 100_000_000 && activeType !== 'administeredProfile'
                ? logo
                : profile?.id) ? (
                <div
                  style={{ height: px(40), width: px(40) }}
                  className="flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-50"
                >
                  {(
                    activeId && activeId !== 100_000_000 && activeType !== 'administeredProfile'
                      ? logo
                      : profile?.profileImage?.url
                  ) ? (
                    <img
                      alt="avatar"
                      style={{
                        width: px(40),
                        height: px(40),
                        borderRadius: px(40),
                      }}
                      src={`${process.env.REACT_APP_STATIC_URL}${
                        activeId && activeId !== 100_000_000 && activeType !== 'administeredProfile'
                          ? logo
                          : profile?.profileImage?.url
                      }`}
                    />
                  ) : (
                    <p
                      className="font-light text-black"
                      style={{ fontSize: px(32), lineHeight: px(43) }}
                    >
                      {profile?.name?.charAt(0)?.toUpperCase()}
                    </p>
                  )}
                </div>
              ) : getImageUrl(activeType, eventSelectorData, guide, competition, profile) ? (
                <img
                  alt="avatar"
                  style={{
                    width: px(40),
                    height: px(40),
                    borderRadius: px(40),
                    border: '1px solid gray',
                  }}
                  src={getImageUrl(activeType, eventSelectorData, guide, competition, profile)}
                />
              ) : (
                <div
                  style={{ height: px(40), width: px(40) }}
                  className="flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-50"
                >
                  <p
                    className="font-light text-black"
                    style={{ fontSize: px(32), lineHeight: px(43) }}
                  >
                    {getPlasholderName(activeType, eventSelectorData, guide, competition, profile)}
                  </p>
                </div>
              )}
            </Link>
          )}
        </div>
      </nav>
    </header>
  );
};

export default HeaderWithSearch;
