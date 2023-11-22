import { useLocation, useNavigate } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { px } from '../../constants/Px';
import { TypesIcon } from '../../types/TypesIcon';
import * as S from './styled';
import { useEffect } from 'react';

export const PrivacyPage = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const handleClose = () => {
    navigate(-1);
  };


  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="global-container">
      <main>
        <S.StyledIconWrap onClick={handleClose}>
          <S.StyledIconMarkerWrap>
            <Icon type={TypesIcon.MARKER} viewBox="0 0 40 40" width={px(30)} height={px(30)} />
          </S.StyledIconMarkerWrap>
          <Icon
            type={TypesIcon.COLORBACK}
            viewBox="0 0 11.6 19.76"
            width={px(11.6)}
            height={px(17)}
          />
        </S.StyledIconWrap>

        <S.StyledContainer>
          <S.StyledH1>Политика конфиденциальн...</S.StyledH1>
          <S.StyledH2>Последнее обновление 16/16/2021</S.StyledH2>
          <S.StyledH3>Положение о конфиденциальности:</S.StyledH3>
          <S.StyledP>
            Мы уделяем большое внимание конфиденциальности ваших даннных. Конечно, это расхожая
            фраза в подобных документах, но мы действительно серьезно относимся к безопасности.
            Пользуясь услугами Бронируй и Играй, вы оказываете нам доверие, и мы это ценим. Мы
            прилагаем все усилия, чтобы сохранить ваши личные данные в безопасности.
          </S.StyledP>
        </S.StyledContainer>
      </main>
    </div>
  );
};
