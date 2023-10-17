import { Icon } from '@/components/Icon';
import { colors } from '@/constants/Colors';
import { TypesIcon } from '@/types/TypesIcon';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { loginStart, verify } from '../../actions/auth/thunks';
import * as S from './styled';

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [isSendPhone, setIsSendPhone] = useState(false);
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isValidCode, setIsValidCode] = useState(true);

  const handleChangePhone = (e) => {
      const regex =     
        /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;       
      setIsValidPhone(regex.test(phone)); 
      setPhone(e.target.value)
  };

  const handleChangeCode = (e) => {
    let valid =  e.target.value?.length === 4;
    setIsValidCode(valid); 
    setCode(e.target.value)
};

  const handleClose = () => {
    navigate('/');
  };

  const handleSendNumber =  async () => {  
    setIsSendPhone((prev) => !prev);
    const {payload } =   dispatch(loginStart({ phone }));
      console.log('payloadPhone', payload)
  };

  const handleSendEntrance = async () => {
    setIsSendPhone(false);
     const {payload } =  dispatch(verify({ phone, code }));
    console.log('payload', payload)
      navigate('/profile');    
  };
  const handleReg = () => {
    navigate('/registration');
  };

  const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

  return (
    <>
      {/*     <CustomAlert/> */}
     
        <main>
          <S.StyledContainer>
         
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
                className={`${!isValidPhone && "error"}`}
                placeholder='Введите номер телефона...'
                onChange={handleChangePhone}
                value={phone}
                disabled={isSendPhone}
              />
              {isSendPhone && (
                <S.StyledInput
                  placeholder='Ввести код…'
                  onChange={handleChangeCode}
                  value={code}
                />
              )}
              {!isSendPhone && (
                <S.StyledButton
                  type='submit'
                  disabled={!phone || !isValidPhone}
                  onClick={handleSendNumber}
                >
                  Выслать код
                </S.StyledButton>
              )}
              {isSendPhone && (
                <S.StyledButtonEntrance
                  type='submit'
                  onClick={handleSendEntrance}
                  disabled={!code || !isValidCode}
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
          </S.StyledContainer>
        </main>
     
    </>
  );
};
