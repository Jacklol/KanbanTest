import { useState } from 'react';
import { Button, Input, Main } from '../../components';
import { px } from '../../constants/Px';
import { useDispatch } from 'react-redux';
import { updateProfile } from '../../actions/profile';
import { useNavigate } from 'react-router';
import PhoneInput from '../../components/phoneInput';

export const ChangePhonePage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [phone, setPhone] = useState('');

  const handleChangePhone = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    const regex =
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;
    setIsValidPhone(regex.test(input));
    setPhone(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const { payload } = await dispatch(
        updateProfile({
          phone: phone,
        }),
      );
      console.log('payload', payload);
      payload?.status === 200 && navigate('/verify-face-id');
    } catch (error) {}
  };

  return (
    <Main title='Единый Аккаунт для любой среды' light lineHeight={32}>
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          marginBottom: px(16),
        }}
        className='font-normal'
      >
        Работа с сервисом будет еще удобнее, если Вы заполните все формы
      </p>

      <form onSubmit={handleSubmit}>
        <PhoneInput
          error={!isValidPhone}
          setPhone={setPhone}
          handleChangePhone={(e) => handleChangePhone(e)}
          phone={phone}
        />

        <Button
          style={{
            padding: `0 ${px(17)}`,
          }}
          className='w-full  focus:outline-none focus:shadow-outline'
          onClick={handleSubmit}
          borderRadius={0}
          height={60}
          disabled={!isValidPhone || phone?.length < 5}
        >
          Сохранить
        </Button>
      </form>
    </Main>
  );
};
