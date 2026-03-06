import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { TasksService } from './tasks.service';

@Controller('tasks')
export class TasksController {
  constructor(private readonly tasksService: TasksService) { }

  // (Task 2a): Implement a GET /tasks endpoint.
  //
  // Requirements:
  //   - Accept query parameters: projectId (required), status (optional), search (optional)
  //   - Validate that projectId is present -- return 400 Bad Request if missing
  //   - Convert projectId from string to number (query params are always strings)
  //   - Delegate to this.tasksService.findAll(filter)
  //   - Return the result

  // (Task 2b): Protect this endpoint.
  //   - Apply the AuthGuard using @UseGuards()
  //   - Apply the @Roles() decorator to require 'viewer' or 'admin' role
  //   - See auth.guard.ts for the pre-built mock guard and roles.decorator.ts for @Roles
}
