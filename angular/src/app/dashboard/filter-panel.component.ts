import { Component } from '@angular/core';

export interface FilterState {
  status: string;
  search: string;
}

@Component({
  selector: 'app-filter-panel',
  standalone: true,
  template: `
    <div class="filters">
      <label for="status-select">Status:</label>
      <select id="status-select" (change)="onStatusChange($event)">
        <option value="">All Statuses</option>
        <option value="open">Open</option>
        <option value="in_progress">In Progress</option>
        <option value="done">Done</option>
      </select>

      <label for="search-input">Search:</label>
      <input
        id="search-input"
        placeholder="Search tasks..."
        (input)="onSearchChange($event)"
      />
    </div>
  `,
  styles: [`
    .filters {
      display: flex;
      gap: 1rem;
      align-items: center;
      padding: 1rem;
      background: #f5f5f5;
      border-radius: 8px;
      margin-bottom: 1rem;
    }
    select, input {
      padding: 0.5rem;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 0.9rem;
    }
    input { flex: 1; }
  `]
})
export class FilterPanelComponent {
  // 1a: Emit filter changes to the parent.
  //
  // Requirements:
  //   - Create an EventEmitter that emits a FilterState object
  //   - When the status dropdown changes, emit the updated filter
  //   - When the search input changes, emit the updated filter
  //   - The parent should receive { status: string, search: string }

  onStatusChange(event: Event): void {
    // implement
  }

  onSearchChange(event: Event): void {
    // implement
  }
}
