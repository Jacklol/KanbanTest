/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '@/api/filters';
import { createRequest } from '@/helpers/api/createRequest';

export const GET_SERVICE_OBJECTS = 'filters/getServiceObjects';

export const getServiceObjects = createAsyncThunk(
  GET_SERVICE_OBJECTS,
  createRequest({
    type: GET_SERVICE_OBJECTS,
    loader: data => authApi.getObjects(data),
  }),
);
