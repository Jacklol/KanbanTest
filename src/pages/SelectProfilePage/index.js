import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link, useLocation } from 'react-router-dom';

import { addActiveObjectId, addActiveType, logout } from '../../actions/auth';
import { getCompetitionCabinetByProfile } from '../../actions/competition';
import { getEvents } from '../../actions/event';
import { getProfile } from '../../actions/profile';
import { Button, CustomAlert } from '../../components';
import { Header } from '../../components/header';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { authActiveIdSelector, authActiveType } from '../../selectors/auth';
import { competitionsSelector } from '../../selectors/competition';
import { eventsSelector } from '../../selectors/event';
import { profileSelector } from '../../selectors/profile';

export const SelectProfile = () => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);
  const events = useSelector(eventsSelector);
  const competitions = useSelector(competitionsSelector);
  const activeId = useSelector(authActiveIdSelector);
  const activeType = useSelector(authActiveType);
  const [showFilter, setShowFilter] = useState(false);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [active, setActive] = useState(false);
  const [showAlert, setShowAlert] = useState(false);
  const [cabinetType, setCabinetType] = useState();

  const navigate = useNavigate();

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const toggleLockClass = () => {
    setIsLocked(!isLocked);
  };

  const handleLogout = () => {
    setShowAlert(true);
  };

  function onClickButtonClose() {
    setShowAlert(false);
  }

  const PROFILE = events
    ? [
        { id: 100_000_000, name: profile?.name, iconName: '' },
        //   { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
        // { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
        // { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' },
        // { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
        // { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
        // { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' },
        // { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
        // { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
        // { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' },
      ]
        ?.concat(events?.map(event => ({ ...event, type: 'object' })))
        ?.concat(competitions?.map(competition => ({ ...competition, type: 'competition' })))
    : [];

  const onClickButtonSubmit = async () => {
    try {
      await dispatch(logout());
    } catch {
      console.log('logout error');
    }
    navigate('/');
  };
  const onClickButtonEnter = () => {
    dispatch(addActiveObjectId({ id: active }));
    dispatch(addActiveType({ activeType: cabinetType }));
    navigate(
      active === 100_000_000
        ? '/profile'
        : cabinetType === 'object'
          ? `/user-object`
          : `/user-competition`,
    );
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  useEffect(() => {
    if (profile?.id) {
      dispatch(getEvents({ profileId: profile?.id }));
      dispatch(getCompetitionCabinetByProfile({ id: profile?.id }));
    }
  }, [profile?.id]);

  console.log(competitions);

  return (
    <div className="global-container ">
      <Header
        menuToggleOpen={menuToggleOpen}
        setMenuToggleOpen={setMenuToggleOpen}
        showFilter={showFilter}
        setShowFilter={setShowFilter}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
        toggleLockClass={toggleLockClass}
        showAdd={showAdd}
        setShowAdd={setShowAdd}
      />

      <main>
        <div
          style={{
            padding: `${px(10)} ${px(15)} ${px(80)} ${px(15)}`,
          }}
        >
          {PROFILE.map((item, index) => (
            <div
              style={{
                height: px(60),
                padding: `${px(17)} ${px(18)}`,
                borderRadius: px(0),
                marginBottom: px(10),
              }}
              key={item?.id}
              onClick={() => {
                setActive(item?.id);
                setCabinetType(item?.type);
              }}
              onKeyDown={() => setActive(item?.id)}
              className={`relative w-full font-normal ${
                item?.id === active
                  ? 'border-[2px] border-solid border-[#0A84FE]'
                  : item?.id === activeId
                    ? 'border-[2px] border-solid border-[#04B810]'
                    : activeId === undefined && index === 0
                      ? 'border-[2px] border-solid border-[#04B810]'
                      : 'border-[2px] border-solid border-[#000000] border-opacity-30'
              }`}
            >
              {item?.iconName && (
                <div
                  className="absolute flex items-center justify-start"
                  style={{
                    top: px(-8),
                    left: px(-0.5),
                  }}
                >
                  <Icon
                    width={px(21.1)}
                    height={px(23.8)}
                    viewBox="0 0 21.1 23.8"
                    type={item?.iconName}
                  />
                </div>
              )}

              <div
                className="line-clamp-1"
                style={{
                  fontSize: px(20),
                  lineHeight: px(26),
                  fontWeight: 400,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  display: '-webkit-box',
                  WebkitBoxOrient: 'vertical',
                  wordWrap: 'break-word',
                  WebkitLineClamp: 1,
                }}
              >
                {item?.name}
              </div>
            </div>
          ))}
          <div
            style={{
              gap: px(10),
            }}
            className="flex flex-row"
          >
            <Button
              type="submit"
              className="w-full border-[1px] border-solid border-[#dddddd] "
              fontSize={20}
              lineHeight={26}
              height={60}
              borderRadius={0}
              disabled={!active}
              onClick={onClickButtonEnter}
            >
              Войти
            </Button>
            <Button
              disabled={!active}
              className="flex  w-full cursor-pointer items-center justify-center border-[1px] border-solid border-[#dddddd]"
              bgColor="#fff"
              color="#030303"
              fontSize={20}
              lineHeight={26}
              height={60}
              borderRadius={0}
              onClick={handleLogout}
            >
              Выйти
            </Button>
          </div>
          {!activeType && (
            <Link to="/profile#registration">
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                  marginTop: px(20),
                }}
                className="font-normal  text-[#0A84FE]"
              >
                Регистрация нового Объекта или Услуги
              </p>
            </Link>
          )}

          {showAlert && (
            <CustomAlert
              onClickButtonSubmit={onClickButtonSubmit}
              // eslint-disable-next-line react/jsx-no-bind
              onClickButtonClose={onClickButtonClose}
              title="Вы действительно хотите выйти?"
              buttonLeftText="Отмена"
              buttonRightText="Выйти"
            />
          )}
        </div>
      </main>
    </div>
  );
};
