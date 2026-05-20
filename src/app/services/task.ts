import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../models/task';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  apiUrl = 'http://localhost:3000/tasks';

  tasks = signal<Task[]>([]);
  loading = signal(false);

  constructor(private http: HttpClient) {}

  getTasks() {

    this.loading.set(true);

    this.http.get<Task[]>(this.apiUrl)
      .subscribe({
        next: (res) => {
          this.tasks.set(res);
          this.loading.set(false);
        },
        error: () => {
          this.loading.set(false);
        }
      });
  }

  addTask(task: Task) {

  return this.http.post<Task>(
    this.apiUrl,
    task,
    {
      headers: {
        'Content-Type': 'application/json'
      }
    }
  );
}

  updateTask(id: number, task: Task) {

    return this.http.put<Task>(
      `${this.apiUrl}/${id}`,
      task
    );
  }

  deleteTask(id: number) {

    return this.http.delete(
      `${this.apiUrl}/${id}`
    );
  }
}