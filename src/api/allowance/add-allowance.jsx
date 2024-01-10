import { request } from '../../helpers/api/request';

export const addAllowance = async () => {
  // eslint-disable-next-line sonarjs/prefer-immediate-return
  const response = await request({
    url: `section-allowance`,
    method: 'POST',
  });

  return response;
};
