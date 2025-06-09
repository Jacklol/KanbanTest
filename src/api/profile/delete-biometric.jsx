import { request } from '../../helpers/api/request';

export const deleteBiometric = async () =>
  request({
    url: `profile/biometric`,
    method: 'DELETE',
  });
