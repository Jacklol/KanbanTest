import {
  getUser
} from '@/actions/user';
import { createReducer } from '@reduxjs/toolkit';

export const users = createReducer({}, (builder) => {

  builder.addCase(getUser.fulfilled, (state, { payload }) => ({
    ...state,
    users: payload
  }));
 
});
