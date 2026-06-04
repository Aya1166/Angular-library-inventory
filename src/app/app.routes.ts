import { Routes } from '@angular/router';
import { AddBook } from './pages/add-book/add-book';
import { ListBook } from './pages/list-book/list-book';
import { Login } from './pages/login/login';


export const routes: Routes = [
  { path: '', component: ListBook },
  { path: 'add', component: AddBook },
  { path: 'login', component: Login },
];