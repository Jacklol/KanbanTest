import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { addEvent } from '../../actions/event';
import { getProfile } from '../../actions/profile';
import { Button, Input, Main } from '../../components';
import { PhoneInput } from '../../components/phoneInput';
import { regexPhone } from '../../constants/Component';
import { profileSelector } from '../../selectors/profile';

export const RegistrationObjectPage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [submitControll,setSubmitControll] = useState (false)

  const onSubmit = async event_ => {
    event_.preventDefault();
    try {
     await dispatch(addEvent({ name }));
    } catch {
      console.log('RegistrationObjectPage');
    }
    finally{
      setName('')
    }
  
  };



  const handleChangePhone = event => {
    const input = event.target.value.replaceAll(/\D/g, '');
    setIsValidPhone(regexPhone.test(input));

    setPhone(event.target.value);
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <Main light registration title="Регистрация" navigatePatch="/">
      <form onSubmit={onSubmit}>
        <div className="reg">
          <Input
            placeholder="Введите название"
            onChange={event => setName(event.target.value)}
            value={name}
          />
        </div>

        <PhoneInput
          setPhone={setPhone}
          handleChangePhone={event => handleChangePhone(event)}
          phone={profile?.phone}
          disabled
        />

        <Button
          type="submit"
          disabled={!name}
          className="w-full border-[1px] border-solid border-[#dddddd]"
          height={60}
          borderRadius={0}
          marginBottom={75}
        >
          Зарегистрироваться
        </Button>
      </form>
    </Main>
  );
};
