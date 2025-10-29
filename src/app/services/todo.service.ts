// src/app/services/todo.service.ts
import { Injectable, signal } from '@angular/core';
import { Todo } from '../models/todo.model';
import { MOCK_TODOS } from '../mock-todos';

@Injectable({
  providedIn: 'root',
})
export class TodoService {
  todos = signal<Todo[]>([...MOCK_TODOS]);

  addTodo(title: string) {
    const newTodo: Todo = {
      id: Date.now(),
      title,
      completed: false,
    };

    this.todos.update((current) => [...current, newTodo]);
  }

  toggleTodo(id: number) {
    this.todos.update((current) =>
      current.map((todo) => (todo.id === id ? { ...todo, completed: !todo.completed } : todo))
    );
  }

  deleteTodo(id: number) {
    this.todos.update((current) => current.filter((todo) => todo.id !== id));
  }
}
