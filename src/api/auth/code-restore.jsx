import { request } from '../../helpers/api/request';

export const codeRestore = async data => {
  await request({
    url: `auth/code/restore`,
    method: 'POST',
    data,
  });
};
