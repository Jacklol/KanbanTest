import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/notification';
import { createRequest } from '../../../helpers/api/createRequest';

export const GET_NOTIFICATION_COUNT = 'notification/getNotificationCount';

export const getNotificationCount = createAsyncThunk(
  GET_NOTIFICATION_COUNT,
  createRequest({
    type: GET_NOTIFICATION_COUNT,
    loader: data => authApi.getNotificationCount(data),
  }),
);
