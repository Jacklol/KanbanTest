import  routes  from '@constants/Routes';
import { Route, Routes } from 'react-router-dom';
import { TestPage } from './TestPage';
import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { BlockedPage } from './BlockedPage';

export const Router = () => (
  <Routes>
    <Route path='/' element={<HomePage />} />
    <Route path={routes.users} element={<TestPage />} />
    <Route path={routes.login} element={<LoginPage />} />
    <Route path={routes.blocked} element={<BlockedPage />} />
  </Routes>
);
