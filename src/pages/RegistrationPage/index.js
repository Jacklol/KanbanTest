import { Icon } from '@/components/Icon';
import { colors } from '@/constants/Colors';
import { TypesIcon } from '@/types/TypesIcon';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { signUp, signUpCodeRefresh, verify } from '../../actions/auth';
import Checkbox from '../../components/checkbox';
import * as S from './styled';
import { Input } from '../../components';
import CustomAlert from '../../components/CustomAlert';

export const RegistrationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [phone, setPhone] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isCode, setIsCode] = useState(false);
  const [isValidCode, setIsValidCode] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  const [time, setTime] = useState(0);

  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  const handleChangePhone = (e) => {
    const regex =
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;
    setIsValidPhone(regex.test(phone));
    setPhone(e.target.value);
  };

  const handleReg = async () => {
    try {
      const { payload } = await dispatch(signUp({ phone, name }));
      payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);

      if (payload?.statusCode === 403) {
        const { payload } = await dispatch(signUpCodeRefresh({ phone }));
        payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);
        payload?.status === 201 ? setIsCode((prev) => !prev) : setTime(120);
      } else {
        payload?.status === 201 ? setIsCode((prev) => !prev) : setTime(120);
      }
    } catch (error) {}
  };

  const handleChangeCode = (e) => {
    let valid = e.target.value?.length === 4;
    setIsValidCode(valid);
    setCode(e.target.value);
  };

  const handleRegCode = async () => {
    try {
      const { payload } = await dispatch(verify({ phone, code }));

      payload?.status === 201 && setShowAlert(true);
    } catch (error) {}
  };

  const handleClose = () => {
    navigate('/');
  };


  const navigateSms = () => {
    navigate('/sms');
  };

  const px = (size) => `min(calc(${size} * 0.3125vw), calc(${size} * 2.4px))`;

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

  const onClickButtonSubmit = ()=> {
    setShowAlert(false);
    navigate('/user-profile');
  }

  useEffect(() => {
    showAlert
      ? document.body.classList.add("overflow-hidden")
      : document.body.classList.remove("overflow-hidden");

    return () => document.body.classList.remove("overflow-hidden");
  }, [showAlert]);

  return (
    <div className='global-container'>
      <main>
        <div
          style={{
            padding: `${px(19)} ${px(15)} ${px(72)} ${px(15)}`,
            maxWidth: px(768),
            minHeight: '100vh',
          }}
          className='w-full h-auto '
        >
          <div>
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
                Регистрация
              </p>
            </div>
            <div className='reg'>
              <Input
                className={`${!isValidPhone && 'error'} `}
                placeholder='Введите номер телефона...'
                onChange={handleChangePhone}
                value={phone}
                disabled={isCode}
              />
              {!isCode && (
                <Input
                  placeholder='Введите имя, название...'
                  onChange={(e) => setName(e.target.value)}
                  value={name}
                />
              )}
              {isCode && (
                <S.StyledInput placeholder='Ввести код…' onChange={handleChangeCode} value={code} />
              )}
            </div>
            {!isCode && (
              <div
                style={{
                  marginBottom: px(24),
                  marginTop: px(15),
                }}
              >
                <Checkbox
                  onChange={(e) => setIsChecked(e.target.checked)}
                  checked={isChecked}
                  isChecked={isChecked}
                  label='Согласие  на обработку данных'
                />
              </div>
            )}
            <S.StyledButton
              type='submit'
              onClick={!isCode ? handleReg : handleRegCode}
              disabled={
                !isCode
                  ? !phone || !name || !isValidPhone || !isChecked || !!time
                  : !code || !isValidCode
              }
            >
              Зарегистрироваться
            </S.StyledButton>

            {time > 0 ? (
              <S.StyledTimer>
                <S.StyledTextTimer>Повторный запрос кода через</S.StyledTextTimer>
                <S.StyledTextTimer>{` ${minutes}:${
                  seconds < 10 ? '0' + `${seconds}` : seconds
                }`}</S.StyledTextTimer>
              </S.StyledTimer>
            ) : (
              <S.StyledWrap>
                <S.StyledTextButton onClick={handleReg}>Отправить повторно</S.StyledTextButton>
                <S.StyledTextLink onClick={navigateSms}>Не приходит SMS</S.StyledTextLink>
              </S.StyledWrap>
            )}
          </div>
          {showAlert && (
            <CustomAlert
              onClickButtonSubmit={onClickButtonSubmit}
              single
              title={'Регистрация прошла успешно.'}
   
            buttonRightText={'Ок'}
            />
          )}
        </div>
      </main>
    </div>
  );
};
