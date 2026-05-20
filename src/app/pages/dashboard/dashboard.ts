import { Component, computed } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CardModule } from 'primeng/card';

import { TaskService } from '../../services/task';
import { Navbar } from '../../shared/navbar/navbar';
// import { Navbar } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    CardModule,
    Navbar
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent {

  constructor(public taskService: TaskService) {

    this.taskService.getTasks();
  }

  totalTasks = computed(() =>
    this.taskService.tasks().length
  );

  completedTasks = computed(() =>
    this.taskService.tasks()
      .filter(t => t.status === 'Completed')
      .length
  );

  pendingTasks = computed(() =>
    this.taskService.tasks()
      .filter(t => t.status === 'Pending')
      .length
  );
}