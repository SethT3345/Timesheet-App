import { Component, OnInit } from '@angular/core';
import { DepartmentsService } from '../../services/departments';
import { Department } from '../../interfaces/department';
import { CommonModule } from '@angular/common';
import { MaterialModule } from '../../modules/material-module';
import { Router } from '@angular/router'; // <-- New
import { Observable } from 'rxjs'; // <-- New Import

@Component({
  selector: 'app-departments',
  standalone: true,
  imports: [CommonModule, MaterialModule],
  templateUrl: './departments.html',
  styleUrls: ['./departments.scss']
})
export class DepartmentsComponent implements OnInit {
  //   departments: Department[] = []; // <-- Delete old variable
  $departments!: Observable<Department[]>; // <-- New Observable variable (using $ prefix)

  constructor(
    private departmentsService: DepartmentsService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // OLD CODE:
    // this.departmentsService.getDepartments().subscribe(departments => {
    //     this.departments = departments;
    // });

    // NEW CODE: Store the Observable in the component property
    this.$departments = this.departmentsService.getDepartments();
  }


  goToDepartment(departmentId: string): void {
    this.router.navigate(['/timesheet', {id: departmentId}]);
  }
}