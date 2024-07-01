/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/filters';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_OBJECTS = 'filters/getObjects';

export const getObjects = createAsyncThunk(
  GET_OBJECTS,
  createRequest({
    type: GET_OBJECTS,
    loader: data => authApi.getObjects(data),
  }),
);
