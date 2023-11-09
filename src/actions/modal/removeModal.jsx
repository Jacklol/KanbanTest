import { createAction } from '@reduxjs/toolkit';


export const REMOVE_MODAL = 'REMOVE_MODAL';

export const removeModal = createAction(
    REMOVE_MODAL,
    (id) => ({ payload: id }),
);
