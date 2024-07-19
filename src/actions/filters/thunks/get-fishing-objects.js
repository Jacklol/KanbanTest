/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/filters';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_FISHING_OBJECTS = 'filters/getFishingObjects';

export const getFishingObjects = createAsyncThunk(
  GET_FISHING_OBJECTS,
  createRequest({
    type: GET_FISHING_OBJECTS,
    loader: data => authApi.getObjects(data),
  }),
);
