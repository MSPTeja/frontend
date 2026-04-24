// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { LeaveService } from '../../services/leave';

// @Component({
//   selector: 'app-manage-leaves',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './manage-leaves.html',
//   styleUrl: './manage-leaves.css',
// })
// export class ManageLeavesComponent implements OnInit {
//   leaveRequests: any[] = [];

//   constructor(private leaveService: LeaveService) {}

//   ngOnInit(): void {
//     this.loadLeaves();
//   }

//   loadLeaves(): void {
//     this.leaveService.getAllLeaves().subscribe({
//       next: (data) => {
//         this.leaveRequests = data;
//       },
//       error: (error) => console.error('Failed to fetch leaves', error)
//     });
//   }

//   approve(leave: any): void {
//     this.leaveService.approveLeave(leave.id).subscribe({
//       next: () => this.loadLeaves(),
//       error: (error) => console.error('Approve failed', error)
//     });
//   }

//   reject(leave: any): void {
//     this.leaveService.rejectLeave(leave.id).subscribe({
//       next: () => this.loadLeaves(),
//       error: (error) => console.error('Reject failed', error)
//     });
//   }
// }

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { LeaveService } from '../../services/leave';

// @Component({
//   selector: 'app-manage-leaves',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './manage-leaves.html',
//   styleUrls: ['./manage-leaves.css']
// })
// export class ManageLeavesComponent implements OnInit {

//   leaves: any[] = [];
//   loading = true;
//   errorMessage = '';

//   constructor(private leaveService: LeaveService) {}

//   ngOnInit(): void {
//     this.loadAllLeaves();
//   }

//   loadAllLeaves(): void {
//     this.leaveService.getAllLeaves().subscribe({
//       next: (data) => {
//         console.log('Admin leaves:', data);
//         this.leaves = data || [];
//         this.loading = false;
//       },
//       error: (err) => {
//         console.error('Admin leaves error:', err);
//         this.errorMessage = 'Failed to load leaves.';
//         this.loading = false;
//       }
//     });
//   }
// }
// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { LeaveService } from '../../services/leave';

// @Component({
//   selector: 'app-manage-leaves',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './manage-leaves.html',
//   styleUrls: ['./manage-leaves.css']
// })
// export class ManageLeavesComponent implements OnInit {

//   leaves: any[] = [];

//   constructor(private leaveService: LeaveService) {}

//   ngOnInit(): void {
//     this.loadAllLeaves();
//   }

//   loadAllLeaves(): void {
//     this.leaveService.getAllLeaves().subscribe({
//       next: (data) => {
//         console.log('Admin leaves:', data);
//         this.leaves = data;
//       },
//       error: (err) => console.error(err)
//     });
//   }

//   approveLeave(id: number): void {
//     this.leaveService.approveLeave(id).subscribe(() => {
//       this.loadAllLeaves();
//     });
//   }

//   rejectLeave(id: number): void {
//     this.leaveService.rejectLeave(id).subscribe(() => {
//       this.loadAllLeaves();
//     });
//   }
// }
import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { LeaveService } from '../../services/leave';

@Component({
  selector: 'app-manage-leaves',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-leaves.html',
  styleUrls: ['./manage-leaves.css'],
  providers: [DatePipe]
})
export class ManageLeavesComponent implements OnInit {

  leaves: any[] = [];
  loading = true;
  errorMessage = '';

  constructor(private leaveService: LeaveService) {}

  ngOnInit(): void {
    this.loadAllLeaves();
  }

  loadAllLeaves(): void {
    this.loading = true;
    this.errorMessage = '';

    this.leaveService.getAllLeaves().subscribe({
      next: (data) => {
        console.log('Leaves from API:', data);
        this.leaves = data || [];
        this.loading = false;
      },
      error: (err) => {
        console.error('Leaves error:', err);
        this.errorMessage = 'Failed to load leaves.';
        this.loading = false;
      }
    });
  }

  approveLeave(id: number): void {
    this.leaveService.approveLeave(id).subscribe({
      next: () => this.loadAllLeaves(),
      error: (err) => console.error('Approve error:', err)
    });
  }

  rejectLeave(id: number): void {
    this.leaveService.rejectLeave(id).subscribe({
      next: () => this.loadAllLeaves(),
      error: (err) => console.error('Reject error:', err)
    });
  }

  getEmployeeName(leave: any): string {
    return leave.user?.username
      || leave.employeeName
      || leave.username
      || leave.email
      || 'Employee';
  }

  getFromDate(leave: any): string {
    return leave.startDate
      || leave.fromDate
      || leave.appliedDate
      || '-';
  }

  getToDate(leave: any): string {
    return leave.endDate
      || leave.toDate
      || '-';
  }
}