
import { createReducer } from '@reduxjs/toolkit';
import { loginEnd, verify } from '../../actions/auth/thunks';

export const auth = createReducer({}, (builder) => {

  builder.addCase(loginEnd.fulfilled, (state, { payload }) => ({
    ...state,
    profile: payload
  }));
  builder.addCase(verify.fulfilled, (state, { payload }) => ({
    ...state,
    pin: payload?.data
  }));
 
});
