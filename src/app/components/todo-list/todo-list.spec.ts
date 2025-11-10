import { ComponentFixture, TestBed, tick } from '@angular/core/testing';

import { TodoList } from './todo-list';
import { provideZonelessChangeDetection, signal } from '@angular/core';
import { TodoService } from '../../services/todo.service';
import { Todo } from '../../models/todo.model';

describe('TodoList', () => {
  let component: TodoList;
  let fixture: ComponentFixture<TodoList>;
  let todoService: jasmine.SpyObj<TodoService>;

  const mockTodos: Todo[] = [
    { id: 1, title: 'Test Todo 1', completed: false },
    { id: 2, title: 'Test Todo 2', completed: true },
  ];

  beforeEach(async () => {
    todoService = jasmine.createSpyObj('TodoService', [], {
      todos: signal(mockTodos),
    });

    await TestBed.configureTestingModule({
      imports: [TodoList],
      providers: [
        provideZonelessChangeDetection(),
        { provide: TodoService, useValue: todoService },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoList);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display todos correctly', () => {
    const todosElements = fixture.nativeElement.querySelectorAll('.todo-item');
    expect(todosElements.length).toEqual(mockTodos.length);
  });

  it('should display "No todos yet" empty message when no todos', () => {
    todoService.todos.set([]);
    fixture.detectChanges();

    const todosElements = fixture.nativeElement.querySelectorAll('.todo-item');
    const emptyTodos = fixture.nativeElement.querySelector('.empty-message');
    const emptyText = emptyTodos.textContent;

    expect(todosElements.length).toBe(0);
    expect(emptyText).toEqual('No todos yet');
  });

  it('should call the deleteTodo function on delete button click', () => {
    spyOn(component, 'deleteTodo');
    const deleteButton = fixture.debugElement.nativeElement.querySelector(
      '.todo-item-delete-button'
    );
    deleteButton.click();

    expect(component.deleteTodo).toHaveBeenCalled();
  });
});
