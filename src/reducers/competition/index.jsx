/* eslint-disable unicorn/no-useless-undefined */
import { createReducer } from '@reduxjs/toolkit';

import {
  getCompetitionCabinet,
  getCompetitionCabinetByProfile,
  getCompetitions,
} from '../../actions/competition';
/* import { objectImageTypeSlider } from '../../constants/Component'; */

export const competition = createReducer({}, builder => {
  builder.addCase(getCompetitionCabinetByProfile.fulfilled, (state, { payload }) => ({
    ...state,
    competitions: payload?.data,
  }));
  builder.addCase(getCompetitionCabinet.fulfilled, (state, { payload }) => ({
    ...state,
    competition: payload?.data,
    logo: payload?.data?.attachments?.find(att => att.type === 'LOGO')?.url,
    gallery:
      payload?.data?.attachments?.filter(index => index?.type === 'GALLERY').length > 0
        ? payload?.data?.attachments
            ?.filter(index => index?.type === 'GALLERY')
            .map(item => ({
              id: item?.id,
              src: `${process.env.REACT_APP_STATIC_URL}${item?.url}`,
              type: item?.type,
            }))
        : [{ id: undefined, src: '', type: 'blueBg' }],
  }));
  builder.addCase(getCompetitions.fulfilled, (state, { payload }) => ({
    ...state,
    listOfCompetitions: payload?.data,
  }));
});

/* export const eventObject = createReducer({}, builder => {
  builder.addCase(getEvent.fulfilled, (state, { payload }) => ({
    ...state,
    object: payload?.data,
    images: objectImageTypeSlider.map((type, index_) =>
      payload?.data?.EventAttachment?.filter(index => index.type === type)[0]
        ? {
            id: payload?.data?.EventAttachment?.filter(index => index.type === type)[0].id,
            src: `${process.env.REACT_APP_STATIC_URL}${
              payload?.data?.EventAttachment?.filter(index => index.type === type)[0].imageUrl
            }`,
            type: payload?.data?.EventAttachment?.filter(index => index.type === type)[0].type,
          }
        : { id: index_, src: '', type: 'blueBg' },
    ),
    gallery:
      payload?.data?.EventAttachment?.filter(index => index?.type === 'GALLERY').length > 0
        ? payload?.data?.EventAttachment?.filter(index => index?.type === 'GALLERY').map(item => ({
            id: item?.id,
            src: `${process.env.REACT_APP_STATIC_URL}${item?.imageUrl}`,
            type: item?.type,
          }))
        : [{ id: undefined, src: '', type: 'blueBg' }],

    schema:
      payload?.data?.EventAttachment?.filter(index => index?.type === 'SCHEMA').length > 0
        ? payload?.data?.EventAttachment?.filter(index => index?.type === 'SCHEMA').map(item => ({
            id: item?.id,
            src: `${process.env.REACT_APP_STATIC_URL}${item?.imageUrl}`,
            type: item?.type,
            title: item?.title,
          }))
        : [{ id: undefined, src: '', type: 'blueBg' }],

    news: payload?.data?.EventNews,

    emptyIndex: objectImageTypeSlider
      .map((type, index_) =>
        payload?.data?.EventAttachment?.filter(index => index.type === type)[0]
          ? {
              id: payload?.data?.EventAttachment?.filter(index => index.type === type)[0].id,
              src: `${process.env.REACT_APP_STATIC_URL}${
                payload?.data?.EventAttachment?.filter(index => index.type === type)[0].imageUrl
              }`,
              type: payload?.data?.EventAttachment?.filter(index => index.type === type)[0].type,
            }
          : undefined,
      )
      .indexOf(undefined),
  }));
}); */
