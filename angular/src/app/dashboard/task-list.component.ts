import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

export interface Task {
  id: number;
  title: string;
  status: 'open' | 'in_progress' | 'done';
  assigneeId: number;
  projectId: number;
}

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="task-list">
      <!-- (Task 1b): Render the tasks passed in from the parent.
           Each task should show its title and a styled status badge.
           Use *ngFor or @for to iterate. -->

      <p class="empty" *ngIf="true">
        <!-- update this condition -->
        No tasks to display.
      </p>
    </div>
  `,
  styles: [`
    .task-list {
      border: 1px solid #e0e0e0;
      border-radius: 8px;
      overflow: hidden;
    }
    .task-item {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 0.75rem 1rem;
      border-bottom: 1px solid #f0f0f0;
    }
    .task-item:last-child { border-bottom: none; }
    .task-item:hover { background: #fafafa; }
    .task-title { font-weight: 500; }
    .status-badge {
      padding: 0.25rem 0.75rem;
      border-radius: 12px;
      font-size: 0.75rem;
      font-weight: 600;
      text-transform: uppercase;
    }
    .status-open { background: #e3f2fd; color: #1565c0; }
    .status-in_progress { background: #fff3e0; color: #e65100; }
    .status-done { background: #e8f5e9; color: #2e7d32; }
    .empty {
      padding: 2rem;
      text-align: center;
      color: #999;
    }
  `]
})
export class TaskListComponent {
  // (Task 1b): Accept a list of tasks from the parent component.
  //
  // Requirements:
  //   - Declare an input property that receives Task[]
  //   - Render each task using the CSS classes defined above
  //   - Show the "No tasks" message only when the list is empty
}
