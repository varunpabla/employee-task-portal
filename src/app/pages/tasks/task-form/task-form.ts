import {
  Component,
  EventEmitter,
  Input,
  Output
} from '@angular/core';

import {
  FormBuilder,
  Validators,
  ReactiveFormsModule
} from '@angular/forms';

import { CommonModule } from '@angular/common';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';

import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { DialogModule } from 'primeng/dialog';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ButtonModule,
    InputTextModule,
    SelectModule,
    DatePickerModule,
    DialogModule
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.css'
})
export class TaskFormComponent {

  @Input() visible = false;

  @Output() close = new EventEmitter<void>();

  @Output() save = new EventEmitter<any>();

  priorities = [
    { label: 'High', value: 'High' },
    { label: 'Medium', value: 'Medium' },
    { label: 'Low', value: 'Low' }
  ];

  statuses = [
    { label: 'Pending', value: 'Pending' },
    { label: 'Completed', value: 'Completed' }
  ];

  taskForm;

  constructor(private fb: FormBuilder) {

    this.taskForm = this.fb.group({
      taskName: ['', Validators.required],
      description: ['', Validators.required],
      priority: [null, Validators.required],
      dueDate: [null, Validators.required],
      status: ['Pending', Validators.required],
      
    });
  }

  submit() {

  console.log('FORM DATA =>', this.taskForm.value);
    if (this.taskForm.valid) {

      this.save.emit(this.taskForm.value);

      this.taskForm.reset();

      this.close.emit();
    }
  }
}