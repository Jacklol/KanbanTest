import {
  getUsers
} from '@/actions/user';
import { createReducer } from '@reduxjs/toolkit';

export const users = createReducer({}, (builder) => {

  builder.addCase(getUsers.fulfilled, (state, { payload }) => ({
    ...state,
    users: payload
  }));
 
});
