import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user';

@Component({
  selector: 'app-manage-employees',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-employees.html',
  styleUrls: ['./manage-employees.css']
})
export class ManageEmployeesComponent implements OnInit {

  employees: any[] = [];
  loading = true;
  errorMessage = '';

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getAllEmployees().subscribe({
      next: (data) => {
        console.log('Employees:', data);
        this.employees = data || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Employees error:', err);
        this.errorMessage = 'Failed to load employees.';
        this.loading = false;
      }
    });
  }
}