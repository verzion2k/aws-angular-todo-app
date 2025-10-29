import { Routes } from '@angular/router';
import { TodoList } from './components/todo-list/todo-list';
import { TodoPage } from './components/todo-page/todo-page';

export const routes: Routes = [
  {
    path: '',
    component: TodoPage,
  },
  { path: '**', redirectTo: '' },
];
