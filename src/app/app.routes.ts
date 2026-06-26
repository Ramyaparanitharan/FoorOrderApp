import { Routes } from '@angular/router';
import { Foodlist } from './foodlist/foodlist';
import { Login } from './login/login';
import { Authservice } from '../service/authservice';

export const routes: Routes = [
    { path: '', redirectTo: 'fooddetail', pathMatch: 'full' },
    { path: 'fooddetail', component: Foodlist, canActivate : [Authservice] },
    { path : 'login', component: Login}
];
