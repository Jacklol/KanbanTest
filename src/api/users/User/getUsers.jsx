import { request } from '@/helpers/api/request';


export const getUsers = async (id) => {
  const { data } = await request({
    url: `${process.env.REACT_APP_API_URL}/users/${id}/`

  });

  return data;
};
