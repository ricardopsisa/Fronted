import { Component, inject, OnInit, signal } from '@angular/core';
import { TaskCardComponent } from '../../components/task-card/task-card.component';
import { TaskService } from '../../services/task.service';
import { Task } from '../../interfaces/task';
import { MatSnackBar } from '@angular/material/snack-bar';
import {
  CdkDragDrop,
  moveItemInArray,
  transferArrayItem,
  CdkDrag,
  CdkDropList,
} from '@angular/cdk/drag-drop';
import { FormGroup, FormControl, Validators, ɵInternalFormsSharedModule, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-tasks-page',
  imports: [TaskCardComponent, CdkDropList, CdkDrag, ɵInternalFormsSharedModule, ReactiveFormsModule],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.css',
})
export class TasksPageComponent implements OnInit {
  private _snackBar = inject(MatSnackBar);
  public taskForm = new FormGroup({
    title: new FormControl('', [Validators.required, Validators.minLength(3)]),
    description: new FormControl('', [Validators.required]),
  });

  openSnackBar(message: string, action: string) {
    this._snackBar.open(message, action);
  }
  public tasks: Task[] = [];

  // signals para reactividad
  public todo = signal<Task[]>([]);
  public inProgress = signal<Task[]>([]);
  public done = signal<Task[]>([]);

  constructor(private taskService: TaskService) { }

  ngOnInit(): void {
    this.getTasks();
  }

  /** 🔹 Carga todas las tareas desde el backend */
  public getTasks(): void {
    this.taskService.getTasks().subscribe({
      next: (tasks: Task[]) => {
        this.tasks = tasks;
        this.splitTasksByStatus(tasks);
      },
      error: (err) => console.error('Error cargando tareas:', err),
    });
  }

  /** 🔹 Separa las tareas por estado */
  private splitTasksByStatus(tasks: Task[]): void {
    this.todo.set(tasks.filter((t) => t.status === 'todo'));
    this.inProgress.set(tasks.filter((t) => t.status === 'in-progress'));
    this.done.set(tasks.filter((t) => t.status === 'done'));
  }

  /** 🔹 Lógica de drag & drop */
  public drop(event: CdkDragDrop<Task[]>): void {
    if (event.previousContainer === event.container) {
      // Solo se reordenó dentro de la misma lista
      moveItemInArray(event.container.data, event.previousIndex, event.currentIndex);
    } else {
      // Se movió a otra lista
      transferArrayItem(
        event.previousContainer.data,
        event.container.data,
        event.previousIndex,
        event.currentIndex
      );

      const movedTask = event.container.data[event.currentIndex];
      const newStatus = this.getStatusFromContainerId(event.container.id);

      if (movedTask.status !== newStatus) {
        movedTask.status = newStatus;
        this.updateTaskStatus(movedTask);
      }
    }
  }

  /** 🔹 Devuelve el nuevo estado según la lista destino */
  private getStatusFromContainerId(containerId: string): string {
    switch (containerId) {
      case 'todoList':
        return 'todo';
      case 'inProgressList':
        return 'in-progress';
      case 'doneList':
        return 'done';
      default:
        return 'todo';
    }
  }

  /** 🔹 Llama al backend para actualizar el estado */
  private updateTaskStatus(task: Task): void {
    this.taskService.updateTaskStatus(task).subscribe({
      next: () => console.log(`✅ Tarea ${task.id} actualizada a ${task.status}`),
      error: (err) => console.error('❌ Error actualizando tarea:', err),
    });
  }
  public createTask(): void {
    if (!this.taskForm.valid) {
      this.openSnackBar('Por favor, completa todos los campos', 'Cerrar');
      return;
    }
    const task: Task = {
      title: this.taskForm.value.title!,
      description: this.taskForm.value.description!,
      status: 'todo',
    };
    this.taskService.createTask(task).subscribe({
      next: () => {
        console.log(`✅ Tarea ${task.id} creada exitosamente`)
        this.openSnackBar('Tarea creada con éxito', 'Cerrar');
        this.getTasks();
        this.taskForm.reset();
      },
      error: (err) => {
        console.error('❌ Error creando tarea:', err);
        this.openSnackBar('Error al crear la tarea', 'Cerrar');
      },
    });
  }
  public deleteTask(task: Task): void {
    this.taskService.deleteTask(task).subscribe({
      next: () => {
        console.log(`✅ Tarea ${task.id} eliminada exitosamente`)
        this.openSnackBar('Tarea eliminada con éxito', 'Cerrar');
        this.getTasks();
      },
      error: (err) => {
        console.error('❌ Error eliminando tarea:', err);
        this.openSnackBar('Error al eliminar la tarea', 'Cerrar');
      },
    });
  }

  public editTask(task: Task): void {
    this.taskService.updateTask(task).subscribe({
      next: () => {
        console.log(`✏️ Tarea ${task.id} actualizada`);
        this.openSnackBar('Tarea actualizada con éxito', 'Cerrar');
      },
      error: (err) => {
        console.error('❌ Error actualizando tarea:', err);
        this.openSnackBar('Error al actualizar la tarea', 'Cerrar');
      },
    });
  }

}
