/* eslint-disable sonarjs/no-duplicated-branches */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/auth';
import { createRequest } from '../../../helpers/api/createRequest';
import { addModal } from '../../modal/addModal';

export const LOGIN_START = 'auth/loginStart';

const onFail = error => async dispatch => {
  // eslint-disable-next-line eqeqeq
  if (error.data.message === 'Profile not verified or blocked') {
    await dispatch(
      addModal({
        id: 1,
        data: {
          title: 'Пользователь временно заблокирован',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
    // eslint-disable-next-line eqeqeq
  } else if (error.data.message === 'Profile with given number doesn`t exist') {
    await dispatch(
      addModal({
        id: 1,
        data: {
          title: 'Пользователь не зарегистрирован',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
  } else if (error === 'Error: Request failed with status code 400') {
    await dispatch(
      addModal({
        id: 14,
        data: {
          title: 'Проверьте правильность ввода номера телефона',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
  }
};

export const loginStart = createAsyncThunk(
  LOGIN_START,
  createRequest({
    type: LOGIN_START,
    loader: data => authApi.loginStart(data),
    onFail,
  }),
);
