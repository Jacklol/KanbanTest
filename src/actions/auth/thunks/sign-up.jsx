import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/auth';
import { createRequest } from '../../../helpers/api/createRequest';
import { addModal } from '../../modal/addModal';

export const SIGNUP = 'auth/signUp';

const onFail = error => async dispatch => {
  // eslint-disable-next-line eqeqeq
  if (error == 'Error: Request failed with status code 400') {
    await dispatch(
      addModal({
        id: 18,
        data: {
          title: 'Проверьте правильность ввода номера телефона',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
  }
  if (error.message === 'Request failed with status code 403') {
    await dispatch(
      addModal({
        id: 18,
        data: {
          title: 'Данный телефон уже зарегистрирован',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
  }
};
export const signUp = createAsyncThunk(
  SIGNUP,
  createRequest({
    type: SIGNUP,
    loader: data => authApi.signUp(data),
    onFail,
  }),
);
