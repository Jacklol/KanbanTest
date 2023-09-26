import { useEffect, useState } from "react"
import { useDispatch } from "react-redux"
import { Link } from "react-router-dom"
import { Header } from "../../components/header"
import * as S from "./styled"

export const ProfilePage = () => {
    const dispatch = useDispatch()
    const [showFilter, setShowFilter] = useState(false)
    const [phone, setPhone] = useState("")
    const [name, setName] = useState("")
    const [error, setError] = useState("")
    const [isValid, setIsValid] = useState(false)
    const [isAuth, setIsAuth] = useState(false)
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

    const PROFILE = [
        { id: 1, name: "Константин Тимофеевич", iconName: "" },
        { id: 2, name: "Обучение игре в гольф", iconName: "LOCK" },
        { id: 3, name: "Гольф клуб Сколково", iconName: "" },
        { id: 4, name: "Турнир по многоборью", iconName: "BASKET" },
    ]
    const px = (size) =>
        size < 0
            ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
            : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`
    return (
        <>
            <div>
                <Header
                    isAuth={isAuth}
                    menuToggleOpen={menuToggleOpen}
                    setMenuToggleOpen={setMenuToggleOpen}
                    showFilter={showFilter}
                    setShowFilter={setShowFilter}
                    showSearch={showSearch}
                    setShowSearch={setShowSearch}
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
                            <S.StyledButton
                                type='submit'
                                onclick={handleLogin}
                                disabled={false}
                            >
                                <S.StyledLink to='/login'>Войти</S.StyledLink>
                            </S.StyledButton>

                            <S.StyledButtonReg
                                type='submit'
                                onclick={handleLogout}
                                disabled={false}
                            >
                                <S.StyledLinkBlack to='/'>
                                    Выйти
                                </S.StyledLinkBlack>
                            </S.StyledButtonReg>
                        </S.StyledButtonContainer>
                        <Link to='/'>
                            <S.StyledText>
                                Регистрация нового Объекта или Услуги
                            </S.StyledText>
                        </Link>
                    </S.StyledContainer>
                </main>
            </div>
        </>
    )
}
