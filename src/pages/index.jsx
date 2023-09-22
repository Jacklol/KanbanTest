
import { Route, Routes } from 'react-router-dom';
import { ProfilePage } from './ProfilePage';
import { HomePage } from './HomePage';
import { LoginPage } from './LoginPage';
import { BlockedPage } from './BlockedPage';
import { routes } from '../constants/Routes';

export const Router = () => (
  <Routes>
    <Route path='/' element={<HomePage />} />
    <Route path={routes.profile} element={<ProfilePage />} />
    <Route path={routes.login} element={<LoginPage />} />
    <Route path={routes.blocked} element={<BlockedPage />} />
    <Route path={routes.blocked} element={<BlockedPage />} />
  </Routes>
);
