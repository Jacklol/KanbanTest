/* eslint-disable unicorn/no-useless-undefined */
import { createReducer } from '@reduxjs/toolkit';

import {
  getCompetitions,
  getFishingObjects,
  getGuides,
  getObjects,
  getRestObjects,
  getServiceObjects,
} from '../../actions/filters';

export const filter = createReducer({}, builder => {
  builder.addCase(getCompetitions.fulfilled, (state, { payload }) => ({
    ...state,
    filterCompetitions: payload?.data,
  }));
  builder.addCase(getGuides.fulfilled, (state, { payload }) => ({
    ...state,
    filterGuides: payload?.data,
  }));
  builder.addCase(getFishingObjects.fulfilled, (state, { payload }) => ({
    ...state,
    filterFishing: payload?.data,
  }));
  builder.addCase(getRestObjects.fulfilled, (state, { payload }) => ({
    ...state,
    filterRest: payload?.data,
  }));
  builder.addCase(getServiceObjects.fulfilled, (state, { payload }) => ({
    ...state,
    filterService: payload?.data,
  }));
  builder.addCase(getObjects.fulfilled, (state, { payload }) => ({
    ...state,
    filterObjects: payload?.data,
  }));
});
