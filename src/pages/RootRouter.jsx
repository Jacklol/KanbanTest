import React from 'react';
import { RedirectWithQuery } from '../components';
import { routes } from '../constants/Routes';








export const RootRouter = () => {
  /*   const activeUser = useTypeSelector(selectActiveUser);
  const breakingPath = useSelector(selectBreakingPath);
  const initialPath = useSelector(selectInitialPath);
 */
  const toProfileRoute = breakingPath || initialPath || `/users`;

  return <RedirectWithQuery to={activeUser?.user?.id? toProfileRoute: routes.login} />;
};
