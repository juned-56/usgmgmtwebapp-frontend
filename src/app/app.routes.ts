import { Routes } from '@angular/router';
import { EmployeeList } from './employee-list/employee-list';
import { UpdateEmployeeComponent } from './update-employee/update-employee';
import { CreateEmployeeComponent } from './create-employee/create-employee';

export const routes: Routes = [
    { path: 'employees', component: EmployeeList },
    { path: 'create-employee', component: CreateEmployeeComponent },
    { path: 'update-employee/:id', component: UpdateEmployeeComponent },
    { path: '', redirectTo: 'employees', pathMatch: 'full' }
];
