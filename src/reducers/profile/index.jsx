import {
  getUser
} from '@/actions/profile';
import { createReducer } from '@reduxjs/toolkit';

export const profile = createReducer({}, (builder) => {

  builder.addCase(getUser.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload
  }));
 
});
