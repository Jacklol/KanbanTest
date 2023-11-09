import { createAction } from '@reduxjs/toolkit';

export const ADD_MODAL = 'ADD_MODAL';

export const addModal = createAction(
    ADD_MODAL,
    (modal) => ({ payload: { ...modal } }),
);
