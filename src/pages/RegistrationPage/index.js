import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { signUp, signUpCodeRefresh, verify } from '../../actions/auth';
import { Button, CustomAlert, Input, Registration } from '../../components';
import Checkbox from '../../components/checkbox';
import { px } from '../../constants/Px';
import { regexPhone } from '../../constants/Component';
import PhoneInput from '../../components/phoneInput';

export const RegistrationPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [phone, setPhone] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [name, setName] = useState('');
  const [code, setCode] = useState('');
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isCode, setIsCode] = useState(false);
  const [isValidCode, setIsValidCode] = useState(true);
  const [isChecked, setIsChecked] = useState(false);
  const [time, setTime] = useState(0);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const handleChangePhone = (e) => {
   let input = e.target.value.replace(/\D/g, '')
    setIsValidPhone(regexPhone.test(input));

    setPhone(e.target.value);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!isCode) {
        const { payload } = await dispatch(signUp({ phone: `+${phone.replace(/\D/g, "")}`, name }));
        payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);

        if (payload?.statusCode === 403) {
          const { payload } = await dispatch(signUpCodeRefresh({ phone: `+${phone.replace(/\D/g, "")}` }));
          payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);
          payload?.status === 201 && setIsCode(true);
        } else {
          payload?.status === 201 && setIsCode(true);
        }
      } else {
        const { payload } = await dispatch(verify({ phone: `+${phone.replace(/\D/g, "")}`, code }));

        payload?.status === 201 && setShowAlert(true);
      }
    } catch (error) {}
  };

  const handleReSend = async (e) => {
    e.preventDefault();
    try {
      const { payload } = await dispatch(signUp({ phone: `+${phone.replace(/\D/g, "")}`, name }));
      payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);

      if (payload?.statusCode === 403) {
        const { payload } = await dispatch(signUpCodeRefresh({ phone: `+${phone.replace(/\D/g, "")}` }));
        payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);
      }
    } catch (error) {}
  };

  const handleChangeCode = (e) => {
    let valid = e.target.value?.length === 4;
    setIsValidCode(valid);
    setCode(e.target.value);
  };

  const navigateSms = () => {
    navigate('/sms');
  };

  const onClickButtonSubmit = () => {
    setShowAlert(false);
    navigate('/settings-profile');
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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  useEffect(() => {
    showAlert
      ? document.body.classList.add('overflow-hidden')
      : document.body.classList.remove('overflow-hidden');

    return () => document.body.classList.remove('overflow-hidden');
  }, [showAlert]);

  return (
    <Registration title='Регистрация' navigatePatch='/'>
      <form onSubmit={onSubmit}>
        {!isCode && (
          <div className='reg'>
          <Input
            placeholder='Введите имя, название...'
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
          </div>
        )}
        <PhoneInput
          error={!isValidPhone}
          setPhone={setPhone}     
          handleChangePhone={(e) => handleChangePhone(e)}
          phone={phone}
          disabled={isCode}
        />
        {isCode && (
          <div className='reg'>
          <Input
            type='text'
            inputmode='numeric'
            autocomplete='one-time-code'
            placeholder='Ввести код…'
            onChange={handleChangeCode}
            className='border-solid border-[#dddddd] border-[1px]'
            value={code}
            pattern='\d{4}'
            required
            style={{
              padding: `${px(17)} ${px(20)} ${px(17)} ${px(18)}`,
              marginBottom: px(10),
              fontSize: px(20),
            }}
          />
          </div>
        )}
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
        <Button
          type='submit'
          disabled={
            !isCode
              ? !phone || !name || !isValidPhone || !isChecked || !!time
              : !code || !isValidCode
          }
          className='border-solid border-[#dddddd] border-[1px] w-full '
          style={{
            fontSize: px(20),
            marginBottom: px(89),
            height: px(60),
            borderRadius: 0,
          }}
        >
          Зарегистрироваться
        </Button>
        {isCode &&
          (time > 0 ? (
            <div className='flex justify-between item-center'>
              <p
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
              >{` ${minutes}:${seconds < 10 ? '0' + `${seconds}` : seconds}`}</p>
              <div
                className='text-[#ff0a0a]'
                style={{
                  fontSize: px(15),
                  lineHeight: px(20),
                }}
                onClick={navigateSms}
              >
                Не приходит SMS
              </div>
            </div>
          ) : (
            <div className='flex justify-between'>
              <button
                className='text-[#0a84fe]'
                style={{
                  fontSize: `${px(15)}`,
                  lineHeight: `${px(20)}`,
                }}
                onClick={(e) => {
                  handleReSend(e);
                  setTime(120);
                }}
              >
                Отправить повторно
              </button>
              <div
                className='text-[#ff0a0a]'
                style={{
                  fontSize: `${px(15)}`,
                  lineHeight: `${px(20)}`,
                }}
                onClick={navigateSms}
              >
                Не приходит SMS
              </div>
            </div>
          ))}

        {showAlert && (
          <CustomAlert
            onClickButtonSubmit={onClickButtonSubmit}
            single
            title={'Регистрация прошла успешно.'}
            buttonRightText={'Ок'}
          />
        )}
      </form>
    </Registration>
  );
};
