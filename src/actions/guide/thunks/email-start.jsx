import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/guide';
import { createRequest } from '../../../helpers/api/createRequest';
import { addModal } from '../../modal/addModal';

export const GUIDE_EMAIL_START = 'guide/emailStart';

const onFail = error => async dispatch => {
  // eslint-disable-next-line eqeqeq
  if (error == 'Error: Request failed with status code 400') {
    await dispatch(
      addModal({
        id: 19,
        data: {
          title: 'Проверьте правильность ввода номера телефона',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
  }
};

export const guideEmailStart = createAsyncThunk(
  GUIDE_EMAIL_START,
  createRequest({
    type: GUIDE_EMAIL_START,
    loader: data => authApi.guideEmailStart(data),
  }),
  onFail,
);
