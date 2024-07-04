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

const reducerMap = [
  { action: getCompetitions, value: 'filterCompetitions' },
  { action: getGuides, value: 'filterGuides' },
  { action: getFishingObjects, value: 'filterFishing' },
  { action: getRestObjects, value: 'filterRest' },
  { action: getServiceObjects, value: 'filterService' },
  { action: getObjects, value: 'filterObjects' },
];

export const filter = createReducer({}, builder => {
  reducerMap.map(({ action, value }) =>
    builder.addCase(action.fulfilled, (state, { payload }) => ({
      ...state,
      [value]: payload?.data,
    })),
  );
});
