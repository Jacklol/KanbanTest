import { createAsyncThunk } from '@reduxjs/toolkit';
import * as usersApi from '@/api/users';
import { createRequest } from '@/helpers/api/createRequest';


export const GET_USERS = 'user/getUsers';

export const getUsers = createAsyncThunk(
  GET_USERS,
  createRequest({
    type: GET_USERS,
    loader: async (data) => usersApi.getUsers(data),
    showFailNotification: false
  })
);
