import { Component } from '@angular/core';
import { FilterPanelComponent, FilterState } from './filter-panel.component';
import { TaskListComponent, Task } from './task-list.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [FilterPanelComponent, TaskListComponent],
  template: `
    <div class="dashboard">
      <h1>Project Dashboard</h1>

      <!-- (Task 1c): Wire these components together.
           - Listen to filter events from app-filter-panel
           - Pass filtered tasks into app-task-list -->
      <app-filter-panel />
      <app-task-list />
    </div>
  `,
  styles: [`
    .dashboard {
      max-width: 900px;
      margin: 2rem auto;
      padding: 0 1rem;
    }
    h1 {
      color: #1a237e;
      margin-bottom: 1.5rem;
    }
  `]
})
export class DashboardComponent {
  // Simulated task data — in Exercise 2 you'll swap this for the live API.
  allTasks: Task[] = [
    { id: 1, title: 'Set up CI/CD pipeline', status: 'done', assigneeId: 1, projectId: 1 },
    { id: 2, title: 'Design authentication flow', status: 'in_progress', assigneeId: 2, projectId: 1 },
    { id: 3, title: 'Write API integration tests', status: 'open', assigneeId: 1, projectId: 1 },
    { id: 4, title: 'Create database migrations', status: 'done', assigneeId: 3, projectId: 1 },
    { id: 5, title: 'Implement user profile page', status: 'in_progress', assigneeId: 2, projectId: 1 },
    { id: 6, title: 'Add search functionality', status: 'open', assigneeId: 1, projectId: 1 },
    { id: 7, title: 'Performance audit', status: 'open', assigneeId: 3, projectId: 1 },
    { id: 8, title: 'Set up error monitoring', status: 'done', assigneeId: 2, projectId: 1 },
    { id: 9, title: 'Write onboarding documentation', status: 'in_progress', assigneeId: 1, projectId: 1 },
    { id: 10, title: 'Deploy staging environment', status: 'done', assigneeId: 3, projectId: 1 },
  ];

  // (Task 1c): Implement filtering logic.
  //
  // Requirements:
  //   - Maintain the current filter state
  //   - Compute a filtered task list based on the filter:
  //       * status: exact match when set (empty string = show all)
  //       * search: case-insensitive substring match on task title
  //   - Pass the filtered list to the task-list component
  //
  // Hint: you'll need to handle the filter event from the
  //       filter-panel and update the template bindings.

  // (Task 2d): Replace hardcoded tasks with live API data.
  //
  //   - Inject TaskApiService
  //   - On component init, call getTasks({ projectId: 1 })
  //   - Subscribe and assign the result to allTasks
  //   - Make sure your filter logic still works with the API data
}
