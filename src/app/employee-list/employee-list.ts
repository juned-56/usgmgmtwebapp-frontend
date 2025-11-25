import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { EmployeeService } from '../employee-service';


@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee-list.html',
  styleUrls: ['./employee-list.css'],
})
export class EmployeeList implements OnInit {
  employees: any[] = [];
  isLoading = true;
  error: string | null = null;
  searchEmail: string = '';
  isSearchActive: boolean = false;

  constructor(private employeeService: EmployeeService,
    private router: Router,
    private route: ActivatedRoute) { }


  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.searchEmail = params['search'] || '';
      if (this.searchEmail) {
        this.searchEmployees();
      } else {
        this.loadEmployees();
      }
    });
  }

  loadEmployees(): void {
    this.isLoading = true;
    this.error = null;
    this.isSearchActive = false;

    this.employeeService.getEmployeesList().subscribe({
      next: (data) => {
        console.log('loadEmployees response:', data);
        this.employees = (data && (data as any).employees) ? (data as any).employees : (data as any);
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Failed to load employees', err);
        this.error = 'Failed to load employees';
        this.isLoading = false;
      }
    });
  }

  searchEmployees(): void {
    this.isLoading = true;
    this.error = null;
    this.isSearchActive = true;

    this.employeeService.findEmployeeByEmail(this.searchEmail).subscribe({
      next: (data) => {
        this.employees = data;
        this.isLoading = false;
        if (data.length === 0) {
          this.error = `No employees found with email: ${this.searchEmail}`;
        }
      },
      error: (err) => {
        console.error('Failed to search employees', err);
        this.error = 'Failed to search employees';
        this.isLoading = false;
      }
    });
  }

  clearSearch(): void {
    this.router.navigate(['/employees']);
  }

  updateEmployee(id: number) {
    this.router.navigate(['update-employee', id]);
  }

  deleteEmployee(id: number) {
    this.employeeService.deleteEmployee(id).subscribe(data => {
      console.log(data);
      if (this.isSearchActive) {
        this.searchEmployees();
      } else {
        this.loadEmployees();
      }
    })
  }

}