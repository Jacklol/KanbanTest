import { createAction } from '@reduxjs/toolkit';

export const ADD_ACTIVE_TYPE = 'event/activeType';

export const addActiveType = createAction(ADD_ACTIVE_TYPE, data => ({
  payload: data?.activeType,
}));
