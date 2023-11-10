import { useState } from 'react';
import { Button, Input, Registration, StyledButton } from '../../components';
import { regexEmail } from './../../constants/Component/index';
import { useDispatch } from 'react-redux';

import { px } from '../../constants/Px';
import { emailEnd, emailStart } from '../../actions/profile';

export const AddEmailPage = () => {
  const dispatch = useDispatch();
  const [isCode, setIsCode] = useState(false);
  const [isValidEmail, setIsValidEmail] = useState(false);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');

  const handleChangeEmail = (e) => {
    setEmail(e);

    setIsValidEmail(regexEmail.test(e));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!isCode) {
        const { payload } = await dispatch(emailStart({ email: email }));
        payload?.status === 201 && setIsCode(true);
        payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`);
      } else {
        const { payload } = await dispatch(emailEnd({ email: email, code: code }));
      }
    } catch (error) {}
  };

  return (
    <Registration title='Регистрация' navigatePatch='/settings-profile'>
      <form onSubmit={onSubmit}>
        {!isCode && (
          <div className='reg'>
            <Input
              placeholder='Введите e-mail'
              className={`${!isValidEmail && 'error'}`}
              onChange={(e) => handleChangeEmail(e.target.value)}
              value={email}
            />
          </div>
        )}
       {/*  <PhoneInput
          error={!isValidPhone}
          setPhone={setPhone}
          handleChangePhone={(e) => handleChangePhone(e)}
          phone={phone}
          disabled={isCode}
        /> */}
                
       {/*  {isCode && (
          <div className='number'>
            <Input
              type='text'
              inputmode='numeric'
              autocomplete='one-time-code'
              placeholder='Ввести код…'
              onChange={handleChangeCode}
              value={code}
              pattern='\d{4}'
              required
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

            height: px(60),
            borderRadius: 0,
          }}
        >
          Зарегистрироваться
        </Button> */}
      </form>
    </Registration>
  );
};
