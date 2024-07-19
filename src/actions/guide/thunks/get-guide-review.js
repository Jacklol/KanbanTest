/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/guide';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_GUIDE_REVIEW = 'guide/getGuideReview';

export const getGuideReview = createAsyncThunk(
  GET_GUIDE_REVIEW,
  createRequest({
    type: GET_GUIDE_REVIEW,
    loader: data => authApi.getGuideReview(data),
  }),
);
