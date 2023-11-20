import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addEvent } from '../../api/event/add-event';
import { Button, Input, Main } from '../../components';
import PhoneInput from '../../components/phoneInput';
import { profileSelector } from '../../selectors/profile';
import { getProfile } from '../../actions/profile';

export const RegistrationObjectPage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      const { payload } = await dispatch(addEvent({ phone: '+375292222273', name }));
    } catch (error) {}
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);


  useEffect(() => {
    setPhone('+375292222273')
  }, []);

  return (
    <Main light registration title='Регистрация' navigatePatch='/'>
      <form onSubmit={onSubmit}>
        <div className='reg'>
          <Input placeholder='Введите имя' onChange={(e) => setName(e.target.value)} value={name} />
        </div>

  {/*       <PhoneInput setPhone={setPhone} phone={phone} disabled={true} /> */}

        <Button
          type='submit'
          disabled={!name}
          className='border-solid border-[#dddddd] border-[1px] w-full'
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
