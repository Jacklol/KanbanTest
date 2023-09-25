import { Icon } from '@/components/Icon';
import { colors } from '@/constants/Colors';
import { TypesIcon } from '@/types/TypesIcon';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { singnUp } from '../../actions/auth/thunks';
import * as S from './styled';
import { useNavigate } from 'react-router-dom';

export const RegistrationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isValid, setIsValid] = useState(false);

  const validateNumber = () => {
    const regex =
      /^(?:\+?(?:7|375))?[\s-]?(?:\(?\d{3}\)?[\s-]?\d{2}[\s-]?\d{2})$/;
    setIsValid(regex.test(phone));
  };

  const handleReg = () => {
    validateNumber();
    console.log('isValid', isValid);
    dispatch(singnUp({ phone, name }));
  };

  const handleSendNumber = () => {
    validateNumber();
    console.log('isValid', isValid);
    dispatch(singnUp({ phone, name }));
  };

  const handleClose = () => {
    navigate('/');
  };

  const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

  return (
    <>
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
                  width={px(27)}
                  height={px(35)}
                  fill={colors.black}
                />
                <S.StyledText className='text-center'>Регистрация</S.StyledText>
              </S.StyledHeaderContainer>
              <S.StyledInput
                placeholder='Введите номер телефона...'
                onChange={(e) => setPhone(e.target.value)}
                value={phone}
              />
              <S.StyledInput
                placeholder='Введите имя, название...'
                onChange={(e) => setName(e.target.value)}
                value={name}
              />
              <S.StyledButton type='submit' onClick={handleReg}>
                Зарегистрироваться
              </S.StyledButton>
            </div>
          </S.StyledContainer>
        </main>
      </div>
    </>
  );
};
