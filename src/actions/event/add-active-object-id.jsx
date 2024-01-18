import { createAction } from '@reduxjs/toolkit';

export const ADD_ACTIVE_OBJECT_ID = 'event/getEvents';

export const addActiveObjectId = createAction(ADD_ACTIVE_OBJECT_ID, data => ({
  payload: data?.id,
}));
