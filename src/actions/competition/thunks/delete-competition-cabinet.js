import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/competition';
import { createRequest } from '../../../helpers/api/createRequest';
import { clearActiveId } from '../../auth';
import { addModal } from '../../modal/addModal';

export const DELETE_COMPETITION_CABINET = 'competition/deleteCompetitionCabinet';

const onFail = () => async dispatch => {
  await dispatch(
    addModal({
      id: 31,
      data: {
        title: 'Данный кабинет не может быть удален',
        buttonLeftText: 'Ok',
        single: true,
      },
    }),
  );
};

const onSuccess = () => async dispatch => {
  await dispatch(clearActiveId());
};

export const deleteCompetitionCabinet = createAsyncThunk(
  DELETE_COMPETITION_CABINET,
  createRequest({
    type: DELETE_COMPETITION_CABINET,
    loader: data => authApi.deleteCompetitionCabinet(data),
    onFail,
    onSuccess,
  }),
);
