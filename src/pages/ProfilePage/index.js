import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link, useLocation } from 'react-router-dom';
import { Header } from '../../components/header';
import { px } from '../../constants/Px';
import * as S from './styled';

import { logout } from '../../actions/auth';
import { getProfile } from '../../actions/profile';
import { profileSelector } from '../../selectors/profile';
import { CustomAlert } from '../../components';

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

  const handleLogin = () => {};

  const handleLogout = () => {
    setShowAlert(true);
  };

  function onClickButtonClose() {
    setShowAlert(false);
  }

  const PROFILE = [
    { id: 1, name: profile?.name, iconName: '' },
    /*     { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
    { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
    { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' }, */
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
  }, []);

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
        <S.StyledContainer>
          {PROFILE.map((item) => (
            <S.StyledObjectItem
              key={item.id}
              onClick={() => setActive(item?.id)}
              className={`${
                !item?.id === active
                  ? 'border-solid border-[1px] border-[#dddddd]'
                  : 'border-solid border-[2px] border-[#04B810]'
              }`}
            >
              {item.iconName && (
                <S.StyledIcon
                  width={px(21.1)}
                  height={px(23.8)}
                  viewBox='0 0 21.1 23.8'
                  type={item.iconName}
                />
              )}

              {item.name}
            </S.StyledObjectItem>
          ))}
          <div
            style={{
              gap: px(10),
            }}
            className='flex flex-row'
          >
            <button
              className='w-full font-normal  bg-[#0A84FE] flex items-center justify-center cursor-pointer text-[#ffff]'
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                height: px(60),
              }}
              onClick={onClickButtonClose}
            >
              Войти
            </button>

            <button
              disabled={!active}
              className={`w-full text-[#030303]   border-solid border-[#dddddd] border-[1px] font-normal bg-[#ffff] flex items-center justify-center cursor-pointer`}
              style={{
                fontSize: px(20),
                lineHeight: px(26),
                height: px(60),
              }}
              onClick={onClickButtonSubmit}
            >
              Выйти
            </button>
          </div>
          <Link to='/'>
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
        </S.StyledContainer>
      </main>
    </div>
  );
};
