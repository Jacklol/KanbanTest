import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@/api/auth';
import { addModal } from '../../modal/addModal';
import { getProfile } from '../../profile';

export const LOGIN_CODE = 'auth/loginCode';

const onSuccess = () => async (dispatch) => {
  await dispatch(
    addModal({
      id: 16,
      data: {
        title: 'Добро пожаловать! Хорошего отдыха.',
        buttonLeftText: 'Ok',
        single: true,
      },
      path: 'user-profile',
    }),
  );
  await dispatch(getProfile());
};

const onFail = () => async (dispatch) => {
  await dispatch(
    addModal({
      id: 8,
      data: {
        title:
          'Забыли код доступа?Нажмите кнопку выйти, чтобы сбросить код доступа  и создать новый',
        buttonLeftText: 'Отмена',
        buttonRightText: 'Выйти',
      },
      pathSubmit: 'login',
    }),
  );
};

export const loginCode = createAsyncThunk(
  LOGIN_CODE,
  createRequest({
    type: LOGIN_CODE,
    loader: (data) => authApi.loginCode(data),
    onSuccess,
    onFail,
  }),
);
