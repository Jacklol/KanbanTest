import { useState } from 'react';
import { Input, Main, StyledButton } from '../../components';
import { px } from '../../constants/Px';

export const AddEmailPage = () => {
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [phone, setPhone] = useState('');

  const handleChangePhone = (e) => {
    const regex =
      /^((8|\+374|\+994|\+995|\+375|\+7|\+380|\+38|\+996|\+998|\+993)[\- ]?)?\(?\d{3,5}\)?[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}[\- ]?\d{1}(([\- ]?\d{1})?[\- ]?\d{1})?$/;
    setIsValidPhone(regex.test(phone));
    setPhone(e.target.value);
  };


  return (
    
    <Main
      title='Единый Аккаунт 
    для любой среды'
    >
      <p
        style={{
          fontSize: px(15),
          lineHeight: px(20),
          marginBottom: px(16),
        }}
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

      <StyledButton onClick={()=>{}} bgColor='bg-[#0A84FE]'> Сохранить</StyledButton>
        </form>
    
    </Main>
  );
};
