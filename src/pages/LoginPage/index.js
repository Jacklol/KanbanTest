import { useEffect, useState } from 'react';
import 'react-phone-input-2/lib/style.css';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';
import { loginEnd, loginStart } from '../../actions/auth';
import { Button, Input, Main } from '../../components';
import PhoneInput from '../../components/phoneInput';
import { px } from '../../constants/Px';

export const LoginPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [isSendPhone, setIsSendPhone] = useState(false);
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [isValidCode, setIsValidCode] = useState(true);
  const [time, setTime] = useState(0);

  const minutes = Math.floor(time / 60);
  const seconds = time % 60;

  const handleChangePhone = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    const regex =
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;
    setIsValidPhone(regex.test(input));
    setPhone(e.target.value);
  };

  const handleChangeCode = (e) => {
    let valid = e.target.value?.length === 4;
    setIsValidCode(valid);
    setCode(e.target.value);
  };

  const handleSendNumber = async (e) => {
    e.preventDefault();
    try {
      const { payload } = await dispatch(loginStart({ phone: `+${phone.replace(/\D/g, '')}` }));

      payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);
      payload?.status === 201 && setIsSendPhone(true);
    } catch (error) {}
  };

  const handleSendEntrance = async (e) => {
    e.preventDefault();
    try {
      const { payload } = await dispatch(loginEnd({ phone: `+${phone.replace(/\D/g, '')}`, code }));
      payload?.status === 201 && navigate('/');
      setIsSendPhone(false);
      setCode('');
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

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <Main light registration title='Вход' navigatePatch='/'>
      <form>
        <PhoneInput
          error={!isValidPhone}
          setPhone={setPhone}
          handleChangePhone={(e) => handleChangePhone(e)}
          phone={phone}
          disabled={isSendPhone}
        />
        {isSendPhone && (
          <div className='number'>
            <Input className='border-solid border-[#dddddd] ' style={{
              borderWidth: px(1),
              borderRadius: px(0),
              margin: `${px(0)} ${px(0)} ${px(10)} ${px(0)}`,
            }} placeholder='Ввести код…' onChange={handleChangeCode} value={code} />
          </div>
        )}
        {!isSendPhone && (
          <Button
            type='submit'
            disabled={!phone || !isValidPhone || phone?.length<5}
            onClick={handleSendNumber}
            className='border-solid border-[#dddddd] border-[1px] w-full'
            height={60}
            borderRadius={0}
            marginBottom={75}
          >
            Выслать код
          </Button>
        )}
        {isSendPhone && (
          <Button
            className='border-[1px] border-solid border-[#dddddd] w-full '
            type='submit'
            onClick={handleSendEntrance}
            disabled={!code || !isValidCode}
            borderRadius={0}
            marginBottom={10}
            height={60}
          >
            Войти
          </Button>
        )}
        <div
          style={{
            marginBottom: px(5),
          }}
          className='flex justify-between items-center'
        >
          <p
            style={{
              fontSize: px(20),
              lineHeight: px(26),
            }}
            className=' text-[#000000]  font-normal'
          >
            Нет аккаунта?
          </p>

          <Button
            className='border-[1px] border-solid border-[#000000]'
            type='submit'
            onClick={handleReg}
            disabled={false}
            bgColor={'#fff'}
            borderRadius={0}
            color={'#000000'}
            height={60}
            style={{
              padding: ` ${px(17)} ${px(12)} ${px(17)} ${px(13)}`,
            }}
          >
            Регистрация
          </Button>
        </div>
        {isSendPhone &&
          (time > 0 ? (
            <div className='flex justify-between item-center'>
              <p
                style={{
                  fontSize: `${px(15)}`,
                  lineHeight: `${px(20)}`,
                }}
              >{` ${minutes}:${seconds < 10 ? '0' + `${seconds}` : seconds}`}</p>
              <div
                className='text-[#ff0a0a] font-normal'
                style={{
                  fontSize: `${px(15)}`,
                  lineHeight: `${px(20)}`,
                }}
                onClick={navigateSms}
              >
                Не приходит SMS
              </div>
            </div>
          ) : (
            <div className='flex justify-between'>
              <div
                className='whitespace-nowrap text-[#0a84fe] font-normal'
                style={{
                  padding:px(0),
                  fontSize:px(15),
                  height:px(20),
                  lineHeight:px(20)
                }}
                onClick={(e) => {
                  handleSendNumber(e);
                  setTime(120);
                }}
              >
                Отправить повторно
              </div>

              <div
                className='text-[#ff0a0a] font-normal'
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
      </form>
    </Main>
  );
};
