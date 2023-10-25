import React, { useEffect } from 'react';
import * as S from './styled';
import CloseArrowSvg from '../../assets/svgs/close-arrow';
import { useNavigate } from 'react-router';
import { useLocation } from 'react-router-dom';

export const SMSPage = () => {
  const navigate = useNavigate();
  const handleNavigate = () => {
    navigate(-1);
  };

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className='global-container'>
      <main>
        <S.StyledContainer>
          <div className='search-menu-item-preferences-close' onClick={handleNavigate}>
            <CloseArrowSvg />
          </div>
          <div>
            <S.StyledTitle>SMS Код</S.StyledTitle>
            <S.StyledSubtitle>Важно</S.StyledSubtitle>
            <S.StyledUpperText>
              - SMS приходит только в странах: Российская Федерация, Республика Армения, Республика
              Беларусь, Республика Казахстан, Кыргызская Республика
            </S.StyledUpperText>
          </div>
          <div>
            <S.StyledSubtitle>Не приходит SMS с кодом</S.StyledSubtitle>
            <S.StyledTextWrapper>
              <S.StyledText>
                Среди наиболее распространенных причин:
                <br />
                - режим полета, активированный на мобильном устройстве;
                <br />
                - на некоторых смартфонах установлено программное обеспечение, предназначенное для
                блокировки спама, за который могут быть приняты входящие SMS. В подобной ситуации
                стоит выполнить отключение приложения в настройках и повторить запрос кода
                подтверждения;
                <br />
                - некорректно указанный номер
                <br />
                телефона, код страны или оператора - неполадки или сбой в работе сайта;
                <br />- …;
              </S.StyledText>
              <S.StyledText>
                Что можно сделать:
                <br />
                1. Проверить наличие свободного места и убедиться в стабильности сигнала сотовой
                сети.
                <br />
                2. Перезагрузить мобильный телефон или отключить передачу мобильных данных.
                <br />
                3. Активировать пониженный режим работы GSM-сетей (перейти в настройках сети с 4G на
                ЗG, 2G).
                <br />
                4. Если раньше СМС-сообщения доставлялись без каких-либо проблем, стоит немного
                подождать, после чего повторить попытку запроса. Рекомендуется отключить на 5-10
                минут мобильный интернет или Wi-Fi и снова запросить код подтверждения.
                <br />
                5. Если перечисленные выше рекомендации не помогли решить проблему, необходимо
                обратиться в<S.StyledLink to={'#'}> службу поддержки.</S.StyledLink>
              </S.StyledText>
            </S.StyledTextWrapper>
          </div>
        </S.StyledContainer>
      </main>
    </div>
  );
};
