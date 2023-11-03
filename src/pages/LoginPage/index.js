import { Icon } from '@/components/Icon';
import { colors } from '@/constants/Colors';
import { TypesIcon } from '@/types/TypesIcon';
import { useEffect, useState } from 'react';
import 'react-phone-input-2/lib/style.css';
import { useLocation, useNavigate } from 'react-router-dom';

import { loginStart, loginEnd } from '../../actions/auth';
import * as S from './styled';
import { useDispatch, useSelector } from 'react-redux';
import { px } from '../../constants/Px';
import { getProfile } from './../../actions/profile';
import { profileSelector } from '../../selectors/profile';


export const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch  =useDispatch()

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [isSendPhone, setIsSendPhone] = useState(false);
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isValidCode, setIsValidCode] = useState(true);
  const [time, setTime] = useState(0);



  const handleChangePhone = (e) => {
    const regex =
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;
    setIsValidPhone(regex.test(phone));
    setPhone(e.target.value);
  };

  const handleChangeCode = (e) => {
    let valid = e.target.value?.length === 4;
    setIsValidCode(valid);
    setCode(e.target.value);
  };

  const handleClose = () => {
    navigate('/');
  };

  const handleSendNumber = async () => {
    try {
      const {payload} = await  dispatch(loginStart({ phone }));
   
      payload?.data?.verificationCode&&alert(`Ваш код ${payload?.data?.verificationCode}`);
      payload?.status === 201 && setIsSendPhone((prev) => !prev);
    } catch (error) {}
  };

  const handleSendEntrance = async () => {
    try {
      const { payload } = await  dispatch(loginEnd({ phone, code }));
      payload?.status === 201 ? navigate('/profile') : setTime(120);
      setIsSendPhone(false);
    } catch (error) {}
  };
  const handleReg = () => {
    navigate('/registration');
  };

  const navigateSms = () => {
    navigate('/sms');
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setTime((prevTime) => prevTime - 1);
    }, 1000);

    if (time === 0) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [time]);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);



  return (
    <div className='global-container'>
      <main>
        <S.StyledContainer>
        <div className='flex justify-end'>
              <Icon
                type={TypesIcon.CLOSE}
                viewBox='0 0 17 17'
                width={px(17)}
                height={px(17)}
                onClick={handleClose}
              />
            </div>
            <div
              style={{
                margin: `${px(43)} ${px(0)} ${px(18)} ${px(0)}`,
              }}
              className='flex justify-center items-center'
            >
              <Icon
                type={TypesIcon.HUMAN}
                viewBox='0 0 40 40'
                width={px(44.98)}
                height={px(44.98)}
                fill={colors.black}
              />
              <p
                style={{
                  fontSize: px(32),
                }}
                className='text-center text-[#000000]  font-light'
              >
                Вход
              </p>
            </div>
          <div className='reg'>
            <S.StyledInput
              className={`${!isValidPhone && 'error'}`}
              placeholder='Введите номер телефона...'
              onChange={handleChangePhone}
              value={phone}
              disabled={isSendPhone}
            />
            {isSendPhone && (
              <S.StyledInput placeholder='Ввести код…' onChange={handleChangeCode} value={code} />
            )}
          </div>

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



          <div style={{
            marginBottom:px(19),
          }}
          className='flex justify-between items-center'
          
          >
            <p>Нет аккаунта?</p>
            <S.StyledButtonReg type='submit' onClick={handleReg} disabled={false}>
              Регистрация
            </S.StyledButtonReg>
          </div>
          {time > 0 ? (
            <S.StyledTimer>
              <S.StyledTextTimer>Повторный запрос кода через</S.StyledTextTimer>
              <S.StyledTextTimer>{` ${minutes}:${
                seconds < 10 ? '0' + `${seconds}` : seconds
              }`}</S.StyledTextTimer>
            </S.StyledTimer>
          ) : (
            <div className='flex justify-between'>
              <S.StyledTextButton onClick={handleReg}>Отправить повторно</S.StyledTextButton>
              <S.StyledTextLink onClick={navigateSms}>Не приходит SMS</S.StyledTextLink>
            </div>
          )}

        </S.StyledContainer>
      </main>
    </div>
  );
};
