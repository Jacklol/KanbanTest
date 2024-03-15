import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/news';
import { createRequest } from '../../../helpers/api/createRequest';

export const UPDATE_NEWS = 'news/updateNews';

export const updateNews = createAsyncThunk(
  UPDATE_NEWS,
  createRequest({
    type: UPDATE_NEWS,
    loader: data => authApi.updateNews(data),
  }),
);
