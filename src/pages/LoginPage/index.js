import { Icon } from '@/components/Icon';
import { colors } from '@/constants/Colors';
import { TypesIcon } from '@/types/TypesIcon';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import * as S from './styled';
import { singnUp } from '../../actions/auth/thunks/singnUp';

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [isSendPhone, setIsSendPhone] = useState(false);
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateNumber = () => {
    const regex =
      /^(?:\+375|375|8-375|\+7|7|8-7|\+380|380|8-380)\s?\(?(?:29|33|44|25)\)?\s?\d{3}-?\d{2}-?\d{2}$/;

    setIsValid(regex.test(phone));
  };
  const handleClose = () => {
    navigate('/');
  };

  const handleSendNumber = () => {
    validateNumber();
    setIsSendPhone((prev) => !prev);
     dispatch(singnUp({ phone }));
  };

  const handleSendEntrance = () => {
    setIsSendPhone(false);
    /* dispatch(Login({ phone, name })); */
    navigate('/profile');
  };
  const handleReg = () => {
    navigate('/registration');
  };

  const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

  return (
    <>
      {/*     <CustomAlert/> */}
      <div>
        <main>
          <S.StyledContainer>
            <div>
              <S.StyledIconWrap>
                <Icon
                  type={TypesIcon.CLOSE}
                  viewBox='0 0 17 17'
                  width={px(17)}
                  height={px(17)}
                  onClick={handleClose}
                />
              </S.StyledIconWrap>
              <S.StyledHeaderContainer>
                <Icon
                  type={TypesIcon.HUMAN}
                  viewBox='0 0 40 40'
                  width={px(40)}
                  height={px(40)}
                  fill={colors.black}
                />
                <S.StyledText className='text-center'>Вход</S.StyledText>
              </S.StyledHeaderContainer>
              <S.StyledInput
                placeholder='Введите номер телефона...'
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
              />
              {isSendPhone && (
                <S.StyledInput
                  placeholder='Ввести код…'
                  onChange={(e) => setCode(e.target.value)}
                  value={code}
                />
              )}
              {!isSendPhone && (
                <S.StyledButton
                  type='submit'
                  disabled={!phone}
                  onClick={handleSendNumber}
                >
                  Выслать код
                </S.StyledButton>
              )}
              {isSendPhone && (
                <S.StyledButtonEntrance
                  type='submit'
                  onClick={handleSendEntrance}
                  disabled={!code}
                >
                  Вход
                </S.StyledButtonEntrance>
              )}

              <S.StyledButtonContainer>
                <p>Нет аккаунта?</p>
                <S.StyledButtonReg
                  type='submit'
                  onClick={handleReg}
                  disabled={false}
                >
                  Регистрация
                </S.StyledButtonReg>
              </S.StyledButtonContainer>
            </div>
          </S.StyledContainer>
        </main>
      </div>
    </>
  );
};
