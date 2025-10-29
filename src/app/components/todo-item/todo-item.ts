import { Component, input } from '@angular/core';
import { Todo } from '../../models/todo.model';
import { MatListModule } from '@angular/material/list';

@Component({
  selector: 'app-todo-item',
  imports: [MatListModule],
  templateUrl: './todo-item.html',
  styleUrl: './todo-item.scss',
})
export class TodoItem {
  readonly todo = input<Todo>();
}
