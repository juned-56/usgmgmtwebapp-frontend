import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../employee-service';
import { Employee } from '../employee';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-update-employee',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './update-employee.html',
    styleUrls: ['./update-employee.css']
})
export class UpdateEmployeeComponent implements OnInit {

    id: number = 0;
    employee: Employee = new Employee();

    constructor(private employeeService: EmployeeService,
        private route: ActivatedRoute,
        private router: Router) { }

    ngOnInit(): void {
        this.id = this.route.snapshot.params['id'];

        this.employeeService.getEmployeeById(this.id).subscribe(data => {
            this.employee = data;
        }, error => console.log(error));
    }

    onSubmit() {
        this.employeeService.updateEmployee(this.id, this.employee).subscribe(data => {
            this.goToEmployeeList();
        }
            , error => console.log(error));
    }

    goToEmployeeList() {
        this.router.navigate(['/employees']);
    }
}
