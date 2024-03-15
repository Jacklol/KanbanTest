/* eslint-disable import/no-unresolved */
import { createAsyncThunk } from '@reduxjs/toolkit';

import * as eventAdminApi from '@/api/event-admin';
import { createRequest } from '@/helpers/api/createRequest';

import { addModal } from '@/actions/modal';

export const ADD_EVENT_ADMIN = 'event-admin/addEventAdmin';

const onFail = error => async dispatch => {
  if (error) {
    await dispatch(
      addModal({
        id: 6,
        data: {
          title:
            'Такой пользователь не зарегистрирован либо уже добавлен. Вы не можете пригласить его к управлению',
          buttonLeftText: 'Ok',
          single: true,
        },
      }),
    );
  }
};

const onSuccess = data => async dispatch => {
  await dispatch(
    addModal({
      id: 9,
      data: {
        title: `Администратор ${data} успешно добавлен`,
        buttonLeftText: 'Ok',
        single: true,
      },
      path: 'account-control',
    }),
  );
};

export const addEventAdmin = createAsyncThunk(
  ADD_EVENT_ADMIN,
  createRequest({
    type: ADD_EVENT_ADMIN,
    loader: data => eventAdminApi.addEventAdmin(data),
    onFail,
    onSuccess: data => onSuccess(data.data.name),
  }),
);
