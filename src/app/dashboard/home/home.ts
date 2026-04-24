// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { UserService, EmployeeDashboardSummary } from '../../services/user';

// @Component({
//   selector: 'app-home',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './home.html',
//   styleUrls: ['./home.css']
// })
// export class HomeComponent implements OnInit {
//   summary: EmployeeDashboardSummary = {
//     employeeName: '',
//     totalLeaves: 0,
//     pendingLeaves: 0,
//     approvedLeaves: 0,
//     rejectedLeaves: 0
//   };

//   constructor(private userService: UserService) {}

//   ngOnInit(): void {
//     this.userService.getEmployeeDashboardSummary().subscribe({
//     next: (data) => {
//       console.log('Dashboard API response:', data);
//       this.summary = {
//         employeeName: data.employeeName,
//         totalLeaves: data.totalLeaves,
//         pendingLeaves: data.pendingLeaves,
//         approvedLeaves: data.approvedLeaves,
//         rejectedLeaves: data.rejectedLeaves
//       };
//     },
//     error: (error) => {
//       console.error('Error fetching dashboard summary:', error);
//     }
//   });
//   }
// }
import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService, EmployeeDashboardSummary } from '../../services/user';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent implements OnInit {

  summary: EmployeeDashboardSummary = {
    employeeName: '',
    totalLeaves: 0,
    pendingLeaves: 0,
    approvedLeaves: 0,
    rejectedLeaves: 0
  };

  constructor(
    private userService: UserService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.userService.getEmployeeDashboardSummary().subscribe({
      next: (data) => {
        console.log('Dashboard summary:', data);
        this.summary = { ...data };
        this.cd.detectChanges();
      },
      error: (error) => {
        console.error('Failed to load dashboard summary:', error);
      }
    });
  }
}
