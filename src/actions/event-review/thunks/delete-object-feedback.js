/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/event-review';
import { createRequest } from '@/helpers/api/createRequest';

export const DELETE_OBJECT_FEEDBACK = 'object/deleteObjectFeedback';

export const deleteObjectFeedback = createAsyncThunk(
  DELETE_OBJECT_FEEDBACK,
  createRequest({
    type: DELETE_OBJECT_FEEDBACK,
    loader: data => authApi.deleteObjectFeedback(data),
  }),
);
