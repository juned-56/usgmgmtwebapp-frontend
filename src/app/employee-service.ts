import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Employee } from './employee';

@Injectable({
  providedIn: 'root',
})
export class EmployeeService {
  private baseUrl = '/app/v1/getAllEmployee';
  constructor(private http: HttpClient) { }
  getEmployeesList(): Observable<Employee[]> {
    return this.http.get<Employee[]>(`${this.baseUrl}`);
  }

  createEmployee(employee: Employee): Observable<Object> {
    return this.http.post(`app/v1/addEmployee`, employee);
  }

  getEmployeeById(id: number): Observable<Employee> {
    return this.http.get<Employee>(`/app/v1/getemployeeById/${id}`);
  }

  updateEmployee(id: number, employee: Employee): Observable<Object> {
    return this.http.put(`/app/v1/updateEmployee/${id}`, employee);
  }

  deleteEmployee(id: number): Observable<Object> {
    return this.http.delete(`/app/v1/deleteEmployee/${id}`);
  }

  findEmployeeByEmail(email: string): Observable<Employee[]> {
    return this.http.get<Employee[]>(`/app/v1/findByEmail/${email}`);
  }

}
