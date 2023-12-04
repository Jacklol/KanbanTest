
import { createSelector } from '@reduxjs/toolkit';


export const selectRoot = ({ history }) => history;

export const profileSelector = createSelector(selectRoot, (history) => history?.history);



