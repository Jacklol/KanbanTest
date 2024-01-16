import { request } from '../../helpers/api/request';

export const deleteBiometric = async data => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `profile/biometric`,
    method: 'DELETE',
    data,
  });

  return response;
};
