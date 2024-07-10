/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/filters';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_REST_OBJECTS = 'filters/getRestObjects';

export const getRestObjects = createAsyncThunk(
  GET_REST_OBJECTS,
  createRequest({
    type: GET_REST_OBJECTS,
    loader: data => authApi.getObjects(data),
  }),
);
