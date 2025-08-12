import { getCompetitionCabinet } from '@actions/competition/thunks';
import { getEvent } from '@actions/event';
import { getGuideCabinet } from '@actions/guide';
import { getProfile, getProfileById } from '@actions/profile';
import COLORS from '@colors';
import { ImgLogoHeader } from '@components/header-component/img-logo-header';
import { Search } from '@components/search';
import { profileTypes } from '@constants/Component';
import { px } from '@constants/Px';
import useNotificationCount from '@hooks/useNotificationCount';
import {
  authActiveIdSelector,
  authActiveType,
  authSelector,
  isBiometricSelector,
  isCodeSelector,
} from '@selectors/auth';
import { competitionLogoSelector, competitionSelector } from '@selectors/competition';
import { eventSelector } from '@selectors/event';
import { logoObjectSelector } from '@selectors/get-event';
import { guideLogoSelector, guideSelector } from '@selectors/guide';
import { profileByIdSelector, profileSelector } from '@selectors/profile';
import { TypesIcon } from '@types/TypesIcon';
import { lazy, Suspense, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useLocation, useNavigate } from 'react-router-dom';

const LogoIcon = lazy(() => import('@/new-architecture/icons/logo'));
import { Icon } from '@/new-architecture/shared';
const Modal = lazy(() => import('@/new-architecture/shared').then(m => ({ default: m.Modal })));
const ObjectSearchForOwnerModal = lazy(() =>
  import('@/new-architecture/shared/object-search-for-owner-modal').then(m => ({
    default: m.ObjectSearchForOwnerModal,
  }))
);

