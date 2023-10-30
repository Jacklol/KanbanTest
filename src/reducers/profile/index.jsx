import {
  getProfile
} from '@/actions/profile';
import { createReducer } from '@reduxjs/toolkit';

export const profile = createReducer({}, (builder) => {

  builder.addCase(getProfile.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload
  }));
 
});
