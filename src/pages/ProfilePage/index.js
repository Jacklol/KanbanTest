import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '../../components/header';
import { px } from '../../constants/Px';

import { logout } from '../../actions/auth';
import { getProfile } from '../../actions/profile';
import { profileSelector } from '../../selectors/profile';
import { Button, CustomAlert } from '../../components';
import { Icon } from '../../components/Icon';

export const ProfilePage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const [showFilter, setShowFilter] = useState(false);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showAdd, setShowAdd] = useState(false);
  const [active, setActive] = useState(false);

  const [showAlert, setShowAlert] = useState(false);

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

  const PROFILE = [
    { id: 1, name: profile?.name, iconName: '' },
    //   { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
    // { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
    // { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' },
    // { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
    // { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
    // { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' },
    // { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
    // { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
    // { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' },
  ];

  const onClickButtonSubmit = async () => {
    try {
      await dispatch(logout());
    } catch (error) {}
    navigate('/');
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <div className='global-container '>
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
          {PROFILE.map((item) => (
            <div
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                height: px(60),
                padding: `${px(17)} ${px(18)}`,
                borderRadius: px(0),
                marginBottom: px(10),
              }}
              key={item.id}
              onClick={() => setActive(item?.id)}
              className={`relative font-normal w-full ${
                item?.id === active
                  ? 'border-solid border-[2px] border-[#0A84FE]'
                  : 'border-solid border-[2px] border-[#04B810]'
              }`}
            >
              {item.iconName && (
                <div
                  className='absolute'
                  style={{
                    top: px(-8),
                    left: px(-0.5),
                  }}
                >
                  <Icon
                    width={px(21.1)}
                    height={px(23.8)}
                    viewBox='0 0 21.1 23.8'
                    type={item.iconName}
                  />
                </div>
              )}

              {item.name}
            </div>
          ))}
          <div
            style={{
              gap: px(10),
            }}
            className='flex flex-row'
          >
            <Button
              type='submit'
              className='border-solid border-[#dddddd] border-[1px] w-full '
              fontSize={20}
              lineHeight={26}
              height={60}
              borderRadius={0}
              disabled={!active}
            >
              Войти
            </Button>
            <Button
              disabled={!active}
              className='w-full  border-solid border-[#dddddd] border-[1px] flex items-center justify-center cursor-pointer'
              bgColor={'#fff'}
              color={'#030303'}
              fontSize={20}
              lineHeight={26}
              height={60}
              borderRadius={0}
              onClick={handleLogout}
            >
              Выйти
            </Button>
          </div>
          <Link to='/registration-object'>
            <p
              style={{
                fontSize: px(15),
                lineHeight: px(20),
                paddingTop: px(20),

              }}
              className='font-normal  text-[#0A84FE]'
            >
              Регистрация нового Объекта или Услуги
            </p>
          </Link>

          {showAlert && (
            <CustomAlert
              onClickButtonSubmit={onClickButtonSubmit}
              onClickButtonClose={onClickButtonClose}
              title={'Вы действительно хотите выйти?'}
              buttonLeftText={'Отмена'}
              buttonRightText={'Выйти'}
            />
          )}
        </div>
      </main>
    </div>
  );
};
