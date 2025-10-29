import { Component, inject } from '@angular/core';
import { TodoItem } from '../todo-item/todo-item';
import { MatListModule } from '@angular/material/list';
import { TodoService } from '../../services/todo.service';

@Component({
  selector: 'app-todo-list',
  imports: [TodoItem, MatListModule],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList {
  private readonly todoService = inject(TodoService);
  todos = this.todoService.todos;
}
