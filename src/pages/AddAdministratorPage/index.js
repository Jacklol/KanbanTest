import { Button, Main } from '../../components';
import { useState } from 'react';
import StyledInput from '../../components/styled-input';

export const AddAdministratorPage = () => {
  const [nameValue, setNameValue] = useState();
  const [roomValue, setRoomValue] = useState();

  const changeNameHandler = (e) => {
    setNameValue(e.target.value);
  };

  const changeRoomHandler = (e) => {
    setRoomValue(e.target.value);
  };

  return (
    <Main title='Добавить Администратора' light lineHeight={32}>
      <div>
        <div className='mb-[10px] mt-[56px]'>
          <StyledInput
            onChange={(e) => changeNameHandler(e)}
            value={nameValue}
            placeholder='Введите имя...'
            textOpacity={50}
            placeholderOpacity={50}
            isSettingsProfilePage
          />
        </div>
        <div className='mb-[10px]'>
          <StyledInput
            onChange={(e) => changeRoomHandler(e)}
            value={roomValue}
            placeholder='Введите ID кабинета Адм…'
            textOpacity={50}
            placeholderOpacity={50}
            isSettingsProfilePage
          />
        </div>
        <Button height={60} borderRadius={0} className='w-full'>
          Отправить на заверение
        </Button>
      </div>
    </Main>
  );
};
