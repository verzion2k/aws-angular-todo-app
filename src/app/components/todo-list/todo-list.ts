import { Component, inject } from '@angular/core';
import { MatListModule } from '@angular/material/list';
import { TodoService } from '../../services/todo.service';
import { MatIcon } from '@angular/material/icon';
import { MatIconButton } from '@angular/material/button';

@Component({
  selector: 'app-todo-list',
  imports: [MatListModule, MatIcon, MatIconButton],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.scss',
})
export class TodoList {
  private readonly todoService = inject(TodoService);
  todos = this.todoService.todos;

  deleteTodo(todoId: number) {
    this.todoService.deleteTodo(todoId);
  }
}
