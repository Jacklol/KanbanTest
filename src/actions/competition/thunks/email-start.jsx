import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/competition';
import { createRequest } from '../../../helpers/api/createRequest';
import { addModal } from '../../modal/addModal';

export const COMPETITION_EMAIL_START = 'competition/emailStart';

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

export const competitionEmailStart = createAsyncThunk(
  COMPETITION_EMAIL_START,
  createRequest({
    type: COMPETITION_EMAIL_START,
    loader: data => authApi.competitionEmailStart(data),
  }),
  onFail,
);
