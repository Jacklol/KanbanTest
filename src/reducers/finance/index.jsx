import { createReducer } from '@reduxjs/toolkit';
import { getFinance } from '../../actions/finance/thunks';


export const finance = createReducer({}, (builder) => {
  builder.addCase(getFinance.fulfilled, (state, { payload }) => ({
    ...state,
    finance: { ...payload?.data },
  }));
});
