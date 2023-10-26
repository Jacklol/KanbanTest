import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { Header } from "../../components/header";
import * as S from "./styled";
import ad1Image from "../../../src/assets/images/ad-1.png";
import { StyledAddOfficeContainer } from "./styled";
import { useLocation } from 'react-router-dom';

export const UserProfile = () => {
  const [isAuth, setIsAuth] = useState(true);

  useEffect(() => {
    setIsAuth(window?.location?.pathname?.includes("/auth"));
  }, []);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const MenuOptions = [
    { id: 1, name: "Личная информация", iconName: "PERSONALINFO" },
    { id: 2, name: "Вход и безопасность", iconName: "SECURITY" },
    { id: 3, name: "Уведомления. Копии", iconName: "NOTIFICATION" },
    { id: 4, name: "Управление кабинетом", iconName: "CONTROL" },
    { id: 5, name: "Банковские карты", iconName: "CARDS" },
    { id: 6, name: "Финансы. Организации", iconName: "FINANCE" },
    { id: 7, name: "Аналитика. Финансы", iconName: "ANALYTICS" },
    { id: 8, name: "Подписки", iconName: "SYBSCRIPTIONS" },
    { id: 9, name: "Клубные карты", iconName: "CLUBCARTS" },
    { id: 10, name: "Сертификаты", iconName: "SERTIFICATE" },
    { id: 11, name: "Чат с техподдержкой", iconName: "SUPPORT" },
    { id: 12, name: "Обращения", iconName: "APPEALS" },
    { id: 13, name: "Позвонить нам", iconName: "CALL" },
    { id: 14, name: "Мобильная версия", iconName: "MOBILE" },
    { id: 15, name: "Заблокировать кабинет", iconName: "BLOCK" },
    { id: 16, name: "Перевод кабинета", iconName: "TRANSFER" },
    { id: 17, name: "Удалить кабинет", iconName: "DELETE" },
  ];

  const options = [
    { id: 1, name: "Игра. Отдых. Услуги" },
    { id: 2, name: "Обучение. Тренеры" },
    { id: 3, name: "Туры. Гиды" },
    { id: 4, name: "Соревнования. Турниры" },
  ];
  const px = (size) =>
    size < 0
      ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
      : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;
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
            <S.StyledObjectItem key={item.id}>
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
