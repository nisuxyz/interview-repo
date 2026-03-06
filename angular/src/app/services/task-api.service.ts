import { Injectable } from '@angular/core';
import { HttpClient, HttpParams, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError, retry } from 'rxjs/operators';

export interface TaskFilter {
  projectId: number;
  status?: string;
  search?: string;
}

export interface Task {
  id: number;
  title: string;
  status: string;
  assigneeId: number;
  projectId: number;
}

@Injectable({ providedIn: 'root' })
export class TaskApiService {
  private readonly baseUrl = '/api/tasks';

  constructor(private http: HttpClient) { }

  // (Task 2c): Implement getTasks(filter: TaskFilter): Observable<Task[]>
  //
  // Requirements:
  //   - Build HttpParams from the filter object
  //     * projectId is always included
  //     * status and search are only included if they have a value
  //   - Make a GET request to this.baseUrl with those params
  //   - Add error handling with catchError that:
  //     * On 400: extract and surface the validation message
  //     * On network error: provide a user-friendly message
  //   - Optionally add retry(1) for transient failures
  //   - Return Observable<Task[]>
}
