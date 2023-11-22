import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getProfile } from '../../actions/profile';
import { addEvent } from '../../api/event/add-event';
import { Button, Input, Main } from '../../components';
import { profileSelector } from '../../selectors/profile';
import PhoneInput from '../../components/phoneInput';

export const RegistrationObjectPage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);

  const [name, setName] = useState('');

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await dispatch(addEvent({ name }));
    } catch (error) {}
  };

  useEffect(() => {
    if (!profile?.id) {
      dispatch(getProfile());
    }
  }, [profile?.id]);

  return (
    <Main light registration title='Регистрация' navigatePatch='/'>
  

        <form onSubmit={onSubmit}>
        <div className='reg'>
          <Input
            placeholder='Введите название'
            onChange={(e) => setName(e.target.value)}
            value={name}
          />
        </div>
          <PhoneInput
       
 

            phone={'+375292222273'}
            disabled
          />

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
