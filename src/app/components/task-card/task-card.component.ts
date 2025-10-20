import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Task } from '../../interfaces/task';
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

@Component({
  selector: 'app-task-card',
  imports: [CommonModule, FormsModule],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css',
})
export class TaskCardComponent {
  @Input() task!: Task;
  @Output() taskEdited = new EventEmitter<Task>();
  @Output() taskDeleted = new EventEmitter<Task>();

  public editing = false;
  private tempTask: Task | null = null;

  /** 🔹 Cambia entre modo edición / lectura */
  public toggleEditing(save: boolean = false): void {
    if (save && this.tempTask) {
      // Emitir cambios al padre
      this.taskEdited.emit(this.tempTask);
      this.task = { ...this.tempTask };
    }
    // Reiniciar estado temporal
    this.tempTask = null;
    this.editing = !this.editing;
  }

  /** 🔹 Cuando cambia el título */
  public onChangeTitle(event: Event): void {
    const title = (event.target as HTMLInputElement).value;
    this.tempTask = {
      ...(this.tempTask ?? this.task),
      title,
    };
  }

  /** 🔹 Cuando cambia la descripción */
  public onChangeDescription(event: Event): void {
    const description = (event.target as HTMLTextAreaElement).value;
    this.tempTask = {
      ...(this.tempTask ?? this.task),
      description,
    };
  }

  /** 🔹 Eliminar tarea */
  public onTaskDeleted(): void {
    this.taskDeleted.emit(this.task);
  }
}
