// import { Component, computed } from '@angular/core';
import { Component, computed, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormsModule } from '@angular/forms';

import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
// import { DropdownModule } from 'primeng/dropdown';
import { ToastModule } from 'primeng/toast';

import { MessageService } from 'primeng/api';

import { TaskService } from '../../../services/task';

import { TaskFormComponent } from '../task-form/task-form';
import { Navbar } from '../../../shared/navbar/navbar';
import { Loader } from '../../../shared/loader/loader';

import { StatusPipe } from '../../../pipes/status-pipe';
import { Select } from 'primeng/select';

@Component({
  selector: 'app-task-list',
  standalone: true,
  providers: [MessageService],
  imports: [
    CommonModule,
    FormsModule,
    TableModule,
    ButtonModule,
    InputTextModule,
    Select,
    ToastModule,
    TaskFormComponent,
    Navbar,
    Loader,
    StatusPipe
  ],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskListComponent {

  visible = false;

  searchTerm = signal('');

  filterStatus = signal('');

  // statuses = ['Pending', 'Completed'];
  statuses = [
  { label: 'Pending', value: 'Pending' },
  { label: 'Completed', value: 'Completed' }
];

  constructor(
    public taskService: TaskService,
    private messageService: MessageService
  ) {

    this.taskService.getTasks();
  }

  filteredTasks = computed(() => {

  const search = this.searchTerm().toLowerCase();

  const status = this.filterStatus();

  return this.taskService.tasks().filter(task => {

    const matchesSearch =
      !search ||
      task.taskName?.toLowerCase().includes(search);

    const matchesStatus =
      !status ||
      task.status === status;

    return matchesSearch && matchesStatus;
  });
});

  openDialog() {

    this.visible = true;
  }

  saveTask(task: any) {

  console.log('RECEIVED TASK =>', task);

  const formattedTask = {
    ...task,
    dueDate: task.dueDate
      ? new Date(task.dueDate).toISOString()
      : null
  };

  this.taskService.addTask(formattedTask)
    .subscribe({

      next: (res) => {

        console.log('TASK SAVED =>', res);

        this.taskService.getTasks();

        this.visible = false;

        this.messageService.add({
          severity: 'success',
          summary: 'Success',
          detail: 'Task Added Successfully'
        });
      },

      error: (err) => {

        console.error('SAVE ERROR =>', err);
      }
    });
}

  deleteTask(id: number) {

    this.taskService.deleteTask(id)
      .subscribe(() => {

        this.taskService.getTasks();

        this.messageService.add({
          severity: 'success',
          summary: 'Deleted',
          detail: 'Task Deleted'
        });
      });
  }
}