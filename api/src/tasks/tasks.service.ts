import { Injectable } from '@nestjs/common';

export interface Task {
  id: number;
  title: string;
  status: 'open' | 'in_progress' | 'done';
  assigneeId: number;
  projectId: number;
}

export interface TaskFilter {
  projectId: number;
  status?: string;
  search?: string;
}

@Injectable()
export class TasksService {
  // Simulated data — in production this would query a database
  private readonly tasks: Task[] = [
    { id: 1, title: 'Set up CI/CD pipeline', status: 'done', assigneeId: 1, projectId: 1 },
    { id: 2, title: 'Design authentication flow', status: 'in_progress', assigneeId: 2, projectId: 1 },
    { id: 3, title: 'Write API integration tests', status: 'open', assigneeId: 1, projectId: 2 },
    { id: 4, title: 'Create database migrations', status: 'done', assigneeId: 3, projectId: 1 },
    { id: 5, title: 'Implement user profile page', status: 'in_progress', assigneeId: 2, projectId: 2 },
    { id: 6, title: 'Add search functionality', status: 'open', assigneeId: 1, projectId: 1 },
    { id: 7, title: 'Performance audit', status: 'open', assigneeId: 3, projectId: 2 },
    { id: 8, title: 'Set up error monitoring', status: 'done', assigneeId: 2, projectId: 1 },
    { id: 9, title: 'Write onboarding documentation', status: 'in_progress', assigneeId: 1, projectId: 1 },
    { id: 10, title: 'Deploy staging environment', status: 'done', assigneeId: 3, projectId: 2 },
  ];

  findAll(filter: TaskFilter): Task[] {
    return this.tasks.filter(task => {
      if (task.projectId !== filter.projectId) return false;
      if (filter.status && task.status !== filter.status) return false;
      if (filter.search && !task.title.toLowerCase().includes(filter.search.toLowerCase())) return false;
      return true;
    });
  }
}
