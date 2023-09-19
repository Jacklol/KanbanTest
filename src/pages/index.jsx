
import { routes } from '../constants/Routes';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import {TestPage} from './TestPage';
export const Router = () => (
  <BrowserRouter>
  <Routes>
    <Route exact path={routes.users} element={ <TestPage />}>    
    </Route>
   {/*  <Route exact path={routes.documents}>
      <CheckLogin>
        <UserContent>
          <Documents />
        </UserContent>
      </CheckLogin>
    </Route>    */}
  </Routes>
  </BrowserRouter>
);
