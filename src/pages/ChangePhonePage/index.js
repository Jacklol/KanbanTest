import { useState } from 'react';
import { Button, Input, Main} from '../../components';
import { px } from '../../constants/Px';
import { useDispatch } from 'react-redux';

export const ChangePhonePage = () => {
  const dispatch = useDispatch();
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [isSendPhone, setIsSendPhone] = useState(false);
  const [isValidCode, setIsValidCode] = useState(true);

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

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      /*       e.preventDefault();
      const { status, data } = await loginStart({ phone });
      data?.verificationCode&&alert(`Ваш код ${data?.verificationCode}`);
      status === 201 && setIsSendPhone((prev) => !prev); */
    } catch (error) {}
  };

  return (
    <Main
      title='Единый Аккаунт 
     для любой среды'
     light
     lineHeight={32}
    >
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          marginBottom: px(16),
        }} className='font-normal'
      >
        Работа с сервисом будет еще удобнее, если Вы заполните все формы
      </p>

      <form className='reg'>
        <Input
          type='phone'
          className={`${!isValidPhone && 'error'}`}
          placeholder='Введите номер телефона...'
          onChange={handleChangePhone}
          value={phone}
        />
        {isSendPhone && (
          <Input placeholder='Ввести код…' onChange={handleChangeCode} value={code} />
        )}

        <Button style={{
          padding: `0 ${px(17)}`
        }} className='w-full  focus:outline-none focus:shadow-outline' onClick={handleSubmit} borderRadius={0} height={60}>
          Сохранить
        </Button>

      </form>
    </Main>
  );
};
