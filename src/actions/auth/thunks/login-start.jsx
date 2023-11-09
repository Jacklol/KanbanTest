import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';
import { addModal } from '../../modal/addModal';

export const LOGIN_START = 'auth/loginStart';

const onFail = (error) => async (dispatch) => {
  console.log('error222', error);
  if (error == 'Error: Request failed with status code 403') {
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
  }
};

export const loginStart = createAsyncThunk(
  LOGIN_START,
  createRequest({
    type: LOGIN_START,
    loader: (data) => authApi.loginStart(data),
    onFail,
  }),
);
