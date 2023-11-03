import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router';
import { Link, useLocation } from 'react-router-dom';

import CustomAlert from '../../components/CustomAlert';
import { Header } from '../../components/header';
import { px } from '../../constants/Px';
import * as S from './styled';

import { logout } from '../../actions/auth';
import { getProfile } from '../../actions/profile';
import { profileSelector } from '../../selectors/profile';

export const ProfilePage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const [showFilter, setShowFilter] = useState(false);
  const [menuToggleOpen, setMenuToggleOpen] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [showAdd, setShowAdd] = useState(false);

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
    { id: 2, name: 'Обучение игре в гольф', iconName: 'LOCK' },
    { id: 3, name: 'Гольф клуб Сколково', iconName: '' },
    { id: 4, name: 'Турнир по многоборью', iconName: 'BASKET' },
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
            <S.StyledObjectItem key={item.id}>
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

          <S.StyledButtonContainer>
            <S.StyledButton type='submit' onClick={handleLogin} disabled={false}>
              <S.StyledLink to='/face-id'>Войти</S.StyledLink>
            </S.StyledButton>

            <S.StyledButtonReg type='submit' onClick={handleLogout} disabled={false}>
              <S.StyledLinkBlack>Выйти</S.StyledLinkBlack>
            </S.StyledButtonReg>
          </S.StyledButtonContainer>
          {showAlert && (
            <CustomAlert
              onClickButtonSubmit={onClickButtonSubmit}
              onClickButtonClose={onClickButtonClose}
              title={'Вы действительно хотите выйти?'}
              buttonLeftText={'Отмена'}
              buttonRightText={'Выйти'}
            />
          )}
          <Link to='/'>
            <S.StyledText>Регистрация нового Объекта или Услуги</S.StyledText>
          </Link>
        </S.StyledContainer>
      </main>
    </div>
  );
};
