import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/event';
import { createRequest } from '@/helpers/api/createRequest';

import { addModal } from '../../modal/addModal';

export const EVENT_EMAIL_END = 'event/emailEnd';

const onFail = error => async dispatch => {
  await dispatch(
    addModal({
      id: 5,
      data: {
        title: 'Вы ввели не верный пароль',
        buttonLeftText: 'Ok',
        single: true,
      },
    }),
  );
};

const onSuccess = () => async dispatch => {
  dispatch(
    addModal({
      id: 11,
      data: {
        title: 'Ваша электронная почта успешно зарегистрирована',
        buttonLeftText: 'Ok',
        single: true,
      },
      path: 'profile/edit',
    }),
  );
};

export const eventEmailEnd = createAsyncThunk(
  EVENT_EMAIL_END,
  createRequest({
    type: EVENT_EMAIL_END,
    loader: data => authApi.eventEmailEnd(data),
    onSuccess,
    onFail,
  }),
);
