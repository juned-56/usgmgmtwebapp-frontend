import { Component, signal } from '@angular/core';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, FormsModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('employee-management-web-app-frontend');
  searchEmail: string = '';

  constructor(private router: Router) { }

  searchByEmail() {
    if (this.searchEmail.trim()) {
      this.router.navigate(['/employees'], { queryParams: { search: this.searchEmail.trim() } });
    } else {
      this.router.navigate(['/employees']);
    }
  }
}
