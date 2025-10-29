import { Component } from '@angular/core';
import { TodoList } from '../todo-list/todo-list';
import { AddTodo } from '../add-todo/add-todo';

@Component({
  selector: 'app-todo-page',
  imports: [TodoList, AddTodo],
  templateUrl: './todo-page.html',
  styleUrl: './todo-page.scss',
})
export class TodoPage {}
