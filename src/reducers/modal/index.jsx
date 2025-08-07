import { createReducer } from '@reduxjs/toolkit';

import { addModal, removeModal } from '@/actions/modal';



export const modals = createReducer({}, builder => {
    builder.addCase(addModal, (state, { payload }) => ({
        ...state,
        [payload.id]: { ...payload },
    }));
    builder.addCase(removeModal, () => ({ }));
});
