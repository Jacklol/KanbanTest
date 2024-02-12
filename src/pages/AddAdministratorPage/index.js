import React, { useState } from 'react';
import { useDispatch } from 'react-redux';

import { getProfileById } from '../../actions/profile';
import { addAdmin } from '../../actions/profile-admin';
import { Button, Main } from '../../components';
import { StyledInput } from '../../components/styled-input';
import { px } from '../../constants/Px';

export const AddAdministratorPage = () => {
  const dispatch = useDispatch();
  const [nameValue, setNameValue] = useState();
  const [roomValue, setRoomValue] = useState();
  const [isValid, setIsValid] = useState(true);

  const changeNameHandler = e => {
    setNameValue(e.target.value);
  };

  const changeRoomHandler = async e => {
    setRoomValue(e.target.value);
    const rezult = await dispatch(getProfileById({ id: e.target.value }));
    setIsValid(rezult.payload.status === 200);
  };

  const addAdministrator = async () => {
    dispatch(addAdmin({ name: nameValue, adminId: +roomValue }));
    setNameValue('');
    setRoomValue('');
  };

  return (
    <Main title="Добавить Администратора" light lineHeight={32}>
      <div>
        <div className="mb-[10px] mt-[56px]">
          <StyledInput
            onChange={e => changeNameHandler(e)}
            value={nameValue}
            placeholder="Введите имя..."
            textOpacity={50}
            placeholderOpacity={50}
            isSettingsProfilePage
          />
        </div>
        <div style={{ marginBottom: px(10) }}>
          <StyledInput
            numberType
            onChange={e => changeRoomHandler(e)}
            value={roomValue}
            placeholder="Введите ID кабинета Адм…"
            textOpacity={50}
            placeholderOpacity={50}
            isSettingsProfilePage
            error={!isValid}
          />
        </div>
        <Button
          height={60}
          borderRadius={0}
          className="w-full"
          onClick={addAdministrator}
          disabled={!isValid || !nameValue || !roomValue}
        >
          Отправить на заверение
        </Button>
      </div>
    </Main>
  );
};
