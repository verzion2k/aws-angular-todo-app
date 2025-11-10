import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TodoPage } from './todo-page';
import { provideZonelessChangeDetection } from '@angular/core';

describe('TodoPage', () => {
  let component: TodoPage;
  let fixture: ComponentFixture<TodoPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TodoPage],
      providers: [provideZonelessChangeDetection()],
    }).compileComponents();

    fixture = TestBed.createComponent(TodoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should render the page title: "AWS Todo App"', () => {
    const title = fixture.nativeElement.querySelector('.todo-page-title').textContent;
    expect(title).toBe('AWS Todo App');
  });
});
