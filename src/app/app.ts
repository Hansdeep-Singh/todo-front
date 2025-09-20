import { ChangeDetectionStrategy, ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ApiService } from './services/api-service';
import { FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { ITodo } from './interfaces/interface';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('todo');
  private apiService = inject(ApiService);
  private formBuilder = inject(FormBuilder);
  private cdr = inject(ChangeDetectorRef)
  todoList: ITodo[] = [];
  error: string | undefined;
  ngOnInit(): void {
    this.getAll();
  }
  todoForm = this.formBuilder.group({
    todoId: new FormControl<number | null>(1, Validators.required),
    name: new FormControl('', Validators.required),
    description: new FormControl(''),
  });
  submit(todo: any) {
    this.apiService.add('Todo', 'Add', todo).subscribe((response) => {
      this.error = response;
      this.cdr.detectChanges();
      this.getAll();
      this.todoForm.patchValue({ todoId: todo.todoId + 1 });
    });
  }
  delete(todoId: number) {
    this.apiService.delete('Todo', 'Delete', todoId).subscribe(() => {
      this.getAll();
    });
  }
  getAll() {
    this.apiService.getAll('Todo', 'Todos').subscribe((data: ITodo[]) => {
      this.todoList = data;
      this.cdr.detectChanges();
    });
  }

}
