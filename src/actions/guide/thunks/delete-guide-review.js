/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/guide';
import { createRequest } from '@/helpers/api/createRequest';

export const DELETE_GUIDE_REVIEW = 'guide/deleteGuideReview';

export const deleteGuideReview = createAsyncThunk(
  DELETE_GUIDE_REVIEW,
  createRequest({
    type: DELETE_GUIDE_REVIEW,
    loader: data => authApi.deleteGuideReview(data),
  }),
);
