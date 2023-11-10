import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import { addModal } from '../../modal/addModal';
import * as authApi from '@/api/profile';

export const EMAIL_END = 'profile/emailEnd';

const onFail = (error) => async (dispatch) => {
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

export const emailEnd = createAsyncThunk(
    EMAIL_END,
  createRequest({
    type: EMAIL_END,
    loader: (data) => authApi.emailEnd(data),
    onFail,
  }),
);