export const Header = ({ menuToggleOpen, showFilter, showSearch, setShowSearch, fixed }) => {
  const dispatch = useDispatch();
  const { pathname, state } = useLocation();
  const navigate = useNavigate();

  const auth = useSelector(authSelector);
  const isBiometric = useSelector(isBiometricSelector);
  const isCode = useSelector(isCodeSelector);
  const id = useSelector(authActiveIdSelector);
  const activeType = useSelector(authActiveType);
  const logo = useSelector(
    activeType === profileTypes.OBJECT || activeType === profileTypes.ADMINISTERED_OBJECT
      ? logoObjectSelector
      : activeType === profileTypes.COMPETITION ||
          activeType === profileTypes.ADMINISTERED_COMPETITION
        ? competitionLogoSelector
        : guideLogoSelector
  );

  const eventSelectorData = useSelector(eventSelector);
  const profile = useSelector(
    activeType === profileTypes.ADMINISTERED_PROFILE ? profileByIdSelector : profileSelector
  );
  const competition = useSelector(
    activeType === profileTypes.COMPETITION || activeType === profileTypes.ADMINISTERED_COMPETITION
      ? competitionSelector
      : guideSelector
  );

  const [searchMenuOpen, setSearchMenuOpen] = useState(false);

  const golfButtonNavigate =
    id === 100_000_000 || id === undefined || activeType === profileTypes.ADMINISTERED_PROFILE
      ? '/'
      : activeType === profileTypes.OBJECT || activeType === profileTypes.ADMINISTERED_OBJECT
        ? `/object/${id}`
        : activeType === profileTypes.COMPETITION ||
            activeType === profileTypes.ADMINISTERED_COMPETITION
          ? `/competition/${id}`
          : `/guide/${id}`;

  const preloadModals = () => {
    if (activeType === profileTypes.OBJECT) {
      import('@/new-architecture/shared/object-search-for-owner-modal');
    } else {
      import('@/new-architecture/shared');
    }
  };

  const handleOpen = () => {
    preloadModals();
    if (pathname === '/user-account') window.scrollTo(0, 0);
    if (
      activeType !== profileTypes.ADMINISTERED_OBJECT &&
      activeType !== profileTypes.COMPETITION &&
      activeType !== profileTypes.ADMINISTERED_COMPETITION &&
      activeType !== profileTypes.GUIDE &&
      activeType !== profileTypes.ADMINISTERED_GUIDE
    )
      setShowSearch(true);
  };

  const handleNavigate = () => {
    const nextPath = state?.prevPath || '/user-account';
    navigate(nextPath, {
      state: { prevPath: pathname },
    });
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  useEffect(() => {
    if (activeType === profileTypes.OBJECT || activeType === profileTypes.ADMINISTERED_OBJECT) {
      dispatch(getEvent({ id }));
    }
    if (
      activeType === profileTypes.COMPETITION ||
      activeType === profileTypes.ADMINISTERED_COMPETITION
    ) {
      dispatch(getCompetitionCabinet({ id }));
    }
    if (activeType === profileTypes.GUIDE || activeType === profileTypes.ADMINISTERED_GUIDE) {
      dispatch(getGuideCabinet({ id }));
    }
    if (activeType === profileTypes.ADMINISTERED_PROFILE) {
      dispatch(getProfileById({ id }));
    }
  }, [id, activeType]);

  const unreadNotificationsCount = useNotificationCount();

  return (
    <header className={`header ${fixed ? 'fixed' : 'sticky'}`}>
      <nav className="header__navbar navbar">
        <ul className={`navbar__items ${menuToggleOpen && 'center'}`}>
          <li
            className="navbar__item navbar-item "
            style={{ marginRight: px(6), marginLeft: px(-6) }}
          >
            <div className="navbar-item__link" onClick={handleOpen} onKeyDown={handleOpen}>
              <div>
                <Icon
                  type={TypesIcon.BLACK_SEARCH}
                  width={px(21.357)}
                  height={px(21.358)}
                  viewBox="0 0 21.357 21.358"
                />
              </div>
            </div>
          </li>

          {!auth && (
            <Link className="text-black" to="/">
              <p className="navbar__item-text notranslate whitespace-nowrap">booking.fishing</p>
            </Link>
          )}
          {auth && (
            <li className="navbar__item navbar-item">
              <Link className="navbar-item__link" to={golfButtonNavigate}>
                <Suspense fallback={null}>
                  <LogoIcon
                    style={{
                      width: px(35.7),
                      height: px(40),
                    }}
                  />
                </Suspense>
              </Link>
            </li>
          )}
          {auth && (
            <div
              className="navbar__item navbar-item"
              onClick={handleNavigate}
              onKeyDown={handleNavigate}
            >
              <div className="navbar-item__link">
                {!menuToggleOpen && (
                  <Icon
                    type={TypesIcon.BURGER_MENU}
                    width={px(22)}
                    height={px(18)}
                    viewBox="0 0 22 18"
                  />
                )}
                {menuToggleOpen && (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="17"
                    height="17"
                    viewBox="0 0 17 17"
                    className="navbar-item__icon--close"
                  >
                    <path
                      id="Контур_531"
                      data-name="Контур 531"
                      d="M9.439,8.5l7.366-7.366A.664.664,0,1,0,15.866.2L8.5,7.562,1.133.2a.664.664,0,0,0-.939.939L7.561,8.5.194,15.867a.664.664,0,0,0,.939.939L8.5,9.44l7.366,7.366a.664.664,0,1,0,.939-.939Z"
                      transform="translate(0 -0.001)"
                      fill={COLORS.darkGrayVery}
                    />
                  </svg>
                )}
              </div>
            </div>
          )}
          {auth && (
            <li className="navbar__item navbar-item">
              <Link
                onClick={() => {
                  if (pathname === '/user-account') window.scrollTo(0, 0);
                }}
                className="navbar-item__link notifications"
                to="/notifications"
              >
                {unreadNotificationsCount >= 10 ? (
                  <span className="">{unreadNotificationsCount}</span>
                ) : unreadNotificationsCount > 0 ? (
                  <span className="circle flex items-center justify-center">
                    {unreadNotificationsCount}
                  </span>
                ) : (
                  ''
                )}
                <Icon
                  type={TypesIcon.HEADER_BELL}
                  width={px(19.901)}
                  height={px(22.643)}
                  viewBox="0 0 19.901 22.643"
                />
              </Link>
            </li>
          )}

          <li className="navbar__item navbar-item">
            <Link
              className="navbar-item__link"
              onClick={() => {
                window.scrollTo(0, 0);
              }}
              to={`${auth ? '/select-profile' : isCode || isBiometric ? '/face-id' : '/login'}`}
            >
              {auth &&
              (id && id !== 100_000_000 && activeType !== profileTypes.ADMINISTERED_PROFILE
                ? logo
                : profile?.id) ? (
                <div
                  style={{ height: px(40), width: px(40) }}
                  className="flex items-center justify-center rounded-[50%] border-[1px] border-solid border-black border-opacity-50"
                >
                  {(
                    id && id !== 100_000_000 && activeType !== profileTypes.ADMINISTERED_PROFILE
                      ? logo
                      : profile?.avatar?.url
                  ) ? (
                    <img
                      alt="avatar"
                      style={{
                        width: px(40),
                        height: px(40),
                        borderRadius: px(40),
                      }}
                      loading="eager"
                      decoding="async"
                      fetchPriority="high"
                      src={`${import.meta.env.VITE_REACT_APP_STATIC_URL}${
                        id && id !== 100_000_000 && activeType !== profileTypes.ADMINISTERED_PROFILE
                          ? logo
                          : profile?.avatar?.url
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
              ) : (
                <>
                  {auth ? (
                    <ImgLogoHeader {...{ activeType, logo, eventSelectorData, competition }} />
                  ) : (
                    <Icon
                      type={TypesIcon.PERSON_IN_CIRCLE_HEADER}
                      width={px(40)}
                      height={px(40)}
                      viewBox="0 0 40 40"
                    />
                  )}
                </>
              )}
            </Link>
          </li>
        </ul>
      </nav>
      {activeType === profileTypes.OBJECT ? (
        <Suspense fallback={null}>
          {showSearch && (
            <ObjectSearchForOwnerModal
              objectId={id}
              show={showSearch}
              onClose={() => setShowSearch(false)}
            />
          )}
        </Suspense>
      ) : (
        <Suspense fallback={null}>
          {showSearch && (
            <Modal
              show={showSearch}
              onClose={() => {
                setShowSearch(false);
              }}
            >
              <Search
                searchMenuOpen={searchMenuOpen}
                setSearchMenuOpen={setSearchMenuOpen}
                setShowSearch={setShowSearch}
                sport={false}
              />
            </Modal>
          )}
        </Suspense>
      )}
      {showFilter}
    </header>
  );
};

export default Header;
