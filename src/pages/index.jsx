import  routes  from '@constants/Routes';
import { Route, Routes } from 'react-router-dom';
import { TestPage } from './TestPage';
import { HomePage } from './HomePage';

export const Router = () => (
  <Routes>
    <Route path='/' element={<HomePage />} />
    <Route path={routes.users} element={<TestPage />} />
  </Routes>
);
