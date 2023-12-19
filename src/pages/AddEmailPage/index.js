import { useState } from 'react';
import { Button, Input, Registration } from '../../components';
import { regexEmail } from './../../constants/Component/index';
import { useDispatch } from 'react-redux';
import { emailEnd, emailStart } from '../../actions/profile';
import { px } from '../../constants/Px';

export const AddEmailPage = () => {
  const dispatch = useDispatch();
  const [isCode, setIsCode] = useState(false);
  const [isValidEmail, setIsValidEmail] = useState(true);
  const [email, setEmail] = useState('');
  const [code, setCode] = useState('');
  const [isValidCode, setIsValidCode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

  const handleChangeEmail = (e) => {
    setEmail(e);

    setIsValidEmail(regexEmail.test(e));
  };

  const handleChangeCode = (e) => {
    let valid = e.target.value?.length === 4;
    setIsValidCode(valid);
    setCode(e.target.value);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    try {
      if (!isCode) {
        const { payload } = await dispatch(emailStart({ email: email }));
        setIsLoading(false);
        /*       payload?.status === 201 && setIsCode(true); */
        setIsCode(true);
        /*      payload?.data?.verificationCode && alert(`Ваш код ${payload?.data?.verificationCode}`); */
      } else {
        const { payload } = await dispatch(emailEnd({ email: email, code: code }));
        setIsLoading(false);
      }
    } catch (error) {
    }
  };

  return (
    <Registration title='Регистрация' navigatePatch='/settings-profile'>
      <form onSubmit={onSubmit}>
        <div className='reg'>
          <Input
            placeholder='Электронная почта'
            className={`${!isValidEmail && 'error'} font-normal`}
            onChange={(e) => handleChangeEmail(e.target.value)}
            value={email}
            disabled={isCode}
            style={{
              fontSize: px(22),
              lineHeight: px(29),
            }}
          />
        </div>

        {isCode && (
          <div className='number'>
            <Input
              type='text'
              inputmode='numeric'
              autocomplete='one-time-code'
              placeholder='Ввести код…'
              className={`${!isValidCode && 'error'}`}
              onChange={(e) => handleChangeCode(e)}
              value={code}
              pattern='\d{4}'
              required
            />
          </div>
        )}
        {isCode && (
          <p
            className='font-normal'
            style={{
              fontSize: px(15),
              lineHeight: px(20),
              marginTop: px(10),
              marginBottom: px(20),
              paddingLeft: px(18),
            }}
          >
            Введите код из 4-х цифр,
            <br /> отправленный вам на почту
          </p>
        )}

        <Button
          type='submit'
          className='border-solid border-[#dddddd] border-[1px] w-full '
          borderRadius={0}
          height={60}
          fontSize={24}
          lineHeight={32}
          disabled={!isCode ? !isValidEmail || !email || isLoading : !code || !isValidCode}
        >
          {isCode ? 'Подтвердить' : 'Зарегистрировать'}
        </Button>
      </form>
    </Registration>
  );
};
