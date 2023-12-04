
import { createSelector } from '@reduxjs/toolkit';


export const selectRoot = ({ history }) => history;

export const historySelector = createSelector(selectRoot, (history) => history?.history);



