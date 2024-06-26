/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/guide';
import { createRequest } from '@/helpers/api/createRequest';

import { addModal } from '../../modal/addModal';

export const CREATE_GUIDE_FEEDBACK = 'guide/createGuideFeedback';

const onSuccess = () => async dispatch => {
  dispatch(
    addModal({
      id: 17,
      data: {
        title: 'Спасибо за оценку',
        buttonLeftText: 'Ok',
        single: true,
      },
      path: 'object-create-feedback',
    }),
  );
};

export const createGuideFeedback = createAsyncThunk(
  CREATE_GUIDE_FEEDBACK,
  createRequest({
    type: CREATE_GUIDE_FEEDBACK,
    loader: data => authApi.createGuideFeedback(data),
    // onSuccess,
  }),
);
