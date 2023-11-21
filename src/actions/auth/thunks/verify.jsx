import { createAsyncThunk } from '@reduxjs/toolkit';
import { createRequest } from '@/helpers/api/createRequest';
import { addModal } from '../../modal/addModal';
import * as authApi from '@/api/auth';
import { getProfile } from '../../profile';

export const VERIFY = 'auth/verify';

const onFail = (error) => async (dispatch) => {
    await dispatch(
      addModal({
        id: 4,
        data: {
          title: 'Вы ввели не верный пароль',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
  
};

const onSuccess =  () =>async  dispatch => {
  dispatch(getProfile());

};

export const verify = createAsyncThunk(
  VERIFY,
  createRequest({
    type: VERIFY,
    loader: (data) => authApi.verify(data),
    onFail,
    onSuccess,
  }),
);
