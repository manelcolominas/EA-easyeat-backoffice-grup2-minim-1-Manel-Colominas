import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormsModule,
  ReactiveFormsModule,
  FormBuilder,
  FormGroup,
  Validators,
} from '@angular/forms';
import { HistoryService } from '../services/history.service';
import { IHistory } from '../models/history.model';

@Component({
  selector: 'app-history-list',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule],
  templateUrl: './history-list.html',
})
export class HistoryList implements OnInit {
  historys: IHistory[] = [];
  isLoading = false;
  errorMessage = '';

  showForm = false;
  historyForm: FormGroup;

  constructor(
    private historyService: HistoryService,
    private cdr: ChangeDetectorRef,
    private fb: FormBuilder
  ) {
    this.historyForm = this.fb.group({
      relatedEntityType: ['restaurant', [Validators.required]],
      relatedEntityId: ['', [Validators.required, Validators.pattern(/^[0-9a-fA-F]{24}$/)]],
      field: ['', [Validators.required]],
      previous: ['', [Validators.required]],
      current: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    this.loadHistorys();
  }

  loadHistorys(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.historyService.getHistorys().subscribe({
      next: (res: any) => {
        const data = res?.data ?? res ?? [];
        this.historys = Array.isArray(data) ? data : [];
        this.isLoading = false;
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to load historys.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  toggleForm(): void {
    this.showForm = !this.showForm;
    if (!this.showForm) {
      this.historyForm.reset({
        relatedEntityType: 'restaurant',
      });
    }
  }

  saveHistory(): void {
    if (this.historyForm.invalid) return;

    this.isLoading = true;
    const formValue = this.historyForm.value;

    const data: Partial<IHistory> = {
      relatedEntityType: formValue.relatedEntityType,
      relatedEntityId: formValue.relatedEntityId,
      changes: [
        {
          field: formValue.field,
          previous: formValue.previous,
          current: formValue.current,
        },
      ],
    };

    this.historyService.createHistory(data).subscribe({
      next: () => {
        this.loadHistorys();
        this.showForm = false;
        this.historyForm.reset({ relatedEntityType: 'restaurant' });
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to create history entry.';
        this.isLoading = false;
        this.cdr.markForCheck();
      },
    });
  }

  deleteHistory(id: string): void {
    if (!confirm('Are you sure you want to delete this history entry?')) return;

    this.historyService.hardDeleteHistory(id).subscribe({
      next: () => {
        this.historys = this.historys.filter((h) => h._id !== id);
        this.cdr.markForCheck();
      },
      error: (err) => {
        console.error(err);
        this.errorMessage = 'Failed to delete history entry.';
        this.cdr.markForCheck();
      },
    });
  }

  formatValue(value: any): string {
    if (value === null || value === undefined) return 'null';
    if (typeof value === 'object') return JSON.stringify(value);
    return String(value);
  }
}
