import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import * as authApi from '@api/auth';
import { addModal } from '../../modal/addModal';

export const AUTH_CODE = 'auth/authCode';
const onSuccess = () => async (dispatch) => {
    dispatch(
        addModal({
          id: 7,
          data: {
            title: 'Ваше обращение успешно отправлено.Ответ придет на почту в течении 24 часов',
         buttonLeftText: 'Ok',
            single: true,
        
          },
          path: 'user-profile'
        }),
      );
 
  };

export const authCode = createAsyncThunk(
    AUTH_CODE,
    createRequest({
        type: AUTH_CODE,
        loader: (data) => authApi.authCode(data),
        onSuccess,
    }),
);