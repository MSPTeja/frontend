// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { UserResponse, UserService } from '../services/user';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './profile.html',
//   styleUrls: ['./profile.css']
// })
// export class ProfileComponent implements OnInit {
//   employee: UserResponse = {
//     id: 0,
//     username: '',
//     email: '',
//     role: ''
//   };

//   constructor(private userService: UserService) {}

//   ngOnInit(): void {
//     this.userService.getCurrentUser().subscribe({
//       next: (user) => this.employee = user,
//       error: (error) => console.error('Failed to load profile', error)
//     });
//   }
// // }
// import { CommonModule } from '@angular/common';
// import { Component, OnInit } from '@angular/core';
// import { UserService, UserResponse } from '../services/user';
// import { AuthService } from '../services/auth';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './profile.html',
//   styleUrl: './profile.css'
// })
// export class ProfileComponent implements OnInit {
//   employee: UserResponse = {
//     id: 0,
//     username: 'User',
//     email: '',
//     role: ''
//   };

//   constructor(
//     private userService: UserService,
//     private authService: AuthService
//   ) {}

//   ngOnInit(): void {
//     const userId = this.authService.getUserId();

//     this.userService.getUserById(userId).subscribe({
//       next: (data: UserResponse) => {
//         this.employee = data;
//       },
//       error: (error: any) => {
//         console.error('Profile loading failed', error);
//       }
//     });
//   }
// }

// import { Component, OnInit } from '@angular/core';
// import { CommonModule } from '@angular/common';
// import { UserResponse, UserService } from '../services/user';

// @Component({
//   selector: 'app-profile',
//   standalone: true,
//   imports: [CommonModule],
//   templateUrl: './profile.html',
//   styleUrls: ['./profile.css']
// })
// export class ProfileComponent implements OnInit {

//   user: UserResponse = {
//     id: 0,
//     username: '',
//     email: '',
//     role: ''
//   };

//   loading = true;
//   errorMessage = '';

//   constructor(private userService: UserService) {}

//   ngOnInit(): void {
//     this.loadProfile();
//   }

//   loadProfile(): void {
//     const userId = localStorage.getItem('userId');

//     if (!userId) {
//       this.errorMessage = 'User ID not found. Please login again.';
//       this.loading = false;
//       return;
//     }

//     this.userService.getUserById(Number(userId)).subscribe({
//       next: (data) => {
//         console.log('Profile API response:', data);
//         this.user = data;
//         this.loading = false;
//       },
//       error: (error) => {
//         console.error('Profile load error:', error);
//         this.errorMessage = 'Failed to load profile';
//         this.loading = false;
//       }
//     });
//   }
// }

import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserResponse, UserService } from '../services/user';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './profile.html',
  styleUrls: ['./profile.css']
})
export class ProfileComponent implements OnInit {

  user: UserResponse | null = null;
  loading = true;
  errorMessage = '';

  constructor(
    private userService: UserService,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  loadProfile(): void {
    const userId = localStorage.getItem('userId');

    console.log('Profile userId:', userId);

    if (!userId) {
      this.errorMessage = 'User ID not found. Please login again.';
      this.loading = false;
      this.cd.detectChanges();
      return;
    }

    this.userService.getUserById(Number(userId)).subscribe({
      next: (data) => {
        console.log('Profile data:', data);

        this.user = data;
        this.loading = false;
        this.errorMessage = '';

        this.cd.detectChanges();
      },
      error: (error) => {
        console.error('Profile error:', error);

        this.errorMessage = 'Failed to load profile.';
        this.loading = false;

        this.cd.detectChanges();
      }
    });
  }
}