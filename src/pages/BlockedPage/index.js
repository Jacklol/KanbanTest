import { TypesIcon } from '@/types/TypesIcon';
import * as S from './styled';
import { Link, useLocation } from 'react-router-dom';
import { Icon } from '../../components/Icon';
import { useEffect } from 'react';
import { Button } from '../../components';

export const BlockedPage = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  const px = (size) =>
    size < 0
      ? `calc(min(calc(${size} * -1 * 0.3125vw), calc(${size} * -1 * 2.4px)) * -1)`
      : `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

  return (
    <main>
      <div className='global-container'>
        <S.StyledContainer>
          <S.StyledArrowWrapper>
            <Link to='/login'>
              <Icon
                viewBox='0 0 11.6 19.8'
                width={px(11.6)}
                height={px(19.8)}
                type={TypesIcon.BACK}
              />
            </Link>
          </S.StyledArrowWrapper>

          <S.StyledWrapper>
            <Icon
              viewBox='0 0 59.3 59.3'
              width={px(59.3)}
              height={px(59.3)}
              type={TypesIcon.REDCLOSE}
            />
          </S.StyledWrapper>
          <S.StyledText className='text-center'>
            Вход временно
            <br /> заблокирован
          </S.StyledText>
          <S.StyledTextBody className='text-center'>
            Вы 3 раза подряд неверно ввели код доступа. Попробуйте еще раз <br /> через 5 минут.
          </S.StyledTextBody>

          <Button style={{
            padding: `${px(17)} ${px(12)} ${px(17)} ${px(13)}`
          }} type='submit' className='border-[1px] border-solid border-[#dddddd]' disabled={false}  borderRadius={0} marginTop={20} >
            ОК
          </Button>
        </S.StyledContainer>
      </div>
    </main>
  );
};
