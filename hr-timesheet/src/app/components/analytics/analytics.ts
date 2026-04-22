import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../modules/material-module';
import { Employee } from '../../interfaces/employee'; // <-- New Import
import { AnalyticsTableComponent } from '../analytics-table/analytics-table'; // <-- New Import
import { DepartmentsService } from '../../services/departments';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, MaterialModule, AnalyticsTableComponent], // <-- Add child component
  templateUrl: './analytics.html',
  styleUrls: ['./analytics.scss']
})
export class Analytics implements OnInit {
    // Static test data for developmen
  departments$: Observable<any[]> | undefined;
  constructor(private departmentsService: DepartmentsService) {}

    ngOnInit(): void {
  this.departments$ = this.departmentsService.getDepartments();
    }
}