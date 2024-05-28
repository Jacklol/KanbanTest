/* eslint-disable import/no-unresolved */
// UNUSED CODE
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/achievement';
import { createRequest } from '@/helpers/api/createRequest';

export const ADD_ACHIEVEMENT = 'achievement/addAchievement';

export const addAchievement = createAsyncThunk(
  ADD_ACHIEVEMENT,
  createRequest({
    type: ADD_ACHIEVEMENT,
    loader: data => authApi.addAchievement(data),
  }),
);
