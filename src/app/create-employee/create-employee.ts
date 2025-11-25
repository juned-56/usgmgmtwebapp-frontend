import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { Employee } from '../employee';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-create-employee',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './create-employee.html',
    styleUrls: ['./create-employee.css']
})
export class CreateEmployeeComponent implements OnInit {

    employee: Employee = new Employee();

    constructor(private employeeService: EmployeeService,
        private router: Router) { }

    ngOnInit(): void {
    }

    saveEmployee() {
        this.employeeService.createEmployee(this.employee).subscribe(data => {
            console.log(data);
            this.goToEmployeeList();
        },
            error => console.log(error));
    }

    goToEmployeeList() {
        this.router.navigate(['/employees']);
    }

    onSubmit() {
        console.log(this.employee);
        this.saveEmployee();
    }
}
