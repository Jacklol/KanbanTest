import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/card-holder';
import { createRequest } from '../../../helpers/api/createRequest';

export const ACCEPT_NOTIFICATION = 'card-holder/acceptNotification';

export const acceptNotification = createAsyncThunk(
  ACCEPT_NOTIFICATION,
  createRequest({
    type: ACCEPT_NOTIFICATION,
    loader: data => authApi.acceptNotification(data),
  }),
);
