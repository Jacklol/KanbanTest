/* eslint-disable sonarjs/prefer-immediate-return */
 
import { request } from '@/helpers/api/request';

export const updateGuidesContacts = async data => {
  const response = await request({
    url: `guide-contact/${data.id}`,
    method: 'PUT',
    data: data.contactsData,
  });
  return response;
};
