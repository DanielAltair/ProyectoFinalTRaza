
import { Routes } from '@angular/router';

import { Establecimientos } from './pages/dueno/establecimientos/establecimientos';
import { Carta } from './pages/dueno/carta/carta';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'dueno/establecimientos', component: Establecimientos },
  { path: 'dueno/carta', component: Carta }
];
