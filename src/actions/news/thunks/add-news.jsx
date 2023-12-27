import { createAsyncThunk } from '@reduxjs/toolkit';

import * as authApi from '../../../api/news';
import { createRequest } from '../../../helpers/api/createRequest';

export const ADD_NEWS = 'news/addNews';

export const addNews = createAsyncThunk(
  ADD_NEWS,
  createRequest({
    type: ADD_NEWS,
    loader: data => authApi.addNews(data),
  }),
);
