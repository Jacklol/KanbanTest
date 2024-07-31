import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/event';
import { createRequest } from '../../../helpers/api/createRequest';

export const GET_ALL_EVENTS = 'event/getAllEvents';

export const getAllEvents = createAsyncThunk(
  GET_ALL_EVENTS,
  createRequest({
    type: GET_ALL_EVENTS,
    loader: data => authApi.getAllEvents(data),
  }),
);
