import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Header } from "../../components/header";
import * as S from "./styled";
import ad1Image from "../../../src/assets/images/ad-1.png";
import { StyledAddOfficeContainer } from "./styled";
import { useLocation, useNavigate } from 'react-router-dom';
import { px } from "../../constants/Px";

export const UserProfile = () => {
  const [isAuth, setIsAuth] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setIsAuth(window?.location?.pathname?.includes("/auth"));
  }, []);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const MenuOptions = [
    { id: 1, name: "Личная информация", iconName: "PERSONALINFO", link:'user-profile' },
    { id: 2, name: "Вход и надежность", iconName: "SECURITY", link:'verify-face-id' },
    { id: 3, name: "Уведомления. Копии", iconName: "NOTIFICATION", link:'user-profile' },
    { id: 4, name: "Управление кабинетом", iconName: "CONTROL", link:'user-profile' },
    { id: 5, name: "Банковские карты", iconName: "CARDS", link:'user-profile' },
    { id: 6, name: "Финансы. Организации", iconName: "FINANCE", link:'user-profile' },
    { id: 7, name: "Аналитика. Финансы", iconName: "ANALYTICS", link:'user-profile' },
    { id: 8, name: "Подписки", iconName: "SYBSCRIPTIONS", link:'user-profile' },
    { id: 9, name: "Клубные карты", iconName: "CLUBCARTS", link:'user-profile' },
    { id: 10, name: "Сертификаты", iconName: "SERTIFICATE", link:'user-profile' },
    { id: 11, name: "Чат с техподдержкой", iconName: "SUPPORT", link:'user-profile' },
    { id: 12, name: "Обращения", iconName: "APPEALS", link:'user-profile' },
    { id: 13, name: "Позвонить нам", iconName: "CALL", link:'user-profile' },
    { id: 14, name: "Мобильная версия", iconName: "MOBILE", link:'user-profile' },
    { id: 15, name: "Заблокировать кабинет", iconName: "BLOCK", link:'user-profile' },
    { id: 16, name: "Перевод кабинета", iconName: "TRANSFER",  link:'user-profile'},
    { id: 17, name: "Удалить кабинет", iconName: "DELETE",  link:'delete-account'  },
  ];

  const options = [
    { id: 1, name: "Игра. Отдых. Услуги" },
    { id: 2, name: "Обучение. Тренеры" },
    { id: 3, name: "Туры. Гиды" },
    { id: 4, name: "Соревнования. Турниры" },
  ];
  const handleNavigate = (value)=> {
    navigate(`/${value}`)
  }

  return (
    <div>
      <Header isAuth={true} />
      <main>
        <S.StyledUserInfo>
          <S.StyledIcon
            width={px(21.1)}
            height={px(23.8)}
            viewBox="0 0 40 40"
            type={"USERPHOTO"}
          />

          <S.StyledUserName>Иван Петров</S.StyledUserName>
          <S.StyledUserID>ID: 584758</S.StyledUserID>
        </S.StyledUserInfo>

        <S.StyledContainer>
          {MenuOptions?.map((item) => (
            <S.StyledObjectItem key={item.id} onClick={()=>handleNavigate(item.link)}>
              {item?.iconName && (
                <S.StyledIcon
                  width={px(21.1)}
                  height={px(23.8)}
                  viewBox="0 0 25 30"
                  type={item.iconName}
                />
              )}
              <S.StyledTitle> {item.name}</S.StyledTitle>
            </S.StyledObjectItem>
          ))}
        </S.StyledContainer>
        <S.StyledImg src={ad1Image} alt="home-ad-1" />

        <S.StyledAddOfficeContainer>
          <S.StyledAddOffice>Добавить кабинет</S.StyledAddOffice>
          <S.StyledAddOfficeInfo>
            Создавайте и управляйте. Делитесь своим опытом и зарабатывайте.
          </S.StyledAddOfficeInfo>
        </S.StyledAddOfficeContainer>

        <S.StyledContainer bottom={`${px(20)}`}>
          <S.StyledOptionContainer>
            {options?.map((item) => (
              <S.StyledObjectItem
                padding={`${px(22)} ${px(18)} ${px(22)} ${px(18)}`}
                key={item.id}
                border={item.id == 4 ? "none" : ""}
              >
                <S.StyledTitle> {item.name}</S.StyledTitle>
              </S.StyledObjectItem>
            ))}
          </S.StyledOptionContainer>
        </S.StyledContainer>

        <S.StyledImg src={ad1Image} alt="home-ad-1" />
      </main>
    </div>
  );
};
