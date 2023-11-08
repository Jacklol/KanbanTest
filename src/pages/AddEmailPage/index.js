import { useState } from 'react';
import { Input, Registration, StyledButton } from '../../components';
import { regexEmail } from './../../constants/Component/index';
import { useDispatch } from 'react-redux';
import { emailStart } from '../../api/profile';
import { px } from '../../constants/Px';

export const AddEmailPage = () => {
  const dispatch = useDispatch();
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [isValidCode, setIsValidCode] = useState(true);

  const [isSend, setiSend] = useState(false);

  const handleChangeEmail = (e) => {
    setEmail(e);

    setIsValidEmail(regexEmail.test(e));
  };

  const handleChangeCode = (e) => {
    /*     let valid = e.target.value?.length === 4; */
    /*    setIsValidCode(valid); */
    setCode(e);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      /*   const { payload } = await dispatch(emailStart({ email, code: '' })); */

      /*       payload?.status === 201 && */
      setiSend(true);
    } catch (error) {}
  };

  return (
    <Registration title='Регистрация' navigatePatch='/settings-profile'>
      <form className='reg'>
        <Input
          type='email'
          className={`${!isValidEmail && 'error'}`}
          placeholder='Введите email...'
          onChange={(e) => handleChangeEmail(e.target.value)}
          value={email}
        />
        {isSend && (
          <Input
            type='text'
            className={`${!isValidCode && 'error'}`}
            placeholder='Введите код'
            onChange={(e) => handleChangeCode(e.target.value)}
            value={code}
          />
        )}
        {isSend && (
          <p
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              padding: `${px(10)} ${px(0)} ${px(20)} ${px(18)}`,
              
            }}
            className='opacity-100 font-normal'
          >
            Введите код из 4-х цифр, отправленный вам на почту
          </p>
        )}

        <StyledButton onClick={handleSubmit} bgColor='bg-[#0A84FE]'>
          {!isSend ? 'Отправить' : 'Сохранить'}
        </StyledButton>
      </form>
    </Registration>
  );
};
