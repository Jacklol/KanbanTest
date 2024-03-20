/* eslint-disable sonarjs/prefer-immediate-return */
// eslint-disable-next-line import/no-unresolved
import { request } from '@/helpers/api/request';

export const updateGuidesContacts = async data => {
  const response = await request({
    url: `guide-contact/${data.id}`,
    method: 'PUT',
    data: data.contactsData,
  });
  return response;
};
