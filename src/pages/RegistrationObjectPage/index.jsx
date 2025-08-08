import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation } from 'react-router';

import { createCompetitionCabinet } from '../../actions/competition/thunks/create-competition-cabinet';
import { addEvent } from '../../actions/event';
import { createGuideCabinet } from '../../actions/guide/thunks/create-guide-cabinet';
import { getProfile } from '../../actions/profile';
import { Button, Input, LoaderComponent, Main } from '../../components';
import { PhoneInput } from '../../components/phoneInput';
import { regexPhone } from '../../constants/Component';
import { profileSelector } from '../../selectors/profile';

const RegistrationObjectPage = () => {
  const dispatch = useDispatch();
  const profile = useSelector(profileSelector);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isValidPhone, setIsValidPhone] = useState(true);
  const [disable, setDisable] = useState(true);
  const { state } = useLocation();
  const [isLoading, setIsLoading] = useState(false);

  const onSubmit = async event_ => {
    setIsLoading(true);
    event_.preventDefault();
    try {
      setDisable(true);
      if (state.type === 'object') await dispatch(addEvent({ name }));
      if (state.type === 'competition')
        await dispatch(createCompetitionCabinet({ name, description: '' }));
      if (state.type === 'guide') await dispatch(createGuideCabinet({ name, description: '' }));
    } catch(error) {
      console.error('error', error);
    } finally {
      setName('');
      setDisable(false);
      setIsLoading(false);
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

  useEffect(() => {
    if (name === '') setDisable(true);
    else setDisable(false);
  }, [name]);

  return (
    <>
      {isLoading && <LoaderComponent />}
      <Main light registration title="Регистрация" navigatePatch="/profile#registration">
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
            disabled={!name || disable}
            className="w-full border-[1px] border-solid border-[#dddddd]"
            height={60}
            borderRadius={0}
            marginBottom={75}
          >
            Зарегистрироваться
          </Button>
        </form>
      </Main>
    </>
  );
};


export default RegistrationObjectPage;
