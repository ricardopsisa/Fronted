import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Task } from '../interfaces/task';
@Injectable({
  providedIn: 'root'
})
export class TaskService {
  constructor(private http: HttpClient) { }

  private readonly API_URL = 'http://localhost:3000';

  public getTasks() {
    return this.http.get<Task[]>(`${this.API_URL}/tasks`);
  }

  public updateTaskStatus(task: Task) {
    return this.http.put(`${this.API_URL}/tasks/${task.id}`, { title: task.title, status: task.status, description: task.description });
  }

  public createTask(task: Task) {
    return this.http.post(`${this.API_URL}/tasks`, task);
  }
  public deleteTask(task: Task) {
    return this.http.delete(`${this.API_URL}/tasks/${task.id}`);
  }
  public updateTask(task: Task) {
    return this.http.put(`${this.API_URL}/tasks/${task.id}`, task);
  }

}
