import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';
import { addModal } from '../../modal/addModal';
import { getProfile } from '../../profile';

export const LOGIN_BIOMETRIC = 'auth/loginBiometric';

const onSuccess =  () =>async  dispatch => {
    await dispatch(
        addModal({
            id: 14,
          data: {
            title: 'Добро пожаловать! Хорошего отдыха.',
            buttonLeftText: 'Ok',
            single: true,
          },
          path: 'user-profile'
        }),
      );
      await dispatch(getProfile());
};

const onFail = () => async (dispatch) => {
    await dispatch(
        addModal({
          id: 15,
          data: {
            title: 'Установите вход по Touch Id',
            buttonLeftText: 'Ok',
            single: true,
          },
        }),
      );;
 
  };

export const loginBiometric = createAsyncThunk(
    LOGIN_BIOMETRIC,
    createRequest({
        type: LOGIN_BIOMETRIC,
        loader: (data) => authApi.loginBiometric(data),
        onSuccess,
        onFail,
    }),
);