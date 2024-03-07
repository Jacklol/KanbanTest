import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/competition';
import { createRequest } from '../../../helpers/api/createRequest';
import { addModal } from '../../modal/addModal';

export const ADD_COMPETITION_REGISTRATION = 'competition/addCompetitionRegistration';

const onSuccess = () => async dispatch => {
  dispatch(
    addModal({
      id: 13,
      data: {
        title: 'Заявка отрправлена',
        buttonLeftText: 'Ok',
        single: true,
      },
      path: 'profile',
    }),
  );
};

export const addCompetitionRegistration = createAsyncThunk(
  ADD_COMPETITION_REGISTRATION,
  createRequest({
    type: ADD_COMPETITION_REGISTRATION,
    loader: data => authApi.addCompetitionRegistration(data),
    onSuccess,
  }),
);
