
import { createSelector } from '@reduxjs/toolkit';


export const selectRoot = ({ finance }) => finance;

export const financeSelector = createSelector(selectRoot, (finance) => finance?.finance);



