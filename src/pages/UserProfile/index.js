import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { Header } from '../../components/header';

import * as S from './styled';

export const UserProfile = () => {
    const dispatch = useDispatch()
    const [showFilter, setShowFilter] = useState(false)
    const [phone, setPhone] = useState("")
    const [name, setName] = useState("")
    const [error, setError] = useState("")
    const [isValid, setIsValid] = useState(false)
    const [isAuth, setIsAuth] = useState(true)
    const [menuToggleOpen, setMenuToggleOpen] = useState(false)
    const [isLocked, setIsLocked] = useState(false)
    const [showSearch, setShowSearch] = useState(false)
    const [showAdd, setShowAdd] = useState(false)

    useEffect(() => {
        if (window.location.pathname.includes("/auth")) {
            setIsAuth(true)
        }
    }, [])

    const toggleLockClass = () => {
        setIsLocked(!isLocked)
    }

    const handleLogin = () => {}

    const handleLogout = () => {
        /*     validateNumber();
    console.log('isValid', isValid);
    dispatch(singnUp({ phone, name })); */
    }

    const MenuOptions = [
        { id: 1, name: 'Личная информация', iconName: 'PERSONALINFO' },
        { id: 2, name: 'Вход и безопасность', iconName: 'SECURITY' },
        { id: 3, name: 'Уведомления. Копии', iconName: 'NOTIFICATION' },
        { id: 4, name: 'Управление кабинетом', iconName: 'CONTROL' },
        { id: 5, name: 'Банковские карты', iconName: 'CARDS' },
        { id: 6, name: 'Финансы. Организации', iconName: 'FINANCE' },
        { id: 7, name: 'Аналитика. Финансы', iconName: 'ANALYTICS' },
        { id: 8, name: 'Подписки', iconName: 'SYBSCRIPTIONS' },
        { id: 9, name: 'Клубные карты', iconName: 'CLUBCARTS' },
        { id: 10, name: 'Чат с техподдержкой', iconName: 'SUPPORT' },
        { id: 11, name: 'Обращения', iconName: 'APPEALS' },
        { id: 12, name: 'Позвонить нам', iconName: 'CALL' },
        { id: 13, name: 'Мобильная версия', iconName: 'MOBILE' },
        { id: 14, name: 'Заблокировать кабинет', iconName: 'BLOCK' },
        { id: 15, name: 'Перевод кабинета', iconName: 'TRANSFER' },
        { id: 16, name: 'Удалить кабинет', iconName: 'DELETE' },
    ];
    const px = (size) =>
        size < 0
            ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
            : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;
    return (
        <div>
            <Header
                isAuth={isAuth}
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
                    {MenuOptions.map((item) => (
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
                        <S.StyledButton
                            type='submit'
                            onClick={handleLogin}
                            disabled={false}
                        >
                            <S.StyledLink to='/login'>Войти</S.StyledLink>
                        </S.StyledButton>

                        <S.StyledButtonReg
                            type='submit'
                            onClick={handleLogout}
                            disabled={false}
                        >
                            <S.StyledLinkBlack to='/'>Выйти</S.StyledLinkBlack>
                        </S.StyledButtonReg>
                    </S.StyledButtonContainer>
                    <Link to='/'>
                        <S.StyledText>Регистрация нового Объекта или Услуги</S.StyledText>
                    </Link>
                </S.StyledContainer>
            </main>
        </div>
    );
};
